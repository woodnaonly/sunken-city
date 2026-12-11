/**
 * 《沉城 (Sunken City)》v1.0 核心数值与结构化内容数据模块
 * Date: 2026-12-10
 * Architecture: Single continuous cross-section world (X: 0..4800m, Y: 0..360m)
 *               + 3-layer modular GridVessel + Inverted Waterworld Economy
 */

if (typeof window === 'undefined') {
  globalThis.window = globalThis;
}

window.GAME_DATA = {
  META: {
    project: 'Sunken City',
    titleZh: '沉城',
    version: '1.0.0',
    releaseDate: '2026-12-10',
    worldBounds: {
      xMin: 0,
      xMax: 4800,
      landfallPeakX: 4600,
      ySurface: 0,
      yMaxDepth: 360,
      ySummitAltitude: -120
    },
    loopTargets: {
      sortieDurationSec: [180, 300],
      dayCycleDurationSec: [600, 900],
      baseDiveOxygenSec: 75,
      baseDiveBagSlots: 5,
      skiffCargoSlots: 6
    },
    anchorMechanics: {
      maxTension: 100,
      warningThreshold: 75,
      decisionWindowSec: 5,
      stabilizeFuelCost: 1,
      stabilizeTensionDropTo: 30,
      emergencyWinchDurationSec: 3.0,
      emergencyWinchDecompressionSec: 45,
      jettisonTensionDropTo: 55
    },
    hullGridSpec: {
      layers: [
        { index: 0, id: 'upper_deck', name: '上甲板层', comYFactor: -1.0, waveSplashExposed: true },
        { index: 1, id: 'main_hull', name: '主舱吃水层', comYFactor: 0.0, waterlineExposed: true },
        { index: 2, id: 'bilge_keel', name: '底舱龙骨层', comYFactor: 1.1, gravityFloodSink: true }
      ],
      initialRooms: 6,
      maxRooms: 12,
      initialCols: 2,
      maxCols: 4,
      bfsOverflowThresholdPct: 25,
      listPenaltyStartRatio: 0.65,
      criticalSinkRatio: 0.90,
      criticalRescueWindowSec: 20
    },
    factionRules: {
      atollPriceSurchargePerRejection: 0.012,
      atollLockoutRejectionThreshold: 60,
      hardCurrencyOverrideIds: ['soil', 'crops', 'water'],
      abyssUnlockMutationThreshold: 65,
      blackMarketBonusMutationThreshold: 40
    },
    mapClueSources: {
      survivor_oral: { id: 'survivor_oral', name: '幸存者口述', requiredFragments: 2, heatPerFragment: 15 },
      relic_rubbing: { id: 'relic_rubbing', name: '旧物拓印', requiredFragments: 2, heatPerFragment: 20 },
      abyss_log: { id: 'abyss_log', name: '深渊航志', requiredFragments: 2, heatPerFragment: 25 }
    }
  },

  // =========================================================================
  // 1. RESOURCES：倒挂物价体系（泥土 / 种子 / 清水 远贵于 废铁 / 燃油）
  // =========================================================================
  RESOURCES: {
    water: {
      id: 'water',
      name: '纯净清水',
      shortName: '清水',
      baseValue: 18,
      unitWeightKg: 1.0,
      stackPerSlot: 10,
      tier: 'vital',
      isHardCurrency: true,
      bypassesMutationBoycott: true,
      isVirtual: false,
      color: '#38bdf8',
      icon: 'droplet',
      description: '经蒸馏去盐的救命淡水。在汪洋末世价值是废铁的9倍，可用于船员维生、精密遗物去污与救助漂流者。'
    },
    soil: {
      id: 'soil',
      name: '无盐黑泥土',
      shortName: '泥土',
      baseValue: 60,
      unitWeightKg: 5.0,
      stackPerSlot: 4,
      tier: 'mythic',
      isHardCurrency: true,
      bypassesMutationBoycott: true,
      isVirtual: false,
      color: '#a16207',
      icon: 'soil_mound',
      description: '旧世界密封保存的腐殖黑土，基准价值高达废铁的30倍。铺设苗床的核心根基，哪怕满身深海鳃裂也能凭一捧黑土敲开环礁商船的大门。'
    },
    crops: {
      id: 'crops',
      name: '活性种子与鲜蔬',
      shortName: '种子/作物',
      baseValue: 45,
      unitWeightKg: 0.8,
      stackPerSlot: 8,
      tier: 'supreme',
      isHardCurrency: true,
      bypassesMutationBoycott: true,
      isVirtual: false,
      color: '#4ade80',
      icon: 'sprout',
      description: '能发芽的旧世良种与船舱培育出的绿叶作物。治愈坏血病、维系船员理智与打破派系封锁的顶级硬通货。'
    },
    scrap: {
      id: 'scrap',
      name: '锈蚀废铁',
      shortName: '废铁',
      baseValue: 2,
      unitWeightKg: 1.5,
      stackPerSlot: 20,
      tier: 'common',
      isHardCurrency: false,
      bypassesMutationBoycott: false,
      isVirtual: false,
      color: '#94a3b8',
      icon: 'gear_scrap',
      description: '沉没都市里最廉价的工业骸骨。虽然交易价值极低，却是焊补船壳破口、扩建舱室与制造鱼叉弹药的基础耗材。'
    },
    fuel: {
      id: 'fuel',
      name: '精炼重燃油',
      shortName: '燃油',
      baseValue: 6,
      unitWeightKg: 2.0,
      stackPerSlot: 10,
      tier: 'industrial',
      isHardCurrency: false,
      bypassesMutationBoycott: false,
      isVirtual: false,
      color: '#f97316',
      icon: 'fuel_drum',
      description: '从锈蚀钻井带与烟民劫掠船夺取的液态动力。驱动母船高速航行、蒸馏炉加压以及锚绳满张力时点火顶流稳船。'
    },
    paper: {
      id: 'paper',
      name: '旧世纸卷与情报',
      shortName: '纸卷/情报',
      baseValue: 28,
      unitWeightKg: 0.4,
      stackPerSlot: 5,
      tier: 'relic',
      isHardCurrency: true,
      bypassesMutationBoycott: false,
      isVirtual: false,
      color: '#fde68a',
      icon: 'scroll_map',
      description: '密封于防水筒内的干燥纸张、工程蓝图残页与航海手记。在旧世研究台配合完整件解析科技，也是拼合山巅海图的载体。'
    },
    lore: {
      id: 'lore',
      name: '旧世知识点',
      shortName: '知识点',
      baseValue: 35,
      unitWeightKg: 0.0,
      stackPerSlot: 999,
      tier: 'knowledge',
      isHardCurrency: false,
      bypassesMutationBoycott: false,
      isVirtual: true,
      color: '#c084fc',
      icon: 'insight_eye',
      description: '通过研究完整遗物、解剖变异生物与学者考据沉淀的无形学识，用于解锁潜具、船体与深海身体改造的核心节点。'
    }
  },

  // =========================================================================
  // 2A. DEPTH_BANDS：Y轴 0~360m 四层连续深度带全局光学/压力/生态参数
  // =========================================================================
  DEPTH_BANDS: [
    {
      id: 'euphotic',
      index: 0,
      name: '透光带',
      yMin: 0,
      yMax: 60,
      minDepth: 0,
      maxDepth: 60,
      yRange: [0, 60],
      lightColor: '#38bdf8',
      ambientBgColor: '#0c4a6e',
      ambientAlpha: 0.16,
      visibilityRadius: 260,
      pressureCoeff: 1.00,
      oxygenDrainMult: 1.00,
      safeAscentSpeedMps: 22.0,
      requiresLight: false,
      lightNoisePerSec: 0,
      lowpassCutoffHz: 3600,
      spawnWeights: {
        salvageIntact: 0.12,
        salvageDamaged: 0.33,
        salvageFragment: 0.55,
        hostileFauna: 0.08
      },
      salvagePool: ['plastic_water_crate', 'rusted_hull_plate', 'kelp_tangle_bundle', 'suburb_mailbox_capsule'],
      fishPool: ['silver_sprat', 'rust_scaled_mullet', 'reef_puffer', 'event_castaway_barrel'],
      description: '阳光穿透的表层水域，视野通透无水压惩罚，适合新手采集基础废铁、藻类与表层渔获。'
    },
    {
      id: 'twilight',
      index: 1,
      name: '暮光带',
      yMin: 60,
      yMax: 160,
      minDepth: 60,
      maxDepth: 160,
      yRange: [60, 160],
      lightColor: '#1d4ed8',
      ambientBgColor: '#0f172a',
      ambientAlpha: 0.48,
      visibilityRadius: 155,
      pressureCoeff: 1.25,
      oxygenDrainMult: 1.22,
      safeAscentSpeedMps: 14.0,
      requiresLight: true,
      lightNoisePerSec: 2.4,
      lowpassCutoffHz: 1850,
      spawnWeights: {
        salvageIntact: 0.25,
        salvageDamaged: 0.45,
        salvageFragment: 0.30,
        hostileFauna: 0.22
      },
      salvagePool: ['oily_valve_manifold', 'cracked_solar_panel', 'copper_coil_scrap', 'drowned_safe_box', 'sealed_seed_jar'],
      fishPool: ['oil_slick_barracuda', 'lantern_squid', 'ironjaw_grouper', 'event_sealed_chart_tube'],
      description: '日光迅速衰减的幽蓝水层。开启头灯可恢复视野但会持续散发声光噪波；具备冷光诱饵腺改造者可免灯潜行。'
    },
    {
      id: 'sunken_city',
      index: 2,
      name: '沉城带',
      yMin: 160,
      yMax: 270,
      minDepth: 160,
      maxDepth: 270,
      yRange: [160, 270],
      lightColor: '#312e81',
      ambientBgColor: '#090d1f',
      ambientAlpha: 0.74,
      visibilityRadius: 105,
      pressureCoeff: 1.55,
      oxygenDrainMult: 1.50,
      safeAscentSpeedMps: 10.0,
      requiresLight: true,
      lightNoisePerSec: 3.8,
      lowpassCutoffHz: 950,
      spawnWeights: {
        salvageIntact: 0.46,
        salvageDamaged: 0.36,
        salvageFragment: 0.18,
        hostileFauna: 0.38
      },
      salvagePool: ['intact_distiller_core', 'brass_gyro_compass', 'oily_diesel_injector', 'cathedral_stone_rubbing', 'titanium_alloy_shard'],
      fishPool: ['cathedral_blind_eel', 'echo_ray', 'armored_coelacanth', 'event_sealed_chart_tube'],
      description: '旧世界摩天楼群与大教堂穹顶所在的静谧墓园。完整件图纸与三源地图线索的核心产区，高速上浮易诱发减压病。'
    },
    {
      id: 'abyssal',
      index: 3,
      name: '深渊带',
      yMin: 270,
      yMax: 360,
      minDepth: 270,
      maxDepth: 360,
      yRange: [270, 360],
      lightColor: '#0f172a',
      ambientBgColor: '#03050c',
      ambientAlpha: 0.92,
      visibilityRadius: 68,
      pressureCoeff: 2.10,
      oxygenDrainMult: 1.95,
      safeAscentSpeedMps: 7.0,
      requiresLight: true,
      lightNoisePerSec: 5.0,
      lowpassCutoffHz: 480,
      spawnWeights: {
        salvageIntact: 0.62,
        salvageDamaged: 0.24,
        salvageFragment: 0.14,
        hostileFauna: 0.55
      },
      salvagePool: ['biosphere_black_soil_pod', 'abyssal_blackbox_recorder', 'leviathan_bone_gland', 'pressure_hull_blueprint_case'],
      fishPool: ['abyssal_angler_king', 'trench_ghost_shark', 'event_abyssal_leech_pod'],
      description: '墨黑死寂的高压裂谷。未装备Lv.5深渊潜服或深渊抗压骨膜者每秒额外流失气量上限；沉睡着黑土生态罐与终极航志。'
    }
  ],

  // =========================================================================
  // 2B. ZONES：X轴 0~4600m(世界边界4800m) 4大连续海域与分层刷新表
  // =========================================================================
  ZONES: [
    {
      id: 'shallows_suburb',
      index: 0,
      name: '浅滩沉郊',
      subtitle: '淹没的高架桥与环礁边缘',
      xMin: 0,
      xMax: 1100,
      xRange: [0, 1100],
      maxSeafloorDepth: 135,
      skyColor: '#7dd3fc',
      waterSurfaceColor: '#0284c7',
      fogColor: 'rgba(186, 230, 253, 0.18)',
      currentDriftMps: 0.45,
      stormProbability: 0.10,
      dangerLevel: 1,
      factionPresence: '环礁商团巡弋区',
      landmarks: [
        { x: 240, y: 38, name: '半沉高速路牌塔' },
        { x: 680, y: 92, name: '旧郊区百货钟楼' },
        { x: 960, y: 0, name: '绿帆环礁临时浮标站' }
      ],
      depthBands: [
        { bandId: 'euphotic', yRange: [0, 60], lightColor: '#38bdf8', pressureCoeff: 1.00 },
        { bandId: 'twilight', yRange: [60, 135], lightColor: '#2563eb', pressureCoeff: 1.20 }
      ],
      spawnTables: {
        surfaceFloats: ['plastic_water_crate', 'kelp_tangle_bundle', 'rusted_hull_plate'],
        underwaterSalvage: ['rusted_hull_plate', 'suburb_mailbox_capsule', 'copper_coil_scrap', 'cracked_solar_panel', 'sealed_seed_jar'],
        fishSpecies: ['silver_sprat', 'rust_scaled_mullet', 'reef_puffer', 'lantern_squid', 'event_castaway_barrel'],
        encounters: ['l0_patrol_skiff', 'atoll_merchant_greensail', 'survivor_raft_broken_mast']
      }
    },
    {
      id: 'rusted_rigs',
      index: 1,
      name: '锈蚀油井带',
      subtitle: '漏油钻井群与烟民猎场',
      xMin: 1100,
      xMax: 2400,
      xRange: [1100, 2400],
      maxSeafloorDepth: 245,
      skyColor: '#94a3b8',
      waterSurfaceColor: '#0f766e',
      fogColor: 'rgba(148, 163, 184, 0.28)',
      currentDriftMps: 0.85,
      stormProbability: 0.24,
      dangerLevel: 2,
      factionPresence: '烟民摩托艇与拾荒帮争夺区',
      landmarks: [
        { x: 1380, y: 0, name: '倾斜三号采油平台' },
        { x: 1820, y: 145, name: '断裂海底输油总管' },
        { x: 2210, y: 215, name: '沉没工程潜艇坞' }
      ],
      depthBands: [
        { bandId: 'euphotic', yRange: [0, 60], lightColor: '#2dd4bf', pressureCoeff: 1.00 },
        { bandId: 'twilight', yRange: [60, 160], lightColor: '#1e40af', pressureCoeff: 1.25 },
        { bandId: 'sunken_city', yRange: [160, 245], lightColor: '#1e1b4b', pressureCoeff: 1.55 }
      ],
      spawnTables: {
        surfaceFloats: ['oily_valve_manifold', 'rusted_hull_plate', 'oily_diesel_injector'],
        underwaterSalvage: ['oily_valve_manifold', 'oily_diesel_injector', 'drowned_safe_box', 'intact_distiller_core', 'brass_gyro_compass', 'titanium_alloy_shard'],
        fishSpecies: ['rust_scaled_mullet', 'oil_slick_barracuda', 'ironjaw_grouper', 'echo_ray', 'event_sealed_chart_tube'],
        encounters: ['l0_patrol_skiff', 'l1_smoker_twin_jet', 'l2_armored_raider', 'blackmarket_chirurgeon_molt', 'derelict_smoker_barge']
      }
    },
    {
      id: 'sunken_cathedral',
      index: 2,
      name: '沉没大教堂',
      subtitle: '深渊裂谷上的哥特穹顶',
      xMin: 2400,
      xMax: 3800,
      xRange: [2400, 3800],
      maxSeafloorDepth: 360,
      skyColor: '#475569',
      waterSurfaceColor: '#1e3a8a',
      fogColor: 'rgba(51, 65, 85, 0.42)',
      currentDriftMps: 1.25,
      stormProbability: 0.42,
      dangerLevel: 4,
      factionPresence: '烟民“铁礁号”旗舰封锁线与海裔隐匿区',
      landmarks: [
        { x: 2680, y: 85, name: '破水玫瑰花窗尖塔' },
        { x: 3150, y: 230, name: '旧世市政档案馆穹顶' },
        { x: 3520, y: 335, name: '圣咏深渊热泉裂隙' }
      ],
      depthBands: [
        { bandId: 'euphotic', yRange: [0, 60], lightColor: '#60a5fa', pressureCoeff: 1.05 },
        { bandId: 'twilight', yRange: [60, 160], lightColor: '#1d4ed8', pressureCoeff: 1.28 },
        { bandId: 'sunken_city', yRange: [160, 270], lightColor: '#312e81', pressureCoeff: 1.58 },
        { bandId: 'abyssal', yRange: [270, 360], lightColor: '#090d16', pressureCoeff: 2.10 }
      ],
      spawnTables: {
        surfaceFloats: ['kelp_tangle_bundle', 'titanium_alloy_shard', 'leviathan_bone_gland'],
        underwaterSalvage: ['cathedral_stone_rubbing', 'brass_gyro_compass', 'pressure_hull_blueprint_case', 'biosphere_black_soil_pod', 'abyssal_blackbox_recorder', 'leviathan_bone_gland'],
        fishSpecies: ['cathedral_blind_eel', 'echo_ray', 'armored_coelacanth', 'abyssal_angler_king', 'trench_ghost_shark', 'event_abyssal_leech_pod'],
        encounters: ['l1_smoker_twin_jet', 'l2_armored_raider', 'l3_boss_iron_reef', 'blackmarket_chirurgeon_molt']
      }
    },
    {
      id: 'misty_peak_land',
      index: 3,
      name: '迷雾山巅陆地',
      subtitle: '刺破云海的旧世最高峰',
      xMin: 3800,
      xMax: 4600,
      worldEdgeMax: 4800,
      xRange: [3800, 4600],
      maxSeafloorDepth: 110,
      skyColor: '#fef08a',
      waterSurfaceColor: '#0ea5e9',
      fogColor: 'rgba(254, 249, 195, 0.35)',
      currentDriftMps: 0.60,
      stormProbability: 0.15,
      dangerLevel: 2,
      factionPresence: '无人花岗岩山脊 · 终局搁浅抢滩与新家园营地',
      landmarks: [
        { x: 3960, y: 75, name: '迎风阶梯暗礁群' },
        { x: 4320, y: 18, name: '旧世高山气象观测站基座' },
        { x: 4600, y: -45, name: '云端山巅裸土台地（终局登陆点）' }
      ],
      depthBands: [
        { bandId: 'euphotic', yRange: [0, 60], lightColor: '#38bdf8', pressureCoeff: 1.00 },
        { bandId: 'twilight', yRange: [60, 110], lightColor: '#1d4ed8', pressureCoeff: 1.18 }
      ],
      spawnTables: {
        surfaceFloats: ['plastic_water_crate', 'sealed_seed_jar', 'kelp_tangle_bundle'],
        underwaterSalvage: ['sealed_seed_jar', 'biosphere_black_soil_pod', 'suburb_mailbox_capsule', 'titanium_alloy_shard'],
        fishSpecies: ['silver_sprat', 'reef_puffer', 'armored_coelacanth', 'event_castaway_barrel'],
        encounters: ['atoll_merchant_greensail', 'survivor_raft_broken_mast']
      }
    }
  ],

  // =========================================================================
  // 3. SALVAGE_ITEMS：16种水下与海面打捞物（覆盖完整件/残件/碎片、油污、三源线索与图纸）
  // =========================================================================
  SALVAGE_ITEMS: [
    // --- 碎片档 (Fragment) ---
    {
      id: 'rusted_hull_plate',
      name: '铆接船壳铁片',
      conditionTier: 'fragment',
      conditionLabel: '碎片',
      isOily: false,
      oilPollution: 0,
      gridSlots: 1,
      gridSize: [1, 1],
      weightKg: 3.5,
      excavateTimeSec: 1.2,
      excavateNoise: 6,
      isSurfaceFloat: true,
      stormUpwellOnly: false,
      snagChance: 0.05,
      zones: ['shallows_suburb', 'rusted_rigs'],
      depthBands: ['euphotic', 'twilight'],
      directYield: { scrap: 4 },
      barterValue: 8,
      researchOutput: null,
      mapClue: null,
      description: '随洋流漂浮或散落浅滩的轻薄钢板，几乎不产生挖掘噪声，可直接拆解为修船废铁。'
    },
    {
      id: 'kelp_tangle_bundle',
      name: '缠结褐藻纤维团',
      conditionTier: 'fragment',
      conditionLabel: '碎片',
      isOily: false,
      oilPollution: 0,
      gridSlots: 1,
      gridSize: [1, 1],
      weightKg: 1.8,
      excavateTimeSec: 0.8,
      excavateNoise: 2,
      isSurfaceFloat: true,
      stormUpwellOnly: false,
      snagChance: 0.0,
      zones: ['shallows_suburb', 'sunken_cathedral', 'misty_peak_land'],
      depthBands: ['euphotic'],
      directYield: { water: 1, scrap: 1 },
      barterValue: 16,
      researchOutput: null,
      mapClue: null,
      description: '富含淡汁与有机纤维的海面藻团，挤压可补充应急清水并喂养微藻制氧缸。'
    },
    {
      id: 'copper_coil_scrap',
      name: '盐蚀紫铜线轴',
      conditionTier: 'fragment',
      conditionLabel: '碎片',
      isOily: false,
      oilPollution: 0,
      gridSlots: 1,
      gridSize: [1, 1],
      weightKg: 4.2,
      excavateTimeSec: 1.8,
      excavateNoise: 10,
      isSurfaceFloat: false,
      stormUpwellOnly: false,
      snagChance: 0.10,
      zones: ['shallows_suburb', 'rusted_rigs'],
      depthBands: ['euphotic', 'twilight'],
      directYield: { scrap: 6 },
      barterValue: 14,
      researchOutput: { lore: 1 },
      mapClue: null,
      description: '旧世变电站散落的铜线圈，是升级排水泵电机与鱼叉绞盘的紧俏强化零件。'
    },
    {
      id: 'titanium_alloy_shard',
      name: '深海耐压钛片',
      conditionTier: 'fragment',
      conditionLabel: '碎片',
      isOily: false,
      oilPollution: 0,
      gridSlots: 1,
      gridSize: [1, 1],
      weightKg: 2.6,
      excavateTimeSec: 2.4,
      excavateNoise: 16,
      isSurfaceFloat: true,
      stormUpwellOnly: true,
      snagChance: 0.12,
      zones: ['rusted_rigs', 'sunken_cathedral', 'misty_peak_land'],
      depthBands: ['sunken_city', 'abyssal'],
      directYield: { scrap: 10 },
      barterValue: 26,
      researchOutput: { lore: 2 },
      mapClue: null,
      description: '通常沉睡于160m以下，唯有大风暴翻底时才会被暗流卷上海面。强化高阶潜具的轻质基材。'
    },

    // --- 残件档 (Damaged, 含油污机制与首类线索) ---
    {
      id: 'plastic_water_crate',
      name: '半箱旧世密封饮用水',
      conditionTier: 'damaged',
      conditionLabel: '残件',
      isOily: false,
      oilPollution: 0,
      gridSlots: 2,
      gridSize: [2, 1],
      weightKg: 6.5,
      excavateTimeSec: 1.5,
      excavateNoise: 8,
      isSurfaceFloat: true,
      stormUpwellOnly: false,
      snagChance: 0.15,
      zones: ['shallows_suburb', 'misty_peak_land'],
      depthBands: ['euphotic'],
      directYield: { water: 3, scrap: 1 },
      barterValue: 52,
      researchOutput: null,
      mapClue: null,
      description: '虽然外箱破裂，但仍有三瓶未渗入海水的纯净蒸馏水，前期极具性价比的救命浮物。'
    },
    {
      id: 'oily_valve_manifold',
      name: '重油包裹的高压阀组',
      conditionTier: 'damaged',
      conditionLabel: '残件',
      isOily: true,
      oilPollution: 65,
      cleanPumpSec: 25,
      dirtySellMultiplier: 0.65,
      gridSlots: 2,
      gridSize: [2, 1],
      weightKg: 11.0,
      excavateTimeSec: 3.2,
      excavateNoise: 24,
      isSurfaceFloat: true,
      stormUpwellOnly: false,
      snagChance: 0.35,
      zones: ['rusted_rigs'],
      depthBands: ['euphotic', 'twilight'],
      directYield: { scrap: 7, fuel: 2 },
      barterValue: 34,
      researchOutput: { lore: 1 },
      mapClue: null,
      description: '裹满粘稠原油的钻井阀门。钩索拖拽时易挂住水下管线；经底舱排泵废热冲刷后可回收残余燃油。'
    },
    {
      id: 'cracked_solar_panel',
      name: '碎裂光伏集热板',
      conditionTier: 'damaged',
      conditionLabel: '残件',
      isOily: false,
      oilPollution: 0,
      gridSlots: 2,
      gridSize: [2, 1],
      weightKg: 8.0,
      excavateTimeSec: 2.6,
      excavateNoise: 18,
      isSurfaceFloat: false,
      stormUpwellOnly: false,
      snagChance: 0.20,
      zones: ['shallows_suburb'],
      depthBands: ['twilight'],
      directYield: { scrap: 8 },
      barterValue: 28,
      researchOutput: { lore: 2 },
      mapClue: null,
      description: '沉郊屋顶拆下的硅晶板残件，虽无法发电，但其聚光镜面是建造蒸馏制水舱的优质辅材。'
    },
    {
      id: 'oily_diesel_injector',
      name: '油污船用喷油泵残躯',
      conditionTier: 'damaged',
      conditionLabel: '残件',
      isOily: true,
      oilPollution: 85,
      cleanPumpSec: 35,
      dirtySellMultiplier: 0.60,
      gridSlots: 2,
      gridSize: [1, 2],
      weightKg: 14.5,
      excavateTimeSec: 3.8,
      excavateNoise: 30,
      isSurfaceFloat: true,
      stormUpwellOnly: false,
      snagChance: 0.40,
      zones: ['rusted_rigs'],
      depthBands: ['twilight', 'sunken_city'],
      directYield: { fuel: 4, scrap: 5 },
      barterValue: 46,
      researchOutput: { lore: 2 },
      mapClue: null,
      description: '重度油污污染的柴油机核心。未清洗前环礁拒收且会惹恼洁癖船员，可在黑市直售或经排泵站分离出4单位燃油。'
    },
    {
      id: 'drowned_safe_box',
      name: '锈死的船长保险匣',
      conditionTier: 'damaged',
      conditionLabel: '残件',
      isOily: false,
      oilPollution: 0,
      gridSlots: 2,
      gridSize: [2, 1],
      weightKg: 16.0,
      excavateTimeSec: 4.5,
      excavateNoise: 38,
      isSurfaceFloat: false,
      stormUpwellOnly: false,
      snagChance: 0.25,
      zones: ['rusted_rigs'],
      depthBands: ['twilight', 'sunken_city'],
      directYield: { paper: 2, scrap: 4 },
      barterValue: 64,
      researchOutput: { lore: 3 },
      mapClue: {
        sourceType: 'survivor_oral',
        sourceLabel: '幸存者口述',
        fragmentId: 'oral_frag_1',
        title: '失踪油轮大副的蜡封遗书',
        exposureHeat: 15,
        text: '“向东越过三号井架后别跟着海鸟飞——那只是烟民的诱饵船。真正的云砧总停在教堂尖塔正东1400米处不散。”'
      },
      description: '撬开时会发出刺耳金属声波招引掠食鱼，但夹层蜡封里保存着干燥的旧世纸卷与幸存者口述航向。'
    },
    {
      id: 'suburb_mailbox_capsule',
      name: '防水邮筒时间胶囊',
      conditionTier: 'damaged',
      conditionLabel: '残件',
      isOily: false,
      oilPollution: 0,
      gridSlots: 1,
      gridSize: [1, 1],
      weightKg: 5.0,
      excavateTimeSec: 2.2,
      excavateNoise: 14,
      isSurfaceFloat: false,
      stormUpwellOnly: false,
      snagChance: 0.08,
      zones: ['shallows_suburb', 'misty_peak_land'],
      depthBands: ['euphotic', 'twilight'],
      directYield: { paper: 1, crops: 1 },
      barterValue: 68,
      researchOutput: { lore: 2 },
      mapClue: {
        sourceType: 'survivor_oral',
        sourceLabel: '幸存者口述',
        fragmentId: 'oral_frag_2',
        title: '迁徙避难队孩童的录音磁片',
        exposureHeat: 15,
        text: '“妈妈说我们爬上了海拔四千米的观测站台阶，海水停在脚踝下面了，石头缝里真的长着蒲公英！”'
      },
      description: '旧世大洪水前夕小学生埋下的不锈钢胶囊，内含一包防潮蔬菜籽与珍贵的避难口述记录。'
    },

    // --- 完整件档 (Intact, 解锁图纸与三源线索核心) ---
    {
      id: 'sealed_seed_jar',
      name: '恒温休眠良种玻璃罐',
      conditionTier: 'intact',
      conditionLabel: '完整件',
      isOily: false,
      oilPollution: 0,
      gridSlots: 2,
      gridSize: [1, 2],
      weightKg: 7.5,
      excavateTimeSec: 3.0,
      excavateNoise: 16,
      isSurfaceFloat: false,
      stormUpwellOnly: false,
      snagChance: 0.15,
      zones: ['shallows_suburb', 'misty_peak_land'],
      depthBands: ['twilight'],
      directYield: { crops: 3 },
      barterValue: 135,
      researchOutput: {
        unlockBlueprintId: 'soil_seedbed',
        lore: 4,
        paperCost: 1
      },
      mapClue: null,
      description: '完好无损的植物园真空种质罐！既可直接拆出高价值活性种子破局交易，也可在研究台解析出【泥土苗床舱】图纸。'
    },
    {
      id: 'intact_distiller_core',
      name: '船用真空蒸馏冷凝芯',
      conditionTier: 'intact',
      conditionLabel: '完整件',
      isOily: true,
      oilPollution: 40,
      cleanPumpSec: 20,
      dirtySellMultiplier: 0.70,
      gridSlots: 3,
      gridSize: [3, 1],
      weightKg: 19.0,
      excavateTimeSec: 4.8,
      excavateNoise: 34,
      isSurfaceFloat: false,
      stormUpwellOnly: false,
      snagChance: 0.30,
      zones: ['rusted_rigs'],
      depthBands: ['sunken_city'],
      directYield: { water: 2, scrap: 8 },
      barterValue: 90,
      researchOutput: {
        unlockBlueprintId: 'water_distiller',
        lore: 5,
        paperCost: 1
      },
      mapClue: null,
      description: '体积庞大且略带油污的完整海水淡化核心，搬运会显著拖慢上浮速度，解析后解锁高阶【蒸馏制水舱】升级。'
    },
    {
      id: 'brass_gyro_compass',
      name: '黄铜陀螺罗经仪总成',
      conditionTier: 'intact',
      conditionLabel: '完整件',
      isOily: false,
      oilPollution: 0,
      gridSlots: 2,
      gridSize: [2, 1],
      weightKg: 13.5,
      excavateTimeSec: 4.0,
      excavateNoise: 26,
      isSurfaceFloat: false,
      stormUpwellOnly: false,
      snagChance: 0.20,
      zones: ['rusted_rigs', 'sunken_cathedral'],
      depthBands: ['sunken_city'],
      directYield: { scrap: 6, paper: 1 },
      barterValue: 110,
      researchOutput: {
        unlockBlueprintId: 'dive_gear_lv3_thruster',
        lore: 6,
        paperCost: 1
      },
      mapClue: {
        sourceType: 'relic_rubbing',
        sourceLabel: '旧物拓印',
        fragmentId: 'rubbing_frag_1',
        title: '罗经底座镌刻的等高线方位盘',
        exposureHeat: 20,
        text: '铜盘背面刻着大洪水后的新基准海平面修正角：唯有沿着北纬残脊线穿过3800m迷雾墙，吃水才不会触礁。'
      },
      description: '密封于油浸玻璃罩内的精密导航仪，研究后不仅能解锁矢量水下推进器，还可拓印出关键等高线海图。'
    },
    {
      id: 'cathedral_stone_rubbing',
      name: '大教堂避难浮雕石板',
      conditionTier: 'intact',
      conditionLabel: '完整件',
      isOily: false,
      oilPollution: 0,
      gridSlots: 4,
      gridSize: [2, 2],
      weightKg: 26.0,
      excavateTimeSec: 5.5,
      excavateNoise: 42,
      isSurfaceFloat: false,
      stormUpwellOnly: false,
      snagChance: 0.35,
      zones: ['sunken_cathedral'],
      depthBands: ['sunken_city'],
      directYield: { paper: 2, scrap: 2 },
      barterValue: 125,
      researchOutput: {
        unlockBlueprintId: 'med_decompression',
        lore: 7,
        paperCost: 1
      },
      mapClue: {
        sourceType: 'relic_rubbing',
        sourceLabel: '旧物拓印',
        fragmentId: 'rubbing_frag_2',
        title: '穹顶祭坛《登峰方舟图》拓片',
        exposureHeat: 20,
        text: '石雕清晰描绘了最后一批旧世车队弃船登岸的坐标：双尖礁门之后的4600米处，山巅仍在云层之上。'
      },
      description: '极重极吵的四格石雕遗物！一旦决定搬运就必须精算剩余气量与锚绳张力，是旧物拓印主线的核心拼图。'
    },
    {
      id: 'biosphere_black_soil_pod',
      name: '深渊生物圈黑土密封舱',
      conditionTier: 'intact',
      conditionLabel: '完整件',
      isOily: false,
      oilPollution: 0,
      gridSlots: 3,
      gridSize: [3, 1],
      weightKg: 22.0,
      excavateTimeSec: 5.0,
      excavateNoise: 32,
      isSurfaceFloat: false,
      stormUpwellOnly: false,
      snagChance: 0.25,
      zones: ['sunken_cathedral', 'misty_peak_land'],
      depthBands: ['abyssal'],
      directYield: { soil: 3, crops: 1 },
      barterValue: 225,
      researchOutput: {
        unlockBlueprintId: 'algae_oxy_vat_max',
        lore: 8,
        paperCost: 1
      },
      mapClue: null,
      description: '旧世界方舟计划坠入深渊的生态保存舱，内含整整3份无盐黑泥土与休眠菌群，单件价值抵得上一整船废铁。'
    },
    {
      id: 'abyssal_blackbox_recorder',
      name: '深潜科考船钛金黑匣子',
      conditionTier: 'intact',
      conditionLabel: '完整件',
      isOily: false,
      oilPollution: 0,
      gridSlots: 2,
      gridSize: [2, 1],
      weightKg: 12.0,
      excavateTimeSec: 4.2,
      excavateNoise: 28,
      isSurfaceFloat: false,
      stormUpwellOnly: false,
      snagChance: 0.18,
      zones: ['sunken_cathedral'],
      depthBands: ['abyssal'],
      directYield: { paper: 3 },
      barterValue: 150,
      researchOutput: {
        unlockBlueprintId: 'hull_lv5_ark',
        lore: 10,
        paperCost: 1
      },
      mapClue: {
        sourceType: 'abyss_log',
        sourceLabel: '深渊航志',
        fragmentId: 'abyss_frag_1',
        title: '“海渊七号”末次声呐测绘日志',
        exposureHeat: 25,
        text: '水下340米热泉暗流直通山巅海沟基座，顺着冷泉上涌线航行即可绕开铁礁号布设的水雷阵。'
      },
      description: '闪烁微弱红光的深渊黑匣子，承载着【深渊航志】终极声呐水道图与方舟级三层船体加固方案。'
    },
    {
      id: 'leviathan_bone_gland',
      name: '古海兽抗压冷光腺骨',
      conditionTier: 'intact',
      conditionLabel: '完整件',
      isOily: false,
      oilPollution: 0,
      gridSlots: 2,
      gridSize: [2, 1],
      weightKg: 9.5,
      excavateTimeSec: 3.6,
      excavateNoise: 22,
      isSurfaceFloat: true,
      stormUpwellOnly: true,
      snagChance: 0.22,
      zones: ['sunken_cathedral'],
      depthBands: ['abyssal'],
      directYield: { water: 1 },
      barterValue: 140,
      researchOutput: {
        unlockBlueprintId: 'bodymod_abyssal_catalyst',
        lore: 9,
        paperCost: 0
      },
      mapClue: {
        sourceType: 'abyss_log',
        sourceLabel: '深渊航志',
        fragmentId: 'abyss_frag_2',
        title: '海裔先驱刻在鲸骨上的迁徙潮歌',
        exposureHeat: 25,
        text: '“陆地并非终点，潮水仍在呼吸。当山峰露出云海之日，长鳃之子将在礁石下守护它的根脉。”'
      },
      description: '仅在深渊带或超级风暴翻底时现世的活性奇物，是完成高阶【身体深海改造】与解锁海裔共生结局的钥匙。'
    },
    {
      id: 'pressure_hull_blueprint_case',
      name: '军用损管水密舱工程筒',
      conditionTier: 'intact',
      conditionLabel: '完整件',
      isOily: true,
      oilPollution: 30,
      cleanPumpSec: 15,
      dirtySellMultiplier: 0.75,
      gridSlots: 2,
      gridSize: [2, 1],
      weightKg: 10.5,
      excavateTimeSec: 3.5,
      excavateNoise: 25,
      isSurfaceFloat: false,
      stormUpwellOnly: false,
      snagChance: 0.20,
      zones: ['sunken_cathedral'],
      depthBands: ['sunken_city', 'abyssal'],
      directYield: { paper: 2, scrap: 6 },
      barterValue: 118,
      researchOutput: {
        unlockBlueprintId: 'armored_cargo_max',
        lore: 7,
        paperCost: 1
      },
      mapClue: null,
      description: '海军损管舰遗留的铅封蓝图筒，解析后可大幅强化全船水密隔舱门抗压强度与自动封舱响应。'
    }
  ],

  // =========================================================================
  // 4. FISH_SPECIES：10种分深度带/天气开口鱼类 + 3种非鱼特殊钓获事件（共13项）
  // =========================================================================
  FISH_SPECIES: [
    {
      id: 'silver_sprat',
      type: 'fish',
      name: '银斑浅海鲱',
      zones: ['shallows_suburb', 'misty_peak_land'],
      depthBands: ['euphotic'],
      weatherOpen: ['clear', 'fog', 'rain'],
      difficultySpeed: 1.1,
      behaviorPattern: 'steady',
      stamina: 55,
      lineDamagePerSec: 7,
      safeZoneWidth: 0.34,
      critTensionRange: [0.68, 0.88],
      postCatchOptions: {
        live_keep: {
          label: '活捉入舱',
          gridSlots: 1,
          weightKg: 2.0,
          barterValue: 22,
          yield: { crops: 0, water: 0 },
          note: '鲜活银鲱，环礁餐桌常客，售价提升50%。'
        },
        bleed_preserve: {
          label: '放血保鲜',
          gridSlots: 1,
          weightKg: 1.2,
          barterValue: 14,
          yield: { foodRation: 2 },
          note: '处理成干净腌鱼干，提供2份稳定船员口粮。'
        },
        dissect_roe: {
          label: '就地解剖留卵',
          gridSlots: 1,
          weightKg: 0.5,
          barterValue: 18,
          yield: { foodRation: 1, scrap: 1 },
          note: '取出鱼籽做苗床有机肥，偶从鱼腹剖出吞入的小铁钉。'
        }
      },
      description: '成群游弋在淹没路灯旁的温顺小鱼，练手暴击张力控竿的最佳对象。'
    },
    {
      id: 'rust_scaled_mullet',
      type: 'fish',
      name: '锈鳞鲻鱼',
      zones: ['shallows_suburb', 'rusted_rigs'],
      depthBands: ['euphotic', 'twilight'],
      weatherOpen: ['clear', 'fog', 'rain', 'storm'],
      difficultySpeed: 1.5,
      behaviorPattern: 'steady',
      stamina: 80,
      lineDamagePerSec: 10,
      safeZoneWidth: 0.30,
      critTensionRange: [0.70, 0.88],
      postCatchOptions: {
        live_keep: {
          label: '活捉入舱',
          gridSlots: 2,
          weightKg: 4.5,
          barterValue: 32,
          yield: {},
          note: '生命力顽强，黑市收购用于提炼生物防锈脂。'
        },
        bleed_preserve: {
          label: '放血保鲜',
          gridSlots: 1,
          weightKg: 2.5,
          barterValue: 20,
          yield: { foodRation: 3 },
          note: '去除铁腥味后肉质紧实，抵3份船员口粮。'
        },
        dissect_roe: {
          label: '就地解剖留卵',
          gridSlots: 1,
          weightKg: 1.0,
          barterValue: 25,
          yield: { scrap: 3, foodRation: 1 },
          note: '刮下富含金属氧化物的硬鳞与鱼卵，直接折算3废铁。'
        }
      },
      description: '常年啃食船壳铁锈进化的金属鳞鱼类，全天候开口。'
    },
    {
      id: 'reef_puffer',
      type: 'fish',
      name: '净水囊刺豚',
      zones: ['shallows_suburb', 'misty_peak_land'],
      depthBands: ['euphotic'],
      weatherOpen: ['rain', 'storm'],
      difficultySpeed: 1.9,
      behaviorPattern: 'darting',
      stamina: 95,
      lineDamagePerSec: 13,
      safeZoneWidth: 0.27,
      critTensionRange: [0.72, 0.89],
      postCatchOptions: {
        live_keep: {
          label: '活捉入舱',
          gridSlots: 2,
          weightKg: 5.0,
          barterValue: 56,
          yield: { water: 1 },
          note: '活体生物反渗透水囊完好，环礁高价收购。'
        },
        bleed_preserve: {
          label: '放血保鲜',
          gridSlots: 1,
          weightKg: 2.2,
          barterValue: 30,
          yield: { water: 1, foodRation: 2 },
          note: '小心剔除毒腺并收集腹囊中的1单位甘甜淡水。'
        },
        dissect_roe: {
          label: '就地解剖留卵',
          gridSlots: 1,
          weightKg: 1.0,
          barterValue: 42,
          yield: { water: 2, lore: 1 },
          note: '彻底榨取净水膜囊获得2单位清水与1点仿生学知识点。'
        }
      },
      description: '仅在降雨与风暴天浮上表层饮用雨水的奇特刺豚，腹中自带生物淡化水囊。'
    },
    {
      id: 'oil_slick_barracuda',
      type: 'fish',
      name: '油膜剑梭鱼',
      zones: ['rusted_rigs'],
      depthBands: ['euphotic', 'twilight'],
      weatherOpen: ['clear', 'fog'],
      difficultySpeed: 2.6,
      behaviorPattern: 'darting',
      stamina: 130,
      lineDamagePerSec: 16,
      safeZoneWidth: 0.24,
      critTensionRange: [0.74, 0.90],
      postCatchOptions: {
        live_keep: {
          label: '活捉入舱',
          gridSlots: 2,
          weightKg: 7.5,
          barterValue: 54,
          yield: {},
          note: '凶猛好斗需双格水箱关押，烟民斗鱼盘口热门货。'
        },
        bleed_preserve: {
          label: '放血保鲜',
          gridSlots: 1,
          weightKg: 4.0,
          barterValue: 34,
          yield: { foodRation: 3, fuel: 1 },
          note: '厚实的皮下脂肪可熬制1单位应急生物燃油与3份口粮。'
        },
        dissect_roe: {
          label: '就地解剖留卵',
          gridSlots: 1,
          weightKg: 1.6,
          barterValue: 40,
          yield: { fuel: 2 },
          note: '舍弃柴肉专取高热值肝油与鱼籽，直接提炼2单位燃油。'
        }
      },
      description: '潜伏在油井阴影下高速突袭的掠食鱼，游标会突然大幅折返考验反应。'
    },
    {
      id: 'lantern_squid',
      type: 'fish',
      name: '幽蓝提灯鱿',
      zones: ['shallows_suburb', 'rusted_rigs'],
      depthBands: ['twilight'],
      weatherOpen: ['fog', 'rain', 'storm'],
      difficultySpeed: 2.2,
      behaviorPattern: 'sinker',
      stamina: 115,
      lineDamagePerSec: 12,
      safeZoneWidth: 0.26,
      critTensionRange: [0.72, 0.90],
      postCatchOptions: {
        live_keep: {
          label: '活捉入舱',
          gridSlots: 2,
          weightKg: 4.8,
          barterValue: 68,
          yield: {},
          note: '触腕持续散发柔和蓝光，可作活体舱内夜灯或高价售予学者。'
        },
        bleed_preserve: {
          label: '放血保鲜',
          gridSlots: 1,
          weightKg: 2.6,
          barterValue: 38,
          yield: { foodRation: 3 },
          note: '晾晒成弹牙鱿鱼脯，深受船员喜爱。'
        },
        dissect_roe: {
          label: '就地解剖留卵',
          gridSlots: 1,
          weightKg: 1.1,
          barterValue: 55,
          yield: { lore: 2 },
          note: '完整剥离冷光墨囊与晶状体，产出2点生物冷光改造急需的知识点。'
        }
      },
      description: '浓雾与雨夜上浮至暮光带边缘的发光头足类，拥有额前冷光腺改造时咬钩率大增。'
    },
    {
      id: 'ironjaw_grouper',
      type: 'fish',
      name: '钢颚巨石斑',
      zones: ['rusted_rigs'],
      depthBands: ['twilight', 'sunken_city'],
      weatherOpen: ['clear', 'rain', 'storm'],
      difficultySpeed: 2.4,
      behaviorPattern: 'sinker',
      stamina: 175,
      lineDamagePerSec: 19,
      safeZoneWidth: 0.23,
      critTensionRange: [0.75, 0.91],
      postCatchOptions: {
        live_keep: {
          label: '活捉入舱',
          gridSlots: 3,
          weightKg: 14.0,
          barterValue: 96,
          yield: {},
          note: '霸占3格舱位的海中重坦，环礁宴席压轴珍馐。'
        },
        bleed_preserve: {
          label: '放血保鲜',
          gridSlots: 2,
          weightKg: 8.0,
          barterValue: 62,
          yield: { foodRation: 6 },
          note: '切分出雪白厚鱼排，单条即可喂饱全船6份口粮。'
        },
        dissect_roe: {
          label: '就地解剖留卵',
          gridSlots: 1,
          weightKg: 2.8,
          barterValue: 78,
          yield: { crops: 1, scrap: 4 },
          note: '黄金鱼籽可在环礁等值换取1份种子，胃袋里常吞有完整金属零件。'
        }
      },
      description: '盘踞在沉没潜艇坞里的重型底栖鱼，耐力极厚，善用坠底猛拽磨损线组。'
    },
    {
      id: 'cathedral_blind_eel',
      type: 'fish',
      name: '圣堂白化盲鳗',
      zones: ['sunken_cathedral'],
      depthBands: ['sunken_city'],
      weatherOpen: ['fog', 'storm'],
      difficultySpeed: 3.1,
      behaviorPattern: 'darting',
      stamina: 160,
      lineDamagePerSec: 18,
      safeZoneWidth: 0.22,
      critTensionRange: [0.76, 0.91],
      postCatchOptions: {
        live_keep: {
          label: '活捉入舱',
          gridSlots: 2,
          weightKg: 6.0,
          barterValue: 88,
          yield: {},
          note: '黑市改装船“蜕壳号”高价收购的神经接驳实验活体。'
        },
        bleed_preserve: {
          label: '放血保鲜',
          gridSlots: 1,
          weightKg: 3.2,
          barterValue: 48,
          yield: { foodRation: 4 },
          note: '油脂丰腴的无刺鳗肉，补充4份高能口粮。'
        },
        dissect_roe: {
          label: '就地解剖留卵',
          gridSlots: 1,
          weightKg: 1.2,
          barterValue: 74,
          yield: { lore: 3 },
          note: '提取发达的电感侧线神经束与卵串，获得3点高阶改造知识点。'
        }
      },
      description: '穿梭在沉没大教堂管风琴铜管间的无眼电感鳗，对声波与风暴气压极为敏感。'
    },
    {
      id: 'echo_ray',
      type: 'fish',
      name: '回声鬼蝠鲼',
      zones: ['rusted_rigs', 'sunken_cathedral'],
      depthBands: ['sunken_city'],
      weatherOpen: ['clear', 'fog', 'rain'],
      difficultySpeed: 2.9,
      behaviorPattern: 'steady',
      stamina: 205,
      lineDamagePerSec: 20,
      safeZoneWidth: 0.21,
      critTensionRange: [0.76, 0.90],
      postCatchOptions: {
        live_keep: {
          label: '活捉入舱',
          gridSlots: 3,
          weightKg: 15.5,
          barterValue: 115,
          yield: {},
          note: '翼展宽阔的声呐奇兽，活体交付可大幅提升学者与海裔好感。'
        },
        bleed_preserve: {
          label: '放血保鲜',
          gridSlots: 2,
          weightKg: 7.5,
          barterValue: 70,
          yield: { foodRation: 5, water: 1 },
          note: '软骨与翼肉富含水分，产出5份口粮与1单位净水。'
        },
        dissect_roe: {
          label: '就地解剖留卵',
          gridSlots: 1,
          weightKg: 2.2,
          barterValue: 92,
          yield: { lore: 3, paper: 1 },
          note: '剖取回声定位额囊与误吞的防水胶卷筒，兼得学识与旧世情报。'
        }
      },
      description: '能发出低频声呐脉冲滑翔的深水蝠鲼，唯有用暴击张力连续压制才能将其拉离沉城拱顶。'
    },
    {
      id: 'armored_coelacanth',
      type: 'fish',
      name: '古甲腔棘活化石',
      zones: ['sunken_cathedral', 'misty_peak_land'],
      depthBands: ['sunken_city', 'twilight'],
      weatherOpen: ['storm'],
      difficultySpeed: 3.4,
      behaviorPattern: 'sinker',
      stamina: 245,
      lineDamagePerSec: 23,
      safeZoneWidth: 0.19,
      critTensionRange: [0.78, 0.92],
      postCatchOptions: {
        live_keep: {
          label: '活捉入舱',
          gridSlots: 3,
          weightKg: 18.0,
          barterValue: 165,
          yield: { lore: 2 },
          note: '轰动所有派系的活化石标本，环礁与黑市均愿以泥土级重金换购！'
        },
        bleed_preserve: {
          label: '放血保鲜',
          gridSlots: 2,
          weightKg: 9.5,
          barterValue: 85,
          yield: { foodRation: 5, fuel: 2 },
          note: '富含蜡酯的古老鱼躯，提供口粮并提炼2单位高纯润滑燃油。'
        },
        dissect_roe: {
          label: '就地解剖留卵',
          gridSlots: 1,
          weightKg: 3.0,
          barterValue: 130,
          yield: { lore: 5 },
          note: '采集珍稀卵囊与抗压骨鳞结构，直接斩获5点知识点。'
        }
      },
      description: '平时隐匿于深海岩缝，唯有风暴翻起深层涌泡时才可钓获的传奇硬骨鱼。'
    },
    {
      id: 'abyssal_angler_king',
      type: 'fish',
      name: '深渊皇冠琵琶鮟鱇',
      zones: ['sunken_cathedral'],
      depthBands: ['abyssal'],
      weatherOpen: ['fog', 'storm'],
      difficultySpeed: 4.1,
      behaviorPattern: 'berserk',
      stamina: 290,
      lineDamagePerSec: 27,
      safeZoneWidth: 0.17,
      critTensionRange: [0.80, 0.93],
      postCatchOptions: {
        live_keep: {
          label: '活捉入舱',
          gridSlots: 3,
          weightKg: 21.0,
          barterValue: 210,
          yield: {},
          note: '深渊霸主活体！头顶皇冠诱饵灯彻夜不灭，可等值换取3捧无盐黑泥土。'
        },
        bleed_preserve: {
          label: '放血保鲜',
          gridSlots: 2,
          weightKg: 10.5,
          barterValue: 118,
          yield: { foodRation: 7, water: 1 },
          note: '胶质丰厚的顶级深海鱼肉，全船大餐并恢复士气。'
        },
        dissect_roe: {
          label: '就地解剖留卵',
          gridSlots: 1,
          weightKg: 3.5,
          barterValue: 175,
          yield: { lore: 5, paper: 1, crops: 1 },
          note: '从巨胃中剖出未消化的先驱潜水员防水袋，兼得发光诱饵腺、纸卷与密封良种！'
        }
      },
      description: '270m以下黑水霸主，狂暴冲刺极具断线威胁，是钓鱼系统的终极技术试金石。'
    },
    {
      id: 'trench_ghost_shark',
      type: 'fish',
      name: '裂谷银鲛幽灵鲨',
      zones: ['sunken_cathedral'],
      depthBands: ['abyssal'],
      weatherOpen: ['storm'],
      difficultySpeed: 4.4,
      behaviorPattern: 'abyssal_pulse',
      stamina: 320,
      lineDamagePerSec: 30,
      safeZoneWidth: 0.16,
      critTensionRange: [0.81, 0.94],
      postCatchOptions: {
        live_keep: {
          label: '活捉入舱',
          gridSlots: 4,
          weightKg: 25.0,
          barterValue: 240,
          yield: {},
          note: '神话级深渊活体，全海图最高单鱼交易价值。'
        },
        bleed_preserve: {
          label: '放血保鲜',
          gridSlots: 2,
          weightKg: 12.0,
          barterValue: 135,
          yield: { foodRation: 8, fuel: 2 },
          note: '巨型角鲨烯肝脏与雪白鲨肉，远征续航无忧。'
        },
        dissect_roe: {
          label: '就地解剖留卵',
          gridSlots: 1,
          weightKg: 4.0,
          barterValue: 195,
          yield: { lore: 6, soil: 1 },
          note: '剖取深渊软骨抗压酶与腹中吞入的海底热泉矿泥（1份泥土+6知识点）。'
        }
      },
      description: '仅在沉没大教堂雷暴夜顺热泉上涌的幽灵银鲛，吻部电感器官能看穿一切伪装。'
    },

    // --- 非鱼特殊随机钓获事件 (Special Non-Fish Catch Events) ---
    {
      id: 'event_castaway_barrel',
      type: 'special_event',
      name: '【奇遇】抱橡木桶的落水船员',
      zones: ['shallows_suburb', 'misty_peak_land'],
      depthBands: ['euphotic'],
      weatherOpen: ['clear', 'fog', 'rain', 'storm'],
      difficultySpeed: 1.4,
      behaviorPattern: 'sinker',
      stamina: 90,
      lineDamagePerSec: 9,
      safeZoneWidth: 0.30,
      critTensionRange: [0.70, 0.90],
      eventMeta: {
        eventType: 'rescue_castaway',
        candidateCrewIds: ['mr_ink', 'foam']
      },
      postCatchOptions: {
        live_keep: {
          label: '拉上小艇喂水施救（招募/线索）',
          gridSlots: 2,
          weightKg: 15.0,
          barterValue: 0,
          cost: { water: 1 },
          yield: { paper: 1, recruitChance: 1.0 },
          note: '消耗1清水救醒落水者，可直接邀请登母船入队或获赠一段【幸存者口述】航线。'
        },
        bleed_preserve: {
          label: '只捞走橡木储物桶，留给他浮板',
          gridSlots: 1,
          weightKg: 5.0,
          barterValue: 45,
          yield: { water: 2, scrap: 3 },
          note: '取走桶内储备的2份清水与零件，对方安全漂向附近环礁，不结仇。'
        },
        dissect_roe: {
          label: '询问附近暗流情报后互道珍重',
          gridSlots: 0,
          weightKg: 0.0,
          barterValue: 0,
          yield: { lore: 3, paper: 1 },
          note: '零舱位占用，获赠对方手绘的洋流垃圾带草图（+1纸卷、+3知识点）。'
        }
      },
      description: '鱼钩挂住了一只随波逐流的密封橡木桶，桶上竟然还趴着一名奄奄一息的幸存者！'
    },
    {
      id: 'event_sealed_chart_tube',
      type: 'special_event',
      name: '【奇遇】蜡封钛合金海图筒',
      zones: ['rusted_rigs', 'sunken_cathedral'],
      depthBands: ['twilight', 'sunken_city'],
      weatherOpen: ['clear', 'fog', 'rain', 'storm'],
      difficultySpeed: 1.8,
      behaviorPattern: 'steady',
      stamina: 110,
      lineDamagePerSec: 14,
      safeZoneWidth: 0.28,
      critTensionRange: [0.72, 0.90],
      eventMeta: {
        eventType: 'chart_cache',
        clueSourceType: 'relic_rubbing'
      },
      postCatchOptions: {
        live_keep: {
          label: '原封不动带回研究台精密拆解',
          gridSlots: 1,
          weightKg: 3.5,
          barterValue: 95,
          yield: { paper: 2, lore: 3 },
          note: '完好保留全部干燥海图原件，产出2份旧世纸卷与3点知识点。'
        },
        bleed_preserve: {
          label: '在小艇上直接拧开取走种子夹层',
          gridSlots: 1,
          weightKg: 1.5,
          barterValue: 75,
          yield: { crops: 1, paper: 1 },
          note: '海风吹损了半张外页，但成功拿到内藏的1份防潮良种与1份纸卷。'
        },
        dissect_roe: {
          label: '拓印外壳坐标后拆取钛合金筒身',
          gridSlots: 1,
          weightKg: 1.2,
          barterValue: 48,
          yield: { scrap: 6, lore: 2 },
          note: '快速记下坐标，将钛筒折算为6单位高品质修船材料。'
        }
      },
      description: '挂满藤壶却滴水未进的旧世领航员海图筒，摇晃时能听见纸卷与种子沙沙作响。'
    },
    {
      id: 'event_abyssal_leech_pod',
      type: 'special_event',
      name: '【奇遇】深渊寄生活体诱饵囊',
      zones: ['sunken_cathedral'],
      depthBands: ['abyssal'],
      weatherOpen: ['fog', 'storm'],
      difficultySpeed: 3.2,
      behaviorPattern: 'berserk',
      stamina: 150,
      lineDamagePerSec: 22,
      safeZoneWidth: 0.21,
      critTensionRange: [0.76, 0.92],
      eventMeta: {
        eventType: 'hazard_specimen',
        mutationCatalyst: true
      },
      postCatchOptions: {
        live_keep: {
          label: '冒着被咬风险关入隔离罐（医疗舱催化）',
          gridSlots: 2,
          weightKg: 6.5,
          barterValue: 130,
          yield: { lore: 4 },
          note: '小艇船员受轻伤，但带回活体可令下一次【身体深海改造】免除纸卷消耗！'
        },
        bleed_preserve: {
          label: '鱼叉刺穿放尽腐蚀粘液后收舱',
          gridSlots: 1,
          weightKg: 3.0,
          barterValue: 65,
          yield: { fuel: 2, lore: 2 },
          note: '安全稳妥，高能生物脂液可充当2单位燃油并附带2知识点。'
        },
        dissect_roe: {
          label: '挑破外囊只取包裹的旧世遗物核',
          gridSlots: 1,
          weightKg: 2.0,
          barterValue: 90,
          yield: { soil: 1, lore: 1 },
          note: '寄生囊核心竟裹着一团未被海水盐化的深渊火山腐殖泥（+1纯净泥土）！'
        }
      },
      description: '出水瞬间张开吸盘口器的深渊共生生物囊，危险与进化机遇并存的非鱼奇遇。'
    }
  ],

  // =========================================================================
  // 5. SHIP_ROOMS：10种可建造/升级的3层侧剖面模块化舱室（含集渣网降速与风暴受损特性）
  // =========================================================================
  SHIP_ROOMS: [
    {
      id: 'helm_engine',
      name: '舵轮引擎舱',
      category: 'navigation',
      allowedLayers: [0, 1],
      recommendedLayer: 0,
      isExternalMount: false,
      massTons: 4.5,
      buoyancyVolume: 6.0,
      maxHp: 140,
      hasWatertightDoor: true,
      crewSlotRole: 'helmsman',
      blueprintRequired: null,
      buildCost: { scrap: 12, fuel: 2 },
      speedModifier: 1.0,
      stormVulnerability: 0.05,
      levels: [
        { level: 1, maxSpeedKnots: 9, anchorCounterThrust: 0.45, fuelEfficiency: 1.0, upgradeCost: null },
        { level: 2, maxSpeedKnots: 12, anchorCounterThrust: 0.75, fuelEfficiency: 1.2, upgradeCost: { scrap: 18, fuel: 4, lore: 3 } },
        { level: 3, maxSpeedKnots: 15, anchorCounterThrust: 1.10, fuelEfficiency: 1.45, upgradeCost: { scrap: 28, fuel: 6, paper: 1, lore: 6 } }
      ],
      description: '母船的心脏与大脑。提供巡航推力、海战机动闪避，以及下潜锚绳满张力时的“烧油顶流稳船”能力。'
    },
    {
      id: 'bilge_pump',
      name: '底舱排水泵站',
      category: 'damage_control',
      allowedLayers: [1, 2],
      recommendedLayer: 2,
      isExternalMount: false,
      massTons: 5.0,
      buoyancyVolume: 7.5,
      maxHp: 150,
      hasWatertightDoor: true,
      crewSlotRole: 'engineer',
      blueprintRequired: null,
      buildCost: { scrap: 10, fuel: 1 },
      speedModifier: 0.0,
      stormVulnerability: 0.02,
      levels: [
        { level: 1, drainRatePctPerSec: 4.5, autoOilCleanPerCycle: 1, upgradeCost: null },
        { level: 2, drainRatePctPerSec: 8.0, autoOilCleanPerCycle: 2, upgradeCost: { scrap: 16, fuel: 2, lore: 3 } },
        { level: 3, drainRatePctPerSec: 13.5, autoOilCleanPerCycle: 4, upgradeCost: { scrap: 26, fuel: 4, lore: 6 } }
      ],
      description: '安置于底舱龙骨层可借助重力高效排干BFS漫灌积水；排泵废热回流还能自动冲刷净化油污打捞件，免去手操洗刷。'
    },
    {
      id: 'water_distiller',
      name: '蒸馏制水舱',
      category: 'life_support',
      allowedLayers: [1, 2],
      recommendedLayer: 1,
      isExternalMount: false,
      massTons: 3.8,
      buoyancyVolume: 6.5,
      maxHp: 115,
      hasWatertightDoor: true,
      crewSlotRole: 'engineer',
      blueprintRequired: null,
      buildCost: { scrap: 14 },
      speedModifier: 0.0,
      stormVulnerability: 0.04,
      levels: [
        { level: 1, waterPerCycle: 2, rainCatchBonus: 1, fuelPerBatch: 0, upgradeCost: null },
        { level: 2, waterPerCycle: 4, rainCatchBonus: 2, fuelPerBatch: 1, upgradeCost: { scrap: 18, lore: 4 } },
        { level: 3, waterPerCycle: 7, rainCatchBonus: 3, fuelPerBatch: 1, upgradeCost: { scrap: 26, paper: 1, lore: 7 } }
      ],
      description: '利用余热与聚光冷凝把苦咸海水转化为高价值纯净清水，是维持船员扩编与对外援助的生命线。'
    },
    {
      id: 'algae_oxy_vat',
      name: '微藻制氧缸',
      category: 'life_support',
      allowedLayers: [0, 1],
      recommendedLayer: 1,
      isExternalMount: false,
      massTons: 3.5,
      buoyancyVolume: 6.8,
      maxHp: 105,
      hasWatertightDoor: true,
      crewSlotRole: 'botanist',
      blueprintRequired: null,
      buildCost: { scrap: 12, water: 1 },
      speedModifier: 0.0,
      stormVulnerability: 0.06,
      levels: [
        { level: 1, foodRationPerCycle: 2, diveOxygenBonusSec: 12, upgradeCost: null },
        { level: 2, foodRationPerCycle: 4, diveOxygenBonusSec: 24, upgradeCost: { scrap: 16, water: 2, lore: 3 } },
        { level: 3, foodRationPerCycle: 6, diveOxygenBonusSec: 40, upgradeCost: { scrap: 24, water: 3, lore: 7 } }
      ],
      description: '翠绿透光的螺旋藻培养柱，既能自动化供应基础口粮，又能在每次出击前为潜水气瓶高压富氧充能。'
    },
    {
      id: 'soil_seedbed',
      name: '泥土苗床舱',
      category: 'agriculture',
      allowedLayers: [0, 1],
      recommendedLayer: 1,
      isExternalMount: false,
      massTons: 4.2,
      buoyancyVolume: 6.5,
      maxHp: 110,
      hasWatertightDoor: true,
      crewSlotRole: 'botanist',
      blueprintRequired: 'soil_seedbed',
      buildCost: { scrap: 14, soil: 2, water: 2 },
      speedModifier: 0.0,
      stormVulnerability: 0.08,
      levels: [
        { level: 1, cropsPerCycle: 1, moraleAura: 10, autoThresholdHarvest: true, upgradeCost: null },
        { level: 2, cropsPerCycle: 2, moraleAura: 18, autoThresholdHarvest: true, upgradeCost: { scrap: 16, soil: 1, water: 2, lore: 4 } },
        { level: 3, cropsPerCycle: 4, moraleAura: 28, autoThresholdHarvest: true, upgradeCost: { scrap: 24, soil: 2, crops: 1, lore: 8 } }
      ],
      description: '铺设珍贵无盐黑泥土的恒湿温室舱。由种植岗船员全自动照料产出顶级硬通货【种子/作物】，彻底告别每日手操浇水。'
    },
    {
      id: 'relic_lab',
      name: '旧世研究台',
      category: 'research',
      allowedLayers: [0, 1],
      recommendedLayer: 1,
      isExternalMount: false,
      massTons: 3.2,
      buoyancyVolume: 6.5,
      maxHp: 100,
      hasWatertightDoor: true,
      crewSlotRole: 'scholar',
      blueprintRequired: null,
      buildCost: { scrap: 14, paper: 1 },
      speedModifier: 0.0,
      stormVulnerability: 0.05,
      levels: [
        { level: 1, loreBonusMult: 1.0, instantParseOnDock: true, clueStitchSlots: 2, upgradeCost: null },
        { level: 2, loreBonusMult: 1.35, instantParseOnDock: true, clueStitchSlots: 4, upgradeCost: { scrap: 18, paper: 2, lore: 4 } },
        { level: 3, loreBonusMult: 1.75, instantParseOnDock: true, clueStitchSlots: 6, upgradeCost: { scrap: 26, paper: 3, lore: 8 } }
      ],
      description: '归航靠泊时即时解析【完整件】遗物为蓝图与知识点，并负责将幸存者口述、旧物拓印与深渊航志拼合成终局航线。'
    },
    {
      id: 'harpoon_cannon',
      name: '鱼叉火炮位',
      category: 'combat',
      allowedLayers: [0, 1],
      recommendedLayer: 0,
      isExternalMount: false,
      massTons: 6.2,
      buoyancyVolume: 5.2,
      centerOfMassPenaltyOnTopDeck: 0.12,
      maxHp: 135,
      hasWatertightDoor: true,
      crewSlotRole: 'gunner',
      blueprintRequired: null,
      buildCost: { scrap: 16, fuel: 1 },
      speedModifier: 0.0,
      stormVulnerability: 0.07,
      levels: [
        { level: 1, partDamage: 24, breachChance: 0.35, reloadSec: 4.2, upgradeCost: null },
        { level: 2, partDamage: 38, breachChance: 0.52, reloadSec: 3.4, upgradeCost: { scrap: 22, fuel: 2, lore: 4 } },
        { level: 3, partDamage: 56, breachChance: 0.72, reloadSec: 2.7, upgradeCost: { scrap: 34, fuel: 4, lore: 7 } }
      ],
      description: '支持部位瞄准的双联重鱼叉炮，可点射敌船吃水线造破口或打哑敌炮。注意其自重较大，全堆上甲板会抬高重心增加倾侧角。'
    },
    {
      id: 'armored_cargo',
      name: '加固隔舱储物间',
      category: 'storage',
      allowedLayers: [1, 2],
      recommendedLayer: 2,
      isExternalMount: false,
      massTons: 5.5,
      buoyancyVolume: 8.8,
      maxHp: 190,
      floodDoorResistanceMult: 2.2,
      hasWatertightDoor: true,
      crewSlotRole: null,
      blueprintRequired: null,
      buildCost: { scrap: 15 },
      speedModifier: 0.0,
      stormVulnerability: 0.01,
      levels: [
        { level: 1, cargoSlots: 12, keelStabilityBonus: 0.10, waterproofVaultSlots: 2, upgradeCost: null },
        { level: 2, cargoSlots: 20, keelStabilityBonus: 0.18, waterproofVaultSlots: 4, upgradeCost: { scrap: 20, lore: 3 } },
        { level: 3, cargoSlots: 30, keelStabilityBonus: 0.28, waterproofVaultSlots: 8, upgradeCost: { scrap: 30, paper: 1, lore: 6 } }
      ],
      description: '配备双层水密门的压载货舱。置于底舱既能大幅压低重心稳定船身，又能在舱室进水时保护保险格内的纸卷与种子不被泡毁。'
    },
    {
      id: 'med_decompression',
      name: '医疗减压舱',
      category: 'medical',
      allowedLayers: [1, 2],
      recommendedLayer: 1,
      isExternalMount: false,
      massTons: 4.0,
      buoyancyVolume: 6.5,
      maxHp: 125,
      hasWatertightDoor: true,
      crewSlotRole: 'medic',
      blueprintRequired: 'med_decompression',
      buildCost: { scrap: 18, water: 2 },
      speedModifier: 0.0,
      stormVulnerability: 0.04,
      levels: [
        { level: 1, decompressionCureSec: 12, healHpPerCycle: 35, enablesBodyMods: true, upgradeCost: null },
        { level: 2, decompressionCureSec: 6, healHpPerCycle: 60, enablesBodyMods: true, upgradeCost: { scrap: 22, water: 2, lore: 5 } },
        { level: 3, decompressionCureSec: 2, healHpPerCycle: 100, enablesBodyMods: true, upgradeCost: { scrap: 32, water: 3, paper: 1, lore: 8 } }
      ],
      description: '高压氧疗与外科手术一体舱。迅速消除紧急绞盘回收引发的减压病眩晕，也是安全植入5项【身体深海改造】的专属手术台。'
    },
    {
      id: 'slag_net_rack',
      name: '集渣网外挂架',
      category: 'automation',
      allowedLayers: [0, 1],
      recommendedLayer: 0,
      isExternalMount: true,
      massTons: 2.4,
      buoyancyVolume: 1.5,
      maxHp: 75,
      hasWatertightDoor: false,
      crewSlotRole: null,
      blueprintRequired: null,
      buildCost: { scrap: 10 },
      speedModifier: -0.18,
      dragSpeedPenaltyPct: 18,
      stormVulnerability: 0.65,
      stormTearDamagePct: 60,
      repairCostScrap: 4,
      levels: [
        { level: 1, passiveFloatCatchPerKm: 3, dragSpeedPenaltyPct: 20, stormTearChance: 0.68, upgradeCost: null },
        { level: 2, passiveFloatCatchPerKm: 5, dragSpeedPenaltyPct: 16, stormTearChance: 0.48, upgradeCost: { scrap: 16, lore: 3 } },
        { level: 3, passiveFloatCatchPerKm: 8, dragSpeedPenaltyPct: 12, stormTearChance: 0.28, upgradeCost: { scrap: 24, lore: 6 } }
      ],
      description: '外挂于船舷两侧的钢索拦网，航行穿过洋流垃圾带时可自动收拢废铁与藻团；但水阻会降低母船12%~20%航速，且风暴天极易被巨浪撕裂受损！'
    }
  ],

  // =========================================================================
  // 6. CREW_POOL：8名具名特色船员（含1正1负双面特质、擅长岗位、四项需求率、改造/陆地立场与招募台词）
  // =========================================================================
  CREW_POOL: [
    {
      id: 'ah_che',
      name: '阿澈',
      title: '半鳃潜猎手',
      startingCrew: true,
      preferredRole: 'diver',
      roleSkills: { diver: 1.30, gunner: 1.05, helmsman: 1.00, engineer: 0.90, botanist: 0.85, scholar: 0.90, medic: 0.85 },
      traits: [
        {
          id: 'innate_shallow_gills',
          name: '天生浅鳃痕',
          type: 'positive',
          effectDesc: '水下基础气量消耗降低 18%，下潜转向机动性 +15%。',
          modifiers: { diveOxygenDrainMult: 0.82, diveSwimSpeedMult: 1.15 }
        },
        {
          id: 'cold_blooded_shiver',
          name: '畏寒浅眠',
          type: 'negative',
          effectDesc: '体温偏低需更长睡眠恢复，且作为交涉代表时环礁初始溢价 +10%。',
          modifiers: { sleepNeedMult: 1.25, atollTradePenaltyPct: 10 }
        }
      ],
      needsRate: {
        waterPerCycle: 1.0,
        foodPerCycle: 1.0,
        sleepHoursPerDay: 7.5,
        safetyDecayPerCycle: 8
      },
      mutationStance: {
        attitude: 'pragmatist',
        label: '进化实用派',
        leaveThreshold: null,
        desc: '视身体改造为活下去的自然延伸，每完成一项改造安全感反而 +5。'
      },
      landStance: {
        faction: 'sea_nomad',
        label: '海派游牧者',
        willStayOnLandAtEndgame: false,
        desc: '比起陌生的干燥石头，更信赖深海与母船龙骨。'
      },
      recruitCondition: '开局默认在船核心潜员',
      recruitCost: {},
      recruitQuote: '“陆地是不是真的我不在乎，只要这根锚绳还攥在你手里，三百米下的黑水我也敢跳。”'
    },
    {
      id: 'old_anchor_han',
      name: '老铁锚·韩',
      title: '末代远洋舵手',
      startingCrew: true,
      preferredRole: 'helmsman',
      roleSkills: { helmsman: 1.35, gunner: 1.10, engineer: 1.05, diver: 0.70, botanist: 0.95, scholar: 1.00, medic: 0.80 },
      traits: [
        {
          id: 'storm_wave_reader',
          name: '识风辨流老手',
          type: 'positive',
          effectDesc: '掌舵时母船巡航速度 +15%，风暴倾侧惩罚与锚绳漂移速率减半。',
          modifiers: { shipSpeedMult: 1.15, stormListPenaltyMult: 0.50, anchorDriftMult: 0.55 }
        },
        {
          id: 'stubborn_human_purist',
          name: '纯血人类执念',
          type: 'negative',
          effectDesc: '极度厌恶深海器官变异；当全船最高改造度 ≥ 70 时拒绝掌舵并发出离队通牒。',
          modifiers: { moraleDropPerMutation: 12, mutinyMutationThreshold: 70 }
        }
      ],
      needsRate: {
        waterPerCycle: 1.0,
        foodPerCycle: 1.1,
        sleepHoursPerDay: 6.0,
        safetyDecayPerCycle: 10
      },
      mutationStance: {
        attitude: 'purist',
        label: '顽固纯净派',
        leaveThreshold: 70,
        desc: '坚信人长出鱼鳃就不再是人，唯有保持人类之躯踏上山巅才有意义。'
      },
      landStance: {
        faction: 'land_seeker',
        label: '狂热陆派',
        willStayOnLandAtEndgame: true,
        desc: '毕生夙愿是踩上不晃动的泥土；终局留驻山巅可提供最高效的基地领航补给。'
      },
      recruitCondition: '开局默认在船老舵手',
      recruitCost: {},
      recruitQuote: '“听好了小子，我教你认云砧和暗涌，是为了把这艘破船开上干爽的山顶，不是为了陪你们变成海底怪物！”'
    },
    {
      id: 'spark_lin',
      name: '火花·琳',
      title: '叛逃烟民轮机匠',
      startingCrew: false,
      preferredRole: 'engineer',
      roleSkills: { engineer: 1.45, gunner: 1.15, helmsman: 1.05, diver: 0.95, botanist: 0.70, scholar: 0.85, medic: 0.75 },
      traits: [
        {
          id: 'hot_weld_master',
          name: '带水热焊绝活',
          type: 'positive',
          effectDesc: '舱室破口堵漏速度 +45%，底舱排水泵站抽水速率额外 +25%。',
          modifiers: { repairSpeedMult: 1.45, pumpDrainMult: 1.25 }
        },
        {
          id: 'diesel_addict',
          name: '重油狂热成瘾',
          type: 'negative',
          effectDesc: '习惯让引擎空转听响，每2个日循环额外偷烧1单位燃油；登环礁商船时引发警惕。',
          modifiers: { extraFuelBurnPerCycle: 0.5, atollSuspicion: 15 }
        }
      ],
      needsRate: {
        waterPerCycle: 1.1,
        foodPerCycle: 1.2,
        sleepHoursPerDay: 6.5,
        safetyDecayPerCycle: 7
      },
      mutationStance: {
        attitude: 'pragmatist',
        label: '机械与血肉皆可改',
        leaveThreshold: null,
        desc: '觉得装鱼鳃和给气缸加涡轮没啥区别，只要好使就行。'
      },
      landStance: {
        faction: 'sea_nomad',
        label: '海派改装狂',
        willStayOnLandAtEndgame: false,
        desc: '没有柴油味和浪花拍击声的陆地会让她憋死。'
      },
      recruitCondition: '在【搁浅半沉烟民补给驳船】进水沉没前撬开底舱救出，或以3燃油赎买',
      recruitCost: { fuel: 2 },
      recruitQuote: '“铁礁号那帮蠢货只会拿好端端的涡轮去撞礁！给我留半桶重油，我保你的底舱一滴海水都存不住！”'
    },
    {
      id: 'aunt_moss',
      name: '苔姨',
      title: '环礁守苗人',
      startingCrew: false,
      preferredRole: 'botanist',
      roleSkills: { botanist: 1.50, medic: 1.15, scholar: 0.95, helmsman: 0.80, engineer: 0.80, gunner: 0.60, diver: 0.40 },
      traits: [
        {
          id: 'green_thumb_whisperer',
          name: '滴水育苗巧手',
          type: 'positive',
          effectDesc: '泥土苗床与微藻制氧缸产出效率 +35%，全船每日清水自然蒸发损耗减免 20%。',
          modifiers: { cropYieldMult: 1.35, algaeYieldMult: 1.35, waterConservationMult: 0.80 }
        },
        {
          id: 'thalassophobia_panic',
          name: '深海幽闭恐惧',
          type: 'negative',
          effectDesc: '绝不执行潜水派遣；当母船总进水负载超过 35% 时会陷入恐慌暂停劳作。',
          modifiers: { cannotDive: true, panicFloodThresholdPct: 35 }
        }
      ],
      needsRate: {
        waterPerCycle: 0.9,
        foodPerCycle: 0.9,
        sleepHoursPerDay: 7.0,
        safetyDecayPerCycle: 14
      },
      mutationStance: {
        attitude: 'skeptic',
        label: '温和保守派',
        leaveThreshold: 90,
        desc: '心疼长出鳞片的年轻船员，虽不主动驱赶，但高改造会令她安全感加速下滑。'
      },
      landStance: {
        faction: 'land_seeker',
        label: '坚定陆派农人',
        willStayOnLandAtEndgame: true,
        desc: '终局留驻山巅陆地的最佳人选，留驻后每循环稳定向母船回馈高额黑土与鲜蔬种子。'
      },
      recruitCondition: '登船【环礁温室商船“绿帆号”】时出示至少1份泥土或良种证明船上有苗床后免费追随',
      recruitCost: { water: 2 },
      recruitQuote: '“我守了一辈子塑料盆里的几撮浅土……你船舱里那捧黑泥是真的？带我走吧，我能让它在海上开出花来。”'
    },
    {
      id: 'mr_ink',
      name: '墨先生',
      title: '旧世拓印学者',
      startingCrew: false,
      preferredRole: 'scholar',
      roleSkills: { scholar: 1.55, medic: 1.10, helmsman: 0.95, botanist: 1.00, engineer: 0.85, diver: 0.75, gunner: 0.55 },
      traits: [
        {
          id: 'polymath_archivist',
          name: '故纸堆破译家',
          type: 'positive',
          effectDesc: '旧世研究台解析【完整件】额外多产出 +2 知识点，三源海图线索拼合免耗首张纸卷。',
          modifiers: { bonusLorePerIntact: 2, mapStitchPaperDiscount: 1 }
        },
        {
          id: 'frail_constitution',
          name: '体弱畏炮震',
          type: 'negative',
          effectDesc: '无法操作鱼叉火炮位；淡水消耗 +25%，海战期间被炮火震击极易轻伤。',
          modifiers: { cannotManCannon: true, waterNeedMult: 1.25 }
        }
      ],
      needsRate: {
        waterPerCycle: 1.25,
        foodPerCycle: 0.9,
        sleepHoursPerDay: 7.5,
        safetyDecayPerCycle: 11
      },
      mutationStance: {
        attitude: 'pragmatist',
        label: '博物求知派',
        leaveThreshold: null,
        desc: '把深海器官改造详细记录进博物志，完全不排斥任何进化方向。'
      },
      landStance: {
        faction: 'land_seeker',
        label: '实证陆派学者',
        willStayOnLandAtEndgame: true,
        desc: '渴望亲手测量旧世最高峰的海拔碑，留驻山巅可持续提供纸卷与科技洞见。'
      },
      recruitCondition: '在【漂流求生木筏“断桅三号”】赠予清水施救，或通过钓鱼【落水船员木桶】事件救起',
      recruitCost: { water: 2 },
      recruitQuote: '“别管我这条老命，先扶住我怀里的铅封筒！那是旧世测绘局最后一张等高线原图，泡了海水就全完了！”'
    },
    {
      id: 'ironjaw_rek',
      name: '铁齿·雷克',
      title: '重炮鱼叉手',
      startingCrew: false,
      preferredRole: 'gunner',
      roleSkills: { gunner: 1.45, diver: 1.15, engineer: 1.00, helmsman: 0.95, botanist: 0.65, scholar: 0.60, medic: 0.70 },
      traits: [
        {
          id: 'waterline_sharpshooter',
          name: '吃水线穿甲手',
          type: 'positive',
          effectDesc: '操控鱼叉火炮位时换弹速度 +30%，命中敌船吃水线造成破口漏水的概率 +25%。',
          modifiers: { cannonReloadMult: 1.30, hullBreachBonus: 0.25 }
        },
        {
          id: 'cabin_fever_brawler',
          name: '困兽躁动症',
          type: 'negative',
          effectDesc: '口粮消耗 +30%；若连续3个循环未经历海战或深潜巨物搏斗，会与同舱船员争吵降士气。',
          modifiers: { foodNeedMult: 1.30, peaceBoredomPenalty: 10 }
        }
      ],
      needsRate: {
        waterPerCycle: 1.1,
        foodPerCycle: 1.3,
        sleepHoursPerDay: 6.0,
        safetyDecayPerCycle: 5
      },
      mutationStance: {
        attitude: 'embracer',
        label: '力量崇拜派',
        leaveThreshold: null,
        desc: '羡慕能徒手撕开鲨鱼的深海改造器官，越强悍越兴奋。'
      },
      landStance: {
        faction: 'sea_nomad',
        label: '海派猎鲸客',
        willStayOnLandAtEndgame: false,
        desc: '陆地上没有五百斤的鮟鱇和烟民铁甲船可打，留不住他。'
      },
      recruitCondition: '击败 L1/L2 烟民船后从俘虏舱解救，或在黑市船以废铁与鱼肉雇佣',
      recruitCost: { scrap: 12, water: 1 },
      recruitQuote: '“瞄准敌船水线下面半尺——一叉子捅穿隔舱，看着他们边舀水边求饶，比打烂十门炮都省事！”'
    },
    {
      id: 'foam',
      name: '白沫',
      title: '深渊遗孤·海裔',
      startingCrew: false,
      preferredRole: 'diver',
      roleSkills: { diver: 1.60, botanist: 1.15, medic: 1.05, helmsman: 0.90, engineer: 0.75, scholar: 0.95, gunner: 0.85 },
      traits: [
        {
          id: 'abyss_gill_symbiont',
          name: '深渊鳃膜与夜视',
          type: 'positive',
          effectDesc: '下潜免开探照灯（零照明噪声），160m以下高压气耗惩罚减半，减压恢复速度翻倍。',
          modifiers: { darkVisionNoNoise: true, deepPressurePenaltyMult: 0.50, decompressionRecoveryMult: 2.0 }
        },
        {
          id: 'dry_air_intolerance',
          name: '烈日干风过敏',
          type: 'negative',
          effectDesc: '分配至 Layer 0 上甲板岗位时效率减半；在船期间环礁商船排斥值固定 +20。',
          modifiers: { upperDeckEfficiencyMult: 0.50, passiveAtollRejection: 20 }
        }
      ],
      needsRate: {
        waterPerCycle: 1.3,
        foodPerCycle: 0.9,
        sleepHoursPerDay: 6.5,
        safetyDecayPerCycle: 6
      },
      mutationStance: {
        attitude: 'embracer',
        label: '深海共生体',
        leaveThreshold: null,
        desc: '天生海裔，全队改造度越高她越把这里当成真正的家。'
      },
      landStance: {
        faction: 'abyss_symbiont',
        label: '深海共生派',
        willStayOnLandAtEndgame: false,
        desc: '无法在干燥山巅长居，是开启结局后无尽深渊探索的核心领路人。'
      },
      recruitCondition: '主角团改造度 ≥ 40 后于沉没大教堂或黑市改装船触发共鸣入队',
      recruitCost: { crops: 1 },
      recruitQuote: '“你们耳后也听得见三百米下的潮歌了……别怕黑，下面的旧城市比上面安全得多。”'
    },
    {
      id: 'clockmaker_noah',
      name: '钟表匠·诺亚',
      title: '减压舱外科医',
      startingCrew: false,
      preferredRole: 'medic',
      roleSkills: { medic: 1.55, scholar: 1.25, engineer: 1.10, botanist: 1.00, helmsman: 0.85, diver: 0.85, gunner: 0.70 },
      traits: [
        {
          id: 'precision_graft_surgeon',
          name: '无痕器官接驳术',
          type: 'positive',
          effectDesc: '医疗减压舱治疗与减压消除速度 +50%，执行身体改造手术产生的环礁排斥值降低 20%。',
          modifiers: { medbaySpeedMult: 1.50, modRejectionDiscountMult: 0.80 }
        },
        {
          id: 'sterile_obsessive',
          name: '无菌洁癖症',
          type: 'negative',
          effectDesc: '只要货舱内存放有未清洗的【油污】打捞物，每循环额外消耗0.5清水洗手且效率 -20%。',
          modifiers: { oilyCargoWaterPenalty: 0.5, oilyCargoEfficiencyMult: 0.80 }
        }
      ],
      needsRate: {
        waterPerCycle: 1.2,
        foodPerCycle: 1.0,
        sleepHoursPerDay: 7.0,
        safetyDecayPerCycle: 9
      },
      mutationStance: {
        attitude: 'embracer',
        label: '理性进化医者',
        leaveThreshold: null,
        desc: '致力于用最优雅的外科手艺弥合人类与海裔的生理鸿沟。'
      },
      landStance: {
        faction: 'sea_nomad',
        label: '流动海上医官',
        willStayOnLandAtEndgame: false,
        desc: '哪里有高压与伤患，他的手术刀就留在哪艘船上。'
      },
      recruitCondition: '登船【黑市医疗改装船“蜕壳号”】以1份清水+2份旧世纸卷聘请上船',
      recruitCost: { water: 1, paper: 2 },
      recruitQuote: '“把鳃裂缝得像粗糙的鱼贩刀口简直是犯罪。先把船舱里的重油擦干净，我来替你们重塑优雅的深海肺叶。”'
    }
  ],

  // =========================================================================
  // 7. UPGRADES：三条正交成长树（潜具线5级、船体线5级、身体改造线5项含改造度与环礁排斥值）
  // =========================================================================
  UPGRADES: {
    diveGear: [
      {
        level: 1,
        id: 'dive_gear_lv1',
        name: '缝补氯丁潜衣与单联气瓶',
        unlockedByDefault: true,
        cost: {},
        stats: {
          maxOxygenSec: 75,
          bagSlots: 5,
          swimSpeedMps: 3.4,
          safeDepthM: 90,
          excavateNoiseMult: 1.00
        },
        description: '拼凑而成的起步潜具，足以应付透光带与暮光带浅层的日常搜刮。'
      },
      {
        level: 2,
        id: 'dive_gear_lv2',
        name: '双联铝合金气瓶与快卸配重带',
        unlockedByDefault: false,
        cost: { scrap: 16, lore: 3 },
        stats: {
          maxOxygenSec: 105,
          bagSlots: 6,
          swimSpeedMps: 3.8,
          safeDepthM: 160,
          excavateNoiseMult: 0.92
        },
        description: '气量突破百秒并扩容至6格背包，可从容深入暮光带作业。'
      },
      {
        level: 3,
        id: 'dive_gear_lv3_thruster',
        name: '矢量水下推进器与扩容网兜',
        unlockedByDefault: false,
        blueprintRequired: 'dive_gear_lv3_thruster',
        cost: { scrap: 24, fuel: 3, lore: 6 },
        stats: {
          maxOxygenSec: 135,
          bagSlots: 8,
          swimSpeedMps: 4.6,
          safeDepthM: 230,
          excavateNoiseMult: 0.88
        },
        description: '水下移速与搬运重物上浮推力质变，轻松进出沉城带建筑群。'
      },
      {
        level: 4,
        id: 'dive_gear_lv4_cutter',
        name: '低噪微弧等离子切割潜装',
        unlockedByDefault: false,
        cost: { scrap: 32, paper: 2, lore: 9 },
        stats: {
          maxOxygenSec: 165,
          bagSlots: 9,
          swimSpeedMps: 5.0,
          safeDepthM: 280,
          excavateNoiseMult: 0.55
        },
        description: '挖掘【完整件】耗时与声波噪声大幅降低45%，不再轻易惊动沉城猎食者。'
      },
      {
        level: 5,
        id: 'dive_gear_lv5_exo',
        name: '钛合金深渊抗压外骨骼',
        unlockedByDefault: false,
        cost: { scrap: 48, fuel: 5, paper: 3, lore: 14 },
        stats: {
          maxOxygenSec: 210,
          bagSlots: 11,
          swimSpeedMps: 5.5,
          safeDepthM: 360,
          abyssPressureImmune: true,
          excavateNoiseMult: 0.50
        },
        description: '人类工业潜具的巅峰之作，即使不走身体改造路线也能凭纯机械装甲硬抗360m深渊水压。'
      }
    ],

    shipHull: [
      {
        level: 1,
        id: 'hull_lv1_sampan',
        name: '拼凑浮筒双层机动舢板',
        unlockedByDefault: true,
        cost: {},
        stats: {
          maxRooms: 6,
          gridCols: 2,
          hullMaxBuoyancy: 60,
          armorReductionPct: 0,
          listStabilityBonus: 0.0
        },
        description: '初始2列×3层共6舱室紧凑船体，轻巧灵活但抗进水容错较低。'
      },
      {
        level: 2,
        id: 'hull_lv2_riveted',
        name: '铆接钢壳与手动水密隔舱',
        unlockedByDefault: false,
        cost: { scrap: 22, lore: 3 },
        stats: {
          maxRooms: 8,
          gridCols: 3,
          hullMaxBuoyancy: 88,
          armorReductionPct: 12,
          listStabilityBonus: 0.12
        },
        description: '扩建至8舱室，全舱标配手动水密隔舱门，可有效截断单点破口的BFS进水蔓延。'
      },
      {
        level: 3,
        id: 'hull_lv3_keel',
        name: '重型压载铅龙骨与双回路排管',
        unlockedByDefault: false,
        cost: { scrap: 34, fuel: 3, lore: 6 },
        stats: {
          maxRooms: 10,
          gridCols: 4,
          hullMaxBuoyancy: 120,
          armorReductionPct: 22,
          listStabilityBonus: 0.28
        },
        description: '扩建至10舱室，上甲板架设重型鱼叉火炮时的倾侧角惩罚降低28%，排水管网全层贯通。'
      },
      {
        level: 4,
        id: 'hull_lv4_icebreaker',
        name: '破浪装甲舰首与防撕裂外挂轨',
        unlockedByDefault: false,
        cost: { scrap: 46, fuel: 5, paper: 2, lore: 10 },
        stats: {
          maxRooms: 11,
          gridCols: 4,
          hullMaxBuoyancy: 150,
          armorReductionPct: 32,
          listStabilityBonus: 0.38,
          slagNetStormResistBonus: 0.25
        },
        description: '扩建至11舱室，大幅抵御烟民撞角与吃水线穿甲弹，同时强化集渣网外挂架抗风暴能力。'
      },
      {
        level: 5,
        id: 'hull_lv5_ark',
        name: '“方舟级”三层远洋不沉母舰',
        unlockedByDefault: false,
        blueprintRequired: 'hull_lv5_ark',
        cost: { scrap: 65, fuel: 8, paper: 3, lore: 15 },
        stats: {
          maxRooms: 12,
          gridCols: 4,
          hullMaxBuoyancy: 195,
          armorReductionPct: 42,
          listStabilityBonus: 0.50,
          autoEmergencyBulkhead: true
        },
        description: '4列×3层12满编舱室完全体，舱室水位超50%自动触发应急水密门闭锁，正面迎战铁礁号旗舰！'
      }
    ],

    bodyMods: [
      {
        id: 'gill_slits',
        order: 1,
        name: '颈侧鳃裂呼吸膜',
        mutationScore: 20,
        atollRejection: 15,
        requiresMedbay: true,
        cost: { water: 2, lore: 4 },
        effects: {
          oxygenCapacityMult: 1.45,
          idleUnderwaterOxygenRegenPerSec: 0.8
        },
        visualTrait: '耳后浮现三道随呼吸轻轻开合的淡青色鳃裂',
        description: '直接过滤海水中溶解氧。等效气量上限提升45%，水下悬停静止时还能微弱回复气量！'
      },
      {
        id: 'webbed_limbs',
        order: 2,
        name: '指间蹼化与流线肌腱',
        mutationScore: 15,
        atollRejection: 12,
        requiresMedbay: true,
        cost: { water: 2, lore: 5 },
        effects: {
          swimSpeedMult: 1.35,
          sprintOxygenCostMult: 1.30,
          heavyCargoDragReduction: 0.40
        },
        visualTrait: '手指与脚趾间生出半透明韧性蹼膜，皮肤覆上微滑角质',
        description: '水下基础游速提升35%，冲刺气耗倍率由2.0x骤降至1.3x，搬运四格重物上浮不再笨重。'
      },
      {
        id: 'biolum_lure',
        order: 3,
        name: '额前生物冷光诱饵腺',
        mutationScore: 20,
        atollRejection: 18,
        requiresMedbay: true,
        cost: { water: 2, paper: 1, lore: 7 },
        effects: {
          freeDarkVision: true,
          lightNoiseEliminated: true,
          rareFishBiteBonus: 0.30
        },
        visualTrait: '眉心延伸出幽蓝色微光腺体，在暗处如深海提灯闪烁',
        description: '暮光带与沉城带无需开启探照灯即可看清全视野，彻底消除照明噪声，且钓鱼稀有深水鱼咬钩率+30%。'
      },
      {
        id: 'abyssal_periosteum',
        order: 4,
        name: '深渊抗压骨膜与氮气缓冲囊',
        mutationScore: 25,
        atollRejection: 22,
        requiresMedbay: true,
        blueprintRequired: 'bodymod_abyssal_catalyst',
        cost: { water: 3, paper: 1, lore: 10 },
        effects: {
          abyssPressureImmune: true,
          decompressionDurationMult: 0.25
        },
        visualTrait: '锁骨与肋侧覆上珍珠母质般的深海骨甲纹路',
        description: '完全免疫270m~360m深渊带高压气耗惩罚，且使用锚绳紧急绞盘高速拉升引发的减压病时间缩短75%！'
      },
      {
        id: 'electro_lateral_line',
        order: 5,
        name: '电感侧线神经网',
        mutationScore: 20,
        atollRejection: 25,
        requiresMedbay: true,
        cost: { water: 3, paper: 2, lore: 12 },
        effects: {
          relicSonarSenseRadius: 220,
          globalDiveNoiseMult: 0.60,
          unlockAbyssSymbiontEnding: true
        },
        visualTrait: '颈侧至手臂浮现银色电感侧线微纹，瞳孔化为深海竖瞳',
        description: '隔着浑水与残垣直接感知【完整件】遗物与巨物声波轮廓，全动作噪声-40%，解锁终局“海裔共生”路线。'
      }
    ]
  },

  // =========================================================================
  // 8. ENCOUNTERS：GridVessel 部位海战敌船模板 (L0~L3) + 登船互动商船/木筏事件与对话树
  // =========================================================================
  ENCOUNTERS: {
    combatVessels: [
      {
        id: 'l0_patrol_skiff',
        tier: 'L0',
        name: '烟民斥候巡逻快艇',
        faction: 'smokers',
        zones: ['shallows_suburb', 'rusted_rigs'],
        tacticalMode: 'quick_choice_or_skirmish',
        recommendedTimeScale: 0.5,
        canEvade: true,
        evadeFuelCost: 1,
        evadeHeatDelta: 8,
        preCombatChoices: [
          { id: 'fake_flag', label: '悬挂油井拾荒假旗混过去', successChance: 0.70, onFailHeat: 10 },
          { id: 'bribe_fuel', label: '抛下1桶燃油引开他们', cost: { fuel: 1 }, autoSkip: true },
          { id: 'engage', label: '亮出鱼叉炮直接迎战', startCombat: true }
        ],
        gridVessel: {
          cols: 2,
          layers: 2,
          maxBuoyancy: 38,
          sinkFloodThresholdPct: 85,
          baseSpeedKnots: 12,
          pumpDrainPerSec: 1.5,
          parts: [
            {
              partId: 'skiff_hull',
              partType: 'waterline_hull',
              name: '轻薄吃水线船壳',
              gridPos: { layer: 1, col: 0 },
              hp: 55,
              armor: 0,
              breachFloodRatePerSec: 7.5,
              hasWatertightDoor: false,
              onDisableEffect: '船底开裂急速进水，10秒内即可灌沉快艇'
            },
            {
              partId: 'skiff_gun',
              partType: 'weapon_mount',
              name: '船首轻型射钉枪架',
              gridPos: { layer: 0, col: 0 },
              hp: 40,
              armor: 0,
              attackDamage: 9,
              reloadSec: 3.8,
              onDisableEffect: '敌艇彻底丧失攻击火力'
            },
            {
              partId: 'skiff_engine',
              partType: 'engine',
              name: '外挂二冲程舷外机',
              gridPos: { layer: 1, col: 1 },
              hp: 42,
              armor: 0,
              onDisableEffect: '敌艇黑烟熄火停摆，可随时靠帮缴获'
            },
            {
              partId: 'skiff_cargo',
              partType: 'cargo_hold',
              name: '敞口油桶杂物舱',
              gridPos: { layer: 0, col: 1 },
              hp: 38,
              armor: 0,
              onDisableEffect: '引燃备用油桶造成额外船壳伤害，但战后燃油战利品减半'
            }
          ]
        },
        lootTable: {
          scrap: [4, 8],
          fuel: [1, 2],
          paperChance: 0.15
        },
        description: '烟民外围探路单艇，无隔舱门设计，只要一发鱼叉打穿吃水线船壳便会迅速灌沉。'
      },

      {
        id: 'l1_smoker_twin_jet',
        tier: 'L1',
        name: '烟民双联焊装摩托艇',
        faction: 'smokers',
        zones: ['rusted_rigs', 'sunken_cathedral'],
        tacticalMode: 'slow_tactical_25pct',
        recommendedTimeScale: 0.25,
        canEvade: true,
        evadeFuelCost: 2,
        evadeHeatDelta: 12,
        gridVessel: {
          cols: 2,
          layers: 3,
          maxBuoyancy: 62,
          sinkFloodThresholdPct: 88,
          baseSpeedKnots: 14,
          pumpDrainPerSec: 3.0,
          parts: [
            {
              partId: 'twin_hull',
              partType: 'waterline_hull',
              name: '双浮筒吃水线焊壳',
              gridPos: { layer: 1, col: 0 },
              hp: 85,
              armor: 4,
              breachFloodRatePerSec: 6.5,
              hasWatertightDoor: true,
              onDisableEffect: '主浮筒破口进水并向底舱蔓延，迫使副手停炮舀水'
            },
            {
              partId: 'twin_harpoon',
              partType: 'weapon_mount',
              name: '倒刺钩索鱼叉炮',
              gridPos: { layer: 0, col: 0 },
              hp: 65,
              armor: 2,
              attackDamage: 15,
              reloadSec: 3.5,
              onDisableEffect: '打断敌方钩索拖拽与主火力'
            },
            {
              partId: 'twin_engine',
              partType: 'engine',
              name: '并联改装摩托引擎',
              gridPos: { layer: 1, col: 1 },
              hp: 70,
              armor: 3,
              onDisableEffect: '高速机动优势归零，敌船命中率下降40%'
            },
            {
              partId: 'twin_cargo',
              partType: 'cargo_hold',
              name: '底舱抢掠燃油库',
              gridPos: { layer: 2, col: 1 },
              hp: 60,
              armor: 2,
              onDisableEffect: '燃油泄漏起火，持续灼烧相邻引擎舱'
            }
          ]
        },
        lootTable: {
          scrap: [8, 14],
          fuel: [2, 4],
          paperChance: 0.30,
          captiveCrewChance: 0.25
        },
        description: '两艘旧摩托艇焊在一起的烟民突击船，速度快、爱瞄准我方集渣网与吃水线，适合开启0.25x缓速精准点掉引擎。'
      },

      {
        id: 'l2_armored_raider',
        tier: 'L2',
        name: '烟民装甲劫掠拖网船',
        faction: 'smokers',
        zones: ['rusted_rigs', 'sunken_cathedral'],
        tacticalMode: 'full_pause_command',
        recommendedTimeScale: 1.0,
        canEvade: true,
        evadeFuelCost: 3,
        evadeHeatDelta: 18,
        boardingAllowedWhenDisabled: true,
        gridVessel: {
          cols: 3,
          layers: 3,
          maxBuoyancy: 115,
          sinkFloodThresholdPct: 90,
          baseSpeedKnots: 10,
          pumpDrainPerSec: 5.5,
          parts: [
            {
              partId: 'raider_bow_hull',
              partType: 'waterline_hull',
              name: '铆铁加固吃水线前舱',
              gridPos: { layer: 1, col: 0 },
              hp: 135,
              armor: 8,
              breachFloodRatePerSec: 7.0,
              hasWatertightDoor: true,
              onDisableEffect: '前舱破口进水，敌舰船头下沉倾侧，火炮散布恶化'
            },
            {
              partId: 'raider_aft_hull',
              partType: 'waterline_hull',
              name: '底舱排水泵与龙骨壳',
              gridPos: { layer: 2, col: 1 },
              hp: 120,
              armor: 6,
              breachFloodRatePerSec: 8.5,
              hasWatertightDoor: true,
              onDisableEffect: '敌方自动排水力减半，双破口叠加可迅速压垮其浮力线'
            },
            {
              partId: 'raider_heavy_gun',
              partType: 'weapon_mount',
              name: '上甲板重型废铁霰弹炮',
              gridPos: { layer: 0, col: 1 },
              hp: 105,
              armor: 5,
              attackDamage: 24,
              reloadSec: 4.0,
              onDisableEffect: '解除敌方对我方上甲板与舵轮舱的最大威胁'
            },
            {
              partId: 'raider_engine',
              partType: 'engine',
              name: '重油增压轮机舱',
              gridPos: { layer: 1, col: 2 },
              hp: 110,
              armor: 6,
              onDisableEffect: '敌舰彻底瘫痪，允许立即搭跳板登船搜刮完整货舱！'
            },
            {
              partId: 'raider_cargo',
              partType: 'cargo_hold',
              name: '加锁战利品隔舱',
              gridPos: { layer: 2, col: 2 },
              hp: 95,
              armor: 5,
              onDisableEffect: '舱锁炸开但损毁部分纸卷战利品'
            }
          ]
        },
        lootTable: {
          scrap: [16, 26],
          fuel: [4, 7],
          water: [1, 2],
          paperChance: 0.65,
          blueprintChance: 0.40,
          captiveCrewId: 'ironjaw_rek'
        },
        description: '配备水密隔舱门与底舱排泵的中型装甲船。单处小破口会被其排泵对冲，必须集火撕开双破口或瘫痪引擎接舷夺船！'
      },

      {
        id: 'l3_boss_iron_reef',
        tier: 'L3',
        name: '章节旗舰“铁礁号”重装母舰',
        faction: 'smokers_flagship',
        zones: ['sunken_cathedral'],
        tacticalMode: 'multi_phase_campaign_boss',
        recommendedTimeScale: 1.0,
        canEvade: false,
        boardingAllowedWhenDisabled: true,
        phases: [
          {
            phase: 1,
            name: '黑烟齐射与撞角逼近',
            triggerCondition: '战斗开始 (浮力负载 < 40%)',
            behavior: '双炮位交替点射我方鱼叉炮与吃水线，水密门全开保持高装填效率。'
          },
          {
            phase: 2,
            name: '紧急封舱损管与燃烧弹反扑',
            triggerCondition: '任一吃水线船壳被击穿或总进水 ≥ 40%',
            behavior: '旗舰拉响汽笛关闭底层水密门阻水，全力启动底舱涡轮泵，并集中轰击我方排水泵舱。'
          },
          {
            phase: 3,
            name: '龙骨倾侧瘫痪 · 接舷夺图决战',
            triggerCondition: '引擎瘫痪且总进水 ≥ 75%，或主副双炮位全毁',
            behavior: '铁礁号严重右倾失去机动，开放3分钟短场景跳帮战：夺取舰桥最后一份山巅封锁海图并全身而退！'
          }
        ],
        gridVessel: {
          cols: 4,
          layers: 3,
          maxBuoyancy: 220,
          sinkFloodThresholdPct: 92,
          baseSpeedKnots: 9,
          pumpDrainPerSec: 8.5,
          parts: [
            {
              partId: 'boss_bow_ram_hull',
              partType: 'waterline_hull',
              name: '破冰撞角吃水线装甲舱',
              gridPos: { layer: 1, col: 0 },
              hp: 210,
              armor: 12,
              breachFloodRatePerSec: 8.0,
              hasWatertightDoor: true,
              onDisableEffect: '撞角冲锋失效，前段主舱开始剧烈进水'
            },
            {
              partId: 'boss_keel_pump_hull',
              partType: 'waterline_hull',
              name: '底舱涡轮损管龙骨室',
              gridPos: { layer: 2, col: 1 },
              hp: 185,
              armor: 10,
              breachFloodRatePerSec: 10.5,
              hasWatertightDoor: true,
              onDisableEffect: '旗舰排水速率暴跌70%，BFS积水将不可逆地灌满底舱！'
            },
            {
              partId: 'boss_turret_main',
              partType: 'weapon_mount',
              name: '舰桥双联重型穿甲鱼叉塔',
              gridPos: { layer: 0, col: 1 },
              hp: 170,
              armor: 8,
              attackDamage: 32,
              reloadSec: 3.8,
              onDisableEffect: '摧毁旗舰主穿甲火力'
            },
            {
              partId: 'boss_turret_mortar',
              partType: 'weapon_mount',
              name: '后甲板油火臼炮台',
              gridPos: { layer: 0, col: 2 },
              hp: 145,
              armor: 6,
              attackDamage: 22,
              reloadSec: 4.5,
              onDisableEffect: '消除甲板起火威胁'
            },
            {
              partId: 'boss_engine_core',
              partType: 'engine',
              name: '双锅炉重油主轮机舱',
              gridPos: { layer: 1, col: 3 },
              hp: 190,
              armor: 9,
              onDisableEffect: '铁礁号彻底停摆进入第3阶段接舷窗口'
            },
            {
              partId: 'boss_vault_cargo',
              partType: 'cargo_hold',
              name: '旗舰海图金库与黑土储舱',
              gridPos: { layer: 2, col: 3 },
              hp: 160,
              armor: 10,
              onDisableEffect: '金库门破损，可直接捞取海量燃油与黑土，但请勿在沉没前贪刀过久'
            }
          ]
        },
        lootTable: {
          scrap: [35, 50],
          fuel: [8, 12],
          soil: [2, 3],
          water: [3, 5],
          paper: [2, 3],
          guaranteedClue: '迷雾山巅破障总航图'
        },
        description: '封锁沉没大教堂东出口的烟民海上堡垒。必须结合水线破甲、打掉底舱损管龙骨室与暂停调配我方水密门才能将其击溃。'
      }
    ],

    boardingEvents: [
      {
        id: 'atoll_merchant_greensail',
        name: '环礁温室商船“绿帆号”',
        faction: 'atoll_traders',
        zones: ['shallows_suburb', 'misty_peak_land'],
        roomCount: 4,
        cableCutTimerSec: 240,
        tradeInventory: [
          { itemId: 'water', stock: 8, priceMultiplier: 1.0 },
          { itemId: 'crops', stock: 4, priceMultiplier: 1.1 },
          { itemId: 'soil', stock: 2, priceMultiplier: 1.15 },
          { itemId: 'paper', stock: 3, priceMultiplier: 1.0 },
          { itemId: 'scrap', stock: 30, priceMultiplier: 0.9 }
        ],
        dialogueTree: {
          entryNode: 'gangway_check',
          nodes: {
            gangway_check: {
              speaker: '绿帆商长·苏木',
              text: '停住脚！先把兜帽摘下来让我们验验耳后和手指——这片海面上长鳃的怪人越来越多了，绿帆号只和干净的人类做买卖。',
              choices: [
                {
                  id: 'normal_enter',
                  label: '坦然展示面容请求登船交易（按当前排斥值计价）',
                  reqMutationMax: 59,
                  nextNode: 'market_deck'
                },
                {
                  id: 'high_mut_blocked',
                  label: '带着明显深海改造特征强行交涉',
                  reqMutationMin: 60,
                  nextNode: 'boycott_warning'
                },
                {
                  id: 'soil_override',
                  label: '【硬通货破局】直接托出一捧湿润的无盐黑泥土（出示泥土/良种）',
                  reqAnyResource: { soil: 1, crops: 1 },
                  nextNode: 'hard_currency_shock'
                }
              ]
            },
            boycott_warning: {
              speaker: '绿帆商长·苏木',
              text: '退后！你脖子上的鳃裂和竖瞳瞒不过弩手！除非你能拿出环礁急需的纯净黑土或活种子，否则三十秒内我们砍断跳板缆绳！',
              choices: [
                {
                  id: 'pay_crops_override',
                  label: '递上1份活性种子/作物消弭敌意（免除排斥封锁）',
                  give: { crops: 1 },
                  attitudeDelta: 25,
                  bypassBoycott: true,
                  nextNode: 'market_deck'
                },
                {
                  id: 'show_soil_override',
                  label: '展示舱内保存的无盐黑泥土（商长当场放行）',
                  reqAnyResource: { soil: 1 },
                  bypassBoycott: true,
                  nextNode: 'hard_currency_shock'
                },
                {
                  id: 'leave_peacefully',
                  label: '收起跳板返回母船',
                  endBoarding: true
                }
              ]
            },
            hard_currency_shock: {
              speaker: '绿帆商长·苏木',
              text: '天呐……没有盐霜、还能闻到腐叶味的真黑土？！管你长没长鳃，快请进主温室舱！全船物资按平价向贵客敞开，守苗人苔姨也一直想找一艘拥有真泥土的船！',
              choices: [
                {
                  id: 'open_vip_trade',
                  label: '开启免溢价倒挂物物交易',
                  bypassBoycott: true,
                  discountMult: 0.90,
                  triggerTrade: true,
                  nextNode: 'market_deck'
                },
                {
                  id: 'recruit_aunt_moss',
                  label: '邀请环礁守苗人【苔姨】携育苗工具登母船入队',
                  triggerRecruitCrewId: 'aunt_moss',
                  nextNode: 'market_deck'
                }
              ]
            },
            market_deck: {
              speaker: '绿帆商长·苏木',
              text: '记住环礁的规矩：废铁只配垫船底，清水、纸卷、种子和黑土才是硬道理。潮水不等人，趁起风前挑完你要的货。',
              choices: [
                {
                  id: 'trade_goods',
                  label: '打开倒挂物价交易面板',
                  triggerTrade: true,
                  nextNode: 'market_deck'
                },
                {
                  id: 'buy_oral_rumor',
                  label: '用2份清水向老水手换取东面浓雾山巅的航路传闻',
                  give: { water: 2 },
                  receive: { paper: 1, lore: 2 },
                  unlockClueSource: 'survivor_oral',
                  nextNode: 'rumor_shared'
                },
                {
                  id: 'finish_boarding',
                  label: '结束登船返回母船',
                  endBoarding: true
                }
              ]
            },
            rumor_shared: {
              speaker: '绿帆老瞭望员',
              text: '（痛饮半壶清水）看见三千八百米外那堵终年不散的白雾墙了吗？海鸟每天傍晚都往雾墙高处飞——那里面绝不是海，是还没淹没的山脊！',
              choices: [
                {
                  id: 'back_to_deck',
                  label: '记下航向返回商船甲板',
                  nextNode: 'market_deck'
                }
              ]
            }
          }
        }
      },

      {
        id: 'survivor_raft_broken_mast',
        name: '漂流求生木筏“断桅三号”',
        faction: 'drifters',
        zones: ['shallows_suburb', 'rusted_rigs', 'misty_peak_land'],
        roomCount: 3,
        cableCutTimerSec: 180,
        tradeInventory: [],
        dialogueTree: {
          entryNode: 'raft_hail',
          nodes: {
            raft_hail: {
              speaker: '旧世拓印学者·墨先生',
              text: '咳咳……好心的船长，我们的集雨布三天前被风暴撕碎了！只要肯匀给我们两壶淡水，我愿把怀里这卷旧世等高线拓片双手奉上！',
              choices: [
                {
                  id: 'gift_water_recruit',
                  label: '赠予2份清水施救，并邀请墨先生携拓片加入母船',
                  give: { water: 2 },
                  receive: { paper: 1, lore: 3 },
                  triggerRecruitCrewId: 'mr_ink',
                  attitudeDelta: 20,
                  nextNode: 'rescued_gratitude'
                },
                {
                  id: 'repair_raft_scrap',
                  label: '耗费4份废铁帮他们加固散架的浮筏，换取海图抄本',
                  give: { scrap: 4 },
                  receive: { paper: 1, lore: 2 },
                  attitudeDelta: 10,
                  nextNode: 'raft_repaired'
                },
                {
                  id: 'loot_by_force',
                  label: '趁人之危强行搜刮木筏上的防水箱（全船安全感与士气受损）',
                  receive: { paper: 2, scrap: 5 },
                  attitudeDelta: -30,
                  moraleDelta: -15,
                  endBoarding: true
                }
              ]
            },
            rescued_gratitude: {
              speaker: '旧世拓印学者·墨先生',
              text: '活过来了……多谢救命之恩！贵船的研究台交给我打理，所有沉城捞上来的完整遗物我都能替你破译出图纸！',
              choices: [
                { id: 'return_ship', label: '接引新船员回母船', endBoarding: true }
              ]
            },
            raft_repaired: {
              speaker: '木筏幸存水手',
              text: '铆钉打牢了！这份油纸抄本归你，小心东面钻井群的烟民双联艇，打他们右舷外挂油箱最管用！',
              choices: [
                { id: 'return_ship_2', label: '挥手告别返回母船', endBoarding: true }
              ]
            }
          }
        }
      },

      {
        id: 'blackmarket_chirurgeon_molt',
        name: '黑市医疗改装船“蜕壳号”',
        faction: 'abyss_clinic',
        zones: ['rusted_rigs', 'sunken_cathedral'],
        roomCount: 4,
        cableCutTimerSec: 240,
        acceptsDirtyOilySalvageDirect: true,
        tradeInventory: [
          { itemId: 'fuel', stock: 12, priceMultiplier: 0.95 },
          { itemId: 'water', stock: 5, priceMultiplier: 1.1 },
          { itemId: 'paper', stock: 4, priceMultiplier: 1.0 },
          { itemId: 'lore', stock: 6, priceMultiplier: 1.0 }
        ],
        dialogueTree: {
          entryNode: 'clinic_welcome',
          nodes: {
            clinic_welcome: {
              speaker: '钟表匠·诺亚',
              text: '欢迎登上“蜕壳号”。在这里没人盘问你耳后有几道鳃裂——环礁不敢收的油污残件我们七折直收，想换燃油还是探讨深海进化？',
              choices: [
                {
                  id: 'blackmarket_trade',
                  label: '开启黑市交易（支持未清洗油污件直接折现，无改造溢价）',
                  bypassBoycott: true,
                  triggerTrade: true,
                  nextNode: 'clinic_welcome'
                },
                {
                  id: 'hire_noah',
                  label: '奉上1份清水+2份旧世纸卷，聘请外科医【诺亚】驻舰执刀',
                  give: { water: 1, paper: 2 },
                  triggerRecruitCrewId: 'clockmaker_noah',
                  nextNode: 'noah_joined'
                },
                {
                  id: 'abyss_kin_resonance',
                  label: '【高改造专属】展示 ≥40 改造度，引荐深渊海裔少女【白沫】并获取深渊航志',
                  reqMutationMin: 40,
                  receive: { lore: 4 },
                  unlockClueSource: 'abyss_log',
                  triggerRecruitCrewId: 'foam',
                  nextNode: 'foam_resonance'
                },
                {
                  id: 'leave_clinic',
                  label: '收缆离船',
                  endBoarding: true
                }
              ]
            },
            noah_joined: {
              speaker: '钟表匠·诺亚',
              text: '契约成立。我的器械箱已经搬上你的主舱了——顺便提醒，记得先让排水泵把货舱里的油泥冲干净。',
              choices: [
                { id: 'back_clinic', label: '返回甲板', nextNode: 'clinic_welcome' }
              ]
            },
            foam_resonance: {
              speaker: '深渊遗孤·白沫',
              text: '诺亚医生说得没错，你的心跳频率已经能和深水共鸣了。沉没大教堂底下的热泉暗道我熟，带我一起潜下去吧。',
              choices: [
                { id: 'welcome_foam', label: '欢迎白沫登舰并返回母船', endBoarding: true }
              ]
            }
          }
        }
      },

      {
        id: 'derelict_smoker_barge',
        name: '搁浅半沉烟民补给驳船',
        faction: 'derelict',
        zones: ['rusted_rigs'],
        roomCount: 5,
        cableCutTimerSec: 95,
        isSinkingEncounter: true,
        dialogueTree: {
          entryNode: 'barge_breach_entry',
          nodes: {
            barge_breach_entry: {
              speaker: '系统损管警报',
              text: '这艘遭暗礁撕裂的烟民驳船正在以每秒1%的速率BFS漫灌下沉（剩余约90秒倾覆）！底舱传来扳手敲击水密门的求救声，而上层油库与海图匣近在咫尺！',
              choices: [
                {
                  id: 'rescue_spark_lin',
                  label: '优先冲入进水底舱撬开隔舱门救人（招募轮机匠【火花·琳】+ 少量燃油）',
                  receive: { fuel: 2, scrap: 6 },
                  triggerRecruitCrewId: 'spark_lin',
                  nextNode: 'lin_freed'
                },
                {
                  id: 'pump_and_loot_fuel',
                  label: '直奔主舱搬空精炼燃油桶与维修钢材（稳拿高额工业补给）',
                  receive: { fuel: 5, scrap: 14 },
                  endBoarding: true
                },
                {
                  id: 'crack_captain_chart',
                  label: '撬开舰桥密码箱夺取海图残卷与图纸笔记后立刻撤离',
                  receive: { paper: 2, lore: 4, fuel: 1 },
                  endBoarding: true
                }
              ]
            },
            lin_freed: {
              speaker: '火花·琳',
              text: '哈！再晚十秒海水就漫过我鼻梁了！快撤快撤，我知道顺手拎哪两桶高标号重油最值钱——以后你的船壳和排泵包在我身上！',
              choices: [
                { id: 'escape_sinking_barge', label: '带着火花·琳与重油桶跳回母船砍断缆绳', endBoarding: true }
              ]
            }
          }
        }
      }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.GAME_DATA;
}
