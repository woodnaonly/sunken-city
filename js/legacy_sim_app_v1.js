(function () {
  'use strict';

  const ASSETS = window.OPEN_SOURCE_ASSETS || { meta: [], sprites: {} };
  const GD = window.GAME_DATA;
  const SC = window.SimCore;
  const SFX = window.SoundEngine;

  // Preload Image cache for all 152 open-source pixel sprites
  const IMG = {};
  function preloadSprites() {
    const sp = ASSETS.sprites || {};
    Object.keys(sp).forEach((key) => {
      const im = new Image();
      im.src = sp[key];
      IMG[key] = im;
    });
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function randRange(a, b) {
    return a + Math.random() * (b - a);
  }

  function pickRandom(arr) {
    if (!arr || !arr.length) return null;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // Map room types to open-source device sprites & labels
  const ROOM_VISUALS = {
    helm_engine: { sprite: 'device_helm', label: '舵轮引擎', partTag: 'ENGINE_SAIL' },
    bilge_pump: { sprite: 'device_pump', label: '底舱排泵', partTag: 'WATERLINE_HULL' },
    water_distiller: { sprite: 'device_distiller', label: '蒸馏制水', partTag: 'CARGO_HOLD' },
    algae_oxy_vat: { sprite: 'device_algae_vat', label: '微藻制氧', partTag: 'CARGO_HOLD' },
    soil_seedbed: { sprite: 'crop_mature', label: '泥土苗床', partTag: 'CARGO_HOLD' },
    relic_lab: { sprite: 'device_research_desk', label: '旧世研究', partTag: 'CARGO_HOLD' },
    harpoon_cannon: { sprite: 'cannon_side', label: '鱼叉火炮', partTag: 'CANNON_BAY' },
    armored_cargo: { sprite: 'prop_crate_salvage', label: '加固货舱', partTag: 'WATERLINE_HULL' },
    med_decompression: { sprite: 'device_bunk', label: '医疗减压', partTag: 'CARGO_HOLD' },
    slag_net_rack: { sprite: 'collection_net', label: '集渣网架', partTag: 'CARGO_HOLD' }
  };

  const CREW_SPRITE_MAP = {
    ah_che: ['crew_gill_mutant_1', 'crew_gill_mutant_2'],
    old_anchor_han: ['crew_captain_1', 'crew_captain_2'],
    spark_lin: ['crew_mechanic_1', 'crew_mechanic_2'],
    aunt_moss: ['crew_botanist_1', 'crew_botanist_2'],
    mr_ink: ['crew_scholar_1', 'crew_scholar_2'],
    ironjaw_rek: ['crew_gunner_1', 'crew_gunner_2'],
    foam: ['crew_gill_swimmer', 'crew_gill_mutant_2'],
    clockmaker_noah: ['crew_hazmat_1', 'crew_hazmat_2']
  };

  // Core Game State
  const STATE = {
    mode: 'SHIP', // 'SHIP' | 'DIVE' | 'SKIFF' | 'BATTLE' | 'BOARDING'
    dayCycle: 1,
    worldX: 180, // 0 .. 4650m (4600m = Emergent Mountaintop Dryland)
    sailInput: 0, // -1 west, 0 anchored, +1 east
    weather: 'clear', // 'clear' | 'fog' | 'storm'
    weatherTimer: 65,
    pursuitHeat: 12,
    diveGearLevel: 1,
    shipHullLevel: 2, // Start with readable 3x3 (3 cols x 3 layers) ark cutaway!
    unlockedMutations: [],
    mutationScore: 0,
    atollRejection: 0,
    unlockedBlueprints: ['helm_engine', 'bilge_pump', 'water_distiller', 'algae_oxy_vat', 'harpoon_cannon', 'armored_cargo'],
    resources: {
      water: 9,
      crops: 6,
      soil: 2,
      scrap: 28,
      fuel: 6,
      paper: 2,
      lore: 5
    },
    unwashedSalvage: [], // Oily items awaiting wash or dirty sale
    storedRelics: [], // Intact/damaged items awaiting Relic Lab research
    cluesFound: {
      survivor_oral: false,
      relic_rubbing: false,
      abyss_log: false
    },
    clueTexts: [],
    roster: [],
    installedRooms: {}, // key "r_c" -> { roomId, level }
    hasSlagNet: false,
    slagNetDamaged: false,
    drylandReached: false,
    endlessMode: false,
    // Live mode controllers
    playerVessel: null,
    diveCtrl: null,
    skiffCtrl: null,
    battleCtrl: null,
    activeEncounterSpot: null, // Nearby world POI on surface
    worldPOIs: [],
    boardingCtx: null,
    anchorDilemmaOpen: false,
    fishShoals: [],
    particles: [],
    camera: { x: 180, y: 0, zoom: 1 },
    keys: {},
    dpad: { up: false, down: false, left: false, right: false, sprint: false },
    mouse: { x: 0, y: 0, worldX: 0, worldY: 0, down: false },
    animTime: 0,
    activeShopTab: 'rooms'
  };

  // Toast notification helper (replaces blocked alert())
  function showToast(msg, kind = 'info') {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast-item ' + kind;
    el.textContent = msg;
    stack.appendChild(el);
    while (stack.children.length > 4) {
      stack.removeChild(stack.firstChild);
    }
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 4200);
  }

  function getZoneAt(x) {
    const zones = GD.ZONES;
    for (let i = 0; i < zones.length; i++) {
      if (x >= zones[i].xMin && x <= zones[i].xMax) return zones[i];
    }
    return zones[zones.length - 1];
  }

  function getDepthBandAt(depthM) {
    const bands = GD.DEPTH_BANDS;
    for (let i = 0; i < bands.length; i++) {
      if (depthM >= bands[i].yMin && depthM <= bands[i].yMax) return bands[i];
    }
    return bands[bands.length - 1];
  }

  function countClues() {
    return (STATE.cluesFound.survivor_oral ? 1 : 0) +
           (STATE.cluesFound.relic_rubbing ? 1 : 0) +
           (STATE.cluesFound.abyss_log ? 1 : 0);
  }

  function getDiveGearSpec() {
    const list = GD.UPGRADES.diveGear;
    return list[clamp(STATE.diveGearLevel - 1, 0, list.length - 1)];
  }

  function getHullSpec() {
    const list = GD.UPGRADES.shipHull;
    return list[clamp(STATE.shipHullLevel - 1, 0, list.length - 1)];
  }

  function hasMutation(modId) {
    return STATE.unlockedMutations.includes(modId);
  }

  // Initialize Player Ship GridVessel & Starting Crew
  function initNewVoyage() {
    STATE.mode = 'SHIP';
    STATE.dayCycle = 1;
    STATE.worldX = 180;
    STATE.sailInput = 0;
    STATE.weather = 'clear';
    STATE.weatherTimer = 65;
    STATE.pursuitHeat = 12;
    STATE.diveGearLevel = 1;
    STATE.shipHullLevel = 2;
    STATE.unlockedMutations = [];
    STATE.mutationScore = 0;
    STATE.atollRejection = 0;
    STATE.resources = { water: 9, crops: 6, soil: 2, scrap: 28, fuel: 6, paper: 2, lore: 5 };
    STATE.unwashedSalvage = [];
    STATE.storedRelics = [];
    STATE.cluesFound = { survivor_oral: false, relic_rubbing: false, abyss_log: false };
    STATE.clueTexts = [];
    STATE.hasSlagNet = false;
    STATE.slagNetDamaged = false;
    STATE.drylandReached = false;
    STATE.endlessMode = false;

    // Starting Crew from GAME_DATA
    STATE.roster = GD.CREW_POOL.filter((c) => c.startingCrew).map((c) => JSON.parse(JSON.stringify(c)));
    // Also add Spark Lin (Mechanic) so players immediately experience 3-crew station management!
    const spark = GD.CREW_POOL.find((c) => c.id === 'spark_lin');
    if (spark && !STATE.roster.some((r) => r.id === spark.id)) {
      STATE.roster.push(JSON.parse(JSON.stringify(spark)));
    }

    // Default 3x3 readable cutaway layout
    STATE.installedRooms = {
      '0_0': { roomId: 'harpoon_cannon', level: 1 },
      '0_2': { roomId: 'helm_engine', level: 1 },
      '1_0': { roomId: 'water_distiller', level: 1 },
      '1_1': { roomId: 'relic_lab', level: 1 },
      '1_2': { roomId: 'algae_oxy_vat', level: 1 },
      '2_0': { roomId: 'armored_cargo', level: 1 },
      '2_1': { roomId: 'bilge_pump', level: 1 },
      '2_2': { roomId: 'armored_cargo', level: 1 }
    };

    rebuildPlayerVessel();
    generateWorldPOIs();
    saveProgress();
    updateTopHUD();
    renderBottomDock();
  }

  function rebuildPlayerVessel() {
    const cols = Math.max(3, getHullSpec().stats.gridCols || 3);
    const oldWater = {};
    const oldBreach = {};
    if (STATE.playerVessel) {
      for (let r = 0; r < STATE.playerVessel.rows; r++) {
        for (let c = 0; c < STATE.playerVessel.cols; c++) {
          const cell = STATE.playerVessel.getCell(r, c);
          if (cell) {
            oldWater[r + '_' + c] = cell.waterLevel;
            oldBreach[r + '_' + c] = cell.breach;
          }
        }
      }
    }

    const v = new SC.GridVessel({
      id: 'player_ark',
      name: '拼装方舟号',
      rows: 3,
      cols: cols,
      waterlineRow: 1.25,
      defaultDoorsOpen: true,
      useStandardPreset: false
    });

    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < cols; c++) {
        const key = r + '_' + c;
        const inst = STATE.installedRooms[key];
        const roomDef = inst ? GD.SHIP_ROOMS.find((rm) => rm.id === inst.roomId) : null;
        const vis = inst && ROOM_VISUALS[inst.roomId] ? ROOM_VISUALS[inst.roomId] : null;
        const exists = r > 0 || Boolean(inst); // Upper deck only has built superstructure cabins!
        v.configureCell(r, c, {
          exists: exists,
          type: inst ? inst.roomId : (r === 2 ? 'bilge' : 'corridor'),
          partTag: vis ? vis.partTag : (r === 2 ? 'WATERLINE_HULL' : 'CARGO_HOLD'),
          maxHp: roomDef ? roomDef.maxHp : 110,
          hp: roomDef ? roomDef.maxHp : 110,
          baseMass: roomDef ? roomDef.massTons * 2.2 : (r === 2 ? 12 : 8),
          displacement: r === 2 ? 44 : (r === 1 ? 36 : 14),
          basePumpRate: inst && inst.roomId === 'bilge_pump' ? (0.36 + (inst.level - 1) * 0.16) : 0.02,
          waterLevel: oldWater[key] || 0,
          breach: oldBreach[key] || 0
        });
      }
    }

    STATE.roster.forEach((cr, idx) => {
      const startCol = clamp(idx % cols, 0, cols - 1);
      const startRow = idx === 0 ? 1 : (idx === 1 ? 0 : 2);
      const targetRow = v.getCell(startRow, startCol) && v.getCell(startRow, startCol).exists ? startRow : 1;
      v.addCrew({
        id: cr.id,
        name: cr.name,
        row: targetRow,
        col: startCol,
        role: cr.preferredRole || 'engineer',
        moveSpeed: 2.4,
        repairRate: 0.26 * (cr.roleSkills && cr.roleSkills.engineer ? cr.roleSkills.engineer : 1),
        firefightRate: 0.35,
        pumpBonusRate: 0.28 * (cr.roleSkills && cr.roleSkills.engineer ? cr.roleSkills.engineer : 1),
        autoDamageControl: true
      });
    });

    STATE.playerVessel = v;
  }

  function generateWorldPOIs() {
    STATE.worldPOIs = [
      { id: 'poi_m1', x: 460, kind: 'BOARDING', templateId: 'atoll_merchant_greensail', label: '环礁商船“绿帆号”', resolved: false },
      { id: 'poi_c1', x: 820, kind: 'COMBAT', templateId: 'l0_patrol_skiff', label: '烟民斥候快艇', resolved: false },
      { id: 'poi_b2', x: 1280, kind: 'BOARDING', templateId: 'survivor_raft_broken_mast', label: '求生木筏“断桅三号”', resolved: false },
      { id: 'poi_c2', x: 1760, kind: 'COMBAT', templateId: 'l1_smoker_twin_jet', label: '烟民双联摩托艇', resolved: false },
      { id: 'poi_b3', x: 2220, kind: 'BOARDING', templateId: 'derelict_smoker_barge', label: '搁浅半沉补给驳船', resolved: false },
      { id: 'poi_c3', x: 2780, kind: 'COMBAT', templateId: 'l2_armored_raider', label: '烟民装甲劫掠船', resolved: false },
      { id: 'poi_b4', x: 3250, kind: 'BOARDING', templateId: 'blackmarket_chirurgeon_molt', label: '黑市改装船“蜕壳号”', resolved: false },
      { id: 'poi_boss', x: 3920, kind: 'COMBAT', templateId: 'l3_boss_iron_reef', label: '章节Boss“铁礁号”旗舰', resolved: false },
      { id: 'poi_peak', x: 4520, kind: 'DRYLAND', templateId: 'dryland_peak', label: '云端山巅陆地礁岸', resolved: false }
    ];
  }

  // LocalStorage persistence wrapped safely in try/catch
  function saveProgress() {
    try {
      const payload = {
        dayCycle: STATE.dayCycle,
        worldX: STATE.worldX,
        weather: STATE.weather,
        pursuitHeat: STATE.pursuitHeat,
        diveGearLevel: STATE.diveGearLevel,
        shipHullLevel: STATE.shipHullLevel,
        unlockedMutations: STATE.unlockedMutations,
        mutationScore: STATE.mutationScore,
        atollRejection: STATE.atollRejection,
        resources: STATE.resources,
        cluesFound: STATE.cluesFound,
        clueTexts: STATE.clueTexts,
        installedRooms: STATE.installedRooms,
        hasSlagNet: STATE.hasSlagNet,
        drylandReached: STATE.drylandReached,
        endlessMode: STATE.endlessMode,
        rosterIds: STATE.roster.map((c) => c.id),
        resolvedPOIs: STATE.worldPOIs.filter((p) => p.resolved).map((p) => p.id)
      };
      window.localStorage.setItem('sunken_city_v1_save', JSON.stringify(payload));
    } catch (_e) {
      // Ignore storage quota / sandbox restrictions cleanly
    }
  }

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem('sunken_city_v1_save');
      if (!raw) return false;
      const p = JSON.parse(raw);
      if (!p || !p.resources) return false;
      STATE.dayCycle = p.dayCycle || 1;
      STATE.worldX = Number.isFinite(p.worldX) ? p.worldX : 180;
      STATE.weather = p.weather || 'clear';
      STATE.pursuitHeat = p.pursuitHeat || 12;
      STATE.diveGearLevel = p.diveGearLevel || 1;
      STATE.shipHullLevel = p.shipHullLevel || 2;
      STATE.unlockedMutations = Array.isArray(p.unlockedMutations) ? p.unlockedMutations : [];
      STATE.mutationScore = p.mutationScore || 0;
      STATE.atollRejection = p.atollRejection || 0;
      Object.assign(STATE.resources, p.resources);
      if (p.cluesFound) Object.assign(STATE.cluesFound, p.cluesFound);
      if (Array.isArray(p.clueTexts)) STATE.clueTexts = p.clueTexts;
      if (p.installedRooms) STATE.installedRooms = p.installedRooms;
      STATE.hasSlagNet = Boolean(p.hasSlagNet);
      STATE.drylandReached = Boolean(p.drylandReached);
      STATE.endlessMode = Boolean(p.endlessMode);
      if (Array.isArray(p.rosterIds) && p.rosterIds.length) {
        STATE.roster = p.rosterIds
          .map((id) => GD.CREW_POOL.find((c) => c.id === id))
          .filter(Boolean)
          .map((c) => JSON.parse(JSON.stringify(c)));
      }
      rebuildPlayerVessel();
      generateWorldPOIs();
      if (Array.isArray(p.resolvedPOIs)) {
        STATE.worldPOIs.forEach((poi) => {
          if (p.resolvedPOIs.includes(poi.id)) poi.resolved = true;
        });
      }
      return true;
    } catch (_e) {
      return false;
    }
  }

  // Bind Open-Source Pixel Icons into Top HUD
  function wireStaticIcons() {
    const pairs = [
      ['ico-compass', 'ui_compass'],
      ['ico-weather', 'ui_weather_clear'],
      ['ico-logbook', 'ui_logbook'],
      ['ico-water', 'icon_freshwater'],
      ['ico-crops', 'icon_seeds'],
      ['ico-soil', 'icon_soil'],
      ['ico-scrap', 'icon_scrap_metal'],
      ['ico-fuel', 'icon_fuel_drum'],
      ['ico-paper', 'icon_blueprint'],
      ['ico-mut', 'icon_mutation_gill'],
      ['ico-chart', 'ui_sea_chart'],
      ['ico-ship', 'ui_ship_status'],
      ['ico-lore', 'icon_sunken_relic'],
      ['ico-crew', 'crew_captain_1'],
      ['ico-sound', 'ui_noise_wave']
    ];
    pairs.forEach(([domId, spKey]) => {
      const el = document.getElementById(domId);
      if (el && ASSETS.sprites[spKey]) {
        el.src = ASSETS.sprites[spKey];
      }
    });
  }

  function updateTopHUD() {
    const z = getZoneAt(STATE.worldX);
    const zoneEl = document.getElementById('hud-zone-text');
    if (zoneEl) zoneEl.textContent = `${z.name} · ${Math.round(STATE.worldX)}m`;

    const wEl = document.getElementById('hud-weather-text');
    const wIco = document.getElementById('ico-weather');
    if (wEl) {
      wEl.textContent = STATE.weather === 'storm' ? '风暴翻底' : (STATE.weather === 'fog' ? '浓雾暗流' : '晴朗微流');
    }
    if (wIco) {
      const k = STATE.weather === 'storm' ? 'ui_storm' : 'ui_weather_clear';
      if (ASSETS.sprites[k]) wIco.src = ASSETS.sprites[k];
    }

    const clueEl = document.getElementById('hud-clue-text');
    if (clueEl) clueEl.textContent = `陆地线索 ${countClues()}/3`;

    ['water', 'crops', 'soil', 'scrap', 'fuel', 'paper', 'lore'].forEach((k) => {
      const el = document.getElementById('res-' + k);
      if (el) el.textContent = Math.floor(STATE.resources[k] || 0);
    });

    const mutEl = document.getElementById('res-mut');
    const mutPill = document.getElementById('hud-mut-pill');
    if (mutEl) mutEl.textContent = `${STATE.mutationScore}%`;
    if (mutPill) {
      mutPill.className = 'res-pill' + (STATE.atollRejection >= 60 ? ' danger' : '');
    }

    const crewCnt = document.getElementById('hud-crew-count');
    if (crewCnt) crewCnt.textContent = String(STATE.roster.length);
  }

  // Render Bottom Contextual Action Bar per Game Mode
  function renderBottomDock() {
    const dock = document.getElementById('bottom-dock');
    const pad = document.getElementById('touch-pad');
    if (!dock) return;

    if (pad) {
      pad.style.display = (STATE.mode === 'DIVE' && window.innerWidth <= 900) ? 'grid' : 'none';
    }

    if (STATE.mode === 'SHIP') {
      const nearPOI = findNearbyPOI();
      let poiBtn = '';
      if (nearPOI) {
        if (nearPOI.kind === 'COMBAT') {
          poiBtn = `<button type="button" class="dock-btn action-battle" data-action="trigger-poi">⚔️ 迎战：${nearPOI.label}</button>`;
        } else if (nearPOI.kind === 'BOARDING') {
          poiBtn = `<button type="button" class="dock-btn action-board" data-action="trigger-poi">🤝 接舷：${nearPOI.label}</button>`;
        } else if (nearPOI.kind === 'DRYLAND') {
          poiBtn = `<button type="button" class="dock-btn action-board" data-action="trigger-poi">⛰️ 登顶山巅陆地！</button>`;
        }
      }
      dock.innerHTML = `
        <div class="hud-group">
          <button type="button" class="dock-btn ${STATE.sailInput < 0 ? 'amber' : ''}" data-action="sail-west">◀ 西航 (A)</button>
          <button type="button" class="dock-btn ${STATE.sailInput === 0 ? 'primary' : ''}" data-action="sail-stop">⚓ 停泊稳船</button>
          <button type="button" class="dock-btn ${STATE.sailInput > 0 ? 'amber' : ''}" data-action="sail-east">东航山巅 (D) ▶</button>
        </div>
        <div class="hud-group">
          <button type="button" class="dock-btn action-dive" data-action="start-dive">🤿 派遣深潜</button>
          <button type="button" class="dock-btn action-skiff" data-action="start-skiff">🚣 放小艇捞钓</button>
          ${poiBtn}
          <button type="button" class="dock-btn" data-action="run-cycle" title="蒸馏造水、苗床收成、解析遗物并修整船员">⏳ 推进生产日 (第${STATE.dayCycle}日)</button>
        </div>
      `;
    } else if (STATE.mode === 'DIVE') {
      const canSurface = STATE.diveCtrl && STATE.diveCtrl.y <= 18;
      dock.innerHTML = `
        <div class="hud-group">
          <button type="button" class="dock-btn" data-action="dive-cut">⛏️ 切割打捞附近遗物 (E)</button>
          <button type="button" class="dock-btn" data-action="dive-harpoon">🔱 发射声波鱼叉 (点击海面/Space)</button>
          <button type="button" class="dock-btn" data-action="dive-lamp">🔦 探照灯开关 (F)</button>
          <button type="button" class="dock-btn" data-action="toggle-dpad">🕹️ 虚拟摇杆</button>
        </div>
        <div class="hud-group">
          <button type="button" class="dock-btn ${canSurface ? 'action-skiff' : ''}" data-action="dive-surface">
            ${canSurface ? '⬆️ 浮出水面返舱结算' : '⬆️ 紧急绞盘上浮（有减压损耗）'}
          </button>
        </div>
      `;
    } else if (STATE.mode === 'SKIFF') {
      const nav = STATE.skiffCtrl ? STATE.skiffCtrl.getReturnNavigation() : { canDock: true, returnDistance: 0 };
      dock.innerHTML = `
        <div class="hud-group">
          <button type="button" class="dock-btn" data-action="skiff-left">◀ 划向西 (A)</button>
          <button type="button" class="dock-btn" data-action="skiff-right">划向东 (D) ▶</button>
          <button type="button" class="dock-btn action-dive" data-action="skiff-hook">🪝 发射打捞钩爪 (点击漂浮物)</button>
          <button type="button" class="dock-btn action-board" data-action="skiff-fish">🎣 涌泡区抛竿搏鱼</button>
        </div>
        <div class="hud-group">
          <button type="button" class="dock-btn action-skiff" data-action="skiff-dock">
            ⚓ ${nav.returnDistance <= 38 ? '靠泊母船入舱' : `划回母船 (${Math.round(nav.returnDistance)}m)`}
          </button>
        </div>
      `;
    } else if (STATE.mode === 'BATTLE') {
      const bc = STATE.battleCtrl;
      const ts = bc ? bc.timeScale : 1;
      const part = bc ? bc.selectedTargetPart : 'WATERLINE_HULL';
      const canBoard = bc && bc.canBoardEnemy;
      dock.innerHTML = `
        <div class="hud-group">
          <button type="button" class="dock-btn ${ts === 0 ? 'amber' : ''}" data-action="battle-speed" data-speed="0">⏸️ 战术暂停 (Space)</button>
          <button type="button" class="dock-btn ${ts === 0.25 ? 'amber' : ''}" data-action="battle-speed" data-speed="0.25">🐢 25%战术缓速</button>
          <button type="button" class="dock-btn ${ts === 1 ? 'primary' : ''}" data-action="battle-speed" data-speed="1">▶️ 正常1x</button>
        </div>
        <div class="hud-group">
          <button type="button" class="dock-btn ${part === 'WATERLINE_HULL' ? 'action-battle' : ''}" data-action="aim-part" data-part="WATERLINE_HULL">🎯 瞄水线壳(进水)</button>
          <button type="button" class="dock-btn ${part === 'CANNON_BAY' ? 'action-battle' : ''}" data-action="aim-part" data-part="CANNON_BAY">🎯 瞄火炮(哑火)</button>
          <button type="button" class="dock-btn ${part === 'ENGINE_SAIL' ? 'action-battle' : ''}" data-action="aim-part" data-part="ENGINE_SAIL">🎯 瞄引擎(失速)</button>
          <button type="button" class="dock-btn ${part === 'CARGO_HOLD' ? 'action-battle' : ''}" data-action="aim-part" data-part="CARGO_HOLD">🎯 瞄货舱(爆物)</button>
          ${canBoard ? '<button type="button" class="dock-btn action-board" data-action="battle-board">🤝 敌船失速·跳帮夺船！</button>' : ''}
          <button type="button" class="dock-btn" data-action="battle-retreat">💨 烧2燃油脱战</button>
        </div>
      `;
    }
  }

  function findNearbyPOI() {
    for (let i = 0; i < STATE.worldPOIs.length; i++) {
      const p = STATE.worldPOIs[i];
      if (!p.resolved && Math.abs(p.x - STATE.worldX) <= 135) {
        return p;
      }
    }
    return null;
  }

  // Update Contextual Sub-HUD Pill at Top of Canvas
  function updateSubHUD() {
    const el = document.getElementById('sub-hud-overlay');
    if (!el) return;

    if (STATE.mode === 'SHIP' && STATE.playerVessel) {
      const v = STATE.playerVessel;
      const waterPct = Math.round((v.totalWaterMass / Math.max(1, v.maxBuoyancyCapacity)) * 100);
      const buoyPct = clamp(Math.round(v.buoyancyRatio * 100), 0, 100);
      const near = findNearbyPOI();
      el.innerHTML = `
        <div class="meter-mini" title="储备浮力（进水或过重会压低浮力导致下沉）">
          <span>🛡️ 浮力稳性</span>
          <div class="meter-track"><div class="meter-fill" style="width:${buoyPct}%;background:${buoyPct < 25 ? '#ef4444' : '#38bdf8'};"></div></div>
          <span>${buoyPct}%</span>
        </div>
        <div class="meter-mini" title="舱内总进水负载（点击舱间水密门可阻断BFS蔓延）">
          <span>🌊 舱底积水</span>
          <div class="meter-track"><div class="meter-fill" style="width:${clamp(waterPct,0,100)}%;background:#0ea5e9;"></div></div>
          <span>${waterPct}%</span>
        </div>
        <span style="font-size:12px;color:#cbd5e1;">倾角 ${v.trimAngleDeg.toFixed(1)}° · 点击船舱隔舱门可开关阻水</span>
        ${near ? `<span class="tag-chip gold">📡 发现目标：${near.label}</span>` : ''}
      `;
    } else if (STATE.mode === 'DIVE' && STATE.diveCtrl) {
      const d = STATE.diveCtrl;
      const airPct = clamp(Math.round((d.air / Math.max(1, d.maxAir)) * 100), 0, 100);
      const decPct = clamp(Math.round(d.decompression), 0, 100);
      const noiPct = clamp(Math.round(d.noise), 0, 100);
      const tenPct = clamp(Math.round(d.anchorTension * 100), 0, 100);
      const band = getDepthBandAt(d.y);
      el.innerHTML = `
        <span class="tag-chip">${band.name} · 水深 ${Math.round(d.y)}m</span>
        <div class="meter-mini"><span>🫧气量</span><div class="meter-track"><div class="meter-fill" style="width:${airPct}%;background:${airPct < 25 ? '#ef4444' : '#38bdf8'};"></div></div><span>${Math.ceil(d.air)}s</span></div>
        <div class="meter-mini"><span>⚠️减压</span><div class="meter-track"><div class="meter-fill" style="width:${decPct}%;background:#f59e0b;"></div></div><span>${decPct}%</span></div>
        <div class="meter-mini"><span>((•))噪声</span><div class="meter-track"><div class="meter-fill" style="width:${noiPct}%;background:#a855f7;"></div></div></div>
        <div class="meter-mini"><span>⚓锚张力</span><div class="meter-track"><div class="meter-fill" style="width:${tenPct}%;background:${tenPct > 80 ? '#ef4444' : '#22c55e'};"></div></div><span>${tenPct}%</span></div>
        <span style="font-size:12px;">🎒 ${d.usedBackpackSlots}/${d.maxBackpackSlots}格 (${d.cargoWeight.toFixed(1)}kg) · ❤️${Math.ceil(d.hp)}</span>
      `;
    } else if (STATE.mode === 'SKIFF' && STATE.skiffCtrl) {
      const sk = STATE.skiffCtrl;
      const nav = sk.getReturnNavigation();
      el.innerHTML = `
        <span class="tag-chip">🚣 小艇探索 · 母船随风漂移中</span>
        <span style="font-size:12px;">距母船 <b>${Math.round(nav.returnDistance)}m</b> (${nav.returnDirection === 'WEST_LEFT' ? '◀ 在西侧' : '在东侧 ▶'})</span>
        <span style="font-size:12px;">📦 已捞获 <b>${sk.collectedCargo.length}</b> 件</span>
        <span style="font-size:12px;">❤️ 艇体 ${Math.round(sk.hp)}%</span>
      `;
    } else if (STATE.mode === 'BATTLE' && STATE.battleCtrl) {
      const bc = STATE.battleCtrl;
      const eWater = Math.round((bc.enemyVessel.totalWaterMass / Math.max(1, bc.enemyVessel.maxBuoyancyCapacity)) * 100);
      const pWater = Math.round((bc.playerVessel.totalWaterMass / Math.max(1, bc.playerVessel.maxBuoyancyCapacity)) * 100);
      el.innerHTML = `
        <span class="tag-chip neg">⚔️ 海战结构对耗 (${bc.timeScale === 0 ? '已战术暂停' : bc.timeScale + 'x'})</span>
        <span style="font-size:12px;">我方进水 <b>${pWater}%</b></span>
        <span style="font-size:12px;color:#fca5a5;">敌舰【${bc.enemyVessel.name}】进水 <b>${eWater}%</b> · 推进力 ${Math.round(bc.enemyVessel.getPropulsionRatio()*100)}%</span>
        <span style="font-size:11px;color:#94a3b8;">提示：点我方隔舱门阻水，点敌舰部位切换集火目标</span>
      `;
    }
  }

  // ==================== DISPATCH MODE A: DEEP DIVING ====================
  function startDiveExpedition() {
    if (STATE.mode !== 'SHIP') return;
    STATE.sailInput = 0;
    SFX.unlock();
    SFX.playSplash(1.0);

    const gear = getDiveGearSpec();
    const diverCrew = STATE.roster.find((c) => c.preferredRole === 'diver') || STATE.roster[0];
    const crewO2Mult = diverCrew && diverCrew.id === 'ah_che' ? 1.18 : 1.0;
    const gillMult = hasMutation('gill_slits') ? 1.45 : 1.0;
    const finMult = hasMutation('webbed_limbs') ? 1.32 : 1.0;
    const maxDepthZone = getZoneAt(STATE.worldX).maxSeafloorDepth || 330;

    // Spawn rich underwater salvage nodes across 4 depth bands based on current zone!
    const zone = getZoneAt(STATE.worldX);
    const candidates = GD.SALVAGE_ITEMS.filter((it) => !it.isSurfaceFloat || it.zones.includes(zone.id));
    const nodes = [];
    const bandRanges = [
      { band: 'euphotic', yMin: 18, yMax: 58, count: 4 },
      { band: 'twilight', yMin: 68, yMax: Math.min(155, maxDepthZone), count: 5 },
      { band: 'sunken_city', yMin: 168, yMax: Math.min(265, maxDepthZone), count: 5 },
      { band: 'abyssal', yMin: 275, yMax: Math.min(345, maxDepthZone), count: 3 }
    ];

    bandRanges.forEach((br) => {
      if (br.yMin >= br.yMax) return;
      const bandItems = candidates.filter((it) => it.depthBands.includes(br.band));
      const pool = bandItems.length ? bandItems : GD.SALVAGE_ITEMS;
      for (let i = 0; i < br.count; i++) {
        const spec = pickRandom(pool);
        const tierMap = { intact: 'INTACT', damaged: 'DAMAGED', fragment: 'SCRAP' };
        nodes.push({
          id: 'node_' + br.band + '_' + i,
          itemId: spec.id,
          name: spec.name,
          tier: tierMap[spec.conditionTier] || 'DAMAGED',
          conditionTier: spec.conditionTier,
          x: STATE.worldX + randRange(-105, 105),
          y: randRange(br.yMin, br.yMax),
          weight: spec.weightKg,
          slots: spec.gridSlots,
          value: spec.barterValue,
          cutDuration: clamp(spec.excavateTimeSec * 0.55, 0.8, 3.2),
          polluted: Boolean(spec.isOily),
          spec: spec,
          harvested: false
        });
      }
    });

    // Predators scaled to depth bands
    const predators = [
      {
        id: 'pred_twilight_shark',
        species: 'mutant_shark',
        name: '暮光嗜血鲨',
        x: STATE.worldX + 68,
        y: 110,
        vx: -2.0,
        vy: 0,
        hp: 70,
        patrolSpeed: 2.2,
        chaseSpeed: 6.0,
        hearingSensitivity: 18,
        aggroRadius: 18,
        attackDamage: 14,
        attackCooldown: 0,
        state: 'PATROL',
        targetX: STATE.worldX,
        targetY: 110
      },
      {
        id: 'pred_city_crab',
        species: 'ruin_crab',
        name: '沉城装甲巨蟹',
        x: STATE.worldX - 55,
        y: 205,
        vx: 1.4,
        vy: 0,
        hp: 95,
        patrolSpeed: 1.6,
        chaseSpeed: 4.8,
        hearingSensitivity: 16,
        aggroRadius: 16,
        attackDamage: 18,
        attackCooldown: 0,
        state: 'PATROL',
        targetX: STATE.worldX,
        targetY: 205
      },
      {
        id: 'pred_abyss_angler',
        species: 'abyss_angler',
        name: '深渊冷光巨鮟鱇',
        x: STATE.worldX + 42,
        y: 295,
        vx: -1.1,
        vy: 0,
        hp: 120,
        patrolSpeed: 1.4,
        chaseSpeed: 5.5,
        hearingSensitivity: 13,
        aggroRadius: 20,
        attackDamage: 22,
        attackCooldown: 0,
        state: 'PATROL',
        targetX: STATE.worldX,
        targetY: 295
      }
    ];

    const anchorCap = 175 + (STATE.diveGearLevel - 1) * 48 + (hasMutation('abyssal_periosteum') ? 65 : 0);
    STATE.diveCtrl = new SC.DiveController({
      shipX: STATE.worldX,
      shipDriftSpeed: STATE.weather === 'storm' ? 1.15 : 0.38,
      startX: STATE.worldX,
      startY: 8,
      baseAir: gear.stats.maxOxygenSec || 75,
      gearAirMult: crewO2Mult,
      gillMutationMult: gillMult,
      baseSwimSpeed: (7.5 + STATE.diveGearLevel * 1.1) * finMult,
      maxBackpackSlots: gear.stats.bagSlots + 2,
      maxWeightCapacity: 38 + STATE.diveGearLevel * 12,
      anchorLength: anchorCap,
      salvageNodes: nodes,
      predators: predators
    });
    STATE.diveCtrl.input.lampOn = true;
    STATE.anchorDilemmaOpen = false;
    STATE.mode = 'DIVE';
    renderBottomDock();
    showToast(`🤿 ${diverCrew ? diverCrew.name : '潜员'}已入水！WASD游动，近距离按 E 切割遗物，点击海面射鱼叉。`, 'info');
  }

  function tryCutNearestSalvage() {
    const d = STATE.diveCtrl;
    if (!d || d.state !== 'DIVING') return;
    let best = null;
    let bestDist = 18;
    d.salvageNodes.forEach((n) => {
      if (n.harvested) return;
      const dist = Math.hypot(n.x - d.x, n.y - d.y);
      if (dist < bestDist) {
        bestDist = dist;
        best = n;
      }
    });
    if (!best) {
      showToast('附近 18m 内没有可切割的遗物节点，请游近发光箱体。', 'warn');
      return;
    }
    if (d.usedBackpackSlots + best.slots > d.maxBackpackSlots) {
      showToast(`水下背包格位不足（需 ${best.slots} 格）！请先上浮返舱或升级潜具。`, 'warn');
      return;
    }
    d._targetNodeRef = best;
    d.startCuttingSalvage({
      id: best.id,
      name: best.name,
      tier: best.tier,
      weight: best.weight,
      slots: best.slots,
      value: best.value,
      polluted: best.polluted,
      cutDuration: best.cutDuration
    });
    SFX.playBubble(1.2);
    showToast(`⛏️ 正在切割【${best.name}】…注意扩散声波环会惊动掠食者！`, 'info');
  }

  function finishDiveAndSettle(forcedEmergency = false) {
    const d = STATE.diveCtrl;
    if (!d) return;
    const summary = d.settleSurfacing(forcedEmergency);
    STATE.worldX = clamp(d.shipX, 0, 4650);
    SFX.setDepthFilter(0);
    SFX.playSplash(0.8);

    let gainedScrap = 0;
    let gainedPaper = 0;
    let gainedSoil = 0;
    let gainedWater = 0;
    let cluesUnlocked = [];

    summary.keptItems.forEach((it) => {
      const node = d.salvageNodes.find((n) => n.id === it.id);
      const spec = node ? node.spec : GD.SALVAGE_ITEMS.find((s) => s.name === it.name);
      if (spec) {
        if (spec.isOily) {
          STATE.unwashedSalvage.push(spec);
        } else {
          const dy = spec.directYield || {};
          if (dy.scrap) { STATE.resources.scrap += dy.scrap; gainedScrap += dy.scrap; }
          if (dy.paper) { STATE.resources.paper += dy.paper; gainedPaper += dy.paper; }
          if (dy.soil) { STATE.resources.soil += dy.soil; gainedSoil += dy.soil; }
          if (dy.water) { STATE.resources.water += dy.water; gainedWater += dy.water; }
          if (dy.fuel) { STATE.resources.fuel += dy.fuel; }
          if (dy.crops) { STATE.resources.crops += dy.crops; }
          if (spec.researchOutput) {
            STATE.storedRelics.push(spec);
          }
        }
        if (spec.mapClue && !STATE.cluesFound[spec.mapClue.sourceType]) {
          STATE.cluesFound[spec.mapClue.sourceType] = true;
          STATE.clueTexts.push(spec.mapClue);
          STATE.pursuitHeat = clamp(STATE.pursuitHeat + (spec.mapClue.exposureHeat || 10), 0, 100);
          cluesUnlocked.push(spec.mapClue.title);
        }
      } else {
        STATE.resources.scrap += 5;
        gainedScrap += 5;
      }
    });

    STATE.mode = 'SHIP';
    STATE.diveCtrl = null;
    updateTopHUD();
    renderBottomDock();
    saveProgress();

    openModal('🤿 下潜返舱结算', `
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div>
          剩余气量比例：<b>${Math.round(summary.remainingAirRatio * 100)}%</b>
          ${summary.emergency ? '<span class="tag-chip neg">气量耗尽紧急上浮（按滑杆规则仅保留 1 件）</span>' : '<span class="tag-chip pos">安全返船</span>'}
        </div>
        <div>带回物资：<b>${summary.keptItems.length}</b> 件 ${summary.lostItems.length ? `（滑落遗失 ${summary.lostItems.length} 件）` : ''}</div>
        <div class="info-card">
          <div>直接拆解入库：⚙️废铁 +${gainedScrap} · 📜纸卷 +${gainedPaper} · 🟫黑土 +${gainedSoil} · 💧清水 +${gainedWater}</div>
          <div>待研究完整遗物：<b>${STATE.storedRelics.length}</b> 件（可在【造船/改造 → 旧世研究】解析图纸与知识点）</div>
          ${STATE.unwashedSalvage.length ? `<div style="color:#fcd34d;">🛢️ 待清洗油污件：<b>${STATE.unwashedSalvage.length}</b> 件（推进生产日自动由排泵清洗入库）</div>` : ''}
        </div>
        ${cluesUnlocked.length ? `<div class="info-card" style="border-color:#fbbf24;"><h4>🗺️ 拼出新陆地航向线索！</h4><div>获得【${cluesUnlocked.join('、')}】，主线三源进度 <b>${countClues()}/3</b>！</div></div>` : ''}
      </div>
    `);
  }

  // v1.0 Anchor Tension 100% Tactical Choice Modal (Replaces v0.9 instant rope-snap softlock!)
  function openAnchorTensionDilemma() {
    const d = STATE.diveCtrl;
    if (!d || STATE.anchorDilemmaOpen) return;
    STATE.anchorDilemmaOpen = true;
    SFX.playSonarWarn();

    openModal('⚓ 锚绳满张力声呐警报 (100%)', `
      <p>海面风流正在拖拽母船漂移，锚绳已绷紧至极限！请选择应对方案（v1.0 风险博弈机制）：</p>
      <div class="grid-cards">
        <div class="info-card">
          <h4>🛢️ 引擎点火顶流稳船</h4>
          <p style="color:#94a3b8;font-size:12px;">消耗母船 <b>1 份燃油</b> 逆流回拉至你的正上方，锚绳张力归零，继续安心深潜。</p>
          <button type="button" class="dock-btn amber" data-action="anchor-choice" data-choice="fuel" ${STATE.resources.fuel < 1 ? 'disabled' : ''}>
            消耗 1 燃油稳船 (余 ${Math.floor(STATE.resources.fuel)})
          </button>
        </div>
        <div class="info-card">
          <h4>⚙️ 紧急绞盘强行拉回</h4>
          <p style="color:#94a3b8;font-size:12px;">不耗燃油，立刻将潜员高速拽回母船，但承受 <b>减压病冲击</b>，保留全部已捞背包物品。</p>
          <button type="button" class="dock-btn action-dive" data-action="anchor-choice" data-choice="winch">
            绞盘紧急回收返船
          </button>
        </div>
        <div class="info-card">
          <h4>📦 抛弃最重打捞件卸荷</h4>
          <p style="color:#94a3b8;font-size:12px;">丢弃背包中最重的 1 件物品并顺锚绳上浮 35m，缓解锚绳张力。</p>
          <button type="button" class="dock-btn" data-action="anchor-choice" data-choice="drop">
            弃重上浮 35m
          </button>
        </div>
      </div>
    `);
  }

  // ==================== DISPATCH MODE B: SKIFF (HOOK + DUAL-BAR FISHING) ====================
  function startSkiffExpedition() {
    if (STATE.mode !== 'SHIP') return;
    STATE.sailInput = 0;
    SFX.unlock();
    SFX.playSplash(0.7);

    const sk = new SC.SkiffController({
      startX: STATE.worldX + 16,
      motherShipX: STATE.worldX,
      windSpeed: STATE.weather === 'storm' ? 1.6 : 0.55,
      currentSpeed: 0.35
    });
    sk.spawnCurrentBeltFlotsam(STATE.worldX + 55);
    sk.spawnCurrentBeltFlotsam(STATE.worldX - 65);
    if (STATE.weather === 'storm') {
      sk.triggerStormTurnover(STATE.worldX + 85);
    }
    // Add 2 reef hazards for snag tactical choice
    sk.reefs = [
      { id: 'reef_1', x: STATE.worldX + 72, y: 16, radius: 5.5 },
      { id: 'reef_2', x: STATE.worldX - 58, y: 18, radius: 5.5 }
    ];
    // Generate 3 bubbling fish shoals
    STATE.fishShoals = [
      { x: STATE.worldX - 42, bonusLevel: 1 },
      { x: STATE.worldX + 46, bonusLevel: 2 },
      { x: STATE.worldX + 105, bonusLevel: 3 }
    ];

    STATE.skiffCtrl = sk;
    STATE.mode = 'SKIFF';
    renderBottomDock();
    showToast('🚣 小艇已放水！点击海面漂浮箱发射物理钩爪，或在涌泡鱼群处抛竿垂钓。', 'info');
  }

  function startFishingAtSkiff() {
    const sk = STATE.skiffCtrl;
    if (!sk) return;
    const zone = getZoneAt(STATE.worldX);
    const pool = GD.FISH_SPECIES.filter((f) => f.zones.includes(zone.id));
    const chosen = pickRandom(pool.length ? pool : GD.FISH_SPECIES);

    const greenWidth = clamp(
      (chosen.safeZoneWidth || 0.28) + (STATE.diveGearLevel - 1) * 0.025,
      0.2,
      0.46
    );
    sk.startFishing({
      fishId: chosen.id,
      fishName: chosen.name,
      baseQuality: STATE.weather === 'storm' ? 2 : 1,
      baseWeight: 2.5,
      baseValue: 26,
      greenBarSize: greenWidth,
      aggressiveness: clamp((chosen.difficultySpeed || 1.2) * 0.72, 0.65, 1.85),
      specialEventType: chosen.type === 'special_event' ? 'CASTAWAY_OR_CLUE' : null
    });
    sk.activeFishing._gdSpec = chosen;
    SFX.playSplash(0.55);

    const overlay = document.getElementById('fishing-overlay');
    const title = document.getElementById('fish-title');
    if (title) title.textContent = `🎣 咬钩：${chosen.name}`;
    if (overlay) overlay.style.display = 'block';
  }

  function openPostCatchModal(fishSpec, isPerfect) {
    const overlay = document.getElementById('fishing-overlay');
    if (overlay) overlay.style.display = 'none';
    if (!fishSpec) return;

    const opts = fishSpec.postCatchOptions;
    const keys = ['live_keep', 'bleed_preserve', 'dissect_roe'];
    const cardsHtml = keys.map((k) => {
      const o = opts[k];
      if (!o) return '';
      return `
        <div class="info-card">
          <h4>${o.label}</h4>
          <p style="font-size:12px;color:#cbd5e1;margin:0;">${o.note}</p>
          <div style="font-size:11px;color:#fde68a;">
            占格 ${o.gridSlots} · 重量 ${o.weightKg}kg ${o.barterValue ? `· 估值 ${o.barterValue}` : ''}
          </div>
          <button type="button" class="dock-btn teal" data-action="fish-post-choice" data-key="${k}">
            选择此处理方式
          </button>
        </div>
      `;
    }).join('');

    STATE._pendingFishSpec = { fishSpec, isPerfect };
    SFX.playHookCatch();
    openModal(`🐟 钓获成功：${fishSpec.name} ${isPerfect ? '（★完美钓鱼 收益+50%）' : ''}`, `
      <p style="margin-top:0;color:#94a3b8;">${fishSpec.description}</p>
      <div class="grid-cards">${cardsHtml}</div>
    `);
  }

  function dockSkiffBackToMotherShip() {
    const sk = STATE.skiffCtrl;
    if (!sk) return;
    STATE.worldX = clamp(sk.motherShipX, 0, 4650);
    let scrapAdd = 0;
    let waterAdd = 0;
    let fuelAdd = 0;
    let cropsAdd = 0;
    let loreAdd = 0;

    sk.collectedCargo.forEach((c) => {
      if (c.type === 'oil_drum') { fuelAdd += 2; scrapAdd += 2; }
      else if (c.type === 'freshwater') { waterAdd += 3; }
      else if (c.type === 'storm_chest' || c.stormRare) {
        loreAdd += 3;
        scrapAdd += 6;
        STATE.resources.paper += 1;
        if (!STATE.cluesFound.abyss_log) {
          STATE.cluesFound.abyss_log = true;
          STATE.clueTexts.push({
            sourceType: 'abyss_log',
            sourceLabel: '深渊航志',
            title: '风暴翻底的钛合金黑匣航志',
            text: '“海平面停止上涨前的最后测绘坐标：北纬山脊线位于东向 4520m 雾墙之后。”'
          });
          showToast('🗺️ 从风暴深渊宝箱中发现了【深渊航志】陆地线索！', 'good');
        }
      } else if (c.type === 'algae') {
        cropsAdd += 2;
      } else {
        scrapAdd += 5;
        if (Math.random() < 0.35) waterAdd += 1;
      }
    });

    STATE.resources.scrap += scrapAdd;
    STATE.resources.water += waterAdd;
    STATE.resources.fuel += fuelAdd;
    STATE.resources.crops += cropsAdd;
    STATE.resources.lore += loreAdd;

    const overlay = document.getElementById('fishing-overlay');
    if (overlay) overlay.style.display = 'none';

    STATE.skiffCtrl = null;
    STATE.mode = 'SHIP';
    updateTopHUD();
    renderBottomDock();
    saveProgress();
    SFX.playTradeSuccess();
    showToast(`⚓ 小艇已靠泊入舱！收获 废铁+${scrapAdd} 清水+${waterAdd} 燃油+${fuelAdd} 口粮+${cropsAdd} 知识+${loreAdd}`, 'good');
  }

  // ==================== DISPATCH MODE C: TACTICAL SEA BATTLE & BOARDING ====================
  function startSeaBattle(templateId, poiRef = null) {
    const spec = GD.ENCOUNTERS.combatVessels.find((e) => e.id === templateId) || GD.ENCOUNTERS.combatVessels[1];
    SFX.unlock();
    SFX.playWaterAlarm();

    const cols = clamp(spec.gridVessel.cols || 3, 2, 4);
    const enemy = SC.NavalBattleController.createEnemyVessel({
      id: spec.id,
      name: spec.name,
      cols: cols
    });
    // Scale enemy HP according to tier
    const hpMult = spec.tier === 'L0' ? 0.65 : (spec.tier === 'L1' ? 0.85 : (spec.tier === 'L2' ? 1.1 : 1.4));
    for (let r = 0; r < enemy.rows; r++) {
      for (let c = 0; c < enemy.cols; c++) {
        const cell = enemy.getCell(r, c);
        if (cell) {
          cell.maxHp = Math.round(cell.maxHp * hpMult);
          cell.hp = cell.maxHp;
        }
      }
    }

    STATE.battleCtrl = new SC.NavalBattleController({
      playerVessel: STATE.playerVessel,
      enemyVessel: enemy,
      timeScale: spec.recommendedTimeScale || 1.0,
      playerReloadSec: 2.6,
      enemyReloadSec: spec.tier === 'L0' ? 4.4 : 3.6,
      autoFireWhenReady: true,
      enemyAiEnabled: true
    });
    STATE.battleCtrl._spec = spec;
    STATE.battleCtrl._poiRef = poiRef;
    STATE.mode = 'BATTLE';
    renderBottomDock();
    showToast(`⚔️ 遭遇【${spec.name}】！按 Space 可随时战术暂停布置集火部位与关闭水密隔舱门。`, 'warn');
  }

  function finishBattleVictory(reason) {
    const bc = STATE.battleCtrl;
    if (!bc) return;
    const spec = bc._spec;
    if (bc._poiRef) bc._poiRef.resolved = true;

    const scrapGain = Math.round(randRange(spec.lootTable.scrap[0], spec.lootTable.scrap[1])) + bc.spilledLoot.length * 3;
    const fuelGain = Math.round(randRange(spec.lootTable.fuel[0], spec.lootTable.fuel[1]));
    const paperGain = Math.random() < (spec.lootTable.paperChance || 0.35) ? 1 : 0;
    STATE.resources.scrap += scrapGain;
    STATE.resources.fuel += fuelGain;
    STATE.resources.paper += paperGain;
    STATE.resources.lore += 2;

    let clueNote = '';
    if (spec.tier === 'L3' && !STATE.cluesFound.relic_rubbing) {
      STATE.cluesFound.relic_rubbing = true;
      STATE.clueTexts.push({
        sourceType: 'relic_rubbing',
        sourceLabel: '旧物拓印',
        title: '铁礁号舰桥青铜海图拓片',
        text: '旗舰海图室烙印着旧世界等高线：海拔 880 米以上的山脊就在东经迷雾带 4520m！'
      });
      clueNote = '<div class="tag-chip gold">🗺️ 夺获旗舰青铜海图拓片（陆地线索 +1）！</div>';
    }

    STATE.battleCtrl = null;
    STATE.mode = 'SHIP';
    SFX.playVictory();
    updateTopHUD();
    renderBottomDock();
    saveProgress();

    openModal('🏆 海战胜利结算', `
      <p>敌舰【${spec.name}】已${reason === 'BOARDED' ? '被我方跳帮接管控制' : '进水倾覆沉没'}！</p>
      <div class="info-card">
        <div>缴获战利品：⚙️废铁 +${scrapGain} · 🛢️燃油 +${fuelGain} · 📜纸卷 +${paperGain} · 🔬知识 +2</div>
        ${clueNote}
      </div>
    `);
  }

  // Short-Scene Boarding Encounter (Dialogue + Inverted-Price Barter Trade + Crew Recruitment)
  function startBoardingEncounter(templateId, poiRef = null) {
    const enc = GD.ENCOUNTERS.boardingEvents.find((b) => b.id === templateId) || GD.ENCOUNTERS.boardingEvents[0];
    STATE.boardingCtx = {
      enc: enc,
      poiRef: poiRef,
      nodeId: enc.dialogueTree.entryNode,
      bypassBoycott: false,
      discountMult: 1.0,
      stocks: JSON.parse(JSON.stringify(enc.tradeInventory || []))
    };
    renderBoardingModal();
  }

  function renderBoardingModal() {
    const ctx = STATE.boardingCtx;
    if (!ctx) return;
    const node = ctx.enc.dialogueTree.nodes[ctx.nodeId];
    if (!node) {
      closeModal();
      return;
    }

    const choicesHtml = (node.choices || []).map((ch, idx) => {
      if (ch.reqMutationMax !== undefined && STATE.atollRejection > ch.reqMutationMax && !ctx.bypassBoycott) {
        return '';
      }
      if (ch.reqMutationMin !== undefined && STATE.atollRejection < ch.reqMutationMin) {
        return '';
      }
      let canAfford = true;
      if (ch.give) {
        Object.keys(ch.give).forEach((rk) => {
          if ((STATE.resources[rk] || 0) < ch.give[rk]) canAfford = false;
        });
      }
      if (ch.reqAnyResource) {
        canAfford = Object.keys(ch.reqAnyResource).some((rk) => (STATE.resources[rk] || 0) >= ch.reqAnyResource[rk]);
      }
      return `
        <button type="button" class="dock-btn" style="width:100%;justify-content:flex-start;text-align:left;"
          data-action="boarding-choice" data-idx="${idx}" ${!canAfford ? 'disabled' : ''}>
          ➤ ${ch.label}
        </button>
      `;
    }).join('');

    openModal(`🤝 接舷登船：${ctx.enc.name}`, `
      <div style="display:flex;gap:12px;align-items:flex-start;margin-bottom:12px;">
        <img src="${ASSETS.sprites.npc_atoll_trader || ''}" style="width:52px;height:52px;image-rendering:pixelated;background:#132a42;border-radius:8px;padding:4px;border:1px solid #38bdf8;" alt="" />
        <div class="info-card" style="flex:1;">
          <div style="color:#fde68a;font-weight:700;">${node.speaker}</div>
          <div style="color:#e2e8f0;">${node.text}</div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${choicesHtml}
      </div>
    `);
  }

  function openInvertedTradePanel() {
    const ctx = STATE.boardingCtx;
    if (!ctx) return;
    const effRej = ctx.bypassBoycott ? 0 : STATE.atollRejection;
    const rejPenalty = Math.round(effRej * 0.45);

    const rowsHtml = ctx.stocks.map((st, idx) => {
      const resDef = GD.RESOURCES[st.itemId];
      if (!resDef) return '';
      const buyScrapCost = Math.max(2, Math.ceil((resDef.baseValue * (st.priceMultiplier || 1) * ctx.discountMult * (1 + rejPenalty / 100)) / 2));
      return `
        <div class="info-card">
          <h4>${resDef.name} (库存 ${st.stock})</h4>
          <div style="font-size:12px;color:#94a3b8;">倒挂基准价：<b>${resDef.baseValue}</b> · 当前我方拥有：<b>${Math.floor(STATE.resources[st.itemId] || 0)}</b></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="hud-btn primary" data-action="trade-buy" data-idx="${idx}" data-cost="${buyScrapCost}"
              ${st.stock <= 0 || STATE.resources.scrap < buyScrapCost ? 'disabled' : ''}>
              用 ${buyScrapCost} 废铁换 1 ${resDef.name}
            </button>
            ${st.itemId !== 'scrap' ? `
              <button type="button" class="hud-btn amber" data-action="trade-sell" data-idx="${idx}"
                ${(STATE.resources[st.itemId] || 0) < 1 ? 'disabled' : ''}>
                卖 1 ${resDef.name} 换 +${Math.max(2, Math.floor(resDef.baseValue * 0.42))} 废铁
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');

    openModal(`⚖️ 倒挂物价交易舱 — ${ctx.enc.name}`, `
      <div style="margin-bottom:10px;font-size:12px;color:#cbd5e1;">
        世界规则：<b>黑泥土(60) &gt; 活性种子(45) &gt; 旧世纸卷(28) &gt; 纯净淡水(18) &gt;&gt; 金属废铁(2)</b>。
        当前环礁改造排斥溢价：<b>${ctx.bypassBoycott ? '0% (黑土/良种贵客免溢价)' : '+' + rejPenalty + '%'}</b>
      </div>
      <div class="grid-cards">${rowsHtml}</div>
      <div style="margin-top:12px;display:flex;justify-content:flex-end;">
        <button type="button" class="dock-btn" data-action="boarding-back">返回甲板对话</button>
      </div>
    `);
  }

  // ==================== SHIP BUILD, RESEARCH & 3 UPGRADE TREES MODAL ====================
  function openShipAndUpgradeModal(tab = 'rooms') {
    STATE.activeShopTab = tab;
    const tabsHtml = `
      <div class="tab-bar">
        <button type="button" class="tab-pill ${tab === 'rooms' ? 'active' : ''}" data-action="shop-tab" data-tab="rooms">🏗️ 侧剖船舱建造</button>
        <button type="button" class="tab-pill ${tab === 'research' ? 'active' : ''}" data-action="shop-tab" data-tab="research">🔬 旧世遗物研究 (${STATE.storedRelics.length})</button>
        <button type="button" class="tab-pill ${tab === 'gear' ? 'active' : ''}" data-action="shop-tab" data-tab="gear">🤿 潜具与船体升级</button>
        <button type="button" class="tab-pill ${tab === 'mutate' ? 'active' : ''}" data-action="shop-tab" data-tab="mutate">🧬 深海身体改造</button>
      </div>
    `;

    let bodyHtml = '';
    if (tab === 'rooms') {
      const cols = STATE.playerVessel ? STATE.playerVessel.cols : 3;
      const layerNames = ['上甲板层 (火炮/操舵)', '主舱吃水层 (生产/科研)', '底舱龙骨层 (排泵/储物)'];
      let gridHtml = '<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">';
      for (let r = 0; r < 3; r++) {
        gridHtml += `<div><div style="font-size:11px;color:#94a3b8;margin-bottom:4px;">${layerNames[r]}</div><div style="display:grid;grid-template-columns:repeat(${cols}, 1fr);gap:8px;">`;
        for (let c = 0; c < cols; c++) {
          const key = r + '_' + c;
          const inst = STATE.installedRooms[key];
          const rDef = inst ? GD.SHIP_ROOMS.find((x) => x.id === inst.roomId) : null;
          gridHtml += `
            <div class="info-card" style="padding:8px;">
              <div style="font-weight:700;color:#fef08a;">[${r + 1}-${c + 1}] ${rDef ? rDef.name + ' Lv.' + inst.level : '空置舱位'}</div>
              <div style="font-size:11px;color:#94a3b8;">${rDef ? rDef.description.slice(0, 34) + '…' : '可加装新功能舱室'}</div>
              <div style="display:flex;gap:4px;flex-wrap:wrap;">
                <button type="button" class="hud-btn" data-action="pick-slot-build" data-slot="${key}">改装舱室</button>
                ${inst && inst.level < 3 ? `<button type="button" class="hud-btn primary" data-action="upgrade-room" data-slot="${key}">升Lv.${inst.level + 1} (12废铁)</button>` : ''}
              </div>
            </div>
          `;
        }
        gridHtml += '</div></div>';
      }
      gridHtml += '</div>';
      gridHtml += `
        <div class="info-card">
          <h4>🕸️ 船侧外挂集渣网 (${STATE.hasSlagNet ? '已挂载·航行自动拦截浮物' : '未建造'})</h4>
          <div style="font-size:12px;color:#94a3b8;">航行时自动打捞海面废铁与藻团，但增加船体水阻（航速 -12%），风暴天可能破损需修补。</div>
          ${!STATE.hasSlagNet ? `<button type="button" class="hud-btn teal" data-action="build-slag-net" ${STATE.resources.scrap < 14 ? 'disabled' : ''}>建造外挂集渣网 (14废铁)</button>` : '<span class="tag-chip pos">运行中</span>'}
        </div>
      `;
      bodyHtml = gridHtml;
    } else if (tab === 'research') {
      if (!STATE.storedRelics.length) {
        bodyHtml = `<div class="info-card"><p>当前没有待解析的完整遗物。派遣潜员深入 <b>暮光带 / 沉城带 (160m+)</b> 切割完整箱体带回后，可在此转化为【旧世知识点】与新舱室蓝图！</p></div>`;
      } else {
        bodyHtml = `<div class="grid-cards">` + STATE.storedRelics.map((rel, i) => `
          <div class="info-card">
            <h4>📦 ${rel.name}</h4>
            <div style="font-size:12px;color:#94a3b8;">${rel.description}</div>
            <div style="font-size:12px;color:#7dd3fc;">解析产出：🔬知识点 +${(rel.researchOutput && rel.researchOutput.lore) || 4}</div>
            <button type="button" class="hud-btn primary" data-action="research-relic" data-idx="${i}">立即拆解研究</button>
          </div>
        `).join('') + `</div>`;
      }
    } else if (tab === 'gear') {
      const nextDive = GD.UPGRADES.diveGear[STATE.diveGearLevel];
      const nextHull = GD.UPGRADES.shipHull[STATE.shipHullLevel];
      bodyHtml = `
        <div class="grid-cards">
          <div class="info-card">
            <h4>🤿 潜具成长线 (当前 Lv.${STATE.diveGearLevel}/5)</h4>
            <div style="font-size:12px;color:#cbd5e1;">当前：<b>${getDiveGearSpec().name}</b>（气量 ${getDiveGearSpec().stats.maxOxygenSec}s · 背包 ${getDiveGearSpec().stats.bagSlots + 2}格）</div>
            ${nextDive ? `
              <div style="font-size:12px;color:#fde68a;">下一级：${nextDive.name}（气量 ${nextDive.stats.maxOxygenSec}s · 移速提升）</div>
              <button type="button" class="dock-btn action-dive" data-action="upgrade-dive-gear">
                升级潜具 (耗 ${nextDive.cost.scrap || 14}废铁 + ${nextDive.cost.lore || 3}知识)
              </button>
            ` : '<span class="tag-chip pos">已达最高阶深渊潜具</span>'}
          </div>
          <div class="info-card">
            <h4>🚢 船体龙骨成长线 (当前 Lv.${STATE.shipHullLevel}/5)</h4>
            <div style="font-size:12px;color:#cbd5e1;">当前：<b>${getHullSpec().name}</b>（舱列 ${STATE.playerVessel.cols}×3层）</div>
            ${nextHull ? `
              <div style="font-size:12px;color:#fde68a;">下一级：${nextHull.name}（扩展船体容量与储备浮力）</div>
              <button type="button" class="dock-btn teal" data-action="upgrade-ship-hull">
                扩建龙骨 (耗 ${nextHull.cost.scrap || 20}废铁 + ${nextHull.cost.lore || 4}知识)
              </button>
            ` : '<span class="tag-chip pos">已达最高阶方舟船体</span>'}
          </div>
        </div>
      `;
    } else if (tab === 'mutate') {
      bodyHtml = `
        <p style="margin-top:0;font-size:12px;color:#cbd5e1;">
          <b>世界法则二（身体改造的代价）</b>：为了在 300 米深渊存活，你必须将身体改得不再像人类。改造越深水下能力越强，但环礁排斥度越高（排斥 ≥60% 时需出示<b>黑泥土/种子</b>硬通货才可强行开市）。
        </p>
        <div class="grid-cards">
          ${GD.UPGRADES.bodyMods.map((m) => {
            const owned = hasMutation(m.id);
            const cWater = (m.cost && m.cost.water) || 2;
            const cLore = (m.cost && m.cost.lore) || 4;
            return `
              <div class="info-card">
                <h4>🧬 ${m.name} ${owned ? '<span class="tag-chip pos">已进化</span>' : ''}</h4>
                <div style="font-size:12px;color:#cbd5e1;">${m.description}</div>
                <div style="font-size:11px;color:#fca5a5;">改造度 +${m.mutationScore}% · 环礁排斥 +${m.atollRejection}%</div>
                ${!owned ? `
                  <button type="button" class="hud-btn primary" data-action="unlock-mutation" data-mod="${m.id}"
                    ${STATE.resources.water < cWater || STATE.resources.lore < cLore ? 'disabled' : ''}>
                    接受改造 (${cWater}清水 + ${cLore}知识)
                  </button>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    openModal('🛠️ 方舟造船厂、遗物研究与深海进化', tabsHtml + bodyHtml);
  }

  function openSlotBuildPicker(slotKey) {
    const r = parseInt(slotKey.split('_')[0], 10);
    const candidates = GD.SHIP_ROOMS.filter((rm) => !rm.isExternalMount && rm.allowedLayers.includes(r));
    const html = `
      <p style="margin-top:0;">为舱位 <b>[${r + 1}-${parseInt(slotKey.split('_')[1], 10) + 1}]</b> 选择要建造或替换的模块：</p>
      <div class="grid-cards">
        ${candidates.map((rm) => {
          const sc = (rm.buildCost && rm.buildCost.scrap) || 10;
          return `
            <div class="info-card">
              <h4>${rm.name}</h4>
              <div style="font-size:12px;color:#94a3b8;">${rm.description}</div>
              <button type="button" class="hud-btn primary" data-action="confirm-slot-room" data-slot="${slotKey}" data-room="${rm.id}" data-scrap="${sc}"
                ${STATE.resources.scrap < sc ? 'disabled' : ''}>
                建造 (${sc} 废铁)
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
    openModal('🏗️ 选择舱室模块', html);
  }

  // Crew Roster & Sea Chart & Help/Credits Modals
  function openCrewModal() {
    const cards = STATE.roster.map((c) => {
      const sp = (CREW_SPRITE_MAP[c.id] && ASSETS.sprites[CREW_SPRITE_MAP[c.id][0]]) || ASSETS.sprites.crew_captain_1;
      const traitsHtml = (c.traits || []).map((t) =>
        `<span class="tag-chip ${t.type === 'positive' ? 'pos' : 'neg'}">${t.name}：${t.effectDesc}</span>`
      ).join(' ');
      return `
        <div class="info-card">
          <div style="display:flex;gap:10px;align-items:center;">
            <img src="${sp}" style="width:40px;height:40px;image-rendering:pixelated;background:#10253a;border-radius:6px;padding:3px;" alt="" />
            <div>
              <h4 style="margin:0;">${c.name} · <span style="color:#7dd3fc;font-size:12px;">${c.title}</span></h4>
              <div style="font-size:11px;color:#fde68a;">擅长岗位：${c.preferredRole} · 立场：${c.mutationStance ? c.mutationStance.label : '中立'}</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">${traitsHtml}</div>
          <div style="font-size:11px;color:#94a3b8;font-style:italic;">${c.recruitQuote || ''}</div>
        </div>
      `;
    }).join('');

    openModal(`👥 在船船员名册 (${STATE.roster.length}人 · 双面特质系统)`, `<div class="grid-cards">${cards}</div>`);
  }

  function openSeaChartModal() {
    const pct = clamp((STATE.worldX / 4600) * 100, 0, 100);
    const poiMarkers = STATE.worldPOIs.map((p) => {
      const left = clamp((p.x / 4600) * 100, 2, 98);
      const color = p.resolved ? '#64748b' : (p.kind === 'COMBAT' ? '#ef4444' : (p.kind === 'DRYLAND' ? '#22c55e' : '#fbbf24'));
      return `<div title="${p.label} (${p.x}m)" style="position:absolute;left:${left}%;top:36px;transform:translateX(-50%);width:10px;height:10px;border-radius:50%;background:${color};border:2px solid #fff;"></div>`;
    }).join('');

    const cluesHtml = STATE.clueTexts.length
      ? STATE.clueTexts.map((cl) => `<div class="info-card"><h4>🗺️ [${cl.sourceLabel}] ${cl.title}</h4><div style="font-size:12px;color:#cbd5e1;">${cl.text}</div></div>`).join('')
      : `<div class="info-card"><div style="color:#94a3b8;">尚未拼出陆地坐标线索。可通过：①下潜沉城打捞保险匣/石碑拓印 ②风暴天小艇捞深渊航志 ③登船向环礁老水手换取口述传闻。</div></div>`;

    openModal('🗺️ 连续横截面投影海图 (0m — 4600m 云端山巅)', `
      <div style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;font-size:12px;color:#94a3b8;margin-bottom:4px;">
          <span>0m 浅滩沉郊</span><span>1100m 锈蚀油井带</span><span>2400m 沉没大教堂</span><span>3800m-4600m 迷雾山巅陆地</span>
        </div>
        <div style="position:relative;height:64px;background:linear-gradient(90deg,#0c4a6e,#1e3a5f,#172554,#064e3b);border:1px solid #38bdf8;border-radius:8px;overflow:hidden;">
          ${poiMarkers}
          <div style="position:absolute;left:${pct}%;top:10px;transform:translateX(-50%);color:#fff;font-size:11px;font-weight:800;white-space:nowrap;">
            🚢 方舟号 (${Math.round(STATE.worldX)}m)
          </div>
        </div>
        <div style="display:flex;gap:12px;font-size:11px;color:#94a3b8;margin-top:6px;flex-wrap:wrap;">
          <span>🟡 商船/幸存者登船点</span>
          <span>🔴 烟民海战拦截舰</span>
          <span>🟢 4520m 山巅陆地终点</span>
          <span>🔥 烟民追兵热度：<b>${STATE.pursuitHeat}%</b></span>
        </div>
      </div>
      <h4 style="margin:8px 0;">已收集的三源陆地线索 (${countClues()}/3)</h4>
      <div class="grid-cards">${cluesHtml}</div>
      <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <span style="font-size:12px;color:#94a3b8;">快速航段跃迁（消耗燃油加速巡航至东向海域）：</span>
        <div style="display:flex;gap:6px;">
          <button type="button" class="hud-btn amber" data-action="fast-sail" data-dx="450" ${STATE.resources.fuel < 2 ? 'disabled' : ''}>⏩ 烧 2 燃油东进 +450m</button>
          <button type="button" class="hud-btn danger" data-action="reset-voyage">🔄 开启新航程</button>
        </div>
      </div>
    `);
  }

  function openHelpAndCreditsModal() {
    const creditsList = (ASSETS.meta || []).map((m) =>
      `<li><b>${m.pack || m.name || 'Open Source Pack'}</b> — ${m.author || 'CC0 Author'} (${m.license || 'CC0 1.0'})</li>`
    ).join('');

    openModal('❓《沉城 Sunken City》v1.0 玩法指南与开源素材致谢', `
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div class="info-card">
          <h4>🎯 核心目标与对 v0.9 文档的四项高可玩性重构</h4>
          <ul style="margin:4px 0;padding-left:18px;font-size:12px;color:#cbd5e1;">
            <li><b>连续横截面一镜到底</b>：母船、360m四层深潜、小艇物理钩索+双条搏鱼、可暂停部位海战全部运行在同一张连续海洋坐标上。</li>
            <li><b>真实 BFS 进水与水密门</b>：直接点击母船舱室间的隔舱门即可开关阻断海水蔓延；底舱排泵与机械师实时抽水修补对冲。</li>
            <li><b>锚绳满张力三选一博弈</b>：废除 v0.9 断锚丢船死档，改为烧油顶流 / 绞盘急拉(减压代价) / 弃重卸荷。</li>
            <li><b>三源线索登顶山巅</b>：收集【幸存者口述 + 旧物拓印 + 深渊航志】并向东航行至 <b>4520m 云端山巅</b> 即可通关主线并解锁无尽涨潮模式！</li>
          </ul>
        </div>
        <div class="info-card">
          <h4>⌨️ 快捷键与触控操作</h4>
          <div style="font-size:12px;color:#cbd5e1;">
            <b>母船态</b>：A/D 西航东航 · 点击舱间水密门开关 · 点击下方按钮派遣【深潜 / 放小艇 / 迎战接舷】<br/>
            <b>深潜态</b>：WASD/方向键游动 · Shift 冲刺 · E 切割发光遗物 · 鼠标点击水下发射鱼叉 · F 开关探照灯<br/>
            <b>小艇态</b>：A/D 划艇 · 鼠标点击海面漂浮箱发射物理钩爪 · 涌泡处点【抛竿搏鱼】按住空格控张力<br/>
            <b>海战态</b>：Space 随时切换【战术暂停 / 1x】 · 点选敌船四大部位集火 · 点我方水密门损管
          </div>
        </div>
        <div class="info-card">
          <h4>🎨 联网收录的 12 套真实开源像素素材包 (共 152 个精灵 · CC0 / MIT)</h4>
          <ul style="margin:4px 0;padding-left:18px;font-size:11px;color:#94a3b8;">
            ${creditsList || '<li>Kenney Pirate Pack, Fish Pack, Pixel Platformer, Tiny Dungeon/Town (CC0 1.0), Ansimuz Underwater Diving (CC0), DCSS Crawl Tiles (CC0), Pixelarticons (MIT)</li>'}
          </ul>
        </div>
      </div>
    `);
  }

  function runProductionCycle() {
    STATE.dayCycle += 1;
    let waterMade = 0;
    let cropsMade = 0;
    let loreMade = 0;

    Object.keys(STATE.installedRooms).forEach((k) => {
      const rm = STATE.installedRooms[k];
      if (rm.roomId === 'water_distiller') waterMade += 1 + rm.level;
      if (rm.roomId === 'algae_oxy_vat') cropsMade += 1;
      if (rm.roomId === 'soil_seedbed' && STATE.resources.soil >= 1) cropsMade += 1 + rm.level;
      if (rm.roomId === 'relic_lab') loreMade += 1;
    });

    // Wash 1 oily salvage item automatically if bilge pump works
    let washedMsg = '';
    if (STATE.unwashedSalvage.length > 0) {
      const item = STATE.unwashedSalvage.shift();
      STATE.resources.scrap += 6;
      STATE.resources.fuel += 1;
      if (item.researchOutput) STATE.storedRelics.push(item);
      washedMsg = ` · 洗净油污件【${item.name}】`;
    }

    const crewNeedWater = Math.max(1, Math.ceil(STATE.roster.length * 0.65));
    const crewNeedFood = Math.max(1, Math.ceil(STATE.roster.length * 0.65));

    STATE.resources.water = Math.max(0, STATE.resources.water + waterMade - crewNeedWater);
    STATE.resources.crops = Math.max(0, STATE.resources.crops + cropsMade - crewNeedFood);
    STATE.resources.lore += loreMade;

    // Repair minor ship damage
    if (STATE.playerVessel) {
      for (let r = 0; r < STATE.playerVessel.rows; r++) {
        for (let c = 0; c < STATE.playerVessel.cols; c++) {
          const cell = STATE.playerVessel.getCell(r, c);
          if (cell && cell.exists) {
            cell.hp = Math.min(cell.maxHp, cell.hp + 25);
            cell.breach = Math.max(0, cell.breach - 0.5);
          }
        }
      }
    }

    // Rotate weather dynamically
    const roll = Math.random();
    STATE.weather = roll < 0.28 ? 'storm' : (roll < 0.52 ? 'fog' : 'clear');

    SFX.playPump();
    updateTopHUD();
    renderBottomDock();
    saveProgress();
    showToast(`⏳ 第 ${STATE.dayCycle} 日结算：产水+${waterMade} 口粮+${cropsMade} 知识+${loreMade}（船员消耗 水-${crewNeedWater} 粮-${crewNeedFood}）${washedMsg}`, 'good');
  }

  function checkDrylandVictory() {
    const clues = countClues();
    openModal('⛰️ 抵达海拔线之上的山巅陆地！', `
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div class="info-card" style="border-color:#22c55e;">
          <h4>🌱 “原来陆地不是平原，而是还没有被淹没的云端山脊！”</h4>
          <p style="color:#e2e8f0;font-size:13px;">
            拼装方舟号的龙骨终于擦上了干燥坚硬的花岗岩礁岸！船员们第一次踏上不会摇晃的实地。
            你已收集三源陆地线索：<b>${clues}/3</b> ${clues >= 3 ? '（★ 完美真结局：三源海图完全印证！）' : '（探索发现结局：凭勇气穿越迷雾直抵山巅！）'}
          </p>
          <div style="font-size:12px;color:#fde68a;">
            当前航程天数：第 ${STATE.dayCycle} 日 · 在船船员：${STATE.roster.length} 人 · 身体改造度：${STATE.mutationScore}%
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="dock-btn action-skiff" data-action="enter-endless">🌊 补给黑土与淡水，开启结局后【无尽涨潮出海】</button>
          <button type="button" class="dock-btn" data-action="close-modal">留在此处继续探索</button>
        </div>
      </div>
    `);
    STATE.drylandReached = true;
    SFX.playVictory();
    saveProgress();
  }

  // ==================== MODAL HELPERS ====================
  function openModal(titleText, innerHtml) {
    const bd = document.getElementById('modal-backdrop');
    const ti = document.getElementById('modal-title');
    const bo = document.getElementById('modal-body');
    if (ti) ti.innerHTML = titleText;
    if (bo) bo.innerHTML = innerHtml;
    if (bd) bd.style.display = 'flex';
  }

  function closeModal() {
    const bd = document.getElementById('modal-backdrop');
    if (bd) bd.style.display = 'none';
    STATE.anchorDilemmaOpen = false;
  }

  function isModalOpen() {
    const bd = document.getElementById('modal-backdrop');
    return Boolean(bd && bd.style.display === 'flex');
  }

  // ==================== UNIFIED EVENT DELEGATION ====================
  function setupControls() {
    document.getElementById('btn-open-chart').addEventListener('click', () => { SFX.unlock(); openSeaChartModal(); });
    document.getElementById('btn-open-ship').addEventListener('click', () => { SFX.unlock(); openShipAndUpgradeModal('rooms'); });
    document.getElementById('btn-open-crew').addEventListener('click', () => { SFX.unlock(); openCrewModal(); });
    document.getElementById('btn-open-help').addEventListener('click', () => { SFX.unlock(); openHelpAndCreditsModal(); });
    document.getElementById('btn-modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', (ev) => {
      if (ev.target && ev.target.id === 'modal-backdrop') closeModal();
    });

    document.getElementById('btn-toggle-sound').addEventListener('click', () => {
      SFX.unlock();
      const muted = SFX.toggleMute();
      const lbl = document.getElementById('lbl-sound');
      if (lbl) lbl.textContent = muted ? '静音' : '音';
    });

    // Fishing hold button
    const reelBtn = document.getElementById('btn-reel-hold');
    const setReel = (holding) => {
      if (STATE.skiffCtrl && STATE.skiffCtrl.activeFishing) {
        STATE.skiffCtrl.activeFishing.setReelInput(holding);
      }
    };
    reelBtn.addEventListener('pointerdown', () => setReel(true));
    window.addEventListener('pointerup', () => setReel(false));
    document.getElementById('btn-fish-cancel').addEventListener('click', () => {
      if (STATE.skiffCtrl) STATE.skiffCtrl.activeFishing = null;
      document.getElementById('fishing-overlay').style.display = 'none';
    });

    // Virtual D-Pad for touch diving
    const pad = document.getElementById('touch-pad');
    pad.querySelectorAll('.dpad-btn').forEach((btn) => {
      const dir = btn.getAttribute('data-dir');
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (dir in STATE.dpad) STATE.dpad[dir] = true;
      });
      btn.addEventListener('pointerup', () => { if (dir in STATE.dpad) STATE.dpad[dir] = false; });
      btn.addEventListener('pointerleave', () => { if (dir in STATE.dpad) STATE.dpad[dir] = false; });
    });

    // Delegated actions for bottom dock & modal buttons
    document.body.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-action]');
      if (!btn || btn.disabled) return;
      SFX.unlock();
      const act = btn.getAttribute('data-action');

      if (act === 'close-modal') { closeModal(); return; }
      if (act === 'sail-west') { STATE.sailInput = STATE.sailInput < 0 ? 0 : -1; renderBottomDock(); }
      else if (act === 'sail-stop') { STATE.sailInput = 0; renderBottomDock(); }
      else if (act === 'sail-east') { STATE.sailInput = STATE.sailInput > 0 ? 0 : 1; renderBottomDock(); }
      else if (act === 'start-dive') { startDiveExpedition(); }
      else if (act === 'start-skiff') { startSkiffExpedition(); }
      else if (act === 'run-cycle') { runProductionCycle(); }
      else if (act === 'trigger-poi') {
        const poi = findNearbyPOI();
        if (!poi) return;
        STATE.sailInput = 0;
        if (poi.kind === 'COMBAT') startSeaBattle(poi.templateId, poi);
        else if (poi.kind === 'BOARDING') startBoardingEncounter(poi.templateId, poi);
        else if (poi.kind === 'DRYLAND') checkDrylandVictory();
      }
      else if (act === 'dive-cut') { tryCutNearestSalvage(); }
      else if (act === 'dive-harpoon') {
        if (STATE.diveCtrl) {
          STATE.diveCtrl.fireHarpoon(0);
          SFX.playHarpoon();
        }
      }
      else if (act === 'dive-lamp') {
        if (STATE.diveCtrl) {
          STATE.diveCtrl.input.lampOn = !STATE.diveCtrl.input.lampOn;
          showToast(STATE.diveCtrl.input.lampOn ? '🔦 深潜探照灯已开启' : '🔦 探照灯已关闭（降低深海声光暴露）', 'info');
        }
      }
      else if (act === 'toggle-dpad') {
        const p = document.getElementById('touch-pad');
        if (p) p.style.display = p.style.display === 'grid' ? 'none' : 'grid';
      }
      else if (act === 'dive-surface') {
        const canClean = STATE.diveCtrl && STATE.diveCtrl.y <= 22;
        if (!canClean && STATE.diveCtrl) {
          STATE.diveCtrl.hp = Math.max(15, STATE.diveCtrl.hp - 18);
          SFX.playDecompressionWarn();
        }
        finishDiveAndSettle(false);
      }
      else if (act === 'anchor-choice') {
        const ch = btn.getAttribute('data-choice');
        const d = STATE.diveCtrl;
        closeModal();
        if (!d) return;
        if (ch === 'fuel' && STATE.resources.fuel >= 1) {
          STATE.resources.fuel -= 1;
          d.shipX = d.x;
          d.anchorTension = 0;
          updateTopHUD();
          showToast('🛢️ 母船点火逆流回位，锚绳张力已解除！', 'good');
        } else if (ch === 'winch') {
          SFX.playDecompressionWarn();
          finishDiveAndSettle(false);
        } else {
          if (d.inventory.length > 0) {
            d.inventory.sort((a, b) => b.weight - a.weight);
            const dropped = d.inventory.shift();
            d.usedBackpackSlots = Math.max(0, d.usedBackpackSlots - dropped.slots);
            d.cargoWeight = Math.max(0, d.cargoWeight - dropped.weight);
          }
          d.y = Math.max(8, d.y - 38);
          d.anchorTension = 0.4;
          showToast('📦 已弃重并顺锚绳上浮 38m，张力回落。', 'warn');
        }
      }
      else if (act === 'skiff-left') { if (STATE.skiffCtrl) STATE.skiffCtrl.x -= 16; }
      else if (act === 'skiff-right') { if (STATE.skiffCtrl) STATE.skiffCtrl.x += 16; }
      else if (act === 'skiff-hook') {
        if (STATE.skiffCtrl && STATE.skiffCtrl.grappleHook.state === 'IDLE') {
          STATE.skiffCtrl.throwHook(0.28, 0.85);
          SFX.playHookThrow();
        }
      }
      else if (act === 'skiff-fish') { startFishingAtSkiff(); }
      else if (act === 'skiff-dock') { dockSkiffBackToMotherShip(); }
      else if (act === 'snag-choice') {
        const c = btn.getAttribute('data-choice');
        if (STATE.skiffCtrl) {
          STATE.skiffCtrl.grappleHook.resolveReefSnag(c, STATE.skiffCtrl);
          closeModal();
          showToast('已处理暗礁挂底状态。', 'info');
        }
      }
      else if (act === 'fish-post-choice') {
        const key = btn.getAttribute('data-key');
        const pending = STATE._pendingFishSpec;
        closeModal();
        if (!pending) return;
        const opt = pending.fishSpec.postCatchOptions[key];
        const mult = pending.isPerfect ? 1.5 : 1.0;
        if (opt) {
          if (opt.cost && opt.cost.water) STATE.resources.water = Math.max(0, STATE.resources.water - opt.cost.water);
          const y = opt.yield || {};
          if (y.foodRation) STATE.resources.crops += Math.ceil(y.foodRation * mult);
          if (y.water) STATE.resources.water += Math.ceil(y.water * mult);
          if (y.scrap) STATE.resources.scrap += Math.ceil(y.scrap * mult);
          if (y.paper) STATE.resources.paper += y.paper;
          if (y.lore) STATE.resources.lore += y.lore;
          if (opt.barterValue) STATE.resources.scrap += Math.max(2, Math.round((opt.barterValue * mult) / 5));
          if (y.recruitChance && pending.fishSpec.eventMeta && pending.fishSpec.eventMeta.candidateCrewIds) {
            const candId = pending.fishSpec.eventMeta.candidateCrewIds.find((id) => !STATE.roster.some((r) => r.id === id));
            if (candId) {
              const cObj = GD.CREW_POOL.find((c) => c.id === candId);
              if (cObj) {
                STATE.roster.push(JSON.parse(JSON.stringify(cObj)));
                rebuildPlayerVessel();
                showToast(`🎉 新船员【${cObj.name}】获救登船加入队伍！`, 'good');
              }
            }
          }
          if (pending.fishSpec.id === 'event_sealed_chart_tube' && !STATE.cluesFound.survivor_oral) {
            STATE.cluesFound.survivor_oral = true;
            STATE.clueTexts.push({
              sourceType: 'survivor_oral',
              sourceLabel: '幸存者口述',
              title: '蜡封海图筒里的测绘手记',
              text: '“顺着日出向东突破铁礁号封锁线，4520m 雾墙后即是露出海面的山巅。”'
            });
            showToast('🗺️ 解锁主线【幸存者口述】陆地线索！', 'good');
          }
          SFX.playTradeSuccess();
          updateTopHUD();
          showToast(`🐟 已按【${opt.label}】处理渔获！`, 'good');
        }
      }
      else if (act === 'battle-speed') {
        const spd = parseFloat(btn.getAttribute('data-speed'));
        if (STATE.battleCtrl) {
          STATE.battleCtrl.setTimeScale(spd);
          renderBottomDock();
        }
      }
      else if (act === 'aim-part') {
        const pt = btn.getAttribute('data-part');
        if (STATE.battleCtrl) {
          STATE.battleCtrl.aimAtEnemyPart(pt);
          renderBottomDock();
        }
      }
      else if (act === 'battle-board') {
        finishBattleVictory('BOARDED');
      }
      else if (act === 'battle-retreat') {
        if (STATE.resources.fuel >= 2) {
          STATE.resources.fuel -= 2;
          STATE.pursuitHeat = clamp(STATE.pursuitHeat + 10, 0, 100);
          STATE.battleCtrl = null;
          STATE.mode = 'SHIP';
          updateTopHUD();
          renderBottomDock();
          showToast('💨 消耗 2 份燃油拉烟强行脱战！追兵热度 +10%。', 'warn');
        } else {
          showToast('燃油不足 2 份，无法强行加速脱战！', 'danger');
        }
      }
      else if (act === 'boarding-choice') {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        const ctx = STATE.boardingCtx;
        if (!ctx) return;
        const node = ctx.enc.dialogueTree.nodes[ctx.nodeId];
        const ch = node && node.choices ? node.choices[idx] : null;
        if (!ch) return;

        if (ch.give) {
          Object.keys(ch.give).forEach((rk) => { STATE.resources[rk] = Math.max(0, (STATE.resources[rk] || 0) - ch.give[rk]); });
        }
        if (ch.receive) {
          Object.keys(ch.receive).forEach((rk) => { STATE.resources[rk] = (STATE.resources[rk] || 0) + ch.receive[rk]; });
        }
        if (ch.bypassBoycott) ctx.bypassBoycott = true;
        if (ch.discountMult) ctx.discountMult = ch.discountMult;
        if (ch.unlockClueSource && !STATE.cluesFound[ch.unlockClueSource]) {
          STATE.cluesFound[ch.unlockClueSource] = true;
          STATE.clueTexts.push({
            sourceType: ch.unlockClueSource,
            sourceLabel: '登船情报',
            title: `${ctx.enc.name}航路秘闻`,
            text: '东面 3800m 外的终年白雾墙深处，海鸟群栖息在海拔线之上的干燥山脊。'
          });
          showToast('🗺️ 获得新陆地航向线索！', 'good');
        }
        if (ch.triggerRecruitCrewId) {
          const cObj = GD.CREW_POOL.find((c) => c.id === ch.triggerRecruitCrewId);
          if (cObj && !STATE.roster.some((r) => r.id === cObj.id)) {
            STATE.roster.push(JSON.parse(JSON.stringify(cObj)));
            rebuildPlayerVessel();
            SFX.playTradeSuccess();
            showToast(`🎉 【${cObj.name}】携带专长加入了方舟号！`, 'good');
          }
        }
        updateTopHUD();
        if (ch.endBoarding) {
          if (ctx.poiRef) ctx.poiRef.resolved = true;
          STATE.boardingCtx = null;
          closeModal();
          renderBottomDock();
          saveProgress();
          return;
        }
        if (ch.nextNode) ctx.nodeId = ch.nextNode;
        if (ch.triggerTrade) {
          openInvertedTradePanel();
        } else {
          renderBoardingModal();
        }
      }
      else if (act === 'trade-buy') {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        const cost = parseInt(btn.getAttribute('data-cost'), 10);
        const ctx = STATE.boardingCtx;
        if (!ctx || !ctx.stocks[idx]) return;
        const st = ctx.stocks[idx];
        if (st.stock > 0 && STATE.resources.scrap >= cost) {
          STATE.resources.scrap -= cost;
          STATE.resources[st.itemId] = (STATE.resources[st.itemId] || 0) + 1;
          st.stock -= 1;
          SFX.playTradeSuccess();
          updateTopHUD();
          openInvertedTradePanel();
        }
      }
      else if (act === 'trade-sell') {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        const ctx = STATE.boardingCtx;
        if (!ctx || !ctx.stocks[idx]) return;
        const st = ctx.stocks[idx];
        const resDef = GD.RESOURCES[st.itemId];
        if ((STATE.resources[st.itemId] || 0) >= 1 && resDef) {
          STATE.resources[st.itemId] -= 1;
          STATE.resources.scrap += Math.max(2, Math.floor(resDef.baseValue * 0.42));
          st.stock += 1;
          SFX.playTradeSuccess();
          updateTopHUD();
          openInvertedTradePanel();
        }
      }
      else if (act === 'boarding-back') { renderBoardingModal(); }
      else if (act === 'shop-tab') { openShipAndUpgradeModal(btn.getAttribute('data-tab')); }
      else if (act === 'pick-slot-build') { openSlotBuildPicker(btn.getAttribute('data-slot')); }
      else if (act === 'confirm-slot-room') {
        const slot = btn.getAttribute('data-slot');
        const roomId = btn.getAttribute('data-room');
        const sc = parseInt(btn.getAttribute('data-scrap'), 10) || 10;
        if (STATE.resources.scrap >= sc) {
          STATE.resources.scrap -= sc;
          STATE.installedRooms[slot] = { roomId, level: 1 };
          rebuildPlayerVessel();
          SFX.playTradeSuccess();
          updateTopHUD();
          openShipAndUpgradeModal('rooms');
        }
      }
      else if (act === 'upgrade-room') {
        const slot = btn.getAttribute('data-slot');
        const inst = STATE.installedRooms[slot];
        if (inst && inst.level < 3 && STATE.resources.scrap >= 12) {
          STATE.resources.scrap -= 12;
          inst.level += 1;
          rebuildPlayerVessel();
          SFX.playTradeSuccess();
          updateTopHUD();
          openShipAndUpgradeModal('rooms');
        }
      }
      else if (act === 'build-slag-net') {
        if (STATE.resources.scrap >= 14) {
          STATE.resources.scrap -= 14;
          STATE.hasSlagNet = true;
          SFX.playTradeSuccess();
          updateTopHUD();
          openShipAndUpgradeModal('rooms');
        }
      }
      else if (act === 'research-relic') {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        const rel = STATE.storedRelics[idx];
        if (rel) {
          STATE.storedRelics.splice(idx, 1);
          const gain = (rel.researchOutput && rel.researchOutput.lore) || 4;
          STATE.resources.lore += gain;
          STATE.resources.scrap += 4;
          SFX.playTradeSuccess();
          updateTopHUD();
          showToast(`🔬 解析【${rel.name}】完成！获得 +${gain} 旧世知识点！`, 'good');
          openShipAndUpgradeModal('research');
        }
      }
      else if (act === 'upgrade-dive-gear') {
        const nxt = GD.UPGRADES.diveGear[STATE.diveGearLevel];
        if (!nxt) return;
        const cs = nxt.cost.scrap || 14;
        const cl = nxt.cost.lore || 3;
        if (STATE.resources.scrap >= cs && STATE.resources.lore >= cl) {
          STATE.resources.scrap -= cs;
          STATE.resources.lore -= cl;
          STATE.diveGearLevel += 1;
          SFX.playTradeSuccess();
          updateTopHUD();
          openShipAndUpgradeModal('gear');
        } else {
          showToast('废铁或知识点不足！', 'warn');
        }
      }
      else if (act === 'upgrade-ship-hull') {
        const nxt = GD.UPGRADES.shipHull[STATE.shipHullLevel];
        if (!nxt) return;
        const cs = nxt.cost.scrap || 20;
        const cl = nxt.cost.lore || 4;
        if (STATE.resources.scrap >= cs && STATE.resources.lore >= cl) {
          STATE.resources.scrap -= cs;
          STATE.resources.lore -= cl;
          STATE.shipHullLevel += 1;
          rebuildPlayerVessel();
          SFX.playTradeSuccess();
          updateTopHUD();
          openShipAndUpgradeModal('gear');
        } else {
          showToast('废铁或知识点不足！', 'warn');
        }
      }
      else if (act === 'unlock-mutation') {
        const modId = btn.getAttribute('data-mod');
        const m = GD.UPGRADES.bodyMods.find((x) => x.id === modId);
        if (!m || hasMutation(modId)) return;
        const cw = (m.cost && m.cost.water) || 2;
        const cl = (m.cost && m.cost.lore) || 4;
        if (STATE.resources.water >= cw && STATE.resources.lore >= cl) {
          STATE.resources.water -= cw;
          STATE.resources.lore -= cl;
          STATE.unlockedMutations.push(modId);
          STATE.mutationScore += m.mutationScore;
          STATE.atollRejection += m.atollRejection;
          SFX.playMutate();
          updateTopHUD();
          saveProgress();
          showToast(`🧬 进化完成：【${m.name}】！${m.visualTrait}`, 'good');
          openShipAndUpgradeModal('mutate');
        }
      }
      else if (act === 'fast-sail') {
        const dx = parseFloat(btn.getAttribute('data-dx')) || 450;
        if (STATE.resources.fuel >= 2) {
          STATE.resources.fuel -= 2;
          STATE.worldX = clamp(STATE.worldX + dx, 0, 4560);
          if (STATE.hasSlagNet) STATE.resources.scrap += 6;
          closeModal();
          updateTopHUD();
          renderBottomDock();
          saveProgress();
          showToast(`⏩ 引擎全速东进至 ${Math.round(STATE.worldX)}m！${STATE.hasSlagNet ? '集渣网顺路拦截 +6 废铁。' : ''}`, 'good');
        }
      }
      else if (act === 'reset-voyage') {
        closeModal();
        initNewVoyage();
        showToast('🔄 已重置并开启全新航程！', 'info');
      }
      else if (act === 'enter-endless') {
        STATE.endlessMode = true;
        STATE.resources.soil += 3;
        STATE.resources.water += 8;
        STATE.resources.crops += 5;
        closeModal();
        updateTopHUD();
        showToast('🌊 山巅补给站已建立！无尽涨潮航行开启，自由探索整片深海吧！', 'good');
      }
    });

    // Keyboard listeners
    window.addEventListener('keydown', (e) => {
      STATE.keys[e.code] = true;
      if (e.code === 'Space') {
        if (STATE.skiffCtrl && STATE.skiffCtrl.activeFishing) {
          e.preventDefault();
          STATE.skiffCtrl.activeFishing.setReelInput(true);
        } else if (STATE.mode === 'BATTLE' && STATE.battleCtrl && !isModalOpen()) {
          e.preventDefault();
          const next = STATE.battleCtrl.timeScale === 0 ? 1 : 0;
          STATE.battleCtrl.setTimeScale(next);
          renderBottomDock();
        } else if (STATE.mode === 'DIVE' && STATE.diveCtrl && !isModalOpen()) {
          e.preventDefault();
          STATE.diveCtrl.fireHarpoon(0);
          SFX.playHarpoon();
        }
      } else if (e.code === 'KeyE' && STATE.mode === 'DIVE' && !isModalOpen()) {
        tryCutNearestSalvage();
      } else if (e.code === 'KeyF' && STATE.mode === 'DIVE' && STATE.diveCtrl && !isModalOpen()) {
        STATE.diveCtrl.input.lampOn = !STATE.diveCtrl.input.lampOn;
      }
    });

    window.addEventListener('keyup', (e) => {
      STATE.keys[e.code] = false;
      if (e.code === 'Space' && STATE.skiffCtrl && STATE.skiffCtrl.activeFishing) {
        STATE.skiffCtrl.activeFishing.setReelInput(false);
      }
    });
  }

  // ==================== INTERACTIVE CANVAS CLICK HIT-TESTING ====================
  let lastRenderedDoors = []; // [{ key, vessel, x, y, w, h }]
  let lastRenderedEnemyCells = []; // [{ partTag, x, y, w, h }]
  let lastRenderedPlayerCells = []; // [{ row, col, x, y, w, h }]

  function setupCanvasPointer(canvas) {
    canvas.addEventListener('pointerdown', (e) => {
      SFX.unlock();
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      STATE.mouse.x = px;
      STATE.mouse.y = py;
      STATE.mouse.down = true;

      // 1. Check Bulkhead Door toggle clicks on Player Ship (SHIP or BATTLE mode!)
      for (let i = 0; i < lastRenderedDoors.length; i++) {
        const d = lastRenderedDoors[i];
        if (px >= d.x - 8 && px <= d.x + d.w + 8 && py >= d.y - 8 && py <= d.y + d.h + 8) {
          const isOpen = d.vessel.toggleDoorByKey(d.key);
          SFX.playBulkheadDoor(!isOpen);
          showToast(isOpen ? '🚪 水密隔舱门已开启（恢复船员快速通行）' : '🔒 水密隔舱门已锁闭（阻断海水BFS蔓延与火势）', 'info');
          return;
        }
      }

      // 2. Battle mode: Click enemy ship compartment to target that part!
      if (STATE.mode === 'BATTLE' && STATE.battleCtrl) {
        for (let i = 0; i < lastRenderedEnemyCells.length; i++) {
          const ec = lastRenderedEnemyCells[i];
          if (px >= ec.x && px <= ec.x + ec.w && py >= ec.y && py <= ec.y + ec.h) {
            STATE.battleCtrl.aimAtEnemyPart(ec.partTag);
            renderBottomDock();
            showToast(`🎯 火炮集火目标切换为：${ec.partTag}`, 'warn');
            return;
          }
        }
      }

      // 3. Ship/Battle mode: Click player damaged/wet cell to send nearest crew for manual damage control
      if ((STATE.mode === 'SHIP' || STATE.mode === 'BATTLE') && STATE.playerVessel) {
        for (let i = 0; i < lastRenderedPlayerCells.length; i++) {
          const pc = lastRenderedPlayerCells[i];
          if (px >= pc.x && px <= pc.x + pc.w && py >= pc.y && py <= pc.y + pc.h) {
            const crew0 = STATE.playerVessel.crew[0];
            if (crew0) {
              STATE.playerVessel.assignCrewToCell(crew0.id, pc.row, pc.col);
              showToast(`👷 已指派 ${crew0.name} 前往舱室 [${pc.row + 1}-${pc.col + 1}] 值守损管。`, 'info');
            }
            return;
          }
        }
      }

      // 4. Dive mode: Click water to fire harpoon toward cursor!
      if (STATE.mode === 'DIVE' && STATE.diveCtrl && !isModalOpen()) {
        const cx = canvas.clientWidth * 0.5;
        const cy = canvas.clientHeight * 0.48;
        const ang = Math.atan2(py - cy, px - cx);
        STATE.diveCtrl.fireHarpoon(ang);
        SFX.playHarpoon();
        return;
      }

      // 5. Skiff mode: Click water/flotsam to fire Physics Grapple Hook toward cursor!
      if (STATE.mode === 'SKIFF' && STATE.skiffCtrl && !STATE.skiffCtrl.activeFishing && !isModalOpen()) {
        const skScreenX = canvas.clientWidth * 0.5;
        const waterY = canvas.clientHeight * 0.45;
        const dx = px - skScreenX;
        const dy = Math.max(4, py - waterY);
        const ang = Math.atan2(dy, dx);
        const distRatio = clamp(Math.hypot(dx, dy) / (canvas.clientWidth * 0.42), 0.35, 1.0);
        if (STATE.skiffCtrl.grappleHook.state === 'IDLE') {
          STATE.skiffCtrl.throwHook(ang, distRatio);
          SFX.playHookThrow();
        }
      }
    });

    window.addEventListener('pointerup', () => { STATE.mouse.down = false; });
  }

  // ==================== SIMULATION UPDATE STEP ====================
  let slagAccum = 0;
  let reelTickAccum = 0;

  function stepSimulation(dt) {
    STATE.animTime += dt;
    if (isModalOpen()) return;

    if (STATE.mode === 'SHIP') {
      let dir = STATE.sailInput;
      if (STATE.keys.KeyA || STATE.keys.ArrowLeft) dir = -1;
      if (STATE.keys.KeyD || STATE.keys.ArrowRight) dir = 1;

      if (dir !== 0) {
        const netDrag = STATE.hasSlagNet ? 0.88 : 1.0;
        const prop = STATE.playerVessel ? Math.max(0.35, STATE.playerVessel.getPropulsionRatio()) : 1.0;
        const speedMps = 48 * netDrag * prop;
        STATE.worldX = clamp(STATE.worldX + dir * speedMps * dt, 0, 4560);

        if (STATE.hasSlagNet) {
          slagAccum += dt;
          if (slagAccum >= 3.5) {
            slagAccum = 0;
            STATE.resources.scrap += 2;
            showToast('🕸️ 集渣网自动拦截漂流废料：废铁 +2', 'info');
          }
        }
      }

      if (STATE.playerVessel) {
        STATE.playerVessel.update(dt);
      }
      updateTopHUD();
    } else if (STATE.mode === 'DIVE' && STATE.diveCtrl) {
      const d = STATE.diveCtrl;
      let mx = 0;
      let my = 0;
      if (STATE.keys.KeyA || STATE.keys.ArrowLeft || STATE.dpad.left) mx -= 1;
      if (STATE.keys.KeyD || STATE.keys.ArrowRight || STATE.dpad.right) mx += 1;
      if (STATE.keys.KeyW || STATE.keys.ArrowUp || STATE.dpad.up) my -= 1;
      if (STATE.keys.KeyS || STATE.keys.ArrowDown || STATE.dpad.down) my += 1;
      const sprint = Boolean(STATE.keys.ShiftLeft || STATE.keys.ShiftRight || STATE.dpad.sprint);

      d.setInput({ moveX: mx, moveY: my, sprint });
      const prevTask = d.activeCutTask;
      d.update(dt);

      // Gill-slit mutation bonus: hovering still regenerates slight dissolved oxygen!
      if (hasMutation('gill_slits') && mx === 0 && my === 0 && d.state === 'DIVING') {
        d.air = Math.min(d.maxAir, d.air + 0.75 * dt);
      }

      // Dynamic underwater Web Audio low-pass filter!
      SFX.setDepthFilter(d.y);

      // Check harpoon hits on predators (allowing players to stun/repel sharks & anglers!)
      d.harpoons.forEach((h) => {
        if (!h.active) return;
        d.predators.forEach((p) => {
          if (Math.hypot(h.x - p.x, h.y - p.y) < 11) {
            h.active = false;
            p.hp = (p.hp || 70) - 38;
            p.vx = (p.x >= d.x ? 1 : -1) * 9;
            p.state = 'PATROL';
            SFX.playHullHit();
            if (p.hp <= 0) {
              p.y = 9999; // Defeated predator sinks into abyss
              STATE.resources.crops += 2;
              showToast(`🔱 击退【${p.name}】！割取高能鱼肉口粮 +2！`, 'good');
            }
          }
        });
      });

      // If active cutting completed, mark world node harvested & check clues
      if (prevTask && !d.activeCutTask && d._targetNodeRef) {
        d._targetNodeRef.harvested = true;
        SFX.playHookCatch();
        showToast(`🎒 已收入水下背包：【${d._targetNodeRef.name}】`, 'good');
        d._targetNodeRef = null;
      }

      // v1.0 Anchor Tension 100% Dilemma trigger
      if (d.anchorTension >= 0.99 && !STATE.anchorDilemmaOpen) {
        d.isWinchPulling = false;
        openAnchorTensionDilemma();
      }

      // Emergency O2 depletion or death auto-settle
      if (d.state === 'SURFACED' || d.hp <= 0) {
        finishDiveAndSettle(d.hp <= 0);
      }
    } else if (STATE.mode === 'SKIFF' && STATE.skiffCtrl) {
      const sk = STATE.skiffCtrl;
      let move = 0;
      if (STATE.keys.KeyA || STATE.keys.ArrowLeft) move -= 1;
      if (STATE.keys.KeyD || STATE.keys.ArrowRight) move += 1;
      sk.setSailInput(move);
      const prevCollected = sk.collectedCargo.length;
      sk.update(dt);

      if (sk.collectedCargo.length > prevCollected) {
        const latest = sk.collectedCargo[sk.collectedCargo.length - 1];
        SFX.playHookCatch();
        showToast(`🪝 钩索捞起：【${latest.name}】！`, 'good');
      }

      // Reef snag modal trigger
      if (sk.grappleHook.state === 'SNAGGED' && !isModalOpen()) {
        openModal('🪨 钩爪挂住水下暗礁！', `
          <p>沉重的钩爪卡在了锋利的珊瑚礁缝中，海流正在拉扯小艇！请选择处理动作：</p>
          <div class="grid-cards">
            <button type="button" class="dock-btn teal" data-action="snag-choice" data-choice="SKILL_SHAKE">🎯 巧力抖绳解脱 (推荐)</button>
            <button type="button" class="dock-btn amber" data-action="snag-choice" data-choice="HARD_YANK">💪 硬拽脱钩 (艇体受损)</button>
            <button type="button" class="dock-btn" data-action="snag-choice" data-choice="CUT_LINE">✂️ 割线保船</button>
          </div>
        `);
      }

      // Update Dual-Bar Fishing UI if active
      if (sk.activeFishing) {
        const fg = sk.activeFishing;
        const snap = fg.getStateSnapshot();
        reelTickAccum += dt;
        if (reelTickAccum > 0.14 && fg.isFishInsideGreenBar()) {
          reelTickAccum = 0;
          SFX.playReelTick(snap.tension);
        }

        const barEl = document.getElementById('fish-green-bar');
        const fishEl = document.getElementById('fish-sprite-marker');
        const zStat = document.getElementById('fish-zone-status');
        const tPct = document.getElementById('fish-tension-pct');
        const tFill = document.getElementById('fish-tension-fill');
        const sTxt = document.getElementById('fish-stam-text');
        const sFill = document.getElementById('fish-stam-fill');
        const lTxt = document.getElementById('fish-line-text');
        const lFill = document.getElementById('fish-line-fill');
        const pBadge = document.getElementById('fish-perfect-badge');

        const leftPct = clamp((snap.greenBarCenter - snap.greenBarSize * 0.5) * 100, 0, 100 - snap.greenBarSize * 100);
        if (barEl) {
          barEl.style.left = leftPct + '%';
          barEl.style.width = (snap.greenBarSize * 100) + '%';
        }
        if (fishEl) fishEl.style.left = clamp(snap.fishPos * 100, 3, 97) + '%';
        if (zStat) {
          zStat.textContent = snap.inCritZone && snap.isFishInBar ? '🔥 2x 暴击削体！' : (snap.isFishInBar ? '✓ 绿条锁定中' : '✗ 脱出伤线！');
          zStat.style.color = snap.isFishInBar ? (snap.inCritZone ? '#fbbf24' : '#4ade80') : '#f87171';
        }
        if (tPct) tPct.textContent = Math.round(snap.tension * 100) + '%';
        if (tFill) {
          tFill.style.width = Math.round(snap.tension * 100) + '%';
          tFill.style.background = snap.tension >= 0.95 ? '#ef4444' : (snap.inCritZone ? '#f59e0b' : '#38bdf8');
        }
        const stamPct = clamp(Math.round((snap.fishStamina / Math.max(1, snap.maxFishStamina)) * 100), 0, 100);
        const linePct = clamp(Math.round((snap.lineDurability / Math.max(1, snap.maxLineDurability)) * 100), 0, 100);
        if (sTxt) sTxt.textContent = stamPct + '%';
        if (sFill) sFill.style.width = stamPct + '%';
        if (lTxt) lTxt.textContent = linePct + '%';
        if (lFill) lFill.style.width = linePct + '%';
        if (pBadge) pBadge.style.opacity = snap.isPerfect ? '1' : '0.25';

        if (snap.state === 'AWAITING_CHOICE' || snap.state === 'SPECIAL_EVENT') {
          const spec = fg._gdSpec;
          const perf = snap.isPerfect;
          sk.activeFishing = null;
          openPostCatchModal(spec, perf);
        } else if (snap.state === 'ESCAPED') {
          sk.activeFishing = null;
          document.getElementById('fishing-overlay').style.display = 'none';
          showToast('🧵 钓线磨损断裂，大鱼脱钩逃走了！', 'danger');
        }
      }
    } else if (STATE.mode === 'BATTLE' && STATE.battleCtrl) {
      const bc = STATE.battleCtrl;
      const prevProj = bc.projectiles.length;
      const snap = bc.update(dt);
      if (bc.projectiles.length > prevProj) {
        SFX.playCannonFire();
      }
      if (snap.canBoardEnemy && !bc._announcedBoard) {
        bc._announcedBoard = true;
        renderBottomDock();
        showToast('⚓ 敌舰引擎失速！现在可点击下方【跳帮夺船】直接接管敌舰！', 'good');
      }
      if (snap.battleState === 'ENEMY_SUNK') {
        finishBattleVictory('SUNK');
      } else if (snap.battleState === 'PLAYER_SUNK') {
        // v0.9/v1.0 design rule: Defeat never gives cheap Game Over; lose concrete scrap/cargo & emergency patch!
        STATE.resources.scrap = Math.max(0, STATE.resources.scrap - 8);
        for (let r = 0; r < STATE.playerVessel.rows; r++) {
          for (let c = 0; c < STATE.playerVessel.cols; c++) {
            const cell = STATE.playerVessel.getCell(r, c);
            if (cell) { cell.waterLevel = 0.2; cell.breach = 0; cell.hp = Math.max(40, cell.hp); }
          }
        }
        STATE.playerVessel.isSinking = false;
        STATE.battleCtrl = null;
        STATE.mode = 'SHIP';
        updateTopHUD();
        renderBottomDock();
        showToast('⚠️ 船舱进水过重被迫弃货抢修撤离（损失 8 废铁），已紧急堵漏排空底舱！', 'danger');
      }
    }
  }

  // ==================== PIXEL CANVAS RENDERER ====================
  function drawSprite(ctx, key, x, y, w, h, flipX = false) {
    const im = IMG[key];
    if (!im || !im.complete || !im.naturalWidth) return false;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (flipX) {
      ctx.translate(x + w, y);
      ctx.scale(-1, 1);
      ctx.drawImage(im, 0, 0, w, h);
    } else {
      ctx.drawImage(im, x, y, w, h);
    }
    ctx.restore();
    return true;
  }

  function renderVesselCutaway(ctx, vessel, centerX, waterY, cellSize, isEnemy = false) {
    const cols = vessel.cols;
    const rows = vessel.rows;
    const totalW = cols * cellSize;
    const totalH = rows * cellSize;

    ctx.save();
    const waveBob = Math.sin(STATE.animTime * 2.1 + (isEnemy ? 1.7 : 0)) * 4;
    const sinkPx = clamp(vessel.sinkDepthOffset * 26, -8, 42);
    ctx.translate(centerX, waterY + waveBob + sinkPx);
    ctx.rotate(clamp(vessel.trimAngle, -0.35, 0.35));

    const startX = -totalW * 0.5;
    const startY = -1.32 * cellSize; // waterline sits around row 1.25

    // Draw cohesive Ark Outer Hull (Stern + Keel + Bow + Bowsprit + Deck Railing + Mast)
    const hullDark = isEnemy ? '#2b1414' : '#3a2314';
    const hullMid = isEnemy ? '#4c1d1d' : '#5c3a21';
    const hullTrim = isEnemy ? '#f87171' : '#d97706';

    // Heavy iron keel beam beneath row 2
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(startX - cellSize * 0.35, startY + totalH);
    ctx.lineTo(startX + totalW + cellSize * 0.38, startY + totalH);
    ctx.lineTo(startX + totalW + cellSize * 0.18, startY + totalH + 12);
    ctx.lineTo(startX - cellSize * 0.22, startY + totalH + 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Stern (rear) & Bow (front) curved wooden/armored hull cheeks
    ctx.fillStyle = hullMid;
    ctx.strokeStyle = hullTrim;
    ctx.lineWidth = 2;
    if (!isEnemy) {
      // Stern on left + rudder
      ctx.fillStyle = '#334155';
      ctx.fillRect(startX - cellSize * 0.56, startY + totalH - cellSize * 0.72, 12, cellSize * 0.68);
      ctx.fillStyle = hullMid;
      ctx.beginPath();
      ctx.moveTo(startX, startY + cellSize * 0.65);
      ctx.lineTo(startX - cellSize * 0.52, startY + cellSize * 0.45);
      ctx.quadraticCurveTo(startX - cellSize * 0.58, startY + cellSize * 1.9, startX - cellSize * 0.32, startY + totalH);
      ctx.lineTo(startX, startY + totalH);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Prow on right + bowsprit spar
      ctx.beginPath();
      ctx.moveTo(startX + totalW, startY + cellSize * 0.75);
      ctx.lineTo(startX + totalW + cellSize * 0.85, startY + cellSize * 0.38);
      ctx.quadraticCurveTo(startX + totalW + cellSize * 0.62, startY + cellSize * 2.0, startX + totalW + cellSize * 0.35, startY + totalH);
      ctx.lineTo(startX + totalW, startY + totalH);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(startX + totalW + cellSize * 0.55, startY + cellSize * 0.55);
      ctx.lineTo(startX + totalW + cellSize * 1.18, startY + cellSize * 0.22);
      ctx.stroke();
    } else {
      // Enemy mirrored: Prow on left, Stern on right
      ctx.beginPath();
      ctx.moveTo(startX, startY + cellSize * 0.75);
      ctx.lineTo(startX - cellSize * 0.82, startY + cellSize * 0.38);
      ctx.quadraticCurveTo(startX - cellSize * 0.6, startY + cellSize * 2.0, startX - cellSize * 0.35, startY + totalH);
      ctx.lineTo(startX, startY + totalH);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = hullDark;
      ctx.beginPath();
      ctx.moveTo(startX + totalW, startY + cellSize * 0.65);
      ctx.lineTo(startX + totalW + cellSize * 0.48, startY + cellSize * 0.48);
      ctx.quadraticCurveTo(startX + totalW + cellSize * 0.52, startY + cellSize * 1.9, startX + totalW + cellSize * 0.3, startY + totalH);
      ctx.lineTo(startX + totalW, startY + totalH);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Main deck wooden railing posts across row 1 top
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(startX - cellSize * 0.15, startY + cellSize);
    ctx.lineTo(startX + totalW + cellSize * 0.15, startY + cellSize);
    ctx.stroke();

    // Mast & open-source sail positioned on central mast step
    drawSprite(ctx, 'mast_pole', -8, startY - cellSize * 0.85, 16, cellSize * 1.85);
    drawSprite(ctx, isEnemy ? 'sail_pirate_emblem' : 'sail_intact_side', -28, startY - cellSize * 0.78, 56, 52, isEnemy);
    drawSprite(ctx, isEnemy ? 'flag_pirate' : 'flag_survivor', -4, startY - cellSize * 1.12, 24, 24, isEnemy);

    // Optional Slag Net on player bow
    if (!isEnemy && STATE.hasSlagNet) {
      drawSprite(ctx, 'collection_net', startX - 28, startY + cellSize * 1.1, 28, 28);
    }

    // Draw each grid cell
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cell = vessel.getCell(r, c);
        if (!cell || !cell.exists) continue;
        const cx = startX + c * cellSize;
        const cy = startY + r * cellSize;

        // Track screen bounding box for click hit-testing
        const screenX = centerX + cx;
        const screenY = waterY + waveBob + sinkPx + cy;
        if (isEnemy) {
          lastRenderedEnemyCells.push({ partTag: cell.partTag, x: screenX, y: screenY, w: cellSize, h: cellSize });
        } else {
          lastRenderedPlayerCells.push({ row: r, col: c, x: screenX, y: screenY, w: cellSize, h: cellSize });
        }

        // Background wood/iron cutaway tile
        const bgTile = r === 2 ? 'cabin_bg_iron' : 'cabin_bg_wood';
        if (!drawSprite(ctx, bgTile, cx, cy, cellSize, cellSize)) {
          ctx.fillStyle = r === 2 ? '#1e293b' : '#5c3a21';
          ctx.fillRect(cx, cy, cellSize, cellSize);
        }
        ctx.fillStyle = 'rgba(8, 17, 28, 0.34)';
        ctx.fillRect(cx, cy, cellSize, cellSize);

        // Room facility sprite + crisp micro-label
        const vis = ROOM_VISUALS[cell.type];
        const spKey = vis ? vis.sprite : (cell.type === 'cannon' ? 'cannon_side' : (cell.type === 'pump' ? 'device_pump' : (cell.type === 'engine' ? 'device_helm' : 'prop_crate_wood')));
        drawSprite(ctx, spKey, cx + cellSize * 0.2, cy + cellSize * 0.12, cellSize * 0.6, cellSize * 0.6, isEnemy);
        if (cellSize >= 46) {
          const shortLbl = vis ? vis.label : (cell.partTag === 'WATERLINE_HULL' ? '水线壳' : (cell.partTag === 'CANNON_BAY' ? '火炮舱' : (cell.partTag === 'ENGINE_SAIL' ? '引擎舱' : '物资舱')));
          ctx.fillStyle = 'rgba(241, 245, 249, 0.88)';
          ctx.font = 'bold 10px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(shortLbl, cx + cellSize * 0.5, cy + cellSize - 5);
        }

        // Live BFS Water Level inside compartment!
        if (cell.waterLevel > 0.01) {
          const wh = clamp(cell.waterLevel, 0, 1) * (cellSize - 4);
          ctx.fillStyle = 'rgba(14, 165, 233, 0.62)';
          ctx.fillRect(cx + 2, cy + cellSize - 2 - wh, cellSize - 4, wh);
          ctx.fillStyle = 'rgba(125, 211, 252, 0.85)';
          ctx.fillRect(cx + 2, cy + cellSize - 2 - wh, cellSize - 4, 2);
        }

        // Breach marker
        if (cell.breach > 0.05) {
          drawSprite(ctx, 'hull_breach_tile', cx + 4, cy + cellSize - 22, 18, 18);
        }

        // Fire animation
        if (cell.fire > 0.05) {
          const fSp = Math.floor(STATE.animTime * 8) % 2 === 0 ? 'vfx_fire_1' : 'vfx_fire_2';
          drawSprite(ctx, fSp, cx + cellSize * 0.3, cy + cellSize * 0.2, 22, 28);
        }

        // Cell frame & HP bar
        const targeted = isEnemy && STATE.battleCtrl && STATE.battleCtrl.selectedTargetPart === cell.partTag;
        ctx.strokeStyle = targeted ? '#fbbf24' : (cell.breach > 0.05 ? '#ef4444' : '#64748b');
        ctx.lineWidth = targeted ? 2.5 : 1.5;
        ctx.strokeRect(cx + 1, cy + 1, cellSize - 2, cellSize - 2);

        if (cell.hp < cell.maxHp) {
          const hpRatio = clamp(cell.hp / Math.max(1, cell.maxHp), 0, 1);
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(cx + 4, cy + 3, cellSize - 8, 4);
          ctx.fillStyle = hpRatio < 0.35 ? '#ef4444' : '#22c55e';
          ctx.fillRect(cx + 4, cy + 3, (cellSize - 8) * hpRatio, 4);
        }
      }
    }

    // Draw Interactive Watertight Bulkhead Doors between compartments (Player Ship)
    if (!isEnemy) {
      Object.keys(vessel.bulkheadDoors).forEach((dk) => {
        const door = vessel.bulkheadDoors[dk];
        const c1 = vessel.getCell(door.r1, door.c1);
        const c2 = vessel.getCell(door.r2, door.c2);
        if (!c1 || !c2 || !c1.exists || !c2.exists) return;

        let dx = 0;
        let dy = 0;
        let dw = 14;
        let dh = 24;
        if (door.orientation === 'H') {
          dx = startX + door.c2 * cellSize - 7;
          dy = startY + door.r1 * cellSize + cellSize * 0.28;
          dw = 14;
          dh = cellSize * 0.48;
        } else {
          dx = startX + door.c1 * cellSize + cellSize * 0.32;
          dy = startY + door.r2 * cellSize - 6;
          dw = cellSize * 0.36;
          dh = 12;
        }

        ctx.fillStyle = door.isOpen ? 'rgba(34, 197, 94, 0.28)' : 'rgba(239, 68, 68, 0.88)';
        ctx.strokeStyle = door.isOpen ? '#4ade80' : '#fca5a5';
        ctx.lineWidth = 1.5;
        ctx.fillRect(dx, dy, dw, dh);
        ctx.strokeRect(dx, dy, dw, dh);

        lastRenderedDoors.push({
          key: dk,
          vessel: vessel,
          x: centerX + dx,
          y: waterY + waveBob + sinkPx + dy,
          w: dw,
          h: dh
        });
      });
    }

    // Draw animated Pixel Crew inside compartments!
    const frameIdx = Math.floor(STATE.animTime * 4) % 2;
    vessel.crew.forEach((cr) => {
      const cPair = CREW_SPRITE_MAP[cr.id] || ['crew_captain_1', 'crew_captain_2'];
      const sp = cPair[frameIdx];
      const px = startX + (cr.posCol + 0.22) * cellSize;
      const py = startY + (cr.posRow + 0.28) * cellSize;
      drawSprite(ctx, sp, px, py, cellSize * 0.56, cellSize * 0.56);
    });

    ctx.restore();
  }

  function renderFrame() {
    const canvas = document.getElementById('game-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.imageSmoothingEnabled = false;

    lastRenderedDoors = [];
    lastRenderedEnemyCells = [];
    lastRenderedPlayerCells = [];

    const zone = getZoneAt(STATE.worldX);

    // ==================== DIVE MODE RENDERING ====================
    if (STATE.mode === 'DIVE' && STATE.diveCtrl) {
      const d = STATE.diveCtrl;
      const scale = 3.4; // 1 meter = 3.4 px
      const camX = d.x;
      const camY = Math.max(25, d.y);

      // Depth-driven ocean gradient
      const depthRatio = clamp(d.y / 330, 0, 1);
      const rTop = Math.round(14 * (1 - depthRatio));
      const gTop = Math.round(115 * (1 - depthRatio * 0.88));
      const bTop = Math.round(168 * (1 - depthRatio * 0.78));
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, `rgb(${rTop},${gTop},${bTop})`);
      grad.addColorStop(1, `rgb(3,${Math.max(6, Math.round(28 * (1 - depthRatio)))},${Math.max(14, Math.round(54 * (1 - depthRatio)))})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Sunrays in euphotic band
      if (d.y < 110) {
        ctx.save();
        ctx.globalAlpha = clamp(1 - d.y / 110, 0, 0.45);
        drawSprite(ctx, 'bg_underwater_sunrays', 0, 0, W, H * 0.7);
        ctx.restore();
      }

      // Parallax reef & sunken ruins silhouettes
      ctx.save();
      ctx.globalAlpha = 0.35;
      const paraOffset = -((camX * 1.2) % 480);
      for (let sx = paraOffset - 480; sx < W + 480; sx += 480) {
        drawSprite(ctx, 'bg_underwater_reef_parallax', sx, H - 240, 480, 240);
      }
      ctx.restore();

      const toScreenX = (wx) => W * 0.5 + (wx - camX) * scale;
      const toScreenY = (wy) => H * 0.48 + (wy - camY) * scale;

      // Surface wave line & Mother Ship hull silhouette above
      const surfY = toScreenY(0);
      if (surfY > -120) {
        ctx.fillStyle = 'rgba(186, 230, 253, 0.25)';
        ctx.fillRect(0, 0, W, Math.max(0, surfY));
        drawSprite(ctx, 'ship_main_side', toScreenX(d.shipX) - 95, surfY - 68, 190, 96);
      }

      // Depth Band horizontal guide markers
      [60, 160, 270].forEach((bm, idx) => {
        const by = toScreenY(bm);
        if (by > 0 && by < H) {
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
          ctx.setLineDash([6, 6]);
          ctx.beginPath();
          ctx.moveTo(0, by);
          ctx.lineTo(W, by);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
          ctx.font = '11px sans-serif';
          const names = ['60m 暮光带分界', '160m 沉城建筑带分界', '270m 深渊禁区分界'];
          ctx.fillText(names[idx], 14, by - 4);
        }
      });

      // Sunken City architectural pillars/ruins in background (160m..340m)
      for (let rx = Math.floor((camX - 180) / 45) * 45; rx < camX + 180; rx += 45) {
        const seed = Math.abs(Math.sin(rx * 12.9898));
        const ry = 175 + seed * 135;
        const sx = toScreenX(rx);
        const sy = toScreenY(ry);
        if (sy > -64 && sy < H + 64) {
          const tileKey = seed > 0.65 ? 'tile_ruin_statue' : (seed > 0.35 ? 'tile_ruin_window' : 'tile_ruin_pillar_intact');
          drawSprite(ctx, tileKey, sx - 24, sy - 24, 48, 48);
          drawSprite(ctx, 'decor_seaweed_green', sx + 16, sy - 10, 28, 38);
        }
      }

      // Anchor tether line from mother ship to diver!
      ctx.strokeStyle = d.anchorTension > 0.8 ? '#ef4444' : 'rgba(226, 232, 240, 0.65)';
      ctx.lineWidth = d.anchorTension > 0.8 ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.moveTo(toScreenX(d.shipX), toScreenY(0));
      ctx.quadraticCurveTo(
        toScreenX((d.shipX + d.x) * 0.5),
        toScreenY(d.y * 0.55 + (1 - d.anchorTension) * 14),
        toScreenX(d.x),
        toScreenY(d.y)
      );
      ctx.stroke();

      // Salvage Nodes
      d.salvageNodes.forEach((n) => {
        if (n.harvested) return;
        const sx = toScreenX(n.x);
        const sy = toScreenY(n.y);
        if (sx < -50 || sx > W + 50 || sy < -50 || sy > H + 50) return;

        // Pulsing beacon ring
        const pulse = 18 + Math.sin(STATE.animTime * 4 + n.x) * 4;
        ctx.strokeStyle = n.conditionTier === 'intact' ? 'rgba(251, 191, 36, 0.7)' : 'rgba(56, 189, 248, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(sx, sy, pulse, 0, Math.PI * 2);
        ctx.stroke();

        const sp = n.polluted ? 'prop_barrel_oil_polluted' : (n.conditionTier === 'intact' ? 'prop_chest_gold' : (n.conditionTier === 'damaged' ? 'prop_tech_locker_closed' : 'prop_crate_salvage'));
        drawSprite(ctx, sp, sx - 18, sy - 18, 36, 36);

        if (Math.hypot(n.x - d.x, n.y - d.y) < 22) {
          ctx.fillStyle = '#fef08a';
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`[E] 切割 ${n.name} (${n.slots}格)`, sx, sy - 24);
        }
      });

      // Ambient non-hostile fish
      const fishSprites = ['fish_reef_blue', 'fish_kelp_green', 'fish_sun_orange', 'fish_jellyfish'];
      for (let i = 0; i < 8; i++) {
        const fx = camX + Math.sin(STATE.animTime * 0.45 + i * 2.1) * 95;
        const fy = 24 + i * 36;
        drawSprite(ctx, fishSprites[i % fishSprites.length], toScreenX(fx) - 16, toScreenY(fy) - 12, 32, 22, Math.cos(STATE.animTime * 0.45 + i * 2.1) < 0);
      }

      // Predators
      d.predators.forEach((p) => {
        if (p.y > 1000) return;
        const sx = toScreenX(p.x);
        const sy = toScreenY(p.y);
        const pSp = p.species === 'abyss_angler' ? 'predator_angler_1' : (p.species === 'ruin_crab' ? 'predator_ruin_crab' : 'predator_shark');
        drawSprite(ctx, pSp, sx - 28, sy - 24, 56, 48, p.vx < 0);
        if (p.state === 'ALERT_CHASE') {
          ctx.fillStyle = '#ef4444';
          ctx.font = 'bold 13px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('❗ 声波惊动追击', sx, sy - 28);
        }
      });

      // Harpoons
      d.harpoons.forEach((h) => {
        if (!h.active) return;
        const sx = toScreenX(h.x);
        const sy = toScreenY(h.y);
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(sx - h.vx * 0.7, sy - h.vy * 0.7);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      });

      // Expanding Sonar Noise Rings!
      d.noiseRings.forEach((r) => {
        const alpha = clamp(1 - r.radius / Math.max(1, r.maxRadius), 0, 0.75);
        ctx.strokeStyle = `rgba(192, 132, 252, ${alpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(toScreenX(r.x), toScreenY(r.y), r.radius * scale, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Diver Sprite (4-frame open-source underwater animation!)
      const dx = toScreenX(d.x) + (d.screenShake ? randRange(-3, 3) : 0);
      const dy = toScreenY(d.y) + (d.screenShake ? randRange(-3, 3) : 0);
      const moving = Math.hypot(d.vx, d.vy) > 0.6;
      const swimFrame = 'diver_swim_' + ((Math.floor(STATE.animTime * 7) % 4) + 1);
      const idleFrame = 'diver_idle_' + ((Math.floor(STATE.animTime * 3) % 2) + 1);
      if (moving) {
        drawSprite(ctx, swimFrame, dx - 28, dy - 16, 56, 32, d.vx < 0);
      } else {
        drawSprite(ctx, idleFrame, dx - 18, dy - 26, 36, 52, false);
      }

      // Active cutting progress bar above diver
      if (d.activeCutTask) {
        const pct = clamp(d.activeCutTask.progress / Math.max(0.1, d.activeCutTask.duration), 0, 1);
        ctx.fillStyle = 'rgba(9, 20, 34, 0.9)';
        ctx.fillRect(dx - 42, dy - 38, 84, 10);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(dx - 40, dy - 36, 80 * pct, 6);
      }

      // Deep dark vignette if below 150m without lamp
      if (d.y > 140) {
        const darkAlpha = d.input.lampOn ? clamp((d.y - 160) / 360, 0, 0.52) : clamp((d.y - 120) / 160, 0.3, 0.88);
        const rad = d.input.lampOn ? 230 : 95;
        const mask = ctx.createRadialGradient(dx, dy, rad * 0.35, dx, dy, rad * 1.6);
        mask.addColorStop(0, 'rgba(0,0,0,0)');
        mask.addColorStop(1, `rgba(2,6,14,${darkAlpha})`);
        ctx.fillStyle = mask;
        ctx.fillRect(0, 0, W, H);
      }
      return;
    }

    // ==================== SURFACE SKY & WAVES (SHIP / SKIFF / BATTLE) ====================
    const waterY = Math.round(H * 0.52);
    const skyGrad = ctx.createLinearGradient(0, 0, 0, waterY);
    if (STATE.weather === 'storm') {
      skyGrad.addColorStop(0, '#0f172a');
      skyGrad.addColorStop(1, '#334155');
    } else if (STATE.weather === 'fog') {
      skyGrad.addColorStop(0, '#1e293b');
      skyGrad.addColorStop(1, '#475569');
    } else {
      skyGrad.addColorStop(0, '#0c2d48');
      skyGrad.addColorStop(1, '#1e6091');
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, waterY);

    // Distant Horizon Landmarks (Half-sunken bridge towers, oil rigs, cathedral spire, or 4520m Emergent Mountain Peak!)
    ctx.fillStyle = 'rgba(15, 29, 46, 0.72)';
    for (let lx = -200; lx < 5000; lx += 380) {
      const sx = W * 0.5 + (lx - STATE.worldX) * 0.45;
      if (sx < -140 || sx > W + 140) continue;
      if (lx >= 4200) {
        // Emergent Mountaintop Dryland!
        ctx.fillStyle = '#14532d';
        ctx.beginPath();
        ctx.moveTo(sx - 150, waterY);
        ctx.lineTo(sx, waterY - 145);
        ctx.lineTo(sx + 165, waterY);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#bbf7d0';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('⛰️ 海拔线之上：山巅陆地', sx - 65, waterY - 152);
        ctx.fillStyle = 'rgba(15, 29, 46, 0.72)';
      } else {
        const h = 48 + (Math.abs(Math.sin(lx)) * 68);
        ctx.fillRect(sx - 18, waterY - h, 36, h);
        ctx.fillRect(sx - 6, waterY - h - 22, 4, 22);
      }
    }

    // Underwater Cross-Section below Waterline
    const seaGrad = ctx.createLinearGradient(0, waterY, 0, H);
    seaGrad.addColorStop(0, '#0369a1');
    seaGrad.addColorStop(0.5, '#0c4a6e');
    seaGrad.addColorStop(1, '#061526');
    ctx.fillStyle = seaGrad;
    ctx.fillRect(0, waterY, W, H - waterY);

    // World-anchored scrolling underwater reefs, corals, sunken ruins & swimming fish shoals beneath waterline!
    ctx.save();
    ctx.globalAlpha = 0.42;
    const paraScroll = -((STATE.worldX * 1.4) % 480);
    for (let px = paraScroll - 480; px < W + 480; px += 480) {
      drawSprite(ctx, 'bg_underwater_reef_parallax', px, H - 195, 480, 195);
    }
    const seabedProps = ['tile_ruin_pillar_broken', 'decor_coral_pink', 'tile_ruin_window', 'decor_seaweed_green', 'tile_ruin_statue', 'decor_coral_orange', 'decor_rock_a'];
    const baseWX = Math.floor((STATE.worldX - 350) / 85) * 85;
    for (let wx = baseWX; wx < STATE.worldX + 380; wx += 85) {
      const sx = W * 0.5 + (wx - STATE.worldX) * 2.2;
      if (sx < -60 || sx > W + 60) continue;
      const idx = Math.abs(Math.round(wx / 85)) % seabedProps.length;
      drawSprite(ctx, seabedProps[idx], sx - 20, H - 54 - (idx % 3) * 6, 40, 44);
    }
    const surfaceFish = ['fish_reef_blue', 'fish_sun_orange', 'fish_kelp_green', 'fish_coral_pink'];
    for (let f = 0; f < 6; f++) {
      const fx = ((f * 210 + STATE.animTime * (18 + f * 4) - STATE.worldX * 1.6) % (W + 120) + (W + 120)) % (W + 120) - 60;
      const fy = waterY + 46 + f * 26 + Math.sin(STATE.animTime * 2 + f) * 6;
      drawSprite(ctx, surfaceFish[f % surfaceFish.length], fx, fy, 28, 20, false);
    }
    ctx.restore();

    if (STATE.mode === 'SHIP' && STATE.playerVessel) {
      // Nearby World POIs on surface
      STATE.worldPOIs.forEach((p) => {
        if (p.resolved) return;
        const sx = W * 0.5 + (p.x - STATE.worldX) * 2.2;
        if (sx < -120 || sx > W + 120) return;
        const sp = p.kind === 'COMBAT' ? 'ship_enemy_raider_side' : (p.kind === 'DRYLAND' ? 'tile_ruin_statue' : 'ship_merchant_side');
        drawSprite(ctx, sp, sx - 64, waterY - 56, 128, 72, p.x > STATE.worldX);
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(p.label, sx, waterY - 64);
      });

      const cellSize = clamp(Math.floor(Math.min(W * 0.14, (H - 120) * 0.22)), 48, 74);
      renderVesselCutaway(ctx, STATE.playerVessel, W * 0.5, waterY, cellSize, false);
    } else if (STATE.mode === 'SKIFF' && STATE.skiffCtrl) {
      const sk = STATE.skiffCtrl;
      const scale = 4.2;
      const toSX = (wx) => W * 0.5 + (wx - sk.x) * scale;
      const toSY = (wy) => waterY + wy * scale;

      // Drifting Mother Ship in distance
      const msX = toSX(sk.motherShipX);
      drawSprite(ctx, 'ship_main_side', msX - 88, waterY - 68, 176, 92);
      ctx.fillStyle = '#bae6fd';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚓ 母船方舟号 (可靠泊)', msX, waterY - 74);

      // Bubbling Fish Shoals
      STATE.fishShoals.forEach((sh) => {
        const sx = toSX(sh.x);
        const bFrame = 'vfx_bubbles_' + ((Math.floor(STATE.animTime * 5) % 3) + 1);
        drawSprite(ctx, bFrame, sx - 12, waterY - 14, 24, 34);
        drawSprite(ctx, 'fish_sun_orange', sx - 16, waterY + 22, 32, 20);
        ctx.fillStyle = '#7dd3fc';
        ctx.font = '11px sans-serif';
        ctx.fillText('涌泡钓点', sx, waterY + 52);
      });

      // Reef hazards
      sk.reefs.forEach((rf) => {
        drawSprite(ctx, 'decor_rock_a', toSX(rf.x) - 24, toSY(rf.y) - 16, 48, 32);
      });

      // Drifting Flotsam items
      sk.floatingItems.forEach((it) => {
        if (it.collected) return;
        const bob = Math.sin(STATE.animTime * 3 + it.x) * 3;
        const sp = it.type === 'oil_drum' ? 'prop_barrel_oil' : (it.type === 'freshwater' ? 'prop_barrel_freshwater' : (it.stormRare ? 'prop_chest_gold' : 'prop_crate_wood'));
        drawSprite(ctx, sp, toSX(it.x) - 16, toSY(it.y) - 16 + bob, 32, 32);
      });

      // Wooden Skiff + Crewman
      const skBob = Math.sin(STATE.animTime * 2.8) * 3;
      drawSprite(ctx, 'crew_gill_mutant_1', W * 0.5 - 14, waterY - 30 + skBob, 28, 28);
      drawSprite(ctx, 'dinghy_side', W * 0.5 - 36, waterY - 14 + skBob, 72, 34);

      // Physics Grappling Hook Line & Claw!
      const gh = sk.grappleHook;
      if (gh.state !== 'IDLE') {
        const hx = toSX(gh.x);
        const hy = toSY(gh.y);
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(W * 0.5 + 10, waterY - 4 + skBob);
        ctx.lineTo(hx, hy);
        ctx.stroke();
        drawSprite(ctx, 'salvage_hook', hx - 12, hy - 12, 24, 24);
      }
    } else if (STATE.mode === 'BATTLE' && STATE.battleCtrl) {
      const bc = STATE.battleCtrl;
      const cellSize = clamp(Math.floor(Math.min(W * 0.095, (H - 130) * 0.2)), 38, 62);
      const pX = W * 0.27;
      const eX = W * 0.73;

      renderVesselCutaway(ctx, bc.playerVessel, pX, waterY, cellSize, false);
      renderVesselCutaway(ctx, bc.enemyVessel, eX, waterY, cellSize, true);

      // Render flying cannonballs & impact explosions!
      bc.projectiles.forEach((pr) => {
        const t = clamp(pr.elapsed / Math.max(0.05, pr.flightTime), 0, 1);
        const x0 = pr.attackerSide === 'player' ? pX + 60 : eX - 60;
        const x1 = pr.attackerSide === 'player' ? eX : pX;
        const px = x0 + (x1 - x0) * t;
        const arc = -Math.sin(t * Math.PI) * 68;
        const py = waterY - 22 + arc;
        drawSprite(ctx, 'cannon_ball', px - 8, py - 8, 16, 16);
        if (t > 0.88) {
          drawSprite(ctx, 'vfx_explosion_2', px - 24, py - 24, 48, 48);
        }
      });
    }

    // Animated translucent surface wave ribbon across waterline
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.65)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 18) {
      const wy = waterY + Math.sin(x * 0.025 + STATE.animTime * 2.6) * 4;
      if (x === 0) ctx.moveTo(x, wy);
      else ctx.lineTo(x, wy);
    }
    ctx.stroke();

    // Storm rain streaks
    if (STATE.weather === 'storm') {
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.25)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 42; i++) {
        const rx = ((i * 97 + STATE.animTime * 420) % (W + 80)) - 40;
        const ry = (i * 53 + STATE.animTime * 620) % waterY;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 12, ry + 22);
        ctx.stroke();
      }
    }
  }

  // ==================== BOOTSTRAP & MAIN LOOP ====================
  let rafId = 0;
  let lastTs = 0;

  function resizeCanvas() {
    const wrap = document.getElementById('canvas-wrap');
    const canvas = document.getElementById('game-canvas');
    if (!wrap || !canvas) return;
    canvas.width = Math.max(320, wrap.clientWidth);
    canvas.height = Math.max(240, wrap.clientHeight);
    renderFrame();
  }

  function frameLoop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = clamp((ts - lastTs) / 1000, 0.001, 0.08);
    lastTs = ts;

    stepSimulation(dt);
    updateSubHUD();
    renderFrame();
    rafId = window.requestAnimationFrame(frameLoop);
  }

  window.addEventListener('load', () => {
    preloadSprites();
    wireStaticIcons();
    setupControls();
    const canvas = document.getElementById('game-canvas');
    setupCanvasPointer(canvas);

    if (!loadProgress()) {
      initNewVoyage();
    } else {
      updateTopHUD();
      renderBottomDock();
      showToast('⚓ 已自动恢复上次航程存档！', 'info');
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = window.requestAnimationFrame(frameLoop);
  });
})();
