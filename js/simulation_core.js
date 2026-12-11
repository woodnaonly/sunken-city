/**
 * 《沉城 (Sunken City)》 - 核心游戏物理与四大子玩法状态模拟引擎
 * 模块: simulation_core.js (挂载于 window.SimCore，同时兼容 CommonJS / Node 单元测试)
 *
 * 架构原则:
 * - 纯状态驱动、与 Canvas/DOM 渲染 100% 解耦，零外部运行时依赖。
 * - 所有 update(dt) 均具备严格有限数校验 (Zero-NaN) 与边界收敛保证 (Zero-Infinite-Loop)。
 * - 主船、敌船、商船统一复用侧剖面网格容器 GridVessel，实现进水 BFS 扩散、隔舱门阻断、抽水对冲与浮力倾侧角刚体力学。
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.SimCore = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function () {
  'use strict';

  // ===========================================================================
  // 基础数学与安全防护工具 (Zero-NaN Guards)
  // ===========================================================================

  function clamp(val, min, max) {
    if (!Number.isFinite(val)) return min;
    return val < min ? min : (val > max ? max : val);
  }

  function safeDt(dt, maxStep = 0.25) {
    if (!Number.isFinite(dt) || dt <= 0) return 0;
    return dt > maxStep ? maxStep : dt;
  }

  function lerp(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
  }

  // ===========================================================================
  // 世界观常量定义：深度带、打捞三档与倒挂物价表
  // ===========================================================================

  const DEPTH_ZONES = Object.freeze({
    SUNLIT: { id: 'SUNLIT', name: '透光带', minDepth: 0, maxDepth: 60, light: 1.0, requiresLamp: false },
    TWILIGHT: { id: 'TWILIGHT', name: '暮光带', minDepth: 60, maxDepth: 180, light: 0.42, requiresLamp: true },
    SUNKEN_CITY: { id: 'SUNKEN_CITY', name: '沉城带', minDepth: 180, maxDepth: 320, light: 0.14, requiresLamp: true },
    ABYSS: { id: 'ABYSS', name: '深渊带', minDepth: 320, maxDepth: 9999, light: 0.02, requiresLamp: true }
  });

  function getDepthZone(depthMeters) {
    const d = Math.max(0, Number.isFinite(depthMeters) ? depthMeters : 0);
    if (d < 60) return DEPTH_ZONES.SUNLIT;
    if (d < 180) return DEPTH_ZONES.TWILIGHT;
    if (d < 320) return DEPTH_ZONES.SUNKEN_CITY;
    return DEPTH_ZONES.ABYSS;
  }

  const SALVAGE_TIERS = Object.freeze({
    INTACT: {
      tier: 'INTACT',
      label: '完整件',
      slots: 2,
      defaultWeight: 14,
      baseValue: 95,
      canResearchBlueprint: true,
      cutDuration: 3.0,
      cutNoiseStrength: 85
    },
    DAMAGED: {
      tier: 'DAMAGED',
      label: '残件',
      slots: 1,
      defaultWeight: 6,
      baseValue: 48,
      canResearchBlueprint: false,
      cutDuration: 1.2,
      cutNoiseStrength: 42
    },
    SCRAP: {
      tier: 'SCRAP',
      label: '碎片',
      slots: 1,
      defaultWeight: 2,
      baseValue: 18,
      canResearchBlueprint: false,
      isUpgradeMaterial: true,
      cutDuration: 0.4,
      cutNoiseStrength: 18
    }
  });

  // 海战可瞄准四大部位枚举
  const NAVAL_TARGET_PARTS = Object.freeze({
    WATERLINE_HULL: 'WATERLINE_HULL', // 水线船壳（造成水下破口进水下沉）
    CANNON_BAY: 'CANNON_BAY',         // 火炮舱（打哑敌方火炮）
    ENGINE_SAIL: 'ENGINE_SAIL',       // 引擎帆舱（打停失速便于接舷登船）
    CARGO_HOLD: 'CARGO_HOLD'          // 货舱（破坏/爆出物资）
  });

  // GDD 第 2 章：物价倒挂经济基准表（泥土、种子、纸张、淡水远贵于金属废铁）
  const INVERTED_PRICE_TABLE = Object.freeze({
    soil_bag: { id: 'soil_bag', name: '纯净黑泥土', basePrice: 140, weight: 4, category: 'inverted_rare' },
    ancient_seed: { id: 'ancient_seed', name: '旧世作物种子', basePrice: 165, weight: 0.5, category: 'inverted_rare' },
    dry_paper: { id: 'dry_paper', name: '干燥古纸卷', basePrice: 120, weight: 1, category: 'inverted_rare' },
    fresh_water: { id: 'fresh_water', name: '蒸馏淡水桶', basePrice: 85, weight: 5, category: 'essential' },
    crude_fuel: { id: 'crude_fuel', name: '重油燃料桶', basePrice: 60, weight: 6, category: 'fuel' },
    fish_roe: { id: 'fish_roe', name: '深海鱼卵', basePrice: 72, weight: 1, category: 'food' },
    scrap_metal: { id: 'scrap_metal', name: '锈蚀金属板', basePrice: 10, weight: 5, category: 'common_metal' },
    copper_gear: { id: 'copper_gear', name: '黄铜齿轮废件', basePrice: 16, weight: 3, category: 'common_metal' }
  });

  // ===========================================================================
  // 1. GridVessel：主船与敌船共用的横版侧剖面船体网格物理引擎
  // ===========================================================================

  class GridVessel {
    constructor(options = {}) {
      this.id = options.id || 'vessel_' + Math.random().toString(36).slice(2, 8);
      this.name = options.name || '破浪号主船';
      this.rows = Math.max(1, Math.floor(options.rows || 3));
      this.cols = Math.max(2, Math.floor(options.cols || 6));
      this.waterlineRow = Number.isFinite(options.waterlineRow) ? options.waterlineRow : 1.25;

      this.influxRatePerBreach = options.influxRatePerBreach || 0.24;
      this.lateralFlowCoeff = options.lateralFlowCoeff || 0.55;
      this.gravityFlowCoeff = options.gravityFlowCoeff || 1.15;
      this.upwardOverflowCoeff = options.upwardOverflowCoeff || 0.30;
      this.waterCellMass = options.waterCellMass || 34.0;
      this.cellDisplacement = options.cellDisplacement || 36.0;

      this.buoyancy = 0;
      this.maxBuoyancyCapacity = 0;
      this.totalDryMass = 0;
      this.totalWaterMass = 0;
      this.buoyancyRatio = 1.0;
      this.trimAngle = 0;
      this.trimAngleDeg = 0;
      this.angularVelocity = 0;
      this.sinkDepthOffset = 0;
      this.isSinking = false;
      this.isCapsized = false;
      this.waveTime = 0;
      this.waveAmplitude = options.waveAmplitude !== undefined ? options.waveAmplitude : 0.012;

      this.grid = [];
      for (let r = 0; r < this.rows; r++) {
        const rowArr = [];
        for (let c = 0; c < this.cols; c++) {
          rowArr.push(this._createDefaultCell(r, c));
        }
        this.grid.push(rowArr);
      }

      this.bulkheadDoors = {};
      this._initBulkheadDoors(options.defaultDoorsOpen !== undefined ? Boolean(options.defaultDoorsOpen) : true);

      if (Array.isArray(options.layout)) {
        this.applyLayout(options.layout);
      } else if (options.useStandardPreset !== false) {
        this._applyStandardVesselPreset();
      }

      this.crew = [];
      this.lastFloodBFS = {
        visitedCount: 0,
        visitedCells: [],
        flowEdges: [],
        totalPumpedThisStep: 0,
        totalInfluxThisStep: 0
      };

      this._recalculateBuoyancyAndTrim(0);
    }

    _createDefaultCell(r, c) {
      const defaultType = r === 2 ? 'hull' : (r === 1 ? 'cargo' : 'superstructure');
      const defaultPart = r === 2
        ? NAVAL_TARGET_PARTS.WATERLINE_HULL
        : (r === 1 ? NAVAL_TARGET_PARTS.CARGO_HOLD : 'SUPERSTRUCTURE');
      const defaultMass = r === 2 ? 10 : (r === 1 ? 8 : 5);

      return {
        id: `${r}_${c}`,
        row: r,
        col: c,
        exists: true,
        type: defaultType,
        partTag: defaultPart,
        hp: 100,
        maxHp: 100,
        breach: 0,
        waterLevel: 0,
        fire: 0,
        baseMass: defaultMass,
        cargoMass: 0,
        displacement: this.cellDisplacement,
        basePumpRate: 0,
        crewAssignedCount: 0,
        cannonJammedTimer: 0,
        functional: true
      };
    }

    _applyStandardVesselPreset() {
      const mid = Math.floor(this.cols / 2);
      if (this.rows >= 3) {
        this.configureCell(2, mid, {
          type: 'pump',
          partTag: NAVAL_TARGET_PARTS.WATERLINE_HULL,
          baseMass: 12,
          basePumpRate: 0.14
        });
      }
      if (this.rows >= 2) {
        this.configureCell(1, 0, {
          type: 'cannon',
          partTag: NAVAL_TARGET_PARTS.CANNON_BAY,
          baseMass: 13
        });
        this.configureCell(1, this.cols - 1, {
          type: 'engine',
          partTag: NAVAL_TARGET_PARTS.ENGINE_SAIL,
          baseMass: 14
        });
        for (let c = 1; c < this.cols - 1; c++) {
          this.configureCell(1, c, {
            type: 'cargo',
            partTag: NAVAL_TARGET_PARTS.CARGO_HOLD,
            baseMass: 9
          });
        }
      }
      this.configureCell(0, mid, {
        type: 'bridge',
        partTag: 'SUPERSTRUCTURE',
        baseMass: 6
      });
    }

    applyLayout(layoutSpecs) {
      for (let i = 0; i < layoutSpecs.length; i++) {
        const spec = layoutSpecs[i];
        if (spec && Number.isInteger(spec.row) && Number.isInteger(spec.col)) {
          this.configureCell(spec.row, spec.col, spec);
        }
      }
    }

    configureCell(row, col, props = {}) {
      const cell = this.getCell(row, col);
      if (!cell) return null;
      const allowedKeys = [
        'exists', 'type', 'partTag', 'hp', 'maxHp', 'breach',
        'waterLevel', 'fire', 'baseMass', 'cargoMass', 'displacement',
        'basePumpRate', 'cannonJammedTimer', 'functional'
      ];
      for (let i = 0; i < allowedKeys.length; i++) {
        const k = allowedKeys[i];
        if (props[k] !== undefined) {
          cell[k] = props[k];
        }
      }
      if (cell.type === 'pump' && props.basePumpRate === undefined && cell.basePumpRate === 0) {
        cell.basePumpRate = 0.14;
      }
      if (cell.type === 'cannon' && props.partTag === undefined) {
        cell.partTag = NAVAL_TARGET_PARTS.CANNON_BAY;
      } else if (cell.type === 'engine' && props.partTag === undefined) {
        cell.partTag = NAVAL_TARGET_PARTS.ENGINE_SAIL;
      } else if (cell.type === 'cargo' && props.partTag === undefined) {
        cell.partTag = NAVAL_TARGET_PARTS.CARGO_HOLD;
      } else if (cell.type === 'hull' && props.partTag === undefined) {
        cell.partTag = NAVAL_TARGET_PARTS.WATERLINE_HULL;
      }
      cell.waterLevel = clamp(cell.waterLevel, 0, 1);
      cell.breach = clamp(cell.breach, 0, 1);
      cell.fire = clamp(cell.fire, 0, 1);
      this._recalculateBuoyancyAndTrim(0);
      return cell;
    }

    getCell(row, col) {
      if (row < 0 || row >= this.rows || col < 0 || col >= this.cols) return null;
      return this.grid[row][col];
    }

    static makeDoorKey(r1, c1, r2, c2) {
      if (r1 === r2 && Math.abs(c1 - c2) === 1) {
        return `H:${r1},${Math.min(c1, c2)}`;
      }
      if (c1 === c2 && Math.abs(r1 - r2) === 1) {
        return `V:${Math.min(r1, r2)},${c1}`;
      }
      return null;
    }

    _initBulkheadDoors(defaultOpen = true) {
      this.bulkheadDoors = {};
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          if (c + 1 < this.cols) {
            const key = `H:${r},${c}`;
            this.bulkheadDoors[key] = {
              key,
              orientation: 'H',
              r1: r, c1: c,
              r2: r, c2: c + 1,
              isOpen: defaultOpen,
              watertight: true,
              sillThreshold: 0.05,
              overtopThreshold: 1.05,
              crewClosedSpeedMult: 0.30
            };
          }
          if (r + 1 < this.rows) {
            const key = `V:${r},${c}`;
            this.bulkheadDoors[key] = {
              key,
              orientation: 'V',
              r1: r, c1: c,
              r2: r + 1, c2: c,
              isOpen: defaultOpen,
              watertight: true,
              sillThreshold: 0.02,
              overtopThreshold: 1.05,
              crewClosedSpeedMult: 0.30
            };
          }
        }
      }
    }

    getDoor(r1, c1, r2, c2) {
      const key = GridVessel.makeDoorKey(r1, c1, r2, c2);
      return key ? (this.bulkheadDoors[key] || null) : null;
    }

    setBulkheadDoor(r1, c1, r2, c2, isOpen) {
      const door = this.getDoor(r1, c1, r2, c2);
      if (!door) return null;
      door.isOpen = Boolean(isOpen);
      return door;
    }

    isolateCellDoors(row, col, isOpen = false) {
      const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
      const changed = [];
      for (let i = 0; i < dirs.length; i++) {
        const d = this.setBulkheadDoor(row, col, row + dirs[i][0], col + dirs[i][1], isOpen);
        if (d) changed.push(d);
      }
      return changed;
    }

    toggleBulkheadDoor(r1, c1, r2, c2) {
      const door = this.getDoor(r1, c1, r2, c2);
      if (!door) return null;
      door.isOpen = !door.isOpen;
      return door;
    }

    toggleDoorByKey(doorKey) {
      const door = this.bulkheadDoors[doorKey];
      if (!door) return null;
      door.isOpen = !door.isOpen;
      return door;
    }

    setAllBulkheadDoors(isOpen) {
      const keys = Object.keys(this.bulkheadDoors);
      for (let i = 0; i < keys.length; i++) {
        this.bulkheadDoors[keys[i]].isOpen = Boolean(isOpen);
      }
    }

    canWaterFlowBetween(srcCell, dstCell) {
      if (!srcCell || !dstCell || !srcCell.exists || !dstCell.exists) return false;
      const door = this.getDoor(srcCell.row, srcCell.col, dstCell.row, dstCell.col);
      if (!door) return false;
      if (door.isOpen) {
        return srcCell.waterLevel > door.sillThreshold;
      }
      if (!door.watertight || door.overtopThreshold <= 1.0) {
        return srcCell.waterLevel >= door.overtopThreshold;
      }
      return false;
    }

    addCrew(crewConfig = {}) {
      const r = clamp(crewConfig.row !== undefined ? crewConfig.row : 1, 0, this.rows - 1);
      const c = clamp(crewConfig.col !== undefined ? crewConfig.col : 0, 0, this.cols - 1);
      const member = {
        id: crewConfig.id || 'crew_' + (this.crew.length + 1),
        name: crewConfig.name || `船员${this.crew.length + 1}`,
        row: r,
        col: c,
        posRow: r,
        posCol: c,
        targetRow: r,
        targetCol: c,
        path: [],
        role: crewConfig.role || 'damage_control',
        traits: Array.isArray(crewConfig.traits) ? crewConfig.traits.slice() : [],
        hp: crewConfig.hp !== undefined ? crewConfig.hp : 100,
        maxHp: 100,
        moveSpeed: crewConfig.moveSpeed || 2.2,
        repairRate: crewConfig.repairRate || 0.22,
        firefightRate: crewConfig.firefightRate || 0.32,
        pumpBonusRate: crewConfig.pumpBonusRate || 0.24,
        autoDamageControl: crewConfig.autoDamageControl !== undefined ? Boolean(crewConfig.autoDamageControl) : true,
        manualOrder: false
      };
      this.crew.push(member);
      return member;
    }

    assignCrewToCell(crewId, targetRow, targetCol, roleOverride = null) {
      const member = this.crew.find((m) => m.id === crewId);
      const cell = this.getCell(targetRow, targetCol);
      if (!member || !cell || !cell.exists) return false;
      member.targetRow = targetRow;
      member.targetCol = targetCol;
      if (roleOverride) member.role = roleOverride;
      member.manualOrder = true;
      member.path = this.findCrewPathBFS(member.row, member.col, targetRow, targetCol);
      return true;
    }

    findCrewPathBFS(startRow, startCol, goalRow, goalCol) {
      if (startRow === goalRow && startCol === goalCol) return [];
      const visited = new Set([`${startRow},${startCol}`]);
      const queue = [{ r: startRow, c: startCol, path: [] }];
      const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];

      while (queue.length > 0) {
        const cur = queue.shift();
        for (let i = 0; i < dirs.length; i++) {
          const nr = cur.r + dirs[i][0];
          const nc = cur.c + dirs[i][1];
          const key = `${nr},${nc}`;
          const nextCell = this.getCell(nr, nc);
          if (!nextCell || !nextCell.exists || visited.has(key)) continue;
          visited.add(key);
          const nextPath = cur.path.concat([{ row: nr, col: nc }]);
          if (nr === goalRow && nc === goalCol) {
            return nextPath;
          }
          queue.push({ r: nr, c: nc, path: nextPath });
        }
      }
      return [];
    }

    update(dt) {
      const step = safeDt(dt);
      if (step <= 0) return this.getStateSnapshot();

      this.waveTime += step;

      this._stepFloodingBFS(step);
      this._stepFirePropagation(step);
      this._stepCrewActions(step);
      this._stepBilgePumps(step);
      this._stepCompartmentFunctionality(step);
      this._recalculateBuoyancyAndTrim(step);

      return this.getStateSnapshot();
    }

    _getCellSubmergence(cell) {
      const centerCol = (this.cols - 1) * 0.5;
      const colOffset = cell.col - centerCol;
      const tiltRowShift = Math.sin(this.trimAngle) * colOffset * 0.65;
      const localWaterline = this.waterlineRow - this.sinkDepthOffset - tiltRowShift;
      const depthBelowWaterline = (cell.row + 1.0) - localWaterline;
      return clamp(depthBelowWaterline, 0, 1.6);
    }

    _stepFloodingBFS(dt) {
      let totalInflux = 0;

      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const cell = this.grid[r][c];
          if (!cell.exists || cell.breach <= 0) continue;
          const submergence = this._getCellSubmergence(cell);
          if (submergence > 0) {
            const headPressure = 0.65 + 0.55 * submergence;
            const influx = cell.breach * this.influxRatePerBreach * headPressure * dt;
            const prev = cell.waterLevel;
            cell.waterLevel = clamp(cell.waterLevel + influx, 0, 1);
            totalInflux += (cell.waterLevel - prev);
          }
        }
      }

      const deltaWater = Array.from({ length: this.rows }, () => new Array(this.cols).fill(0));
      const bfsQueue = [];
      const visited = new Set();
      const flowEdges = [];

      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const cell = this.grid[r][c];
          if (cell.exists && cell.waterLevel > 0.0005) {
            const k = `${r},${c}`;
            visited.add(k);
            bfsQueue.push(cell);
          }
        }
      }

      const tiltBias = clamp(Math.sin(this.trimAngle) * 0.35, -0.25, 0.25);

      while (bfsQueue.length > 0) {
        const src = bfsQueue.shift();
        const r = src.row;
        const c = src.col;

        const neighbors = [
          { nr: r + 1, nc: c, dir: 'DOWN' },
          { nr: r, nc: c + 1, dir: 'RIGHT' },
          { nr: r, nc: c - 1, dir: 'LEFT' },
          { nr: r - 1, nc: c, dir: 'UP' }
        ];

        for (let i = 0; i < neighbors.length; i++) {
          const { nr, nc, dir } = neighbors[i];
          const dst = this.getCell(nr, nc);
          if (!dst || !dst.exists) continue;
          if (!this.canWaterFlowBetween(src, dst)) continue;

          const dstKey = `${nr},${nc}`;
          if (!visited.has(dstKey)) {
            visited.add(dstKey);
            bfsQueue.push(dst);
          }

          let flow = 0;
          if (dir === 'DOWN') {
            const capacity = 1.0 - dst.waterLevel;
            if (src.waterLevel > 0.001 && capacity > 0.001) {
              flow = Math.min(
                src.waterLevel * 0.65,
                capacity * 0.65,
                src.waterLevel * this.gravityFlowCoeff * dt
              );
            }
          } else if (dir === 'RIGHT' || dir === 'LEFT') {
            const effectiveSrcHead = src.waterLevel + (dir === 'RIGHT' ? tiltBias : -tiltBias);
            const effectiveDstHead = dst.waterLevel;
            const headDiff = effectiveSrcHead - effectiveDstHead;
            if (headDiff > 0.002 && src.waterLevel > 0.002 && dst.waterLevel < 1.0) {
              flow = Math.min(
                src.waterLevel * 0.35,
                (1.0 - dst.waterLevel) * 0.45,
                headDiff * 0.5,
                headDiff * this.lateralFlowCoeff * dt
              );
            }
          } else if (dir === 'UP') {
            if (src.waterLevel > 0.96 && dst.waterLevel < src.waterLevel - 0.5) {
              const excess = src.waterLevel - 0.96;
              flow = Math.min(
                excess * 0.8,
                1.0 - dst.waterLevel,
                excess * this.upwardOverflowCoeff * dt * 4.0
              );
            }
          }

          if (flow > 0.00001) {
            deltaWater[r][c] -= flow;
            deltaWater[nr][nc] += flow;
            flowEdges.push({ from: src.id, to: dst.id, dir, amount: flow });
          }
        }
      }

      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const cell = this.grid[r][c];
          if (!cell.exists) continue;
          cell.waterLevel = clamp(cell.waterLevel + deltaWater[r][c], 0, 1);
        }
      }

      this.lastFloodBFS.visitedCount = visited.size;
      this.lastFloodBFS.visitedCells = Array.from(visited);
      this.lastFloodBFS.flowEdges = flowEdges;
      this.lastFloodBFS.totalInfluxThisStep = totalInflux;
    }

    _stepFirePropagation(dt) {
      const fireDelta = Array.from({ length: this.rows }, () => new Array(this.cols).fill(0));
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const cell = this.grid[r][c];
          if (!cell.exists || cell.fire <= 0) continue;

          if (cell.waterLevel > 0.35) {
            fireDelta[r][c] -= 0.65 * dt;
            continue;
          }

          cell.hp = clamp(cell.hp - cell.fire * 3.8 * dt, 0, cell.maxHp);
          fireDelta[r][c] += 0.03 * dt;

          if (cell.fire > 0.4) {
            const dirs = [
              { dr: 0, dc: 1, mult: 0.10, minFire: 0.4 },
              { dr: 0, dc: -1, mult: 0.10, minFire: 0.4 },
              { dr: -1, dc: 0, mult: 0.13, minFire: 0.4 },
              { dr: 1, dc: 0, mult: 0.03, minFire: 0.75 }
            ];
            for (let i = 0; i < dirs.length; i++) {
              if (cell.fire < dirs[i].minFire) continue;
              const dst = this.getCell(r + dirs[i].dr, c + dirs[i].dc);
              if (!dst || !dst.exists || dst.waterLevel > 0.25) continue;
              const door = this.getDoor(r, c, dst.row, dst.col);
              if (door && door.isOpen) {
                fireDelta[dst.row][dst.col] += cell.fire * dirs[i].mult * dt;
              }
            }
          }
        }
      }

      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const cell = this.grid[r][c];
          if (cell.exists) {
            cell.fire = clamp(cell.fire + fireDelta[r][c], 0, 1);
          }
        }
      }
    }

    _stepCrewActions(dt) {
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          this.grid[r][c].crewAssignedCount = 0;
        }
      }

      for (let i = 0; i < this.crew.length; i++) {
        const m = this.crew[i];
        if (m.hp <= 0) continue;

        const curCell = this.getCell(m.row, m.col);
        const curBusy = curCell && (curCell.breach > 0 || curCell.fire > 0 || (curCell.type === 'pump' && this.totalWaterMass > 0.1));
        if (m.autoDamageControl && !m.manualOrder && !curBusy && m.path.length === 0) {
          const emergency = this._findHighestPriorityEmergency();
          if (emergency && (emergency.row !== m.row || emergency.col !== m.col)) {
            m.targetRow = emergency.row;
            m.targetCol = emergency.col;
            m.path = this.findCrewPathBFS(m.row, m.col, emergency.row, emergency.col);
          }
        }

        if (m.path && m.path.length > 0) {
          const nextStep = m.path[0];
          const door = this.getDoor(m.row, m.col, nextStep.row, nextStep.col);
          const doorMult = (door && !door.isOpen) ? door.crewClosedSpeedMult : 1.0;
          const effectiveSpeed = m.moveSpeed * doorMult;

          const dRow = nextStep.row - m.posRow;
          const dCol = nextStep.col - m.posCol;
          const dist = Math.hypot(dRow, dCol);
          const travel = effectiveSpeed * dt;

          if (dist <= travel || dist < 0.001) {
            m.posRow = nextStep.row;
            m.posCol = nextStep.col;
            m.row = nextStep.row;
            m.col = nextStep.col;
            m.path.shift();
          } else {
            m.posRow += (dRow / dist) * travel;
            m.posCol += (dCol / dist) * travel;
          }
          continue;
        }

        const workCell = this.getCell(m.row, m.col);
        if (!workCell || !workCell.exists) continue;
        workCell.crewAssignedCount += 1;

        if (workCell.fire > 0) {
          workCell.fire = clamp(workCell.fire - m.firefightRate * dt, 0, 1);
        } else if (workCell.breach > 0) {
          workCell.breach = clamp(workCell.breach - m.repairRate * dt, 0, 1);
          workCell.hp = clamp(workCell.hp + m.repairRate * 25 * dt, 0, workCell.maxHp);
        } else if (workCell.hp < workCell.maxHp && m.role === 'damage_control') {
          workCell.hp = clamp(workCell.hp + m.repairRate * 18 * dt, 0, workCell.maxHp);
        }

        if (m.manualOrder && workCell.fire === 0 && workCell.breach === 0 &&
            workCell.type !== 'pump' && workCell.type !== 'cannon' && workCell.type !== 'engine') {
          m.manualOrder = false;
        }
      }
    }

    _findHighestPriorityEmergency() {
      let bestCell = null;
      let bestScore = 0;
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const cell = this.grid[r][c];
          if (!cell.exists) continue;
          let score = cell.breach * 120 + cell.fire * 100;
          if (cell.type === 'pump' && this.getTotalWaterLevel() > 0.15) {
            score += 45;
          }
          if (score > bestScore) {
            bestScore = score;
            bestCell = cell;
          }
        }
      }
      return bestCell;
    }

    _stepBilgePumps(dt) {
      let totalPumped = 0;

      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const pumpCell = this.grid[r][c];
          if (!pumpCell.exists || pumpCell.type !== 'pump') continue;
          if (pumpCell.hp <= 15 || pumpCell.fire >= 0.75) continue;

          let crewBonus = 0;
          for (let i = 0; i < this.crew.length; i++) {
            const m = this.crew[i];
            if (m.hp > 0 && m.row === r && m.col === c && m.path.length === 0) {
              crewBonus += m.pumpBonusRate;
            }
          }

          let pumpBudget = (pumpCell.basePumpRate + crewBonus) * dt;
          if (pumpBudget <= 0) continue;

          const reachableWetCells = this._getPumpReachableWetCells(pumpCell);
          reachableWetCells.sort((a, b) => (b.row - a.row) || (b.waterLevel - a.waterLevel));

          for (let k = 0; k < reachableWetCells.length && pumpBudget > 0; k++) {
            const target = reachableWetCells[k];
            const drained = Math.min(target.waterLevel, pumpBudget);
            target.waterLevel = clamp(target.waterLevel - drained, 0, 1);
            pumpBudget -= drained;
            totalPumped += drained;
          }
        }
      }

      this.lastFloodBFS.totalPumpedThisStep = totalPumped;
    }

    _getPumpReachableWetCells(pumpCell) {
      const result = [];
      const visited = new Set([`${pumpCell.row},${pumpCell.col}`]);
      const queue = [pumpCell];
      const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];

      while (queue.length > 0) {
        const cur = queue.shift();
        if (cur.waterLevel > 0.0001) {
          result.push(cur);
        }
        for (let i = 0; i < dirs.length; i++) {
          const nxt = this.getCell(cur.row + dirs[i][0], cur.col + dirs[i][1]);
          if (!nxt || !nxt.exists) continue;
          const k = `${nxt.row},${nxt.col}`;
          if (visited.has(k)) continue;
          const door = this.getDoor(cur.row, cur.col, nxt.row, nxt.col);
          if (door && door.isOpen) {
            visited.add(k);
            queue.push(nxt);
          }
        }
      }
      return result;
    }

    _stepCompartmentFunctionality(dt) {
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const cell = this.grid[r][c];
          if (!cell.exists) {
            cell.functional = false;
            continue;
          }
          if (cell.cannonJammedTimer > 0) {
            cell.cannonJammedTimer = Math.max(0, cell.cannonJammedTimer - dt);
          }
          const floodedOut = cell.waterLevel >= 0.75;
          const burningOut = cell.fire >= 0.70;
          const brokenOut = cell.hp <= 25;
          const jammed = cell.type === 'cannon' && cell.cannonJammedTimer > 0;
          cell.functional = !(floodedOut || burningOut || brokenOut || jammed);
        }
      }
    }

    _recalculateBuoyancyAndTrim(dt) {
      let maxDisp = 0;
      let dryMass = 0;
      let waterMass = 0;

      let weightedMassX = 0;
      let weightedMassY = 0;
      let totalMass = 0;

      let weightedBuoyX = 0;
      let weightedBuoyY = 0;
      let totalEffectiveBuoy = 0;

      const centerCol = (this.cols - 1) * 0.5;
      const centerRow = (this.rows - 1) * 0.5;

      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const cell = this.grid[r][c];
          if (!cell.exists) continue;

          const cDry = Math.max(0.5, cell.baseMass + cell.cargoMass);
          const cWater = cell.waterLevel * this.waterCellMass;
          const cMass = cDry + cWater;

          // 真实船舶静力学：水下底舱(row>=2)与水线主甲板(row=1)提供水密排水浮力，上层建筑(row=0)仅占极小储备浮力但计入自重
          const hullDispFactor = r >= 2 ? 1.0 : (r === 1 ? 0.55 : 0.05);
          dryMass += cDry;
          waterMass += cWater;
          maxDisp += cell.displacement * hullDispFactor;

          const relX = c - centerCol;
          const yUp = centerRow - r;

          weightedMassX += cMass * relX;
          weightedMassY += cMass * yUp;
          totalMass += cMass;

          const depthWeight = r >= 2 ? 1.0 : (r === 1 ? 0.65 : 0.2);
          const airFraction = clamp(1.0 - cell.waterLevel * 0.85, 0.05, 1.0);
          const cellBuoy = cell.displacement * depthWeight * airFraction;

          weightedBuoyX += cellBuoy * relX;
          weightedBuoyY += cellBuoy * yUp;
          totalEffectiveBuoy += cellBuoy;
        }
      }

      this.maxBuoyancyCapacity = maxDisp;
      this.totalDryMass = dryMass;
      this.totalWaterMass = waterMass;
      this.buoyancy = maxDisp - dryMass - waterMass;
      this.buoyancyRatio = maxDisp > 0 ? clamp(this.buoyancy / maxDisp, -1, 1) : 0;

      const loadRatio = maxDisp > 0 ? (dryMass + waterMass) / maxDisp : 1;
      this.sinkDepthOffset = clamp((loadRatio - 0.35) * 1.4, -0.2, 2.5);
      this.isSinking = this.buoyancy <= 0;

      const cogX = totalMass > 0 ? weightedMassX / totalMass : 0;
      const cogY = totalMass > 0 ? weightedMassY / totalMass : 0;
      const cobX = totalEffectiveBuoy > 0 ? weightedBuoyX / totalEffectiveBuoy : 0;
      const cobY = totalEffectiveBuoy > 0 ? weightedBuoyY / totalEffectiveBuoy : -0.5;

      const horizontalMoment = cogX - cobX;
      const verticalTopHeavy = Math.max(0, cogY - (cobY + 0.32));
      const metacentricStiffness = Math.max(0.18, 1.35 - verticalTopHeavy * 1.25);

      const waveTorque = Math.sin(this.waveTime * 2.1) * this.waveAmplitude * (1 + verticalTopHeavy * 4.5);
      const topHeavyInstabilityBias = verticalTopHeavy > 0.15
        ? (horizontalMoment >= 0 ? 1 : -1) * verticalTopHeavy * 0.38
        : 0;

      const targetTrim = clamp(
        (horizontalMoment * 0.32 + topHeavyInstabilityBias) / metacentricStiffness + waveTorque,
        -Math.PI * 0.48,
        Math.PI * 0.48
      );

      if (dt <= 0) {
        this.trimAngle = targetTrim;
        this.angularVelocity = 0;
      } else {
        const springK = 7.5 * metacentricStiffness;
        const damping = 3.6;
        const angularAcc = (targetTrim - this.trimAngle) * springK - this.angularVelocity * damping;
        this.angularVelocity = clamp(this.angularVelocity + angularAcc * dt, -4.0, 4.0);
        this.trimAngle = clamp(this.trimAngle + this.angularVelocity * dt, -Math.PI * 0.5, Math.PI * 0.5);
      }

      this.trimAngleDeg = this.trimAngle * (180 / Math.PI);
      this.isCapsized = Math.abs(this.trimAngleDeg) >= 72;
    }

    inflictCellDamage(row, col, { hpDamage = 20, breachAdd = 0, fireAdd = 0, jamDuration = 0 } = {}) {
      const cell = this.getCell(row, col);
      if (!cell || !cell.exists) return null;
      cell.hp = clamp(cell.hp - Math.max(0, hpDamage), 0, cell.maxHp);
      cell.breach = clamp(cell.breach + Math.max(0, breachAdd), 0, 1);
      cell.fire = clamp(cell.fire + Math.max(0, fireAdd), 0, 1);
      if (jamDuration > 0 && cell.type === 'cannon') {
        cell.cannonJammedTimer = Math.max(cell.cannonJammedTimer, jamDuration);
      }
      this._stepCompartmentFunctionality(0);
      return cell;
    }

    getTotalWaterLevel() {
      let sum = 0;
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          if (this.grid[r][c].exists) sum += this.grid[r][c].waterLevel;
        }
      }
      return sum;
    }

    getCellsByPartTag(partTag) {
      const list = [];
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const cell = this.grid[r][c];
          if (cell.exists && cell.partTag === partTag) list.push(cell);
        }
      }
      return list;
    }

    getPropulsionRatio() {
      const engines = this.getCellsByPartTag(NAVAL_TARGET_PARTS.ENGINE_SAIL);
      if (engines.length === 0) return this.isSinking ? 0 : 1;
      let active = 0;
      for (let i = 0; i < engines.length; i++) {
        if (engines[i].functional) {
          active += (engines[i].hp / engines[i].maxHp) * (1 - engines[i].waterLevel * 0.7);
        }
      }
      return clamp(active / engines.length, 0, 1);
    }

    areCannonsOperational() {
      const cannons = this.getCellsByPartTag(NAVAL_TARGET_PARTS.CANNON_BAY);
      return cannons.some((c) => c.functional);
    }

    getStateSnapshot() {
      return {
        id: this.id,
        name: this.name,
        rows: this.rows,
        cols: this.cols,
        buoyancy: this.buoyancy,
        buoyancyRatio: this.buoyancyRatio,
        totalDryMass: this.totalDryMass,
        totalWaterMass: this.totalWaterMass,
        trimAngle: this.trimAngle,
        trimAngleDeg: this.trimAngleDeg,
        sinkDepthOffset: this.sinkDepthOffset,
        isSinking: this.isSinking,
        isCapsized: this.isCapsized,
        propulsionRatio: this.getPropulsionRatio(),
        lastFloodBFS: this.lastFloodBFS
      };
    }
  }

  // ===========================================================================
  // 2. DiveController：四预算潜水模拟 + 锚绳张力约束与紧急绞盘
  // ===========================================================================

  class DiveController {
    constructor(options = {}) {
      this.shipX = Number.isFinite(options.shipX) ? options.shipX : 0;
      this.shipY = 0;
      this.shipDriftSpeed = options.shipDriftSpeed !== undefined ? options.shipDriftSpeed : 0.45;

      this.x = Number.isFinite(options.startX) ? options.startX : this.shipX;
      this.y = Number.isFinite(options.startY) ? Math.max(0, options.startY) : 2.0;
      this.vx = 0;
      this.vy = 0;
      this.baseSwimSpeed = options.baseSwimSpeed || 6.5;
      this.sprintSpeedMult = options.sprintSpeedMult || 1.65;
      this.baseMaxAscentSpeed = options.baseMaxAscentSpeed || 7.2;
      this.hp = options.hp !== undefined ? options.hp : 100;
      this.maxHp = options.maxHp || 100;

      this.input = { moveX: 0, moveY: 0, sprint: false, lampOn: false };
      this.isPanicked = Boolean(options.isPanicked);
      this.state = 'DIVING';

      this.maxAir = (options.baseAir || 60) * (options.gearAirMult || 1.0) * (options.gillMutationMult || 1.0);
      this.air = options.initialAir !== undefined ? clamp(options.initialAir, 0, this.maxAir) : this.maxAir;
      this.baseAirDrainPerSec = options.baseAirDrainPerSec || 1.0;
      this.lastAirDrainRate = 0;

      this.decompression = 0;
      this.decompressionThresholdDepth = 70;
      this.safeAscentSpeedDeep = options.safeAscentSpeedDeep || 3.2;
      this.screenShake = 0;
      this.isDecompressionWarn = false;

      this.noise = 0;
      this.noiseRings = [];
      this._swimNoiseCooldown = 0;

      this.maxBackpackSlots = options.maxBackpackSlots || 8;
      this.usedBackpackSlots = 0;
      this.maxWeightCapacity = options.maxWeightCapacity || 45;
      this.cargoWeight = 0;
      this.inventory = [];
      this.settlementSummary = null;

      this.anchorLength = options.anchorLength || 150;
      this.anchorMaxOverstretch = options.anchorMaxOverstretch || 35;
      this.anchorDistance = Math.hypot(this.x - this.shipX, this.y - this.shipY);
      this.anchorTension = 0;
      this.anchorSonarWarn = false;
      this.isWinchPulling = false;

      this.harpoons = [];
      this.salvageNodes = Array.isArray(options.salvageNodes) ? options.salvageNodes.slice() : [];
      this.predators = Array.isArray(options.predators) ? options.predators.slice() : this._createDefaultPredators();
      this.activeCutTask = null;
    }

    _createDefaultPredators() {
      return [
        {
          id: 'pred_shark_1',
          species: 'mutant_shark',
          name: '暮光变异鲨',
          x: this.shipX + 55,
          y: 115,
          vx: -1.5,
          vy: 0,
          patrolSpeed: 2.0,
          chaseSpeed: 6.2,
          hearingSensitivity: 18,
          aggroRadius: 14,
          attackDamage: 16,
          attackCooldown: 0,
          state: 'PATROL',
          targetX: 0,
          targetY: 115
        },
        {
          id: 'pred_angler_1',
          species: 'abyss_angler',
          name: '深渊巨鮟鱇',
          x: this.shipX - 45,
          y: 255,
          vx: 0.8,
          vy: 0,
          patrolSpeed: 1.3,
          chaseSpeed: 5.4,
          hearingSensitivity: 14,
          aggroRadius: 16,
          attackDamage: 24,
          attackCooldown: 0,
          state: 'PATROL',
          targetX: 0,
          targetY: 255
        }
      ];
    }

    setInput(inputState = {}) {
      if (inputState.moveX !== undefined) this.input.moveX = clamp(inputState.moveX, -1, 1);
      if (inputState.moveY !== undefined) this.input.moveY = clamp(inputState.moveY, -1, 1);
      if (inputState.sprint !== undefined) this.input.sprint = Boolean(inputState.sprint);
      if (inputState.lampOn !== undefined) this.input.lampOn = Boolean(inputState.lampOn);
    }

    computeAirConsumptionMultiplier(depthMeters = this.y, isSprinting = false, isPanicked = this.isPanicked) {
      const d = Math.max(0, depthMeters);
      const depthMult = 1.0 + 0.15 * (d / 60.0);
      const sprintMult = isSprinting ? 2.0 : 1.0;
      const panicMult = isPanicked ? 1.5 : 1.0;
      return depthMult * sprintMult * panicMult;
    }

    getMaxAscentSpeed() {
      const weightRatio = clamp(this.cargoWeight / Math.max(1, this.maxWeightCapacity), 0, 1.35);
      const penaltyFactor = clamp(1.0 - weightRatio * 0.65, 0.25, 1.0);
      return this.baseMaxAscentSpeed * penaltyFactor;
    }

    emitNoiseRing(strength = 45, source = 'swim', customMaxRadius = null) {
      const s = clamp(strength, 1, 150);
      const maxRadius = customMaxRadius || (24 + s * 1.15);
      const ring = {
        id: 'ring_' + Math.random().toString(36).slice(2, 8),
        x: this.x,
        y: this.y,
        radius: 1.5,
        maxRadius,
        strength: s,
        currentStrength: s,
        expandSpeed: 38 + s * 0.25,
        source,
        age: 0
      };
      this.noiseRings.push(ring);
      this.noise = clamp(this.noise + s * 0.45, 0, 100);
      return ring;
    }

    fireHarpoon(angleRad = 0) {
      if (this.state !== 'DIVING') return null;
      const safeAngle = Number.isFinite(angleRad) ? angleRad : 0;
      const speed = 22.0;
      const proj = {
        x: this.x,
        y: this.y,
        vx: Math.cos(safeAngle) * speed,
        vy: Math.sin(safeAngle) * speed,
        ttl: 1.4,
        damage: 35,
        active: true
      };
      this.harpoons.push(proj);
      this.emitNoiseRing(68, 'harpoon', 95);
      return proj;
    }

    startCuttingSalvage(nodeConfig = {}) {
      if (this.state !== 'DIVING') return null;
      const tierInfo = SALVAGE_TIERS[nodeConfig.tier] || SALVAGE_TIERS.INTACT;
      this.activeCutTask = {
        id: nodeConfig.id || 'salvage_' + Date.now(),
        name: nodeConfig.name || `旧世${tierInfo.label}`,
        tier: tierInfo.tier,
        weight: nodeConfig.weight !== undefined ? nodeConfig.weight : tierInfo.defaultWeight,
        slots: nodeConfig.slots !== undefined ? nodeConfig.slots : tierInfo.slots,
        value: nodeConfig.value !== undefined ? nodeConfig.value : tierInfo.baseValue,
        polluted: Boolean(nodeConfig.polluted),
        progress: 0,
        duration: nodeConfig.cutDuration !== undefined ? nodeConfig.cutDuration : tierInfo.cutDuration,
        noiseStrength: tierInfo.cutNoiseStrength,
        pulseAccum: 0
      };
      this.emitNoiseRing(tierInfo.cutNoiseStrength, 'cutting_' + tierInfo.tier);
      return this.activeCutTask;
    }

    addCargoItem(itemSpec = {}) {
      const tierInfo = SALVAGE_TIERS[itemSpec.tier] || SALVAGE_TIERS.SCRAP;
      const slots = itemSpec.slots !== undefined ? itemSpec.slots : tierInfo.slots;
      const weight = itemSpec.weight !== undefined ? itemSpec.weight : tierInfo.defaultWeight;

      if (this.usedBackpackSlots + slots > this.maxBackpackSlots) {
        return { ok: false, reason: 'BACKPACK_SLOTS_FULL' };
      }

      const item = {
        id: itemSpec.id || 'loot_' + (this.inventory.length + 1),
        name: itemSpec.name || tierInfo.label,
        tier: tierInfo.tier,
        slots,
        weight: Math.max(0.1, weight),
        value: itemSpec.value !== undefined ? itemSpec.value : tierInfo.baseValue,
        canResearchBlueprint: Boolean(tierInfo.canResearchBlueprint),
        polluted: Boolean(itemSpec.polluted)
      };

      this.inventory.push(item);
      this.usedBackpackSlots += item.slots;
      this.cargoWeight += item.weight;
      return { ok: true, item };
    }

    static computeRetainedItemLimit(airRatio, totalItemCount) {
      const r = clamp(airRatio, 0, 1);
      if (r > 0.30) return totalItemCount;
      if (r >= 0.10) return Math.min(3, totalItemCount);
      return Math.min(1, totalItemCount);
    }

    settleSurfacing(forcedEmergency = false) {
      const airRatio = this.maxAir > 0 ? clamp(this.air / this.maxAir, 0, 1) : 0;
      const effectiveRatio = forcedEmergency ? 0 : airRatio;
      const keepLimit = DiveController.computeRetainedItemLimit(effectiveRatio, this.inventory.length);

      const keptItems = this.inventory.slice(0, keepLimit);
      const lostItems = this.inventory.slice(keepLimit);

      this.inventory = keptItems;
      this.usedBackpackSlots = keptItems.reduce((acc, it) => acc + it.slots, 0);
      this.cargoWeight = keptItems.reduce((acc, it) => acc + it.weight, 0);
      this.y = 0;
      this.vy = 0;
      this.state = 'SURFACED';

      this.settlementSummary = {
        emergency: forcedEmergency || airRatio <= 0,
        remainingAirRatio: effectiveRatio,
        keepLimit,
        keptItems,
        lostItems
      };
      return this.settlementSummary;
    }

    update(dt) {
      const step = safeDt(dt);
      if (step <= 0 || this.state === 'SURFACED') return this.getStateSnapshot();

      this.shipX += this.shipDriftSpeed * step;

      if (this.state === 'EMERGENCY_SURFACING') {
        const emergencyAscentSpeed = 14.0;
        this.y = Math.max(0, this.y - emergencyAscentSpeed * step);
        this.x = lerp(this.x, this.shipX, clamp(step * 2.5, 0, 1));
        if (this.y <= 0.2) {
          this.settleSurfacing(true);
        }
        return this.getStateSnapshot();
      }

      const dirLen = Math.hypot(this.input.moveX, this.input.moveY);
      const normX = dirLen > 1 ? this.input.moveX / dirLen : this.input.moveX;
      const normY = dirLen > 1 ? this.input.moveY / dirLen : this.input.moveY;
      const isMoving = Math.hypot(normX, normY) > 0.05;
      const isSprinting = Boolean(this.input.sprint && isMoving);

      const targetSpeed = this.baseSwimSpeed * (isSprinting ? this.sprintSpeedMult : 1.0);
      let desiredVx = normX * targetSpeed;
      let desiredVy = normY * targetSpeed;

      const maxAscent = this.getMaxAscentSpeed();
      if (desiredVy < -maxAscent) {
        desiredVy = -maxAscent;
      }

      this.vx = lerp(this.vx, desiredVx, clamp(step * 10, 0, 1));
      this.vy = lerp(this.vy, desiredVy, clamp(step * 10, 0, 1));
      if (!isSprinting && this.vy < -maxAscent && !this.isWinchPulling) {
        this.vy = -maxAscent;
      }

      this._stepAnchorConstraint(step);

      this.x += this.vx * step;
      this.y = Math.max(0, this.y + this.vy * step);

      const airMult = this.computeAirConsumptionMultiplier(this.y, isSprinting, this.isPanicked);
      this.lastAirDrainRate = this.baseAirDrainPerSec * airMult;
      this.air = Math.max(0, this.air - this.lastAirDrainRate * step);

      if (this.air <= 0) {
        this.state = 'EMERGENCY_SURFACING';
        if (this.y <= 3.0) {
          this.settleSurfacing(true);
          return this.getStateSnapshot();
        }
      }

      const upwardSpeed = Math.max(0, -this.vy);
      if (this.y > this.decompressionThresholdDepth && upwardSpeed > this.safeAscentSpeedDeep) {
        const excessSpeed = upwardSpeed - this.safeAscentSpeedDeep;
        const depthFactor = 1.0 + (this.y - this.decompressionThresholdDepth) / 140.0;
        this.decompression = clamp(this.decompression + excessSpeed * 11.5 * depthFactor * step, 0, 100);
      } else {
        // 悬停或慢速上浮安全消退减压应力（60秒总气量节奏下 3秒悬停可消退约66%应力）
        const decayRate = upwardSpeed <= this.safeAscentSpeedDeep * 0.5 ? 22.5 : 12.0;
        this.decompression = clamp(this.decompression - decayRate * step, 0, 100);
      }

      this.isDecompressionWarn = this.decompression >= 40;
      if (this.decompression >= 55) {
        this.screenShake = clamp((this.decompression - 40) / 60, 0.15, 1.0);
        const bendsDamage = ((this.decompression - 50) / 50) * 9.5 * step;
        this.hp = clamp(this.hp - bendsDamage, 1, this.maxHp);
      } else {
        this.screenShake = lerp(this.screenShake, 0, clamp(step * 6, 0, 1));
      }

      this._stepNoiseAndCutting(step, isSprinting);
      this._stepHarpoonsAndPredators(step);

      return this.getStateSnapshot();
    }

    _stepAnchorConstraint(dt) {
      const dx = this.x - this.shipX;
      const dy = this.y - this.shipY;
      const dist = Math.hypot(dx, dy);
      this.anchorDistance = dist;

      if (this.isWinchPulling) {
        if (dist <= this.anchorLength * 0.82 || dist < 1.0) {
          this.isWinchPulling = false;
        } else {
          const pullSpeed = 12.5;
          this.vx = (-dx / dist) * pullSpeed;
          this.vy = (-dy / dist) * pullSpeed;
        }
      }

      if (dist <= this.anchorLength) {
        this.anchorTension = clamp((dist / Math.max(1, this.anchorLength)) * 0.35, 0, 0.35);
        this.anchorSonarWarn = false;
      } else {
        const over = dist - this.anchorLength;
        this.anchorTension = clamp(0.35 + 0.65 * (over / Math.max(1, this.anchorMaxOverstretch)), 0.35, 1.0);
        this.anchorSonarWarn = true;

        const nx = dx / dist;
        const ny = dy / dist;
        const outwardVel = this.vx * nx + this.vy * ny;
        if (outwardVel > 0 && !this.isWinchPulling) {
          const resist = outwardVel * clamp((this.anchorTension - 0.35) * 1.4, 0, 0.95);
          this.vx -= nx * resist;
          this.vy -= ny * resist;
        }

        if (this.anchorTension >= 1.0 && !this.isWinchPulling) {
          this.isWinchPulling = true;
          const pullSpeed = 12.5;
          this.vx = -nx * pullSpeed;
          this.vy = -ny * pullSpeed;
        }
      }
    }

    _stepNoiseAndCutting(dt, isSprinting) {
      this.noise = clamp(this.noise - 14.0 * dt, 0, 100);

      const speed = Math.hypot(this.vx, this.vy);
      if (isSprinting || speed > this.baseSwimSpeed * 1.2) {
        this._swimNoiseCooldown -= dt;
        if (this._swimNoiseCooldown <= 0) {
          this.emitNoiseRing(42, 'high_speed_swim', 68);
          this._swimNoiseCooldown = 0.45;
        }
      } else {
        this._swimNoiseCooldown = Math.max(0, this._swimNoiseCooldown - dt);
      }

      const zone = getDepthZone(this.y);
      if (this.input.lampOn && zone.requiresLamp) {
        this.noise = clamp(this.noise + 6.0 * dt, 0, 100);
      }

      if (this.activeCutTask) {
        const task = this.activeCutTask;
        task.progress += dt;
        task.pulseAccum += dt;
        if (task.pulseAccum >= 0.55) {
          task.pulseAccum = 0;
          this.emitNoiseRing(task.noiseStrength, 'cutting_' + task.tier);
        }
        if (task.progress >= task.duration) {
          this.addCargoItem({
            id: task.id,
            name: task.name,
            tier: task.tier,
            weight: task.weight,
            slots: task.slots,
            value: task.value,
            polluted: task.polluted
          });
          this.activeCutTask = null;
        }
      }

      for (let i = this.noiseRings.length - 1; i >= 0; i--) {
        const ring = this.noiseRings[i];
        ring.age += dt;
        ring.radius += ring.expandSpeed * dt;
        const lifeRatio = clamp(1.0 - ring.radius / ring.maxRadius, 0, 1);
        ring.currentStrength = ring.strength * lifeRatio;

        for (let p = 0; p < this.predators.length; p++) {
          const pred = this.predators[p];
          const d = Math.hypot(pred.x - ring.x, pred.y - ring.y);
          if (d <= ring.radius && ring.currentStrength >= (pred.hearingSensitivity || 12)) {
            pred.state = 'ALERT_CHASE';
            pred.targetX = this.x;
            pred.targetY = this.y;
          }
        }

        if (ring.radius >= ring.maxRadius) {
          this.noiseRings.splice(i, 1);
        }
      }
    }

    _stepHarpoonsAndPredators(dt) {
      for (let i = this.harpoons.length - 1; i >= 0; i--) {
        const h = this.harpoons[i];
        h.ttl -= dt;
        h.x += h.vx * dt;
        h.y += h.vy * dt;
        for (let p = 0; p < this.predators.length; p++) {
          const pred = this.predators[p];
          if (Math.hypot(pred.x - h.x, pred.y - h.y) <= 4.5) {
            pred.hp = (pred.hp !== undefined ? pred.hp : 80) - h.damage;
            pred.x += (h.vx > 0 ? 1 : -1) * 6;
            h.active = false;
            break;
          }
        }
        if (!h.active || h.ttl <= 0) {
          this.harpoons.splice(i, 1);
        }
      }

      let nearbyThreat = false;
      for (let i = 0; i < this.predators.length; i++) {
        const pred = this.predators[i];
        if (pred.hp !== undefined && pred.hp <= 0) continue;
        if (pred.attackCooldown > 0) pred.attackCooldown = Math.max(0, pred.attackCooldown - dt);

        const distToDiver = Math.hypot(this.x - pred.x, this.y - pred.y);
        if (distToDiver <= (pred.aggroRadius || 15)) {
          pred.state = 'ALERT_CHASE';
        }

        if (pred.state === 'ALERT_CHASE') {
          pred.targetX = this.x;
          pred.targetY = this.y;
          const dx = pred.targetX - pred.x;
          const dy = pred.targetY - pred.y;
          const d = Math.hypot(dx, dy);
          if (d > 0.5) {
            pred.vx = (dx / d) * pred.chaseSpeed;
            pred.vy = (dy / d) * pred.chaseSpeed;
          }
          if (distToDiver <= 28) nearbyThreat = true;
          if (distToDiver <= 2.4 && pred.attackCooldown <= 0) {
            this.hp = clamp(this.hp - (pred.attackDamage || 15), 0, this.maxHp);
            this.isPanicked = true;
            pred.attackCooldown = 1.8;
          }
          if (distToDiver > 130 && this.noise < 10) {
            pred.state = 'PATROL';
          }
        } else {
          pred.x += pred.vx * dt;
          if (Math.abs(pred.x - this.shipX) > 120) {
            pred.vx = -pred.vx;
          }
          pred.vy = 0;
        }

        if (pred.state === 'ALERT_CHASE') {
          pred.x += pred.vx * dt;
          pred.y = Math.max(8, pred.y + pred.vy * dt);
        }
      }

      if (nearbyThreat) {
        this.isPanicked = true;
      }
    }

    getStateSnapshot() {
      return {
        state: this.state,
        x: this.x,
        y: this.y,
        depth: this.y,
        zone: getDepthZone(this.y).id,
        shipX: this.shipX,
        air: this.air,
        maxAir: this.maxAir,
        airRatio: this.maxAir > 0 ? this.air / this.maxAir : 0,
        decompression: this.decompression,
        isDecompressionWarn: this.isDecompressionWarn,
        screenShake: this.screenShake,
        noise: this.noise,
        noiseRingCount: this.noiseRings.length,
        cargoWeight: this.cargoWeight,
        usedBackpackSlots: this.usedBackpackSlots,
        maxAscentSpeed: this.getMaxAscentSpeed(),
        anchorLength: this.anchorLength,
        anchorDistance: this.anchorDistance,
        anchorTension: this.anchorTension,
        anchorSonarWarn: this.anchorSonarWarn,
        isWinchPulling: this.isWinchPulling,
        hp: this.hp,
        isPanicked: this.isPanicked,
        settlementSummary: this.settlementSummary
      };
    }
  }

  // ===========================================================================
  // 3A. GrappleHook：物理钩索捞物状态机
  // ===========================================================================

  class GrappleHook {
    constructor(options = {}) {
      this.maxRange = options.maxRange || 95;
      this.throwSpeed = options.throwSpeed || 48;
      this.baseRetractSpeed = options.baseRetractSpeed || 30;
      this.gravity = options.gravity !== undefined ? options.gravity : 6.5;

      this.state = 'IDLE';
      this.aimAngle = 0.35;
      this.chargePower = 0;
      this.x = 0;
      this.y = 0;
      this.vx = 0;
      this.vy = 0;
      this.hookedItem = null;
      this.snaggedReef = null;
      this.lastSnagOutcome = null;
    }

    startCharging(aimAngleRad = 0.35) {
      if (this.state !== 'IDLE') return false;
      this.state = 'CHARGING';
      this.aimAngle = Number.isFinite(aimAngleRad) ? aimAngleRad : 0.35;
      this.chargePower = 0.15;
      return true;
    }

    updateCharge(dt, aimAngleRad = null) {
      if (this.state !== 'CHARGING') return this.chargePower;
      if (aimAngleRad !== null && Number.isFinite(aimAngleRad)) {
        this.aimAngle = aimAngleRad;
      }
      this.chargePower = clamp(this.chargePower + safeDt(dt) * 0.9, 0.15, 1.0);
      return this.chargePower;
    }

    launch(originX, originY, aimAngleRad = this.aimAngle, power = null) {
      if (this.state !== 'IDLE' && this.state !== 'CHARGING') return false;
      const p = power !== null ? clamp(power, 0.2, 1.0) : clamp(this.chargePower || 0.85, 0.2, 1.0);
      const angle = Number.isFinite(aimAngleRad) ? aimAngleRad : this.aimAngle;

      this.aimAngle = angle;
      this.chargePower = p;
      this.x = originX;
      this.y = originY;
      const speed = this.throwSpeed * (0.45 + 0.55 * p);
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.hookedItem = null;
      this.snaggedReef = null;
      this.state = 'FLYING';
      return true;
    }

    resolveReefSnag(choice, skiffRef = null, skillSuccessBias = 0.85) {
      if (this.state !== 'SNAGGED') {
        return { resolved: false, reason: 'NOT_SNAGGED' };
      }

      let outcome = null;
      if (choice === 'HARD_YANK') {
        const hullDamage = 18;
        if (skiffRef) {
          skiffRef.hp = clamp(skiffRef.hp - hullDamage, 0, skiffRef.maxHp);
          const dir = Math.sign(this.x - skiffRef.x) || 1;
          skiffRef.vx += dir * 6.5;
        }
        this.snaggedReef = null;
        this.state = this.hookedItem ? 'RETRACTING' : 'IDLE';
        outcome = { resolved: true, choice: 'HARD_YANK', hullDamage, keptCargo: Boolean(this.hookedItem) };
      } else if (choice === 'CUT_LINE') {
        const dropped = this.hookedItem;
        this.hookedItem = null;
        this.snaggedReef = null;
        this.state = 'IDLE';
        outcome = { resolved: true, choice: 'CUT_LINE', hullDamage: 0, keptCargo: false, droppedItem: dropped };
      } else if (choice === 'SKILL_SHAKE') {
        const rollSuccess = clamp(skillSuccessBias, 0, 1) >= 0.4;
        const minorDamage = rollSuccess ? 0 : 5;
        if (skiffRef && minorDamage > 0) {
          skiffRef.hp = clamp(skiffRef.hp - minorDamage, 0, skiffRef.maxHp);
        }
        this.snaggedReef = null;
        this.state = this.hookedItem ? 'RETRACTING' : 'IDLE';
        outcome = {
          resolved: true,
          choice: 'SKILL_SHAKE',
          success: rollSuccess,
          hullDamage: minorDamage,
          keptCargo: Boolean(this.hookedItem)
        };
      } else {
        return { resolved: false, reason: 'INVALID_CHOICE' };
      }

      this.lastSnagOutcome = outcome;
      return outcome;
    }

    update(dt, skiffRef, floatingItems = [], reefs = []) {
      const step = safeDt(dt);
      if (step <= 0 || !skiffRef) return;

      if (this.state === 'IDLE' || this.state === 'CHARGING') {
        this.x = skiffRef.x;
        this.y = 0;
        return;
      }

      if (this.state === 'FLYING') {
        const waterDrag = this.y > 0 ? 0.85 : 0.08;
        this.vy += this.gravity * (this.y > 0 ? 0.35 : 1.0) * step;
        this.vx *= Math.max(0, 1 - waterDrag * step);
        this.vy *= Math.max(0, 1 - waterDrag * step);

        this.x += this.vx * step;
        this.y += this.vy * step;

        for (let i = 0; i < reefs.length; i++) {
          const reef = reefs[i];
          const hitR = (reef.radius || 3.5) + 1.2;
          if (Math.hypot(this.x - reef.x, this.y - reef.y) <= hitR) {
            this.snaggedReef = reef;
            this.state = 'SNAGGED';
            return;
          }
        }

        for (let i = 0; i < floatingItems.length; i++) {
          const item = floatingItems[i];
          if (item.collected) continue;
          const hitR = (item.radius || 2.8) + 1.5;
          if (Math.hypot(this.x - item.x, this.y - item.y) <= hitR) {
            this.hookedItem = item;
            if (item.snaggedOnReef) {
              this.snaggedReef = { id: 'reef_under_' + item.id, x: item.x, y: item.y };
              this.state = 'SNAGGED';
            } else {
              this.state = 'RETRACTING';
            }
            return;
          }
        }

        const dist = Math.hypot(this.x - skiffRef.x, this.y);
        if (dist >= this.maxRange * (0.45 + 0.55 * this.chargePower)) {
          this.state = 'RETRACTING';
        }
        return;
      }

      if (this.state === 'SNAGGED') {
        const dx = this.x - skiffRef.x;
        const dist = Math.hypot(dx, this.y);
        if (dist > this.maxRange * 0.6) {
          skiffRef.vx += Math.sign(dx) * 8.0 * step;
        }
        return;
      }

      if (this.state === 'RETRACTING') {
        const dx = skiffRef.x - this.x;
        const dy = 0 - this.y;
        const dist = Math.hypot(dx, dy);

        const itemWeight = this.hookedItem ? Math.max(1, this.hookedItem.weight || 5) : 0;
        const weightSlowdown = 1.0 / (1.0 + itemWeight * 0.085);
        const retractSpeed = Math.max(3.5, this.baseRetractSpeed * weightSlowdown);

        if (itemWeight >= 10 && dist > 1.5) {
          const pullOnSkiff = (-dx / dist) * (itemWeight * 0.28) * step;
          skiffRef.vx += pullOnSkiff;
        }

        if (dist <= retractSpeed * step || dist <= 1.8) {
          if (this.hookedItem && !this.hookedItem.collected) {
            this.hookedItem.collected = true;
            skiffRef.collectedCargo.push(this.hookedItem);
          }
          this.hookedItem = null;
          this.x = skiffRef.x;
          this.y = 0;
          this.state = 'IDLE';
        } else {
          this.x += (dx / dist) * retractSpeed * step;
          this.y += (dy / dist) * retractSpeed * step;
          if (this.hookedItem) {
            this.hookedItem.x = this.x;
            this.hookedItem.y = this.y;
          }
        }
      }
    }
  }

  // ===========================================================================
  // 3B. FishingMiniGame：双消耗条搏鱼状态机 + 暴击张力区 + 完美钓鱼 + 3选1处理抉择
  // ===========================================================================

  class FishingMiniGame {
    constructor(options = {}) {
      this.fishId = options.fishId || 'twilight_cod';
      this.fishName = options.fishName || '暮光银鳕';
      this.baseQuality = options.baseQuality !== undefined ? options.baseQuality : 1;
      this.baseWeight = options.baseWeight !== undefined ? options.baseWeight : 6.0;
      this.baseValue = options.baseValue !== undefined ? options.baseValue : 45;
      this.aggressiveness = clamp(options.aggressiveness !== undefined ? options.aggressiveness : 0.45, 0.05, 1.0);
      this.specialEventType = options.specialEventType || null;

      this.greenBarSize = clamp(options.greenBarSize || 0.26, 0.10, 0.65);
      this.greenBarCenter = options.initialBarPos !== undefined ? clamp(options.initialBarPos, 0, 1) : 0.5;
      this.greenBarVel = 0;
      this.fishPos = options.initialFishPos !== undefined ? clamp(options.initialFishPos, 0, 1) : 0.5;
      this.fishTargetPos = this.fishPos;
      this.fishMoveTimer = 0.6;
      this.manualFishControl = Boolean(options.manualFishControl);

      this.maxFishStamina = options.maxFishStamina || 100;
      this.fishStamina = this.maxFishStamina;
      this.maxLineDurability = options.maxLineDurability || 100;
      this.lineDurability = this.maxLineDurability;

      this.tension = options.initialTension !== undefined ? clamp(options.initialTension, 0, 1) : 0.50;
      this.critTensionMin = 0.75;
      this.critTensionMax = 0.92;
      this.extremeTensionThreshold = 0.98;

      this.baseStaminaDrainRate = options.baseStaminaDrainRate || 22.0;
      this.baseLineDamageRate = options.baseLineDamageRate || 20.0;

      this.isReeling = false;
      this.manualTension = options.manualTension !== undefined ? options.manualTension : null;
      this.isPerfect = true;
      this.elapsedTime = 0;
      this.maxDurationSec = 90;

      this.state = 'FIGHTING';
      this.finalResult = null;
    }

    setReelInput(isHoldingReel, explicitTensionOverride = null) {
      this.isReeling = Boolean(isHoldingReel);
      if (explicitTensionOverride !== null && Number.isFinite(explicitTensionOverride)) {
        this.manualTension = clamp(explicitTensionOverride, 0, 1);
        this.tension = this.manualTension;
      }
    }

    isFishInsideGreenBar() {
      const half = this.greenBarSize * 0.5;
      const minB = clamp(this.greenBarCenter - half, 0, 1);
      const maxB = clamp(this.greenBarCenter + half, 0, 1);
      return this.fishPos >= minB && this.fishPos <= maxB;
    }

    isInCritTensionZone() {
      return this.tension >= this.critTensionMin && this.tension <= this.critTensionMax;
    }

    isTensionMaxedExtreme() {
      return this.tension >= this.extremeTensionThreshold;
    }

    update(dt) {
      const step = safeDt(dt);
      if (step <= 0 || this.state !== 'FIGHTING') return this.getStateSnapshot();

      this.elapsedTime += step;

      if (!this.manualFishControl) {
        const accel = this.isReeling ? 2.4 : -2.1;
        this.greenBarVel = clamp((this.greenBarVel + accel * step) * Math.pow(0.18, step), -1.6, 1.6);
        const half = this.greenBarSize * 0.5;
        this.greenBarCenter = clamp(this.greenBarCenter + this.greenBarVel * step, half, 1.0 - half);

        this.fishMoveTimer -= step;
        if (this.fishMoveTimer <= 0) {
          this.fishMoveTimer = 0.45 + (1 - this.aggressiveness) * 0.85;
          const delta = (Math.sin(this.elapsedTime * 3.7) * 0.5 + (Math.random() - 0.5) * 0.6) * this.aggressiveness;
          this.fishTargetPos = clamp(this.fishPos + delta, 0.06, 0.94);
        }
        this.fishPos = lerp(this.fishPos, this.fishTargetPos, clamp(step * (1.8 + this.aggressiveness * 3.2), 0, 1));
      }

      if (this.manualTension !== null) {
        this.tension = clamp(this.manualTension, 0, 1);
      } else {
        const fishPull = 0.08 * this.aggressiveness * (0.6 + 0.4 * Math.sin(this.elapsedTime * 5.2));
        const reelDelta = this.isReeling ? (0.42 + fishPull) : -0.48;
        this.tension = clamp(this.tension + reelDelta * step, 0.05, 1.0);
      }

      const inGreenBar = this.isFishInsideGreenBar();
      const inCritZone = this.isInCritTensionZone();
      const tensionMaxed = this.isTensionMaxedExtreme();

      if (!inGreenBar) {
        this.isPerfect = false;
      }

      if (inGreenBar && !tensionMaxed) {
        const critMult = inCritZone ? 2.0 : 1.0;
        this.fishStamina = Math.max(0, this.fishStamina - this.baseStaminaDrainRate * critMult * step);
      }

      if (!inGreenBar || tensionMaxed) {
        const overloadMult = (tensionMaxed && !inGreenBar) ? 1.65 : (tensionMaxed ? 1.35 : 1.0);
        this.lineDurability = Math.max(0, this.lineDurability - this.baseLineDamageRate * overloadMult * step);
      }

      if (this.lineDurability <= 0) {
        this.state = 'LINE_BROKEN';
        this.finalResult = {
          success: false,
          reason: tensionMaxed ? 'TENSION_OVERLOAD_SNAP' : 'LINE_WORN_OUT'
        };
      } else if (this.fishStamina <= 0) {
        if (this.specialEventType) {
          this.state = 'SPECIAL_EVENT';
          this.finalResult = {
            success: true,
            isSpecialEvent: true,
            eventType: this.specialEventType,
            description: this._describeSpecialEvent(this.specialEventType)
          };
        } else {
          this.state = 'AWAITING_CHOICE';
        }
      }

      return this.getStateSnapshot();
    }

    _describeSpecialEvent(type) {
      if (type === 'DRIFTING_CREW') return '钓起一名抱着浮木求生的落水船员！可招募入队或索取航线口述。';
      if (type === 'BITING_EEL') return '拽上一条凶暴电鳗！需在甲板短促闪避或挥刀斩杀。';
      return '钩中一只密封防水铁筒，内含沉城街区旧物拓印线索！';
    }

    resolveCatchChoice(choice) {
      if (this.state !== 'AWAITING_CHOICE') {
        return null;
      }

      const perfectBonusTier = this.isPerfect ? 1 : 0;
      const xpMultiplier = this.isPerfect ? 2.4 : 1.0;
      const baseQual = clamp(this.baseQuality + perfectBonusTier, 1, 4);

      let result = null;
      if (choice === 'LIVE_CAPTURE') {
        result = {
          success: true,
          choice: 'LIVE_CAPTURE',
          fishId: this.fishId,
          fishName: this.fishName,
          isAlive: true,
          isPerfect: this.isPerfect,
          quality: baseQual,
          xpMultiplier,
          weight: Number((this.baseWeight * 1.4).toFixed(2)),
          value: Math.round(this.baseValue * 1.5 * (1 + (baseQual - 1) * 0.25)),
          bonusItems: []
        };
      } else if (choice === 'BLEED_PRESERVE') {
        const preservedQual = clamp(baseQual + 1, 1, 4);
        result = {
          success: true,
          choice: 'BLEED_PRESERVE',
          fishId: this.fishId,
          fishName: this.fishName,
          isAlive: false,
          isPerfect: this.isPerfect,
          quality: preservedQual,
          xpMultiplier,
          weight: this.baseWeight,
          value: Math.round(this.baseValue * 1.25 * (1 + (preservedQual - 1) * 0.25)),
          bonusItems: []
        };
      } else if (choice === 'GUT_FOR_ROE') {
        result = {
          success: true,
          choice: 'GUT_FOR_ROE',
          fishId: this.fishId,
          fishName: this.fishName,
          isAlive: false,
          isPerfect: this.isPerfect,
          quality: baseQual,
          xpMultiplier,
          weight: Number((this.baseWeight * 0.4).toFixed(2)),
          value: Math.round(this.baseValue * 0.85 * (1 + (baseQual - 1) * 0.25)),
          bonusItems: [{ id: 'fish_roe', name: '深海鱼卵', weight: 0.5, value: 72 }]
        };
      } else {
        return null;
      }

      this.state = 'RESOLVED';
      this.finalResult = result;
      return result;
    }

    getStateSnapshot() {
      return {
        state: this.state,
        fishPos: this.fishPos,
        greenBarCenter: this.greenBarCenter,
        greenBarSize: this.greenBarSize,
        isFishInBar: this.isFishInsideGreenBar(),
        tension: this.tension,
        inCritZone: this.isInCritTensionZone(),
        fishStamina: this.fishStamina,
        maxFishStamina: this.maxFishStamina,
        lineDurability: this.lineDurability,
        maxLineDurability: this.maxLineDurability,
        isPerfect: this.isPerfect,
        finalResult: this.finalResult
      };
    }
  }

  // ===========================================================================
  // 3C. SkiffController：小船横向探索
  // ===========================================================================

  class SkiffController {
    constructor(options = {}) {
      this.x = Number.isFinite(options.startX) ? options.startX : 0;
      this.vx = 0;
      this.maxSpeed = options.maxSpeed || 12.0;
      this.hp = options.hp !== undefined ? options.hp : 100;
      this.maxHp = options.maxHp || 100;

      this.motherShipX = Number.isFinite(options.motherShipX) ? options.motherShipX : 0;
      this.windSpeed = options.windSpeed !== undefined ? options.windSpeed : 1.6;
      this.currentSpeed = options.currentSpeed !== undefined ? options.currentSpeed : 0.45;
      this.isStormAftermath = Boolean(options.isStormAftermath);

      this.moveInput = 0;
      this.grappleHook = new GrappleHook(options.hookOptions);
      this.activeFishing = null;
      this.castsThisVoyage = 0;
      this.maxCastsPerVoyage = 4;

      this.collectedCargo = [];
      this.floatingItems = Array.isArray(options.floatingItems) ? options.floatingItems.slice() : [];
      this.reefs = Array.isArray(options.reefs) ? options.reefs.slice() : [
        { id: 'reef_1', x: 48, y: 12, radius: 4.0 },
        { id: 'reef_2', x: -62, y: 14, radius: 4.5 }
      ];

      if (!Array.isArray(options.floatingItems)) {
        this.spawnCurrentBeltFlotsam();
      }
    }

    setSailInput(horizontalDir) {
      this.moveInput = clamp(horizontalDir, -1, 1);
    }

    spawnCurrentBeltFlotsam(centerX = this.x) {
      const presets = [
        { type: 'crate', name: '旧世漂浮木箱', y: 0.6, weight: 8, value: 38, radius: 2.6 },
        { type: 'oil_drum', name: '密封重油铁桶', y: 1.4, weight: 16, value: 65, radius: 2.8 },
        { type: 'kelp', name: '富氧巨海藻团', y: 0.4, weight: 3, value: 20, radius: 2.4 },
        { type: 'sunken_chest', name: '浅礁沉宝箱', y: 15.0, weight: 22, value: 135, radius: 3.0 }
      ];
      for (let i = 0; i < presets.length; i++) {
        const p = presets[i];
        this.floatingItems.push({
          id: `flotsam_${Date.now()}_${i}`,
          type: p.type,
          name: p.name,
          x: centerX + (i - 1.5) * 22 + 18,
          y: p.y,
          weight: p.weight,
          value: p.value,
          radius: p.radius,
          stormRare: false,
          collected: false
        });
      }
      return this.floatingItems;
    }

    triggerStormTurnover(centerX = this.x) {
      this.isStormAftermath = true;
      const stormLoot = [
        {
          id: `storm_rare_${Date.now()}_1`,
          type: 'abyss_relic',
          name: '风暴翻底·深渊生物发光腺体',
          x: centerX + 26,
          y: 2.5,
          weight: 5,
          value: 210,
          radius: 2.8,
          stormRare: true,
          collected: false
        },
        {
          id: `storm_rare_${Date.now()}_2`,
          type: 'sealed_archive',
          name: '风暴翻底·沉城防水图纸匣',
          x: centerX - 24,
          y: 3.2,
          weight: 7,
          value: 260,
          radius: 2.8,
          stormRare: true,
          collected: false
        }
      ];
      this.floatingItems.push(...stormLoot);
      return stormLoot;
    }

    throwHook(aimAngleRad, power = 0.9) {
      return this.grappleHook.launch(this.x, 0, aimAngleRad, power);
    }

    startFishing(fishOptions = {}) {
      if (this.castsThisVoyage >= this.maxCastsPerVoyage && !fishOptions.ignoreCastLimit) {
        return null;
      }
      this.castsThisVoyage += 1;
      this.activeFishing = new FishingMiniGame(fishOptions);
      return this.activeFishing;
    }

    getReturnNavigation() {
      const deltaX = this.motherShipX - this.x;
      return {
        motherShipX: this.motherShipX,
        skiffX: this.x,
        returnDistance: Math.abs(deltaX),
        signedOffset: deltaX,
        returnDirection: Math.abs(deltaX) < 1.5 ? 'HERE' : (deltaX > 0 ? 'EAST_RIGHT' : 'WEST_LEFT'),
        canDock: Math.abs(deltaX) <= 6.0 && this.grappleHook.state === 'IDLE'
      };
    }

    update(dt) {
      const step = safeDt(dt);
      if (step <= 0) return this.getStateSnapshot();

      const motherDriftVel = this.windSpeed * 0.32 + this.currentSpeed * 0.65;
      this.motherShipX += motherDriftVel * step;

      const beltFlowVel = this.windSpeed * 0.65 + this.currentSpeed;
      for (let i = 0; i < this.floatingItems.length; i++) {
        const it = this.floatingItems[i];
        if (it.collected || this.grappleHook.hookedItem === it) continue;
        const depthDamp = it.y > 8 ? 0.08 : 1.0;
        it.x += beltFlowVel * depthDamp * step;
      }

      const canSteer = !this.activeFishing || this.activeFishing.state === 'RESOLVED' || this.activeFishing.state === 'LINE_BROKEN';
      const targetVx = canSteer ? (this.moveInput * this.maxSpeed + this.currentSpeed * 0.25) : (this.currentSpeed * 0.2);
      this.vx = lerp(this.vx, targetVx, clamp(step * 4.5, 0, 1));
      this.x += this.vx * step;

      this.grappleHook.update(step, this, this.floatingItems, this.reefs);

      if (this.activeFishing && this.activeFishing.state === 'FIGHTING') {
        this.activeFishing.update(step);
      }

      return this.getStateSnapshot();
    }

    getStateSnapshot() {
      const nav = this.getReturnNavigation();
      return {
        x: this.x,
        vx: this.vx,
        hp: this.hp,
        motherShipX: this.motherShipX,
        returnDistance: nav.returnDistance,
        returnDirection: nav.returnDirection,
        canDock: nav.canDock,
        hookState: this.grappleHook.state,
        hookX: this.grappleHook.x,
        hookY: this.grappleHook.y,
        collectedCount: this.collectedCargo.length,
        isStormAftermath: this.isStormAftermath,
        fishing: this.activeFishing ? this.activeFishing.getStateSnapshot() : null
      };
    }
  }

  // ===========================================================================
  // 4. NavalBattleController：可暂停即时制海战 + 四大部位精确打击
  // ===========================================================================

  class NavalBattleController {
    static createEnemyVessel(options = {}) {
      const cols = options.cols || 5;
      const vessel = new GridVessel({
        id: options.id || 'enemy_raider',
        name: options.name || '烟民劫掠炮艇',
        rows: 3,
        cols,
        useStandardPreset: false,
        defaultDoorsOpen: options.defaultDoorsOpen !== undefined ? options.defaultDoorsOpen : true
      });

      for (let c = 0; c < cols; c++) {
        vessel.configureCell(2, c, {
          type: c === Math.floor(cols / 2) ? 'pump' : 'hull',
          partTag: NAVAL_TARGET_PARTS.WATERLINE_HULL,
          baseMass: 10,
          basePumpRate: c === Math.floor(cols / 2) ? 0.06 : 0
        });
      }
      vessel.configureCell(1, 0, {
        type: 'cannon',
        partTag: NAVAL_TARGET_PARTS.CANNON_BAY,
        baseMass: 12
      });
      vessel.configureCell(1, cols - 1, {
        type: 'engine',
        partTag: NAVAL_TARGET_PARTS.ENGINE_SAIL,
        baseMass: 13
      });
      for (let c = 1; c < cols - 1; c++) {
        vessel.configureCell(1, c, {
          type: 'cargo',
          partTag: NAVAL_TARGET_PARTS.CARGO_HOLD,
          baseMass: 9,
          cargoMass: 4
        });
      }
      return vessel;
    }

    constructor(options = {}) {
      this.playerVessel = options.playerVessel || new GridVessel({ id: 'player_ship', name: '破浪号' });
      this.enemyVessel = options.enemyVessel || NavalBattleController.createEnemyVessel();

      this.allowedTimeScales = [0, 0.25, 1];
      this.timeScale = options.timeScale !== undefined ? this._sanitizeTimeScale(options.timeScale) : 1.0;

      this.engagementDistance = options.engagementDistance || 140;
      this.selectedTargetPart = options.defaultTargetPart || NAVAL_TARGET_PARTS.WATERLINE_HULL;

      this.playerCannons = this._extractCannonsFromVessel(this.playerVessel, 'player', options.playerReloadSec || 3.2);
      this.enemyCannons = this._extractCannonsFromVessel(this.enemyVessel, 'enemy', options.enemyReloadSec || 4.5);
      this.autoFireWhenReady = Boolean(options.autoFireWhenReady);
      this.enemyAiEnabled = options.enemyAiEnabled !== undefined ? Boolean(options.enemyAiEnabled) : true;

      this.projectiles = [];
      this.spilledLoot = [];
      this.battleState = 'ONGOING';
      this.canBoardEnemy = false;
      this.combatLog = [];
    }

    _sanitizeTimeScale(scale) {
      if (!Number.isFinite(scale) || scale <= 0) return 0;
      if (Math.abs(scale - 0.25) < 0.05) return 0.25;
      if (Math.abs(scale - 1.0) < 0.05) return 1.0;
      return clamp(scale, 0, 2.0);
    }

    _extractCannonsFromVessel(vessel, side, reloadTime) {
      const list = [];
      for (let r = 0; r < vessel.rows; r++) {
        for (let c = 0; c < vessel.cols; c++) {
          const cell = vessel.grid[r][c];
          if (cell.exists && cell.type === 'cannon') {
            list.push({
              id: `${side}_cannon_${r}_${c}`,
              side,
              row: r,
              col: c,
              reloadTime,
              reloadProgress: reloadTime,
              targetPart: NAVAL_TARGET_PARTS.WATERLINE_HULL
            });
          }
        }
      }
      return list;
    }

    setTimeScale(scale) {
      this.timeScale = this._sanitizeTimeScale(scale);
      return this.timeScale;
    }

    pause() {
      return this.setTimeScale(0);
    }

    slowMotion() {
      return this.setTimeScale(0.25);
    }

    normalSpeed() {
      return this.setTimeScale(1.0);
    }

    aimAtEnemyPart(partName, cannonIndex = null) {
      if (!NAVAL_TARGET_PARTS[partName]) return false;
      this.selectedTargetPart = partName;
      if (cannonIndex !== null && this.playerCannons[cannonIndex]) {
        this.playerCannons[cannonIndex].targetPart = partName;
      } else {
        for (let i = 0; i < this.playerCannons.length; i++) {
          this.playerCannons[i].targetPart = partName;
        }
      }
      return true;
    }

    firePlayerCannon(cannonIndex = 0, overridePart = null) {
      const cannon = this.playerCannons[cannonIndex];
      if (!cannon) return { fired: false, reason: 'NO_CANNON' };
      const cell = this.playerVessel.getCell(cannon.row, cannon.col);
      if (!cell || !cell.functional) return { fired: false, reason: 'CANNON_DISABLED' };
      if (cannon.reloadProgress < cannon.reloadTime) return { fired: false, reason: 'RELOADING' };

      const targetPart = (overridePart && NAVAL_TARGET_PARTS[overridePart])
        ? overridePart
        : (cannon.targetPart || this.selectedTargetPart);

      cannon.reloadProgress = 0;
      const proj = this._spawnShell('player', this.enemyVessel, targetPart);
      return { fired: true, projectile: proj, targetPart };
    }

    _spawnShell(attackerSide, targetVessel, targetPart) {
      const cells = targetVessel.getCellsByPartTag(targetPart);
      let targetCell = cells.find((c) => c.functional) || cells[0] || targetVessel.getCell(1, 0);

      const proj = {
        id: 'shell_' + Math.random().toString(36).slice(2, 8),
        attackerSide,
        targetVessel,
        targetPart,
        targetRow: targetCell ? targetCell.row : 1,
        targetCol: targetCell ? targetCell.col : 0,
        flightTime: 0.35,
        elapsed: 0,
        resolved: false
      };
      this.projectiles.push(proj);
      return proj;
    }

    _applyPartHit(attackerSide, targetVessel, targetPart, row, col) {
      let damageSpec = { hpDamage: 28, breachAdd: 0.05, fireAdd: 0, jamDuration: 0 };

      if (targetPart === NAVAL_TARGET_PARTS.WATERLINE_HULL) {
        damageSpec = { hpDamage: 24, breachAdd: 0.58, fireAdd: 0, jamDuration: 0 };
      } else if (targetPart === NAVAL_TARGET_PARTS.CANNON_BAY) {
        damageSpec = { hpDamage: 42, breachAdd: 0.05, fireAdd: 0.22, jamDuration: 9.0 };
      } else if (targetPart === NAVAL_TARGET_PARTS.ENGINE_SAIL) {
        damageSpec = { hpDamage: 46, breachAdd: 0.04, fireAdd: 0.30, jamDuration: 0 };
      } else if (targetPart === NAVAL_TARGET_PARTS.CARGO_HOLD) {
        damageSpec = { hpDamage: 32, breachAdd: 0.12, fireAdd: 0.10, jamDuration: 0 };
        const cell = targetVessel.getCell(row, col);
        if (cell && cell.cargoMass > 0) {
          const dropWeight = Math.min(2, cell.cargoMass);
          cell.cargoMass = Math.max(0, cell.cargoMass - dropWeight);
          this.spilledLoot.push({ fromSide: attackerSide === 'player' ? 'enemy' : 'player', weight: dropWeight });
        }
      }

      const hitCell = targetVessel.inflictCellDamage(row, col, damageSpec);
      this.combatLog.push({
        attackerSide,
        targetPart,
        cellId: hitCell ? hitCell.id : `${row}_${col}`,
        hpRemaining: hitCell ? hitCell.hp : 0,
        breach: hitCell ? hitCell.breach : 0
      });
      return hitCell;
    }

    initiateBoarding() {
      if (!this.canBoardEnemy) return false;
      this.battleState = 'BOARDING_STARTED';
      return true;
    }

    update(realDt) {
      const rawStep = safeDt(realDt);
      const dt = rawStep * this.timeScale;
      if (dt <= 0) {
        return this.getStateSnapshot();
      }

      this.playerVessel.update(dt);
      this.enemyVessel.update(dt);

      for (let i = 0; i < this.playerCannons.length; i++) {
        const c = this.playerCannons[i];
        const cell = this.playerVessel.getCell(c.row, c.col);
        if (!cell || !cell.functional) continue;
        const crewSpeedBoost = 1.0 + cell.crewAssignedCount * 0.25;
        c.reloadProgress = Math.min(c.reloadTime, c.reloadProgress + dt * crewSpeedBoost);
        if (this.autoFireWhenReady && c.reloadProgress >= c.reloadTime) {
          this.firePlayerCannon(i);
        }
      }

      if (this.enemyAiEnabled && this.battleState === 'ONGOING') {
        for (let i = 0; i < this.enemyCannons.length; i++) {
          const ec = this.enemyCannons[i];
          const cell = this.enemyVessel.getCell(ec.row, ec.col);
          if (!cell || !cell.functional) continue;
          ec.reloadProgress = Math.min(ec.reloadTime, ec.reloadProgress + dt);
          if (ec.reloadProgress >= ec.reloadTime) {
            ec.reloadProgress = 0;
            this._spawnShell('enemy', this.playerVessel, NAVAL_TARGET_PARTS.WATERLINE_HULL);
          }
        }
      }

      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const p = this.projectiles[i];
        p.elapsed += dt;
        if (p.elapsed >= p.flightTime) {
          this._applyPartHit(p.attackerSide, p.targetVessel, p.targetPart, p.targetRow, p.targetCol);
          p.resolved = true;
          this.projectiles.splice(i, 1);
        }
      }

      const enemyPropulsion = this.enemyVessel.getPropulsionRatio();
      this.canBoardEnemy = enemyPropulsion <= 0.15 || this.enemyVessel.isSinking;

      if (this.canBoardEnemy && this.engagementDistance > 12) {
        this.engagementDistance = Math.max(12, this.engagementDistance - 18 * dt);
      }

      if (this.battleState !== 'BOARDING_STARTED') {
        if (this.enemyVessel.isSinking || this.enemyVessel.isCapsized) {
          this.battleState = 'ENEMY_SUNK';
        } else if (this.playerVessel.isSinking || this.playerVessel.isCapsized) {
          this.battleState = 'PLAYER_CRIPPLED';
        } else if (enemyPropulsion <= 0.05) {
          this.battleState = 'ENEMY_IMMOBILIZED_BOARDABLE';
        } else {
          this.battleState = 'ONGOING';
        }
      }

      return this.getStateSnapshot();
    }

    getStateSnapshot() {
      return {
        battleState: this.battleState,
        timeScale: this.timeScale,
        selectedTargetPart: this.selectedTargetPart,
        engagementDistance: this.engagementDistance,
        canBoardEnemy: this.canBoardEnemy,
        enemyCannonsOperational: this.enemyVessel.areCannonsOperational(),
        enemyPropulsionRatio: this.enemyVessel.getPropulsionRatio(),
        activeProjectiles: this.projectiles.length,
        playerShip: this.playerVessel.getStateSnapshot(),
        enemyShip: this.enemyVessel.getStateSnapshot()
      };
    }
  }

  // ===========================================================================
  // 5. InvertedTradeSystem：登船互动倒挂物价物物交换评估器
  // ===========================================================================

  class InvertedTradeSystem {
    static evaluateBundleValue(bundle = [], mutationRejectionLevel = 0, isOfferFromPlayer = true) {
      const mutPenalty = isOfferFromPlayer ? (1.0 - clamp(mutationRejectionLevel, 0, 0.8) * 0.35) : 1.0;
      let total = 0;
      for (let i = 0; i < bundle.length; i++) {
        const entry = bundle[i];
        if (!entry || !Number.isFinite(entry.count) || entry.count <= 0) continue;
        const spec = INVERTED_PRICE_TABLE[entry.id];
        const unit = spec ? spec.basePrice : (entry.unitPrice || 15);
        total += unit * entry.count;
      }
      return Math.round(total * mutPenalty);
    }

    static canCompleteBarter(playerOffer = [], npcRequest = [], mutationRejectionLevel = 0) {
      const offerVal = InvertedTradeSystem.evaluateBundleValue(playerOffer, mutationRejectionLevel, true);
      const reqVal = InvertedTradeSystem.evaluateBundleValue(npcRequest, 0, false);
      return {
        accepted: offerVal >= reqVal && reqVal > 0,
        offerValue: offerVal,
        requestValue: reqVal,
        surplus: offerVal - reqVal
      };
    }
  }

  return {
    DEPTH_ZONES,
    SALVAGE_TIERS,
    NAVAL_TARGET_PARTS,
    INVERTED_PRICE_TABLE,
    getDepthZone,
    GridVessel,
    DiveController,
    GrappleHook,
    FishingMiniGame,
    SkiffController,
    NavalBattleController,
    InvertedTradeSystem
  };
});
