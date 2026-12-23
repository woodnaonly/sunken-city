(function () {
    // ============================================================================
    // 1. ASSET MANIFEST (True 320x180 Pixel-Resynthesized CGs, Dave-Grade Dive Assets & Calibrated 0° Ship Tiles)
    // ============================================================================
    const ASSET_PATHS = {
      titleBg: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.titleBg) || "assets/v5_rpg/v5_px_title.png",
      cg1World: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.cg1World) || "assets/v5_rpg/v5_px_cg1_world.png",
      cg2Biolab: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.cg2Biolab) || "assets/v5_rpg/v5_px_cg2_biolab.png",
      cg3Escape: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.cg3Escape) || "assets/v5_rpg/v5_px_cg3_escape.png",
      cg4Trawl: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.cg4Trawl) || "assets/v5_rpg/v5_px_cg4_trawl.png",
      cg5Atoll: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.cg5Atoll) || "assets/v5_rpg/v5_px_cg5_atoll.png",
      cg6Brig: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.cg6Brig) || "assets/v5_rpg/v5_px_cg6_brig.png",
      seaChartMap: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.seaChartMap) || "assets/v5_rpg/v5_px_sea_chart.png",
      bgOnshoreLab: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.bgOnshoreLab) || "assets/v5_rpg/v5_px_bg_lab.png",
      bgPirateBrig: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.bgPirateBrig) || "assets/v5_rpg/v5_px_bg_brig.png",
      labBunkerExt: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.labBunkerExt) || "assets/v5_rpg/v5_lab_bunker_ext.png",
      patrolBoatSurf: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.patrolBoatSurf) || "assets/v5_rpg/v5_patrol_boat_surface.png",
      clamBubbleVent: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.clamBubbleVent) || "assets/v5_rpg/v5_underwater_clam_vent.png",
      reefCliffBlock: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.reefCliffBlock) || "assets/v5_rpg/v5_underwater_reef_cliff.png",
      xiaoxi: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.xiaoxi) || "assets/v5_rpg/sc3q_sc2_xiaoxi_26.png",
      sanqi: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.sanqi) || "assets/v5_rpg/sc3q_sc2_sanqi_26.png",
      sanqiTanktop: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.sanqiTanktop) || "assets/v5_rpg/v4_sanqi_tanktop_26.png",
      sanqiTankSwim: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.sanqiTankSwim) || "assets/v5_rpg/v4_sanqi_tanktop_swim.png",
      sanqiCaged: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.sanqiCaged) || "assets/v5_rpg/v4_sanqi_caged.png",
      xiaoxiBedQuilt: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.xiaoxiBedQuilt) || "assets/v5_rpg/v4_xiaoxi_bed_quilt_overlay.png",
      pirBattleCrew: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.pirBattleCrew) || "assets/v5_rpg/v4_pirate_battle_crew.png",
      npcs: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.npcs) || "assets/v5_rpg/sc3_npcs_6.png",
      specialPoses: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.specialPoses) || "assets/v5_rpg/sc3_special_poses.png",
      busts: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.busts) || "assets/v5_rpg/sc3_busts_9.png",
      bustSanqiTanktop: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.bustSanqiTanktop) || "assets/v5_rpg/v5_bust_sanqi_tanktop.png",
      fullPortraits: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.fullPortraits) || "assets/v5_rpg/sc3q_sc2_full_portraits_norm.png",
      uiToolbar: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.uiToolbar) || "assets/v5_rpg/sc3_ui_toolbar_icons.png",
      uiItems: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.uiItems) || "assets/v5_rpg/sc3_ui_item_icons.png",
      uiHudPlate: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.uiHudPlate) || "assets/v5_rpg/sc3_ui_hud_plate.png",
      uiPlaque: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.uiPlaque) || "assets/v5_rpg/sc3_ui_plaque.png",
      walkableSkiff: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.walkableSkiff) || "assets/v5_rpg/sc3_walkable_skiff.png",
      floatLoot5: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.floatLoot5) || "assets/v5_rpg/sc3_float_loot_5.png",
      oceanBgMerch: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.oceanBgMerch) || "assets/v5_rpg/v4_ocean_bg_merchant.png",
      oceanBgDerelict: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.oceanBgDerelict) || "assets/v5_rpg/v4_ocean_bg_derelict.png",
      oceanBgRaft: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.oceanBgRaft) || "assets/v5_rpg/v4_ocean_bg_raft.png",
      oceanFgReef: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.oceanFgReef) || "assets/v5_rpg/v4_ocean_fg_reef.png",
      oceanFgGulls: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.oceanFgGulls) || "assets/v5_rpg/v4_ocean_fg_gulls.png",
      parallaxRuins: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.parallaxRuins) || "assets/v5_rpg/sc3q_sc_parallax_ruins.png",
      parallaxAtoll: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.parallaxAtoll) || "assets/v5_rpg/sc3q_sc_parallax_atoll.png",
      tilePontoon: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.tilePontoon) || "assets/v5_rpg/sc2_tile_pontoon.png",
      tileConcrete: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.tileConcrete) || "assets/v5_rpg/sc2_tile_concrete_steel.png",
      tileCatwalk: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.tileCatwalk) || "assets/v5_rpg/sc2_tile_catwalk.png",
      tileLadder: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.tileLadder) || "assets/v5_rpg/sc2_tile_ladder.png",
      atollShop0: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.atollShop0) || "assets/v5_rpg/v4_atoll_shop_0deg.png",
      atollTavern0: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.atollTavern0) || "assets/v5_rpg/v4_atoll_tavern_0deg.png",
      atollBedroom0: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.atollBedroom0) || "assets/v5_rpg/v4_atoll_bedroom_0deg.png",
      atollPlanters: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.atollPlanters) || "assets/v5_rpg/sc3_atoll_planters.png",
      atollNotice: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.atollNotice) || "assets/v5_rpg/sc3_atoll_noticeboard.png",
      propDistiller: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.propDistiller) || "assets/v5_rpg/sc2_prop_distiller.png",
      propRebarNet: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.propRebarNet) || "assets/v5_rpg/sc2_prop_rebar_net.png",
      propKelpLamp: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.propKelpLamp) || "assets/v5_rpg/sc2_prop_kelp_lamp.png",
      pirSuperstruct: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.pirSuperstruct) || "assets/v5_rpg/v5_pirate_superstructure.png",
      pirCannon: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.pirCannon) || "assets/v5_rpg/sc3_pir_cannon.png",
      pirAmmo: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.pirAmmo) || "assets/v5_rpg/sc3_pir_ammo.png",
      pirateHull: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.pirateHull) || "assets/v5_rpg/sc3q_sc2_pirate_hull.png",
      pirateBurning: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.pirateBurning) || "assets/v5_rpg/sc3_pirate_burning.png",
      flagL1: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.flagL1) || "assets/v5_rpg/sc2_flag_l1.png",
      flagL2: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.flagL2) || "assets/v5_rpg/sc2_flag_l2.png",
      pirCage: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.pirCage) || "assets/v5_rpg/sc3_pir_cage.png",
      pirBollard: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.pirBollard) || "assets/v5_rpg/sc3_pir_bollard.png",
      shipTileBow: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.shipTileBow) || "assets/v5_rpg/v5_tile_ship_bow.png",
      shipTileStern: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.shipTileStern) || "assets/v5_rpg/v5_tile_ship_stern.png",
      shipTileRail: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.shipTileRail) || "assets/v5_rpg/v5_tile_ship_rail.png",
      shipTilePorthole: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.shipTilePorthole) || "assets/v5_rpg/v5_tile_cabin_porthole.png",
      shipTileSteel: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.shipTileSteel) || "assets/v5_rpg/v5_tile_cabin_steel.png",
      shipTileBeam: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.shipTileBeam) || "assets/v5_rpg/v5_tile_deck_beam.png",
      shipTileBulkhead: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.shipTileBulkhead) || "assets/v5_rpg/v5_tile_bulkhead.png",
      propOpenHelm: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.propOpenHelm) || "assets/v5_rpg/v5_prop_open_helm.png",
      propBunk2: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.propBunk2) || "assets/v5_rpg/v5_prop_bunk2.png",
      propDistStove: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.propDistStove) || "assets/v5_rpg/v5_prop_distiller_stove.png",
      propSteelLocker: (window.V5_RPG_ASSETS && window.V5_RPG_ASSETS.propSteelLocker) || "assets/v5_rpg/v5_prop_steel_locker.png",
    };

    const IMAGES = {};
    let loadedCount = 0;
    const totalAssets = Object.keys(ASSET_PATHS).length;

    // ============================================================================
    // 2. WEB AUDIO SYNTHESIZER
    // ============================================================================
    const MUTE_STORAGE_KEY = 'waterworld_rpg_muted';
    let initialMuted = false;
    try { initialMuted = window.localStorage.getItem(MUTE_STORAGE_KEY) === '1'; } catch (_) {}
    const Sound = {
      ctx: null,
      muted: initialMuted,
      unlock() {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) this.ctx = new AC();
        }
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      },
      tone(freq, dur = 0.06, type = 'triangle', gainVal = 0.05, slideTo = null) {
        if (this.muted || !this.ctx) return;
        try {
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, now);
          if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
          g.gain.setValueAtTime(gainVal, now);
          g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
          osc.connect(g);
          g.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + dur);
        } catch (_) {}
      },
      step() { this.tone(168, 0.032, 'triangle', 0.024, 104); },
      climb() { this.tone(240, 0.038, 'square', 0.02, 166); },
      talk() { this.tone(435, 0.045, 'sine', 0.034, 520); },
      loot() { this.tone(520, 0.09, 'triangle', 0.055, 820); },
      splash() { this.tone(185, 0.24, 'sawtooth', 0.075, 58); },
      bubble() { this.tone(480, 0.07, 'sine', 0.035, 760); },
      alarm() { this.tone(620, 0.15, 'sawtooth', 0.045, 360); },
      cannon() { this.tone(110, 0.36, 'sawtooth', 0.13, 32); },
      boom() { this.tone(78, 0.48, 'sawtooth', 0.15, 24); },
      critLoot() {
        this.tone(587, 0.08, 'triangle', 0.06, 784);
        setTimeout(() => this.tone(880, 0.14, 'triangle', 0.065, 1175), 75);
      },
      ambNode: null,
      ambFilter: null,
      ambGain: null,
      ensureAmbience() {
        if (!this.ctx || this.ambNode) return;
        try {
          const sr = this.ctx.sampleRate;
          const len = sr * 2;
          const buf = this.ctx.createBuffer(1, len, sr);
          const data = buf.getChannelData(0);
          let last = 0;
          for (let i = 0; i < len; i++) {
            const white = Math.random() * 2 - 1;
            last = (last + 0.035 * white) / 1.035;
            data[i] = last * 2.4;
          }
          const src = this.ctx.createBufferSource();
          src.buffer = buf;
          src.loop = true;
          const flt = this.ctx.createBiquadFilter();
          flt.type = 'lowpass';
          flt.frequency.value = 420;
          const g = this.ctx.createGain();
          g.gain.value = 0.0001;
          src.connect(flt);
          flt.connect(g);
          g.connect(this.ctx.destination);
          src.start();
          this.ambNode = src;
          this.ambFilter = flt;
          this.ambGain = g;
        } catch (_) {}
      },
      updateAmbience(mode) {
        if (!this.ctx) return;
        this.ensureAmbience();
        if (!this.ambGain || !this.ambFilter) return;
        try {
          const now = this.ctx.currentTime;
          if (this.muted || mode === 'silent') {
            this.ambGain.gain.setTargetAtTime(0.0001, now, 0.15);
            return;
          }
          if (mode === 'underwater') {
            this.ambFilter.type = 'lowpass';
            this.ambFilter.frequency.setTargetAtTime(270, now, 0.25);
            this.ambGain.gain.setTargetAtTime(0.024, now, 0.25);
          } else if (mode === 'storm') {
            this.ambFilter.type = 'bandpass';
            this.ambFilter.frequency.setTargetAtTime(1450, now, 0.25);
            this.ambGain.gain.setTargetAtTime(0.018, now, 0.25);
          } else {
            this.ambFilter.type = 'lowpass';
            this.ambFilter.frequency.setTargetAtTime(520, now, 0.3);
            this.ambGain.gain.setTargetAtTime(0.013, now, 0.3);
          }
        } catch (_) {}
      }
    };

    // ============================================================================
    // 3. GAME DATABASES (Items, Regional Water Palettes, 320x180 Animated Pixel CGs, Sea Map)
    // ============================================================================
    const ITEMS_DB = {
      water:   { id: 'water',   icon: 0,  name: '纯净淡水壶',   price: 12, stamina: 15, desc: '蒸馏或集雨所得淡水，饮用恢复15点体力。' },
      scrap:   { id: 'scrap',   icon: 1,  name: '铆接废钢板',   price: 6,  stamina: 0,  desc: '旧世船壳拆解钢板，用于瓦片扩建双人船舱段与建造花盆。' },
      soil:    { id: 'soil',    icon: 2,  name: '密封黑泥土罐', price: 35, stamina: 0,  desc: '汪洋纪元硬通货，可在船甲板自建育苗盆种菜。' },
      seeds:   { id: 'seeds',   icon: 3,  name: '活性菜种包',   price: 25, stamina: 0,  desc: '耐盐绿叶菜种，需配合育苗铁盆播撒。' },
      bass:    { id: 'bass',    icon: 4,  name: '银鳞海鲈鱼',   price: 14, stamina: 0,  desc: '浅滩鲜鱼，可在环礁卖钱、晒鱼干或在主船小灶熬汤。' },
      snapper: { id: 'snapper', icon: 5,  name: '铁甲红鲷鱼',   price: 22, stamina: 0,  desc: '深水肥美红鲷，杂货铺高价收购。' },
      jerky:   { id: 'jerky',   icon: 6,  name: '晒制咸鱼干',   price: 18, stamina: 28, hp: 10, desc: '环礁晒鱼台加工的咸鱼干，恢复 28 体力 / 10 生命。' },
      filter:  { id: 'filter',  icon: 7,  name: '铜网净水滤芯', price: 24, stamina: 0,  desc: '旧世精密滤芯，可在环礁交易换取高额水币。' },
      chart:   { id: 'chart',   icon: 8,  name: '防水海图密封筒', price: 30, stamina: 0, desc: '记录淹没航道水深与洋流坐标的密封筒。' },
      circuit: { id: 'circuit', icon: 9,  name: '旧世电路模块', price: 26, stamina: 0,  desc: '仪器残箱拆出的精密控制模块。' },
      shell:   { id: 'shell',   icon: 10, name: '黄铜破甲炮弹', price: 20, stamina: 0,  desc: '鱼叉主炮定装破甲弹，战区打捞后也可在环礁杂货铺高价出售。' },
      soup:    { id: 'soup',    icon: 11, name: '热气海鲜蔬菜汤', price: 42, stamina: 55, hp: 25, desc: '主船炉灶熬制的热海鲜汤，恢复 55 体力 / 25 生命。' }
    };
    const ATOLL_SELLABLE_IDS = ['bass', 'snapper', 'scrap', 'chart', 'circuit', 'filter', 'shell'];

    const REGION_THEMES = {
      cliff_storm: {
        name: '岸上断崖暴风海',
        skyTop: '#0b131e', skyBot: '#1f3145',
        farSea: '#10293b', midSea: '#0c2334', nearSea: '#071724', subTop: 'rgba(11, 52, 74, 0.55)',
        foam: 'rgba(186, 230, 253, 0.45)', landmark: 'cliff_wall'
      },
      shallows: {
        name: '浅滩晴航安全海域',
        skyTop: '#2379bf', skyBot: '#e8f5f3',
        farSea: '#4bb8c4', midSea: '#217f96', nearSea: '#0f4a63', subTop: 'rgba(22, 98, 126, 0.44)',
        foam: 'rgba(245, 254, 253, 0.62)', landmark: 'safe_buoys'
      },
      floating_farm: {
        name: '白沙浮耕礁养殖带',
        skyTop: '#24667b', skyBot: '#8ec7bd',
        farSea: '#26808a', midSea: '#1b6d78', nearSea: '#12535e', subTop: 'rgba(20, 128, 134, 0.42)',
        foam: 'rgba(236, 254, 255, 0.65)', landmark: 'floating_farms'
      },
      oil_derrick: {
        name: '断折钻井油带',
        skyTop: '#261e1d', skyBot: '#6b4734',
        farSea: '#2c3034', midSea: '#20252a', nearSea: '#14181d', subTop: 'rgba(30, 32, 34, 0.62)',
        foam: 'rgba(251, 191, 36, 0.34)', landmark: 'oil_derricks'
      },
      atoll_bay: {
        name: '锈锚环礁避风港湾',
        skyTop: '#243546', skyBot: '#7a6f64',
        farSea: '#246664', midSea: '#1b5554', nearSea: '#124042', subTop: 'rgba(20, 94, 88, 0.44)',
        foam: 'rgba(209, 250, 229, 0.48)', landmark: 'harbor_cranes'
      },
      battle_oil: {
        name: '外海硝烟油污残骸带',
        skyTop: '#261b22', skyBot: '#6b4238',
        farSea: '#35484f', midSea: '#283940', nearSea: '#1b282e', subTop: 'rgba(42, 56, 62, 0.54)',
        foam: 'rgba(253, 224, 171, 0.38)', landmark: 'oil_rigs'
      },
      sunken_abyss: {
        name: '寂静沉城深渊裂谷',
        skyTop: '#0e192d', skyBot: '#2b476e',
        farSea: '#183c63', midSea: '#122e4f', nearSea: '#0b1f38', subTop: 'rgba(16, 52, 92, 0.50)',
        foam: 'rgba(165, 243, 252, 0.50)', landmark: 'cathedral_spires'
      }
    };

    const WEATHERS = [
      { id: 'day_clear', icon: '☀', name: '晴海微风', rain: 0,  night: 0,    waveAmp: 1.8 },
      { id: 'day_mist',  icon: '🌫', name: '海雾弥漫', rain: 0,  night: 0.12, waveAmp: 1.4, mist: true },
      { id: 'storm',     icon: '⛈', name: '暴雨雷鸣', rain: 76, night: 0.26, waveAmp: 4.2 },
      { id: 'night_bio', icon: '🌙', name: '星萤晴夜', rain: 0,  night: 0.44, waveAmp: 1.6, bioGlow: true }
    ];

    const STORY_CGS = [
      {
        id: 'cg1', imgKey: 'cg1World', unlocked: true,
        blackText: '旧历终结百年后，极冰崩塌，暴涨的汪洋吞没了九成九的大陆。\n幸存的权贵精英筑起百米防洪巨墙，独占最后露出海面的山巅陆地，定下严苛的准入配额……',
        title: '序幕 I · 高墙陆地与海上环礁',
        desc: '没有准入名额的绝大多数人类，只能漂泊在淹没的高架桥与苦海之上，用废弃船壳、塑料浮筒与锈集装箱拼凑出海上聚落“环礁”艰难求生。'
      },
      {
        id: 'cg2', imgKey: 'cg2Biolab', unlocked: true,
        blackText: '然而，连高墙内的最后陆地也在被逐年抬升的海水蚕食。\n为了适应终将彻底淹没的世界，岸上生物研究所启动了禁忌的“新人类基因工程”……',
        title: '序幕 II · 岸上基因培育温室',
        desc: '失去户籍的底层流民被秘密送入岸上混凝土培育室，在幽绿的营养液水柜中植入深海鱼类基因——唯有长出鱼鳃并熬过排异反应的实验体才能活下来。'
      },
      {
        id: 'cg3', imgKey: 'cg3Escape', unlocked: true,
        blackText: '一个特大暴雨之夜，山洪与落雷击穿了岸上培育室的主变电站。\n刺耳的断电警报声中，37号培养水柜的电磁高压锁骤然失效……',
        title: '序幕 III · 暴雨断电夜·37号破柜脱逃',
        desc: '赤脚、仅穿湿透灰背心的【实验品37号】撞碎钢化玻璃跃出营养液！趁安保追兵封锁前，他必须逃出这座封闭实验室，从海崖跃入脚下的深海！'
      },
      {
        id: 'cg4', imgKey: 'cg4Trawl', unlocked: false,
        blackText: '潜过海崖暗流深处，一张带着铁钩的深海拖网忽然从黑暗海面兜头罩下……',
        title: '第四幕 · 暗夜探照灯与海盗拖网',
        desc: '摆脱岸上追兵的37号被【锈钩帮】铁甲炮艇用拖网捞出水面。看他懂管路机械，海盗扔给他一件死去机修工的破黄夹克干苦力，干完便锁入底舱铁笼。'
      },
      {
        id: 'cg5', imgKey: 'cg5Atoll', unlocked: false,
        blackText: '',
        title: '第五幕 · 锈锚环礁的热汤与烟火',
        desc: '暮色灯火下的锈锚环礁码头，拾荒少女小汐系好满载而归的工位小船。酒馆前获救的漂流者捧着热气腾腾的鲜鱼汤，道出了西外海海战遗留大量浮物的情报。'
      },
      {
        id: 'cg6', imgKey: 'cg6Brig', unlocked: false,
        blackText: '',
        title: '第六幕 · 底舱撬锁与“三七”之名',
        desc: '头顶甲板炮火连天、两伙海盗黑吃黑混战之际，小汐潜回摇晃的钢铁底舱撬开脚镣：“37号像牲口烙印，以后我就叫你【三七】——跟紧我，咱们夺船走！”'
      }
    ];

    const SEA_MAP_LANDMARKS = [
      { id: 'shallows',  name: '微光浅滩沉郊', x: 138, y: 186, theme: 'shallows',     rewardItem: 'scrap',   rewardQty: 2, bonusCredits: 12, lore: '旧世高架桥墩半淹在碧蓝浅海里，漂浮着成片可拆解的铆接钢板。' },
      { id: 'atoll',     name: '锈锚环礁大本营', x: 232, y: 238, theme: 'atoll_bay', isAtoll: true, rewardItem: 'water', rewardQty: 1, bonusCredits: 0, lore: '废钢与塑料浮筒铆接而成的海上避风港，阿琳的杂货铺与鲁伯的船坞就在这里。' },
      { id: 'battle',    name: '西外海战区残骸', x: 345, y: 142, theme: 'battle_oil',   rewardItem: 'circuit', rewardQty: 1, bonusCredits: 24, lore: '两伙海盗黑吃黑留下的浮油残骸带，散落着完好的旧世电路模块。' },
      { id: 'farm_isle', name: '白沙浮耕礁',     x: 432, y: 252, theme: 'floating_farm',     rewardItem: 'seeds',   rewardQty: 1, bonusCredits: 18, lore: '漂浮耕农用废油桶搭建的无土浅礁，常有耐盐菜种与黑泥土随潮漂流。' },
      { id: 'oil_belt',  name: '断折钻井油带',   x: 496, y: 122, theme: 'oil_derrick',   rewardItem: 'filter',  rewardQty: 1, bonusCredits: 28, lore: '锈蚀的海上钻井平台斜插在油污浪谷中，工业铜网滤芯在这里俯拾皆是。' },
      { id: 'abyss',     name: '寂静沉城海沟',   x: 595, y: 196, theme: 'sunken_abyss', rewardItem: 'chart',   rewardQty: 1, bonusCredits: 40, lore: '旧纪元大教堂尖塔与无线电铁塔刺出深蓝海面，海沟深处闪着幽蓝荧光。' }
    ];

    const CHARACTER_DOSSIERS = {
      xiaoxi: {
        id: 'xiaoxi', name: '小汐', fullIndex: 0,
        subtitle: '单镜探照帽 · 苔绿短披肩海猎少女',
        bio: '在锈锚环礁长大的拾荒猎手。默认作为主船与环礁的主控角色，可随时在主船左上角与搭档三七一键切换操控权。',
        stats: { hp: 85, lung: 68, salvage: 90, mutation: 5 },
        equips: ['废钢连发手铳', '铜扣苔绿短披肩', '精钢海钓竿']
      },
      sanqi: {
        id: 'sanqi', name: '实验品37号 / 三七', fullIndex: 1,
        subtitle: '银青鳃鳞 · 半鱼人机修少年',
        bio: '从岸上基因培育室赤脚穿背心逃入深海的半鱼人少年。在海盗船底舱获小汐解救改名“三七”，在主船上既可由玩家切换亲自操控，也能自动跨层爬梯值班照看蒸馏炉。',
        stats: { hp: 82, lung: 98, salvage: 88, mutation: 38 },
        equips: ['重型锈橙管钳', '明黄防雨机修服', '颈侧银青呼吸鳃鳞']
      },
      luber: {
        id: 'luber', name: '老船匠鲁伯（留守环礁）', fullIndex: 2,
        subtitle: '铆钉焊帽 · 锈锚环礁船坞守望者',
        bio: '留守在锈锚环礁底层浮筒船坞为往来船只焊补钢板的老匠师。',
        stats: { hp: 76, lung: 50, salvage: 96, mutation: 0 },
        equips: ['锻钢开口扳手', '防油橡胶围裙', '铆接焊工帽']
      }
    };

    // ============================================================================
    // 4. TRUE 320x180 PROGRAMMATIC PIXEL MOTION CUTSCENE ENGINE (Point 5!)
    //    Draws 320x180 44-color pixel base + integer-grid 10fps procedural pixel VFX,
    //    then scales 3x nearest-neighbor onto 960x540 (or 240x135 album cards)!
    // ============================================================================
    const pxBufCv = document.createElement('canvas');
    pxBufCv.width = 320;
    pxBufCv.height = 180;
    const pxBufCtx = pxBufCv.getContext('2d');

    function renderAnimatedPixelScene(destCtx, destW, destH, imgKey, rawTime) {
      const b = pxBufCtx;
      b.imageSmoothingEnabled = false;
      b.clearRect(0, 0, 320, 180);

      const baseImg = IMAGES[imgKey];
      if (baseImg) {
        b.drawImage(baseImg, 0, 0, 320, 180);
      } else {
        b.fillStyle = '#0e1722';
        b.fillRect(0, 0, 320, 180);
      }

      // Quantize animation clock to 10 FPS classic pixel-art frame cadence!
      const t = Math.floor(rawTime * 10) / 10;
      const tick = Math.floor(rawTime * 10);

      if (imgKey === 'titleBg') {
        // 1px pixel rain streaks + flickering warm bow lantern + rolling wave foam pixels + distant fortress beacon
        b.fillStyle = 'rgba(186, 230, 253, 0.42)';
        for (let i = 0; i < 28; i++) {
          const rx = (i * 37 - tick * 3) % 320;
          const ry = (i * 29 + tick * 7) % 180;
          const x = rx < 0 ? rx + 320 : rx;
          b.fillRect(x, ry, 1, 4);
          b.fillRect(x - 1, ry + 4, 1, 3);
        }
        // Bow brass lantern soft radial halo + warm reflection glints at (172, 124)
        const lanPulse = (tick % 4 === 0) ? 1 : 0;
        const lanG = b.createRadialGradient(172, 124, 1, 172, 124, 14 + lanPulse * 2);
        lanG.addColorStop(0, 'rgba(254, 240, 138, 0.54)');
        lanG.addColorStop(0.45, 'rgba(251, 191, 36, 0.22)');
        lanG.addColorStop(1, 'rgba(251, 191, 36, 0)');
        b.fillStyle = lanG;
        b.fillRect(156, 108, 32, 32);
        b.fillStyle = '#fef08a';
        b.fillRect(171, 123, 2, 3);
        // Horizon sunset reflection glints & sea crest sparkles
        for (let w = 0; w < 14; w++) {
          const gy = 112 + w * 4;
          const spread = 8 + w * 3;
          const gx = Math.round(112 + Math.sin(tick * 0.45 + w * 1.7) * spread);
          b.fillStyle = w < 7 ? 'rgba(253, 224, 138, 0.36)' : 'rgba(251, 191, 36, 0.22)';
          b.fillRect(gx, gy, Math.max(2, 6 - (w >> 2)), 1);
        }
        b.fillStyle = 'rgba(224, 242, 254, 0.48)';
        for (let w = 0; w < 10; w++) {
          const wx = (w * 31 + (tick >> 1)) % 152;
          const wy = 114 + (w * 11) % 56;
          b.fillRect(wx, wy, 2 + (w % 2), 1);
        }
        // Distant mountain peak amber beacon with soft dim halo
        if ((tick % 12) < 7) {
          b.fillStyle = 'rgba(253, 224, 71, 0.22)';
          b.fillRect(116, 70, 6, 6);
          b.fillStyle = '#fde047';
          b.fillRect(118, 72, 2, 2);
        }
      } else if (imgKey === 'cg1World') {
        // Sweeping floodwall searchlights + flickering warm ring-atoll lanterns + rain & wave foam pixels
        const sweep = Math.round(Math.sin(t * 1.1) * 18);
        b.fillStyle = 'rgba(224, 242, 254, 0.14)';
        b.beginPath();
        b.moveTo(194, 48); b.lineTo(198, 48);
        b.lineTo(155 + sweep, 108); b.lineTo(138 + sweep, 108);
        b.closePath(); b.fill();

        b.beginPath();
        b.moveTo(246, 48); b.lineTo(250, 48);
        b.lineTo(232 - sweep, 112); b.lineTo(216 - sweep, 112);
        b.closePath(); b.fill();

        // Warm twinkling pixel lanterns on the floating ring-atoll
        const lanterns = [[92, 118], [108, 128], [134, 138], [186, 115], [212, 125], [164, 142]];
        lanterns.forEach(([lx, ly], idx) => {
          if ((tick + idx * 3) % 7 !== 0) {
            b.fillStyle = '#fbbf24';
            b.fillRect(lx, ly, 2, 2);
            b.fillStyle = 'rgba(251, 191, 36, 0.25)';
            b.fillRect(lx - 2, ly - 1, 6, 4);
          }
        });
      } else if (imgKey === 'cg2Biolab') {
        // Rising 1x1 & 2x2 emerald pixel bubbles inside all bio-tanks + blinking CRT monitor cursor pixels!
        const tankXs = [44, 92, 126, 248, 288];
        tankXs.forEach((tx, idx) => {
          for (let bi = 0; bi < 4; bi++) {
            const by = 132 - ((tick * 2 + idx * 17 + bi * 26) % 92);
            const bx = tx + ((bi * 7 + (tick >> 1)) % 14) - 7;
            b.fillStyle = bi % 2 === 0 ? '#a7f3d0' : '#34d399';
            b.fillRect(bx, by, bi === 0 ? 2 : 1, bi === 0 ? 2 : 1);
          }
        });
        // Blinking green CRT terminal screen pixels
        if (tick % 6 < 4) {
          b.fillStyle = '#6ee7b7';
          b.fillRect(158, 96, 4, 2);
          b.fillRect(222, 95, 3, 2);
        }
      } else if (imgKey === 'cg3Escape') {
        // Pouring skylight pixel water column + rotating red alarm flashes + dripping green nutrient pixels + occasional lightning!
        b.fillStyle = 'rgba(186, 230, 253, 0.62)';
        for (let wy = 8; wy < 96; wy += 6) {
          const sy = (wy + tick * 5) % 92;
          b.fillRect(202 + (wy % 3), 6 + sy, 1, 4);
          b.fillRect(206 - (wy % 2), 10 + sy, 1, 5);
        }
        // Dripping green bio-fluid pixels at bottom-left shattered tank
        b.fillStyle = '#86efac';
        for (let di = 0; di < 5; di++) {
          const dy = 128 + ((tick * 2 + di * 9) % 44);
          b.fillRect(88 + di * 11, dy, 2, 2);
        }
        // Pulsing red emergency beacons at (48, 22) and (286, 32)
        if (tick % 8 < 4) {
          b.fillStyle = 'rgba(239, 68, 68, 0.24)';
          b.fillRect(36, 12, 26, 22);
          b.fillRect(274, 22, 26, 22);
        }
        if (tick % 47 === 0 || tick % 47 === 1) {
          b.fillStyle = 'rgba(224, 242, 254, 0.22)';
          b.fillRect(0, 0, 320, 180);
        }
      } else if (imgKey === 'cg4Trawl') {
        // Swaying pirate spotlight sheen + falling water drops off trawl net + rolling golden sea wave pixels!
        b.fillStyle = '#fef08a';
        for (let di = 0; di < 9; di++) {
          const dx = 182 + di * 12;
          const dy = 112 + ((tick * 3 + di * 11) % 54);
          b.fillRect(dx, dy, 1, 3);
        }
        b.fillStyle = 'rgba(253, 224, 71, 0.55)';
        for (let wx = 110; wx < 290; wx += 18) {
          const wy = 164 + ((wx + tick) % 10);
          b.fillRect(wx + ((tick >> 1) % 6), wy, 5, 1);
        }
      } else if (imgKey === 'cg5Atoll') {
        // Curling 2x2 pixel steam wisps rising from the two hot soup bowls + twinkling string bulbs + harbor shimmer!
        const bowls = [[132, 82], [180, 68]];
        bowls.forEach(([bx, by], idx) => {
          for (let si = 0; si < 4; si++) {
            const age = (tick + idx * 5 + si * 6) % 24;
            const sx = bx + Math.round(Math.sin(age * 0.35 + idx) * 3);
            const sy = by - age;
            b.fillStyle = age < 14 ? 'rgba(248, 250, 252, 0.65)' : 'rgba(203, 213, 225, 0.32)';
            b.fillRect(sx, sy, 2, 2);
          }
        });
        // Harbor golden wave shimmer pixels on right
        b.fillStyle = '#fde68a';
        for (let wi = 0; wi < 8; wi++) {
          const wx = 285 + ((wi * 11 + (tick >> 1)) % 30);
          const wy = 84 + wi * 6;
          b.fillRect(wx, wy, 3, 1);
        }
      } else if (imgKey === 'cg6Brig') {
        // Swinging overhead caged lamp warm pixel glow + falling orange cannon-battle sparks through left deck grating!
        const swing = Math.round(Math.sin(t * 2.0) * 4);
        b.fillStyle = 'rgba(253, 224, 71, 0.16)';
        b.fillRect(154 + swing, 10, 22, 26);
        // Falling 1px orange embers from upper-left battle grating
        b.fillStyle = '#fb923c';
        for (let ei = 0; ei < 6; ei++) {
          const ex = 64 + ((ei * 13 - (tick >> 1)) % 42);
          const ey = 12 + ((tick * 2 + ei * 14) % 58);
          b.fillRect(ex, ey, 1, 2);
        }
        // Subtle silver-blue gill scale glint on 37号's cheek (236, 36)
        if (tick % 10 < 3) {
          b.fillStyle = '#a5f3fc';
          b.fillRect(236, 36, 2, 2);
        }
      }

      destCtx.imageSmoothingEnabled = false;
      destCtx.clearRect(0, 0, destW, destH);
      destCtx.drawImage(pxBufCv, 0, 0, 320, 180, 0, 0, destW, destH);
    }

    // ============================================================================
    // 5. GLOBAL GAME STATE
    // ============================================================================
    const LAB_1F_Y = 444;
    const LAB_2F_Y = 288;
    const ATOLL_T1_Y = 456;
    const ATOLL_T2_Y = 336;
    const ATOLL_T3_Y = 204;
    const SEA_MAIN_Y = 434;
    const SEA_UPPER_Y = 368;
    const SEA_LOWER_Y = 454;
    const PIRATE_DECK_Y = 386; // 100% Flat 0° Modular Tile Deck Baseline!

    const WALK_SPEED = 106;
    const WALK_STRIDE_PX = 6.8;
    const CLIMB_SPEED = 82;
    const CLIMB_STRIDE_PX = 9.0;

    const state = {
      titleOpen: true,
      // Segments:
      // 'seg1_lab'      : 1-1A Onshore Concrete Bio-Lab (2 ladders!) -> Seamless Bunker Cliff -> Parabolic Cliff Dive Jump!
      // 'seg1_dive'     : 1-1B Dedicated Dave-the-Diver Underwater Canyon (Surface patrol boats casting searchlights, giant clam bubble vents, reef walls, depth/O2 gauge!)
      // 'seg2_homeland' : 1-2A 5-Layer Ocean Skiff <-> 1-2B Pure 0° 3-Tier Atoll -> 1-3 Pirate Chase
      // 'seg3_pirate'   : 1-4 Closed Brig (37号 behind bars) <-> 1-5/1-6 Tile-Assembled Open Pirate Ship Deck Battle
      // 'mothership'    : Point 4 — Dual-Protagonist RPG Control Starter Boat (Default Xiaoxi, Left Dual-Avatar Switcher, Partner AI!)
      segment: 'seg1_lab',
      piratePlane: 'brig',
      weatherIdx: 2,
      dayCount: 1,
      clockMinutes: 21 * 60 + 15,

      heroId: 'sanqi',
      sanqiWearingJacket: false,
      hp: 100, maxHp: 100,
      stamina: 86, maxStamina: 100,
      oxygen: 100,
      credits: 28,
      screenShake: 0,

      // 3-Tier Separated Storage
      pocket: [
        { id: 'water', qty: 2 },
        { id: 'jerky', qty: 1 },
        { id: 'scrap', qty: 3 },
        null, null, null, null, null
      ],
      skiffCargoSlots: [
        { id: 'scrap', qty: 2 },
        null, null, null, null, null
      ],
      skiffFishSlots: [null, null, null, null],
      shipHoldSlots: [
        { id: 'scrap', qty: 6 },
        { id: 'water', qty: 3 },
        { id: 'soil',  qty: 1 },
        { id: 'seeds', qty: 1 },
        { id: 'soup',  qty: 1 },
        null, null, null, null, null, null, null
      ],
      activeSpatialContainer: null,

      flags: {
        labDoorUnlocked: false,
        cliffCutsceneDone: false,
        seg2SalvagedCount: 0,
        seg2FishedCount: 0,
        atollTradedOnce: false,
        atollSleptInBed: false,
        drifterSpawned: false,
        drifterTalked: false,
        pirateWarningActive: false,
        met37InBrig: false,
        rivalPirateAttacked: false,
        carryingCannonShell: false,
        enemyPirateBurning: false,
        freedSanqiFromBrig: false
      },

      sleepAnim: { active: false, timer: 0, fadingTriggered: false },
      diveHitCooldown: 0,
      diveAlertFlash: 0,
      fishingGame: { active: false, school: null, cursor: 0.15, dir: 1, speed: 1.42, zoneStart: 0.36, zoneWidth: 0.28, critStart: 0.46, critWidth: 0.08 },

      // Active Controlled Player Actor
      player: {
        x: 260, y: LAB_1F_Y, vx: 0, vy: 0, face: 1,
        walkDist: 0, climbDist: 0,
        mode: 'ground', // 'ground' | 'climb' | 'cliff_jump' | 'swim' | 'fish'
        actionTimer: 0, actionFrame: 14,
        moving: false, _lad: null
      },
      // Partner Actor (Brig Follower OR Non-Controlled Partner AI on RPG Starter Boat!)
      partner: {
        active: false, x: 768, y: 454, face: -1,
        walkDist: 0, climbDist: 0, moving: false, mode: 'ground',
        plane: 'brig',
        deck: 1, targetDeck: 1, targetX: 420, wait: 1.5, task: '💧 巡看蒸馏炉'
      },

      // Splash & Bubble Particles (Cliff Dive + Dave-the-Diver Underwater Scene)
      diveParticles: [], // [{x, y, vx, vy, r, alpha, isBubble}]
      diveFish: [],      // Ambient schools of reef fish in 1-1B

      // 1-2A 5-Layer Ocean & Skiff
      skiff: {
        x: 680, vx: 0, steering: false, localX: -45, aboard: true, fromMothership: false
      },
      skiffSplashes: [], // [{x, y, vx, vy, t, maxT, r}]
      oceanBgShips: [
        { kind: 'oceanBgMerch',    x: 340,  spd: 16, dir: 1,  scale: 0.78 },
        { kind: 'oceanBgDerelict', x: 1080, spd: 0,  dir: 1,  scale: 0.82 },
        { kind: 'oceanBgRaft',     x: 1580, spd: -11,dir: -1, scale: 0.76 }
      ],
      oceanSeagulls: [
        { x: 280, y: 74, spd: 34, phase: 0.2 },
        { x: 820, y: 58, spd: 28, phase: 2.1 },
        { x: 1450,y: 86, spd: 38, phase: 4.0 }
      ],
      floatingLoots: [],
      fishSchools: [],
      pirateChaser: { active: false, x: -320 },

      // 1-5 Tile-Assembled Pirate Gun Deck Battle
      cannonAim: { active: false, reticlePhase: 0 },
      cannonFlight: { active: false, t: 0, dur: 0.54, startX: 430, startY: 310, endX: 710, endY: 295 },
      cannonRecoil: 0,
      cannonVfx: [], // [{x,y,vx,vy,t,maxT,kind:'smoke'|'casing'|'spark'}]
      explosions: [],
      pirateDeckCrew: [
        { col: 0, x: 615, minX: 555, maxX: 705, dir: -1, spd: 44 },
        { col: 1, x: 755, minX: 735, maxX: 820, dir: -1, spd: 0 }
      ],
      enemySplashTimer: 2.4,

      // RPG Starter Boat & Fog-of-War Sea Chart
      starterBoat: {
        hullCols: 3,
        hasPlanterBuilt: false,
        potPlanted: false,
        potGrowth: 0,
        hullHp: 100,
        scrollOffset: 0,
        mapX: 232, mapY: 238,
        targetMapX: null, targetMapY: null,
        targetLabel: '',
        regionThemeKey: 'atoll_bay',
        exploredPoints: [
          { x: 138, y: 186, r: 95 },
          { x: 232, y: 238, r: 105 },
          { x: 345, y: 142, r: 78 }
        ],
        discoveredLandmarks: ['shallows', 'atoll', 'battle']
      },

      cameraX: 0, cameraY: 0,
      keys: { left: false, right: false, up: false, down: false },
      nearPrompt: null,
      dialogue: { open: false, lines: [], idx: 0, choices: null },
      modalOpen: false, modalView: 'character', dossierCharId: 'xiaoxi',
      cgPlayer: { open: false, slideIdx: 0, phase: 'black_text', singleMode: false, onDone: null },
      rainDrops: [],
      time: 0
    };

    for (let i = 0; i < 95; i++) {
      state.rainDrops.push({ x: Math.random() * 960, y: Math.random() * 540, len: 11 + Math.random() * 10, spd: 360 + Math.random() * 150 });
    }
    for (let i = 0; i < 24; i++) {
      const speciesPool = ['chromis', 'butterfly', 'anthias', 'lantern'];
      const sp = speciesPool[i % speciesPool.length];
      const baseDepth = sp === 'lantern' ? 430 + Math.random() * 210 : (sp === 'butterfly' ? 250 + Math.random() * 260 : 185 + Math.random() * 340);
      state.diveFish.push({
        x: 330 + Math.random() * 1790,
        y: baseDepth,
        baseY: baseDepth,
        vx: (Math.random() > 0.5 ? 1 : -1) * (sp === 'butterfly' ? 18 + Math.random() * 14 : 26 + Math.random() * 24),
        species: sp,
        phase: Math.random() * Math.PI * 2
      });
    }

    // ============================================================================
    // 6. INVENTORY & SPATIAL CONTAINER HELPERS
    // ============================================================================
    function addItemToSlots(slotsArr, itemId, qty = 1) {
      let rem = qty;
      for (let i = 0; i < slotsArr.length && rem > 0; i++) {
        if (slotsArr[i] && slotsArr[i].id === itemId) { slotsArr[i].qty += rem; rem = 0; }
      }
      for (let i = 0; i < slotsArr.length && rem > 0; i++) {
        if (!slotsArr[i]) { slotsArr[i] = { id: itemId, qty: rem }; rem = 0; }
      }
      return rem === 0;
    }

    function countItemInSlots(slotsArr, itemId) {
      return slotsArr.reduce((acc, s) => acc + (s && s.id === itemId ? s.qty : 0), 0);
    }

    function consumeItemFromSlots(slotsArr, itemId, qty = 1) {
      let need = qty;
      for (let i = 0; i < slotsArr.length && need > 0; i++) {
        const s = slotsArr[i];
        if (s && s.id === itemId) {
          const take = Math.min(s.qty, need);
          s.qty -= take; need -= take;
          if (s.qty <= 0) slotsArr[i] = null;
        }
      }
      return need === 0;
    }

    function consumeFromPocketOrHold(itemId, qty = 1) {
      const onMother = state.segment === 'mothership';
      const total = countItemInSlots(state.pocket, itemId)
        + (onMother ? countItemInSlots(state.shipHoldSlots, itemId) + countItemInSlots(state.skiffCargoSlots, itemId) : 0);
      if (total < qty) return false;
      let rem = qty;
      const inP = countItemInSlots(state.pocket, itemId);
      const fromP = Math.min(rem, inP);
      if (fromP > 0) { consumeItemFromSlots(state.pocket, itemId, fromP); rem -= fromP; }
      if (rem > 0 && onMother) {
        const inH = countItemInSlots(state.shipHoldSlots, itemId);
        const fromH = Math.min(rem, inH);
        if (fromH > 0) { consumeItemFromSlots(state.shipHoldSlots, itemId, fromH); rem -= fromH; }
      }
      if (rem > 0 && onMother) consumeItemFromSlots(state.skiffCargoSlots, itemId, rem);
      renderBottomPocketBar();
      return true;
    }

    function addItemToPocketOrHold(itemId, qty = 1) {
      if (addItemToSlots(state.pocket, itemId, qty)) return 'pocket';
      if (addItemToSlots(state.shipHoldSlots, itemId, qty)) return 'hold';
      return null;
    }

    function getContainerSlotsByKey(key) {
      if (key === 'skiff_box') return { title: '📦 小船铝货箱', slots: state.skiffCargoSlots, cols: 3 };
      if (key === 'skiff_bucket') return { title: '🪣 小船活鱼铁桶', slots: state.skiffFishSlots, cols: 2 };
      if (key === 'ship_locker') return { title: '🗄 主船舱内铁柜', slots: state.shipHoldSlots, cols: 4 };
      return null;
    }

    function openSpatialContainer(key) {
      state.activeSpatialContainer = key;
      Sound.talk();
      renderSpatialContainerDom();
      renderBottomPocketBar();
    }

    function closeSpatialContainer() {
      state.activeSpatialContainer = null;
      document.getElementById('spatialContainerPopup').classList.add('hidden');
      renderBottomPocketBar();
    }

    function renderSpatialContainerDom() {
      const popup = document.getElementById('spatialContainerPopup');
      if (!state.activeSpatialContainer || state.titleOpen || state.modalOpen || state.cgPlayer.open) {
        popup.classList.add('hidden');
        return;
      }
      const info = getContainerSlotsByKey(state.activeSpatialContainer);
      if (!info) { popup.classList.add('hidden'); return; }

      popup.classList.remove('hidden');
      popup.style.width = info.cols === 4 ? '236px' : '228px';
      document.getElementById('spatialTitle').textContent = info.title;
      const grid = document.getElementById('spatialGrid');
      grid.className = `grid gap-1 ${info.cols === 4 ? 'grid-cols-4' : (info.cols === 2 ? 'grid-cols-2' : 'grid-cols-3')}`;
      grid.innerHTML = '';

      info.slots.forEach((slot, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'w-11 h-11 rounded relative flex items-center justify-center transition';
        btn.style.cssText = 'background:rgba(10,17,26,0.86);box-shadow:inset 0 1px 4px rgba(0,0,0,0.88),0 1px 0 rgba(255,255,255,0.07);';
        if (slot && ITEMS_DB[slot.id]) {
          const item = ITEMS_DB[slot.id];
          btn.title = `${item.name} ×${slot.qty}`;
          btn.innerHTML = `<canvas width="40" height="40" class="pixel-img w-8 h-8"></canvas>
                           <span class="absolute bottom-0.5 right-1 text-[10px] font-bold text-amber-200">${slot.qty}</span>`;
          drawItemIconToCanvas(btn.querySelector('canvas'), item.icon);
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (addItemToSlots(state.pocket, slot.id, 1)) {
              slot.qty--;
              if (slot.qty <= 0) info.slots[idx] = null;
              Sound.loot();
              renderSpatialContainerDom();
              renderBottomPocketBar();
              saveGameProgress();
            } else {
              showLootToast(slot.id, '随身栏已满！');
            }
          });
        }
        grid.appendChild(btn);
      });
      const hasBoxItems = info.slots.some(Boolean);
      const keepOnPerson = new Set(['water', 'jerky', 'soup']);
      const fishOnly = state.activeSpatialContainer === 'skiff_bucket';
      const hasStashEligible = state.pocket.some((s) => s && (fishOnly ? (s.id === 'bass' || s.id === 'snapper') : !keepOnPerson.has(s.id)));
      const takeBtn = document.getElementById('btnSpatialTakeAll');
      const stashBtn = document.getElementById('btnSpatialStashAll');
      if (takeBtn) {
        takeBtn.disabled = !hasBoxItems;
        takeBtn.className = `pixel-pill px-1.5 py-0.5 rounded text-[10px] ${hasBoxItems ? 'text-emerald-300' : 'text-slate-500 opacity-50 cursor-not-allowed'}`;
      }
      if (stashBtn) {
        stashBtn.disabled = !hasStashEligible;
        stashBtn.className = `pixel-pill px-1.5 py-0.5 rounded text-[10px] ${hasStashEligible ? 'text-sky-300' : 'text-slate-500 opacity-50 cursor-not-allowed'}`;
      }
      const hintEl = document.getElementById('spatialHintText');
      if (hintEl) {
        hintEl.textContent = fishOnly ? '活鱼桶 · 仅收海鱼' : '随身栏与货箱物资互通';
      }
    }

    function updateSpatialContainerScreenPos() {
      if (!state.activeSpatialContainer) return;
      const popup = document.getElementById('spatialContainerPopup');
      const vw = document.getElementById('viewportWrap').clientWidth || 960;
      const vh = document.getElementById('viewportWrap').clientHeight || 540;
      let anchorX = 480, anchorY = 260;

      if (state.activeSpatialContainer === 'skiff_box' && state.segment === 'seg2_homeland') {
        anchorX = (state.skiff.x - 62) - state.cameraX;
        anchorY = SEA_MAIN_Y - 122;
        if (!state.skiff.aboard || Math.abs(state.skiff.localX - (-62)) > 65) { closeSpatialContainer(); return; }
      } else if (state.activeSpatialContainer === 'skiff_bucket' && state.segment === 'seg2_homeland') {
        anchorX = state.skiff.x - state.cameraX;
        anchorY = SEA_MAIN_Y - 122;
        if (!state.skiff.aboard || Math.abs(state.skiff.localX - 0) > 65) { closeSpatialContainer(); return; }
      } else if (state.activeSpatialContainer === 'ship_locker' && state.segment === 'mothership') {
        const geo = getStarterBoatGeometry();
        anchorX = geo.lockerCenterX;
        anchorY = geo.lowerFloorY - 82;
        if (Math.abs(state.player.y - geo.lowerFloorY) > 20 || Math.abs(state.player.x - geo.lockerCenterX) > 72) {
          closeSpatialContainer(); return;
        }
      } else {
        closeSpatialContainer();
        return;
      }

      const px = (anchorX / 960) * vw;
      const py = (anchorY / 540) * vh;
      const pw = popup.offsetWidth || 186;
      const ph = popup.offsetHeight || 135;
      popup.style.left = `${Math.max(8, Math.min(vw - pw - 8, px - pw / 2))}px`;
      popup.style.top = `${Math.max(46, Math.min(vh - ph - 52, py - ph))}px`;
    }

    function renderBottomPocketBar() {
      const bar = document.getElementById('bottomPocketBar');
      if (state.titleOpen || state.cgPlayer.open || state.dialogue.open || state.modalOpen || state.cannonAim.active || state.sleepAnim.active || state.fishingGame.active || state.player.mode === 'cliff_jump') {
        bar.classList.add('hidden');
        return;
      }
      bar.classList.remove('hidden');
      const wrap = document.getElementById('pocketSlotsWrap');
      wrap.innerHTML = '';

      state.pocket.forEach((slot, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pixel-slot w-8 h-8 sm:w-10 sm:h-10 rounded relative flex items-center justify-center';
        if (slot && ITEMS_DB[slot.id]) {
          const item = ITEMS_DB[slot.id];
          const isConsumable = (item.stamina > 0 || (item.hp && item.hp > 0));
          const tipParts = [`[${idx + 1}] ${item.name} ×${slot.qty}`];
          if (item.stamina > 0) tipParts.push(`+${item.stamina}体力`);
          if (item.hp && item.hp > 0) tipParts.push(`+${item.hp}生命`);
          if (!isConsumable && item.price > 0) tipParts.push(`售价🪙${item.price}`);
          btn.title = tipParts.join(' · ');
          btn.innerHTML = `<span class="absolute top-0 left-0.5 text-[8px] font-mono text-slate-400/80 leading-none">${idx + 1}</span>
                           ${isConsumable ? '<span class="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-emerald-400" title="可直接使用补给"></span>' : ''}
                           <canvas width="40" height="40" class="pixel-img w-6 h-6 sm:w-7 sm:h-7"></canvas>
                           <span class="absolute bottom-0 right-0.5 text-[9px] sm:text-[10px] font-bold text-amber-200">${slot.qty}</span>`;
          drawItemIconToCanvas(btn.querySelector('canvas'), item.icon);
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            Sound.unlock();
            if (state.activeSpatialContainer) {
              if (state.activeSpatialContainer === 'skiff_bucket' && slot.id !== 'bass' && slot.id !== 'snapper') {
                Sound.talk();
                showLootToast(slot.id, '活鱼桶仅能存放海鱼（银鳞海鲈鱼 / 铁甲红鲷鱼）');
                return;
              }
              const info = getContainerSlotsByKey(state.activeSpatialContainer);
              if (info && addItemToSlots(info.slots, slot.id, 1)) {
                slot.qty--;
                if (slot.qty <= 0) state.pocket[idx] = null;
                Sound.loot();
                renderSpatialContainerDom();
                renderBottomPocketBar();
                saveGameProgress();
              } else {
                showLootToast(slot.id, '该储物箱已满！');
              }
            } else if (item.stamina > 0 || (item.hp && item.hp > 0)) {
              const needStamina = item.stamina > 0 && state.stamina < state.maxStamina;
              const needHp = Boolean(item.hp && item.hp > 0 && state.hp < state.maxHp);
              if (!needStamina && !needHp) {
                showLootToast(item.id, (item.hp && item.hp > 0) ? '体力与生命均已满，无需消耗补给' : '体力已满，无需消耗补给');
                return;
              }
              slot.qty--;
              if (slot.qty <= 0) state.pocket[idx] = null;
              const gainedStam = item.stamina > 0 ? Math.min(state.maxStamina - state.stamina, item.stamina) : 0;
              const gainedHp = (item.hp && item.hp > 0) ? Math.min(state.maxHp - state.hp, item.hp) : 0;
              state.stamina = Math.min(state.maxStamina, state.stamina + (item.stamina || 0));
              if (item.hp && item.hp > 0) state.hp = Math.min(state.maxHp, state.hp + item.hp);
              Sound.loot();
              const parts = [];
              if (gainedStam > 0) parts.push(`+${gainedStam}体力`);
              if (item.hp && item.hp > 0 && gainedHp > 0) parts.push(`+${gainedHp}生命`);
              showLootToast(item.id, `${(item.id === 'water' || item.id === 'soup') ? '已饮用' : '已食用'} ${parts.join(' · ')}`);
              renderBottomPocketBar();
              renderTopLeftPixelHud();
              saveGameProgress();
            } else {
              showLootToast(item.id, `随身携带 x${slot.qty}`);
            }
          });
        } else {
          btn.innerHTML = `<span class="text-[9px] text-slate-600">${idx + 1}</span>`;
        }
        wrap.appendChild(btn);
      });
    }

    // ============================================================================
    // 7. HUD, DUAL-HERO SWITCHER & TIME/WEATHER RENDERING
    // ============================================================================
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const titleBgCv = document.getElementById('titleBgCanvas');
    const titleBgCtx = titleBgCv.getContext('2d');
    const hudCanvas = document.getElementById('hudPlateCanvas');
    const hudCtx = hudCanvas.getContext('2d');
    const twCanvas = document.getElementById('timeWeatherCanvas');
    const twCtx = twCanvas.getContext('2d');
    const bustCanvas = document.getElementById('bustCanvas');
    const bustCtx = bustCanvas.getContext('2d');
    const cgCanvas = document.getElementById('cgViewCanvas');
    const cgCtx = cgCanvas.getContext('2d');

    function paintToolbarIcons() {
      if (IMAGES.uiToolbar) {
        document.querySelectorAll('canvas[data-tb-icon]').forEach((cv) => {
          const idx = parseInt(cv.dataset.tbIcon, 10);
          const c = cv.getContext('2d');
          c.clearRect(0, 0, 48, 48);
          c.imageSmoothingEnabled = false;
          c.drawImage(IMAGES.uiToolbar, idx * 48, 0, 48, 48, 0, 0, 48, 48);
        });
      }
      if (IMAGES.uiPlaque) {
        const dataUrl = canvasToDataUrl(IMAGES.uiPlaque);
        document.getElementById('dialogueStrip').style.backgroundImage = `url(${dataUrl})`;
        document.getElementById('modalPlaqueCard').style.backgroundImage = `url(${dataUrl})`;
        document.getElementById('btnStartNewGame').style.backgroundImage = `url(${dataUrl})`;
      }
      // Paint dual-hero switcher mini portraits (Xiaoxi & Sanqi)
      if (IMAGES.busts) {
        const ax = document.getElementById('avaXiaoxiCv').getContext('2d');
        ax.clearRect(0, 0, 32, 32);
        ax.drawImage(IMAGES.busts, 0 * 160 + 28, 8, 104, 104, 0, 0, 32, 32);
        const as = document.getElementById('avaSanqiCv').getContext('2d');
        as.clearRect(0, 0, 32, 32);
        as.drawImage(IMAGES.busts, 2 * 160 + 28, 8, 104, 104, 0, 0, 32, 32);
      }
    }

    function canvasToDataUrl(imgObj) {
      const t = document.createElement('canvas');
      t.width = imgObj.width; t.height = imgObj.height;
      t.getContext('2d').drawImage(imgObj, 0, 0);
      return t.toDataURL('image/png');
    }

    function drawItemIconToCanvas(cv, iconIdx) {
      if (!cv) return;
      const c = cv.getContext('2d');
      c.clearRect(0, 0, 40, 40);
      c.imageSmoothingEnabled = false;
      if (IMAGES.uiItems) c.drawImage(IMAGES.uiItems, iconIdx * 40, 0, 40, 40, 0, 0, 40, 40);
    }

    let toastTimer = null;
    function showLootToast(itemId, deltaText) {
      const hasItem = Boolean(ITEMS_DB[itemId]);
      const item = ITEMS_DB[itemId] || ITEMS_DB.wrench || ITEMS_DB.water;
      if (!IMAGES.uiItems) return;
      const el = document.getElementById('lootToast');
      drawItemIconToCanvas(document.getElementById('lootToastIcon'), item.icon);
      document.getElementById('lootToastText').textContent = hasItem ? `${item.name} ${deltaText}` : deltaText;
      el.classList.remove('hidden');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.add('hidden'), 2300);
    }

    function formatClockString() {
      const mins = Math.floor(state.clockMinutes) % 1440;
      const hh = String(Math.floor(mins / 60)).padStart(2, '0');
      const mm = String(mins % 60).padStart(2, '0');
      return `${hh}:${mm}`;
    }

    // Point 4: Swap Active RPG Control between Xiaoxi & Sanqi on the Starter Boat!
    function switchStarterBoatHero(targetHeroId) {
      if (state.segment !== 'mothership') return;
      if (state.heroId === targetHeroId) return;
      closeSpatialContainer();

      const p = state.player;
      const pt = state.partner;
      const geo = getStarterBoatGeometry();

      // Swap positions & states cleanly between player and AI partner!
      const oldPx = p.x, oldPy = p.y, oldFace = p.face, oldMode = p.mode;
      p.x = pt.x;
      p.y = pt.y;
      p.face = pt.face;
      p.mode = pt.mode === 'climb' ? 'climb' : 'ground';

      pt.x = oldPx;
      pt.y = oldPy;
      pt.face = oldFace;
      pt.mode = oldMode === 'climb' ? 'climb' : 'ground';
      pt.deck = Math.abs(pt.y - geo.upperDeckY) < 28 ? 0 : 1;
      pt.targetDeck = pt.deck;
      pt.targetX = pt.x;
      pt.task = pt.deck === 0 ? '🧭 协助瞭望' : '💧 照看蒸馏炉';
      pt.wait = 1.2;

      state.heroId = targetHeroId;
      Sound.talk();
      syncDualHeroSwitcherDom();
      saveGameProgress();
      showLootToast('hero_switch', `已切换操控：${targetHeroId === 'xiaoxi' ? '小汐' : '三七'}`);
    }

    function syncDualHeroSwitcherDom() {
      const sw = document.getElementById('dualHeroSwitcher');
      if (state.titleOpen || state.segment !== 'mothership') {
        sw.classList.add('hidden');
        return;
      }
      sw.classList.remove('hidden');
      const isXiaoxi = state.heroId === 'xiaoxi';
      document.getElementById('btnSwitchXiaoxi').classList.toggle('active', isXiaoxi);
      document.getElementById('btnSwitchSanqi').classList.toggle('active', !isXiaoxi);
      document.getElementById('lblStateXiaoxi').textContent = isXiaoxi ? '操控中' : '自动值班';
      document.getElementById('lblStateXiaoxi').className = `text-[9px] mt-0.5 ${isXiaoxi ? 'text-emerald-300' : 'text-slate-400'}`;
      document.getElementById('lblStateSanqi').textContent = !isXiaoxi ? '操控中' : '自动值班';
      document.getElementById('lblStateSanqi').className = `text-[9px] mt-0.5 ${!isXiaoxi ? 'text-emerald-300' : 'text-slate-400'}`;
    }

    function renderTopLeftPixelHud() {
      const hudWrap = document.getElementById('minimalHud');
      const tbWrap = document.getElementById('topRightToolbar');
      if (state.titleOpen) {
        hudWrap.classList.add('hidden');
        tbWrap.classList.add('hidden');
        return;
      }
      hudWrap.classList.remove('hidden');
      tbWrap.classList.remove('hidden');
      syncDualHeroSwitcherDom();

      hudCtx.clearRect(0, 0, 256, 78);
      hudCtx.imageSmoothingEnabled = false;
      if (IMAGES.uiHudPlate) {
        hudCtx.drawImage(IMAGES.uiHudPlate, 0, 0, 320, 98, 0, 0, 256, 78);
      }

      // Active Controlled Character Portrait inside Porthole (even on Starter Boat RPG Mode!)
      hudCtx.save();
      hudCtx.beginPath();
      hudCtx.arc(38, 39, 22, 0, Math.PI * 2);
      hudCtx.clip();
      hudCtx.fillStyle = '#121a24';
      hudCtx.fillRect(14, 15, 48, 48);
      if (state.heroId === 'sanqi' && !state.sanqiWearingJacket && IMAGES.bustSanqiTanktop) {
        hudCtx.imageSmoothingEnabled = true;
        hudCtx.drawImage(IMAGES.bustSanqiTanktop, 20, 4, 120, 120, 15, 16, 46, 46);
        hudCtx.imageSmoothingEnabled = false;
      } else if (IMAGES.busts) {
        const bustIdx = state.heroId === 'sanqi' ? 2 : 0;
        hudCtx.imageSmoothingEnabled = true;
        hudCtx.drawImage(IMAGES.busts, bustIdx * 160 + 24, 4, 112, 112, 15, 16, 46, 46);
        hudCtx.imageSmoothingEnabled = false;
      }
      hudCtx.restore();

      const hpRatio = Math.max(0, Math.min(1, state.hp / state.maxHp));
      const stRatio = Math.max(0, Math.min(1, state.stamina / state.maxStamina));
      hudCtx.fillStyle = '#ef4444';
      hudCtx.fillRect(82, 26, Math.round(158 * hpRatio), 7);
      hudCtx.fillStyle = '#fca5a5';
      hudCtx.fillRect(82, 26, Math.round(158 * hpRatio), 2);

      const lowPulse = Math.sin(state.time * 6.5) > 0;
      if (state.segment === 'seg1_dive') {
        // Show O2 Bar in cyan during Dave-the-Diver Underwater Level!
        const oxLow = state.oxygen <= 25;
        const oxW = Math.round(117 * (state.oxygen / 100));
        hudCtx.fillStyle = oxLow ? (lowPulse ? '#ef4444' : '#f97316') : (state.oxygen < 35 ? '#f97316' : '#38bdf8');
        hudCtx.fillRect(82, 49, oxW, 6);
        const depthM = ((state.player.y - 92) * 0.082).toFixed(1);
        hudCtx.fillStyle = '#f8fafc';
        hudCtx.font = 'bold 10px "Inter", "Noto Sans SC", sans-serif';
        hudCtx.fillText(`37号(潜游)  HP ${state.hp}`, 84, 21);
        hudCtx.fillStyle = oxLow ? (lowPulse ? '#fca5a5' : '#fdba74') : '#7dd3fc';
        hudCtx.font = oxLow ? 'bold 10px "Inter", "Noto Sans SC", sans-serif' : '10px "Inter", "Noto Sans SC", sans-serif';
        hudCtx.fillText(oxLow ? `⚠ 低氧 ${Math.round(state.oxygen)}% · 快贴近巨蚌` : `O₂ ${Math.round(state.oxygen)}% · 水深 ${depthM}m`, 84, 68);
      } else {
        const stLow = state.stamina <= 20;
        hudCtx.fillStyle = stLow ? (lowPulse ? '#ef4444' : '#f97316') : (stRatio < 0.30 ? '#f97316' : '#eab308');
        hudCtx.fillRect(82, 49, Math.round(117 * stRatio), 6);

        const heroLabel = state.heroId === 'sanqi' ? (state.sanqiWearingJacket ? '三七' : '37号(灰背心)') : '小汐';
        const sb = state.starterBoat;
        hudCtx.fillStyle = '#f8fafc';
        hudCtx.font = 'bold 10px "Inter", "Noto Sans SC", sans-serif';
        if (state.segment === 'mothership') {
          hudCtx.fillText(`${heroLabel} · 双人船(${sb.hullCols}舱瓦)`, 84, 21);
          hudCtx.fillStyle = sb.targetMapX !== null ? '#7dd3fc' : (stLow ? (lowPulse ? '#fca5a5' : '#fdba74') : '#fde68a');
          hudCtx.font = stLow && sb.targetMapX === null ? 'bold 10px "Inter", "Noto Sans SC", sans-serif' : '10px "Inter", "Noto Sans SC", sans-serif';
          const sailNm = sb.targetMapX !== null ? Math.max(1, Math.round(Math.hypot(sb.targetMapX - sb.mapX, sb.targetMapY - sb.mapY) / 10)) : 0;
          hudCtx.fillText(sb.targetMapX !== null ? `🧭 航行→${sb.targetLabel} (${sailNm}海里)` : (stLow ? `⚠ 体力${Math.round(state.stamina)} · 按[1-8]补给` : `体力 ${Math.round(state.stamina)} · 🪙${state.credits}`), 84, 66);
        } else {
          const waterCnt = countItemInSlots(state.pocket, 'water');
          hudCtx.fillText(`${heroLabel}  HP ${state.hp}`, 84, 21);
          hudCtx.fillStyle = stLow ? (lowPulse ? '#fca5a5' : '#fdba74') : '#fde68a';
          hudCtx.font = stLow ? 'bold 10px "Inter", "Noto Sans SC", sans-serif' : '10px "Inter", "Noto Sans SC", sans-serif';
          hudCtx.fillText(stLow ? `⚠ 体力${Math.round(state.stamina)} · 按[1-8]饮水进食` : `体力 ${Math.round(state.stamina)}/${state.maxStamina}  💧${waterCnt} 🪙${state.credits}`, 84, 68);
        }
      }

      // Time & Weather Sub-Plaque
      twCtx.clearRect(0, 0, 146, 40);
      twCtx.fillStyle = '#181f27';
      twCtx.fillRect(2, 2, 142, 36);
      twCtx.fillStyle = '#2c3744';
      twCtx.fillRect(4, 3, 138, 2);
      twCtx.fillStyle = '#0c1015';
      twCtx.fillRect(4, 35, 138, 2);
      twCtx.fillStyle = '#d9a441';
      [[5, 5], [138, 5], [5, 32], [138, 32]].forEach(([rx, ry]) => twCtx.fillRect(rx, ry, 3, 3));

      const w = WEATHERS[state.weatherIdx];
      twCtx.fillStyle = '#fef3c7';
      twCtx.font = 'bold 11px "Inter", "Noto Sans SC", sans-serif';
      twCtx.fillText(`第 ${state.dayCount} 天 · ${formatClockString()}`, 14, 17);
      twCtx.fillStyle = '#93c5fd';
      twCtx.font = '10px "Inter", "Noto Sans SC", sans-serif';
      twCtx.fillText(`${w.icon} ${w.name}`, 14, 31);
    }

    // ============================================================================
    // 8. TITLE SCREEN, ANIMATED PIXEL CG OVERLAY & DIALOGUE ENGINE
    // ============================================================================
    const SAVE_STORAGE_KEY = 'waterworld_rpg_save_v12';
    const SEGMENT_LABELS = {
      seg1_lab: '岸上基因室',
      seg1_dive: '深潜峡谷',
      seg2_homeland: '环礁外海',
      seg3_pirate: '海盗铁甲船',
      mothership: '双人起始船'
    };

    function saveGameProgress() {
      if (state.titleOpen || state.cgPlayer.open) return;
      try {
        const payload = {
          v: 12,
          ts: Date.now(),
          segment: state.segment,
          piratePlane: state.piratePlane,
          heroId: state.heroId,
          sanqiWearingJacket: state.sanqiWearingJacket,
          hp: state.hp,
          stamina: state.stamina,
          oxygen: state.oxygen,
          credits: state.credits,
          dayCount: state.dayCount,
          clockMinutes: Math.round(state.clockMinutes),
          weatherIdx: state.weatherIdx,
          pocket: state.pocket,
          skiffCargoSlots: state.skiffCargoSlots,
          skiffFishSlots: state.skiffFishSlots,
          shipHoldSlots: state.shipHoldSlots,
          flags: state.flags,
          unlockedCgs: STORY_CGS.map((c) => Boolean(c.unlocked)),
          diveCachesUsed: DIVE_CACHES.map((d) => Boolean(d.used)),
          player: { x: Math.round(state.player.x), y: Math.round(state.player.y), face: state.player.face },
          skiff: { aboard: state.skiff.aboard, x: Math.round(state.skiff.x), localX: Math.round(state.skiff.localX), fromMothership: state.skiff.fromMothership },
          starterBoat: {
            hullCols: state.starterBoat.hullCols,
            hasPlanterBuilt: state.starterBoat.hasPlanterBuilt,
            potPlanted: state.starterBoat.potPlanted,
            potGrowth: Math.round(state.starterBoat.potGrowth),
            mapX: Math.round(state.starterBoat.mapX),
            mapY: Math.round(state.starterBoat.mapY),
            regionThemeKey: state.starterBoat.regionThemeKey,
            regionLabel: state.starterBoat.regionLabel || '',
            _nextWaterMin: state.starterBoat._nextWaterMin || 0,
            exploredPoints: state.starterBoat.exploredPoints.slice(-24),
            discoveredLandmarks: Array.isArray(state.starterBoat.discoveredLandmarks) ? state.starterBoat.discoveredLandmarks.slice(0, 12) : ['shallows', 'atoll', 'battle']
          }
        };
        window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(payload));
      } catch (_) {}
    }

    function readSavedMeta() {
      try {
        const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
        if (!raw) return null;
        const data = JSON.parse(raw);
        if (!data || !data.segment) return null;
        return data;
      } catch (_) {
        return null;
      }
    }

    function syncTitleContinueButton() {
      const btn = document.getElementById('btnContinueGame');
      const lbl = document.getElementById('lblContinueGame');
      if (!btn || !lbl) return;
      const data = readSavedMeta();
      if (!data) {
        btn.classList.add('hidden');
        return;
      }
      const segName = SEGMENT_LABELS[data.segment] || '海上航程';
      lbl.textContent = `▶ 继续航程 · ${segName}`;
      const dayBadge = btn.querySelector('span:last-child');
      if (dayBadge) dayBadge.textContent = `第${data.dayCount || 1}天`;
      btn.title = `上次停靠：${segName}`;
      btn.classList.remove('hidden');
    }

    function loadSavedGameProgress() {
      const data = readSavedMeta();
      if (!data) return false;
      const jumpKey = data.segment === 'seg2_homeland'
        ? (data.skiff && data.skiff.aboard ? 'seg2_skiff' : 'seg2_atoll')
        : (data.segment === 'seg3_pirate' && data.piratePlane === 'deck' ? 'seg3_deck' : data.segment);
      jumpToChapter(jumpKey);
      closeDialogue();

      state.heroId = data.heroId || state.heroId;
      state.sanqiWearingJacket = Boolean(data.sanqiWearingJacket);
      state.hp = Math.max(20, Math.min(state.maxHp, data.hp || 100));
      state.stamina = Math.max(10, Math.min(state.maxStamina, data.stamina || 80));
      state.oxygen = Math.max(25, Math.min(100, data.oxygen || 95));
      if (typeof data.credits === 'number') state.credits = data.credits;
      else if (typeof data.coins === 'number') state.credits = data.coins;
      state.dayCount = data.dayCount || 1;
      state.clockMinutes = typeof data.clockMinutes === 'number' ? data.clockMinutes : state.clockMinutes;
      state.weatherIdx = typeof data.weatherIdx === 'number' ? data.weatherIdx % WEATHERS.length : 0;

      if (Array.isArray(data.pocket) && data.pocket.length === state.pocket.length) state.pocket = data.pocket;
      if (Array.isArray(data.skiffCargoSlots) && data.skiffCargoSlots.length === state.skiffCargoSlots.length) state.skiffCargoSlots = data.skiffCargoSlots;
      if (Array.isArray(data.skiffFishSlots) && data.skiffFishSlots.length === state.skiffFishSlots.length) state.skiffFishSlots = data.skiffFishSlots;
      if (Array.isArray(data.shipHoldSlots) && data.shipHoldSlots.length === state.shipHoldSlots.length) state.shipHoldSlots = data.shipHoldSlots;
      if (data.flags && typeof data.flags === 'object') Object.assign(state.flags, data.flags);
      if (Array.isArray(data.unlockedCgs)) {
        data.unlockedCgs.forEach((u, idx) => { if (u && STORY_CGS[idx]) STORY_CGS[idx].unlocked = true; });
      }
      if (Array.isArray(data.diveCachesUsed)) {
        data.diveCachesUsed.forEach((u, idx) => { if (DIVE_CACHES[idx]) DIVE_CACHES[idx].used = Boolean(u); });
      }
      if (data.starterBoat && typeof data.starterBoat === 'object') {
        Object.assign(state.starterBoat, data.starterBoat);
      }
      if (data.player && typeof data.player.x === 'number') {
        state.player.x = data.player.x;
        state.player.y = data.player.y;
        state.player.face = data.player.face || 1;
      }
      if (data.skiff && state.segment === 'seg2_homeland') {
        state.skiff.aboard = Boolean(data.skiff.aboard);
        state.skiff.x = data.skiff.x || state.skiff.x;
        state.skiff.localX = data.skiff.localX || state.skiff.localX;
        state.skiff.fromMothership = Boolean(data.skiff.fromMothership);
        if (state.skiff.fromMothership) {
          populateSeaLootAndFish(state.starterBoat.regionThemeKey);
        }
      }
      if (state.segment === 'mothership') {
        const geo = getStarterBoatGeometry();
        const playerOnLower = Math.abs(state.player.y - geo.lowerFloorY) < 28;
        if (playerOnLower) {
          state.partner.y = geo.upperDeckY;
          state.partner.deck = 0;
          state.partner.targetDeck = 0;
          state.partner.x = geo.helmX - 24;
          state.partner.task = '🧭 协助瞭望';
        }
        state.partner.x = Math.max(geo.cabinX0 + 36, Math.min(geo.cabinX0 + geo.cols * 128 - 36, state.partner.x));
        state.partner.targetX = state.partner.x;
      }
      syncDualHeroSwitcherDom();
      renderBottomPocketBar();
      renderTopLeftPixelHud();
      showLootToast('continue_save', `已读取存档：第${state.dayCount}天 · ${SEGMENT_LABELS[state.segment] || ''}`);
      return true;
    }

    function clearSavedGameProgress() {
      try { window.localStorage.removeItem(SAVE_STORAGE_KEY); } catch (_) {}
      syncTitleContinueButton();
    }

    function openTitleScreen() {
      if (state._cliffJumpTimer) { clearTimeout(state._cliffJumpTimer); state._cliffJumpTimer = null; }
      closeDialogue();
      closeModal();
      closeSpatialContainer();
      state.nearPrompt = null;
      state.fishingGame.active = false;
      state.cannonAim.active = false;
      state.cannonFlight.active = false;
      state.sleepAnim.active = false;
      state.cgPlayer.open = false;
      document.getElementById('cgOverlay').classList.add('hidden');
      state.titleOpen = true;
      document.getElementById('titleScreenOverlay').classList.remove('hidden');
      document.querySelectorAll('.jump-seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.jump === 'title'));
      syncTitleContinueButton();
      renderBottomPocketBar();
      renderTopLeftPixelHud();
    }

    function startPrologueSequence() {
      state.titleOpen = false;
      document.getElementById('titleScreenOverlay').classList.add('hidden');
      closeModal(); closeDialogue(); closeSpatialContainer();
      state.cgPlayer.open = true;
      state.cgPlayer.slideIdx = 0;
      state.cgPlayer.singleMode = false;
      state.cgPlayer.phase = 'black_text';
      document.getElementById('cgOverlay').classList.remove('hidden');
      document.querySelectorAll('.jump-seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.jump === 'prologue'));
      syncCgOverlayDom();
      renderBottomPocketBar();
    }

    function openSingleCgView(cgIdx, onDoneCallback = null) {
      state.titleOpen = false;
      document.getElementById('titleScreenOverlay').classList.add('hidden');
      state.cgPlayer.open = true;
      state.cgPlayer.slideIdx = cgIdx;
      state.cgPlayer.singleMode = true;
      state.cgPlayer.onDone = onDoneCallback;
      const cg = STORY_CGS[cgIdx];
      if (typeof onDoneCallback === 'function') {
        cg.unlocked = true;
        saveGameProgress();
      }
      state.cgPlayer.phase = (!onDoneCallback || !cg.blackText) ? 'cg_image' : 'black_text';
      document.getElementById('cgOverlay').classList.remove('hidden');
      syncCgOverlayDom();
      renderBottomPocketBar();
    }

    function syncCgOverlayDom() {
      const cg = STORY_CGS[state.cgPlayer.slideIdx];
      if (!cg) return;
      if (!state.cgPlayer.singleMode || typeof state.cgPlayer.onDone === 'function') {
        cg.unlocked = true;
      }

      const blackLayer = document.getElementById('cgBlackTextLayer');
      const captionBar = document.getElementById('cgCaptionBar');
      const hdrEl = document.getElementById('cgHeaderTitle');
      if (hdrEl) {
        const progTag = !state.cgPlayer.singleMode ? ` (${state.cgPlayer.slideIdx + 1}/3)` : '';
        hdrEl.textContent = cg.title ? `《水世界》· ${cg.title}${progTag}` : `《水世界》· 淹没纪元${progTag}`;
      }

      if (state.cgPlayer.phase === 'black_text' && cg.blackText) {
        blackLayer.classList.remove('hidden');
        captionBar.classList.add('hidden');
        document.getElementById('cgBlackNarration').textContent = cg.blackText;
      } else {
        blackLayer.classList.add('hidden');
        captionBar.classList.remove('hidden');
        document.getElementById('cgSlideTitle').textContent = state.cgPlayer.singleMode
          ? (!state.cgPlayer.onDone ? `${cg.title} (${state.cgPlayer.slideIdx + 1}/${STORY_CGS.length} · ←/→切图)` : cg.title)
          : `${cg.title} (${state.cgPlayer.slideIdx + 1}/3)`;
        document.getElementById('cgSlideDesc').textContent = cg.desc;
        const isFinalPrologue = !state.cgPlayer.singleMode && state.cgPlayer.slideIdx === 2;
        document.getElementById('nextCgBtn').textContent = state.cgPlayer.singleMode
          ? (state.cgPlayer.onDone ? '继续剧情 ▶' : '返回相册')
          : (isFinalPrologue ? '进入第一幕 · 逃离实验室 ▶' : '下一幕 ▶');
      }
    }

    function advanceCgOverlay() {
      if (!state.cgPlayer.open) return;
      Sound.talk();
      const cg = STORY_CGS[state.cgPlayer.slideIdx];
      if (state.cgPlayer.phase === 'black_text' && cg && cg.blackText) {
        state.cgPlayer.phase = 'cg_image';
        if (state.cgPlayer.slideIdx === 2) Sound.alarm();
        syncCgOverlayDom();
        return;
      }
      if (state.cgPlayer.singleMode) {
        state.cgPlayer.open = false;
        document.getElementById('cgOverlay').classList.add('hidden');
        const cb = state.cgPlayer.onDone;
        state.cgPlayer.onDone = null;
        if (typeof cb === 'function') cb();
        else openModal('album');
        renderBottomPocketBar();
        return;
      }
      if (state.cgPlayer.slideIdx < 2) {
        state.cgPlayer.slideIdx++;
        state.cgPlayer.phase = 'black_text';
        syncCgOverlayDom();
      } else {
        state.cgPlayer.open = false;
        document.getElementById('cgOverlay').classList.add('hidden');
        jumpToChapter('seg1_lab');
      }
    }

    function startDialogue(lines, choices = null) {
      closeSpatialContainer();
      state.dialogue.open = true;
      state.dialogue.lines = lines;
      state.dialogue.idx = 0;
      state.dialogue.choices = choices;
      state.keys.left = state.keys.right = state.keys.up = state.keys.down = false;
      Sound.talk();
      syncDialogueDom();
      renderBottomPocketBar();
    }

    function syncDialogueDom() {
      const layer = document.getElementById('dialogueLayer');
      const bustWrap = document.getElementById('bustContainer');
      const speakerEl = document.getElementById('dlgSpeaker');
      const textEl = document.getElementById('dlgText');
      const choiceWrap = document.getElementById('choiceBoxWrap');
      const nextHint = document.getElementById('dlgNextHint');

      if (!state.dialogue.open) { layer.classList.add('hidden'); renderBottomPocketBar(); return; }
      layer.classList.remove('hidden');
      const line = state.dialogue.lines[state.dialogue.idx];
      if (!line) { closeDialogue(); return; }

      if (typeof line.bust === 'number' && line.bust >= 0 && IMAGES.busts) {
        bustWrap.classList.remove('hidden');
        bustCtx.clearRect(0, 0, 160, 160);
        bustCtx.imageSmoothingEnabled = true;
        if ((line.bust === 2 || line.bust === 3) && !state.sanqiWearingJacket && IMAGES.bustSanqiTanktop) {
          bustCtx.drawImage(IMAGES.bustSanqiTanktop, 0, 0, 160, 160, 0, 0, 160, 160);
        } else {
          bustCtx.drawImage(IMAGES.busts, line.bust * 160, 0, 160, 160, 0, 0, 160, 160);
        }
      } else {
        bustWrap.classList.add('hidden');
      }

      speakerEl.textContent = line.speaker ? `${line.speaker}：` : '';
      textEl.textContent = line.text || '';

      const isLast = state.dialogue.idx === state.dialogue.lines.length - 1;
      if (isLast && state.dialogue.choices && state.dialogue.choices.length > 0) {
        choiceWrap.innerHTML = '';
        choiceWrap.classList.remove('hidden');
        nextHint.textContent = '选择 ▴';
        state.dialogue.choices.forEach((ch, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'pixel-pill px-3.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5';
          btn.textContent = `▸ ${idx + 1}. ${ch.label}`;
          btn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            Sound.talk();
            closeDialogue();
            if (typeof ch.onPick === 'function') ch.onPick();
          });
          choiceWrap.appendChild(btn);
        });
      } else {
        choiceWrap.classList.add('hidden');
        choiceWrap.innerHTML = '';
        nextHint.textContent = isLast ? '[E] 结束' : '[E] 继续';
      }
    }

    function advanceDialogue() {
      if (!state.dialogue.open) return;
      const isLast = state.dialogue.idx === state.dialogue.lines.length - 1;
      if (isLast) {
        if (state.dialogue.choices && state.dialogue.choices.length > 0) {
          const ch0 = state.dialogue.choices[0];
          closeDialogue();
          if (ch0 && typeof ch0.onPick === 'function') ch0.onPick();
          return;
        }
        const afterFn = state.dialogue.lines[state.dialogue.idx]?.onFinish;
        closeDialogue();
        if (typeof afterFn === 'function') afterFn();
      } else {
        state.dialogue.idx++;
        Sound.talk();
        syncDialogueDom();
      }
    }

    function closeDialogue() {
      state.dialogue.open = false;
      document.getElementById('dialogueLayer').classList.add('hidden');
      renderBottomPocketBar();
    }

    // ============================================================================
    // 9. UNIFIED MODAL (Character / Storage / Fog Sea Chart / Journal / Animated 320x180 Pixel CG Album / Settings)
    // ============================================================================
    function openModal(viewName = 'character') {
      if (state.fishingGame.active || state.cannonAim.active || state.sleepAnim.active || state.player.mode === 'cliff_jump') return;
      closeSpatialContainer();
      if (viewName === 'character') {
        state.dossierCharId = (state.heroId === 'sanqi') ? 'sanqi' : 'xiaoxi';
      }
      state.modalOpen = true;
      state.modalView = viewName;
      state.keys.left = state.keys.right = state.keys.up = state.keys.down = false;
      document.getElementById('dossierModal').classList.remove('hidden');
      renderModalContent();
      renderBottomPocketBar();
    }

    function closeModal() {
      state.modalOpen = false;
      document.getElementById('dossierModal').classList.add('hidden');
      saveGameProgress();
      renderBottomPocketBar();
    }

    function renderModalContent(statusNote = '') {
      document.querySelectorAll('.modal-nav-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.modalView === state.modalView);
      });
      const wrap = document.getElementById('modalContentArea');
      wrap.innerHTML = '';

      if (state.modalView === 'character') {
        const d = CHARACTER_DOSSIERS[state.dossierCharId] || CHARACTER_DOSSIERS.xiaoxi;
        wrap.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div class="sm:col-span-5 pixel-slot rounded p-3 flex flex-col items-center">
              <div class="flex gap-1.5 mb-2">
                <button type="button" data-char-pick="xiaoxi" class="char-pick-btn whitespace-nowrap pixel-pill ${d.id==='xiaoxi'?'active':''} px-2.5 py-1 rounded text-xs">小汐</button>
                <button type="button" data-char-pick="sanqi" class="char-pick-btn whitespace-nowrap pixel-pill ${d.id==='sanqi'?'active':''} px-2.5 py-1 rounded text-xs">37号/三七</button>
                <button type="button" data-char-pick="luber" class="char-pick-btn whitespace-nowrap pixel-pill ${d.id==='luber'?'active':''} px-2.5 py-1 rounded text-xs">环礁鲁伯</button>
              </div>
              <div class="relative h-[205px] w-full flex items-end justify-center">
                <canvas id="modalFullPortraitCv" width="200" height="320" class="smooth-img h-[198px] w-auto"></canvas>
                <canvas id="modalMiniSpriteCv" width="64" height="96" class="pixel-img h-[56px] w-auto absolute bottom-0 right-2"></canvas>
              </div>
            </div>
            <div class="sm:col-span-7 flex flex-col gap-2 pr-1">
              <div>
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <h3 class="text-base font-bold text-amber-200 leading-tight">${d.name}</h3>
                    <div class="text-[11px] text-sky-300 mt-0.5">${d.subtitle}</div>
                  </div>
                  ${(state.segment === 'mothership' && (d.id === 'xiaoxi' || d.id === 'sanqi'))
                    ? (state.heroId === d.id
                      ? '<span class="shrink-0 pixel-slot px-2 py-1 rounded text-[10px] text-emerald-300 font-semibold whitespace-nowrap">● 当前操控中</span>'
                      : '<button type="button" id="btnDossierSwitchHero" class="shrink-0 pixel-pill px-2.5 py-1 rounded text-[11px] text-amber-200 font-semibold whitespace-nowrap">🔄 切换操控</button>')
                    : ''}
                </div>
                <p class="text-xs text-slate-300 leading-relaxed mt-1">${d.bio}</p>
              </div>
              <div class="grid grid-cols-2 gap-3 pixel-slot rounded p-2.5 text-xs" style="column-gap:16px;row-gap:8px;">
                ${[
                  ['体魄强度', d.stats.hp, '#34d399', ''],
                  ['水下闭气', d.stats.lung, '#38bdf8', ''],
                  ['打捞/机修', d.stats.salvage, '#fbbf24', ''],
                  ['鱼鳃改造度', d.stats.mutation, '#22d3ee', '%']
                ].map(([lbl, val, col, unit]) => `
                  <div>
                    <div class="flex items-center justify-between text-[11px] mb-1">
                      <span class="text-slate-300">${lbl}</span>
                      <b style="color:${col}">${val}${unit}</b>
                    </div>
                    <div class="w-full rounded overflow-hidden" style="height:5px;background:#0a111a;">
                      <div style="width:${Math.min(100, val)}%;height:5px;background:${col};"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${d.equips.map((eq) => `<span class="pixel-slot px-2 py-1 rounded text-[11px] text-amber-100">⚙️ ${eq}</span>`).join('')}
              </div>
              <div id="dossierVoyageFooter" class="pixel-slot rounded px-2 py-1.5 flex flex-nowrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px] whitespace-nowrap text-slate-300">
                <span>📅 第<b class="text-slate-100">${state.dayCount}</b>天</span>
                <span>🪙 <b class="text-amber-200">${state.credits}</b></span>
                <span>⚓ <b class="text-sky-300">${state.flags.seg2SalvagedCount || 0}</b></span>
                <span>🎣 <b class="text-emerald-300">${state.flags.seg2FishedCount || 0}</b></span>
                <button type="button" data-dossier-jump="chart" class="px-1.5 py-0.5 rounded bg-[#0c1520] hover:bg-[#17283b] text-amber-300 cursor-pointer transition" title="打开迷雾海图">🧭 <b>${(state.starterBoat.discoveredLandmarks || []).length}/${SEA_MAP_LANDMARKS.length}</b></button>
                <button type="button" data-dossier-jump="album" class="px-1.5 py-0.5 rounded bg-[#0c1520] hover:bg-[#17283b] text-cyan-300 cursor-pointer transition" title="打开剧情画册">📷 <b>${STORY_CGS.filter((c) => c.unlocked).length}/${STORY_CGS.length}</b></button>
              </div>
            </div>
          </div>
        `;
        const fc = document.getElementById('modalFullPortraitCv').getContext('2d');
        if (IMAGES.fullPortraits) fc.drawImage(IMAGES.fullPortraits, d.fullIndex * 200, 0, 200, 320, 0, 0, 200, 320);
        const mc = document.getElementById('modalMiniSpriteCv').getContext('2d');
        mc.imageSmoothingEnabled = false;
        if (d.id === 'xiaoxi' && IMAGES.xiaoxi) mc.drawImage(IMAGES.xiaoxi, 8 * 64, 0, 64, 96, 0, 0, 64, 96);
        else if (d.id === 'sanqi') {
          const sImg = state.sanqiWearingJacket ? IMAGES.sanqi : IMAGES.sanqiTanktop;
          if (sImg) mc.drawImage(sImg, 8 * 64, 0, 64, 96, 0, 0, 64, 96);
        } else if (IMAGES.npcs) mc.drawImage(IMAGES.npcs, 0, 0, 80, 96, -8, 0, 80, 96);

        wrap.querySelectorAll('.char-pick-btn').forEach((b) => {
          b.addEventListener('click', () => { state.dossierCharId = b.dataset.charPick; Sound.talk(); renderModalContent(); });
        });
        const swBtn = document.getElementById('btnDossierSwitchHero');
        if (swBtn) {
          swBtn.addEventListener('click', () => {
            switchStarterBoatHero(d.id);
            renderModalContent();
          });
        }
        wrap.querySelectorAll('[data-dossier-jump]').forEach((btn) => {
          btn.addEventListener('click', () => {
            Sound.talk();
            openModal(btn.dataset.dossierJump);
          });
        });
        return;
      }

      if (state.modalView === 'bag' || state.modalView === 'shop') {
        const isShop = state.modalView === 'shop';
        if (isShop) {
          const sellableIds = ATOLL_SELLABLE_IDS;
          const allTradePools = [state.pocket, state.skiffCargoSlots, state.skiffFishSlots, state.shipHoldSlots];
          const hotSellId = sellableIds[(Math.max(1, state.dayCount) - 1) % sellableIds.length];
          const hotItem = ITEMS_DB[hotSellId];
          const getSellPrice = (it) => it.id === hotSellId ? Math.round(it.price * 1.35) : it.price;
          const countAcrossAll = (id) => allTradePools.reduce((sum, arr) => sum + countItemInSlots(arr, id), 0);
          const totalSellableQty = sellableIds.reduce((acc, id) => acc + countAcrossAll(id), 0);
          const totalSellableEarn = sellableIds.reduce((acc, id) => acc + countAcrossAll(id) * getSellPrice(ITEMS_DB[id]), 0);
          const needExpandScrap = Boolean(state.flags.mothershipUnlocked) && (state.starterBoat.hullCols || 3) < 4;
          const heldScrapQty = countAcrossAll('scrap');

          wrap.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5">
              <span class="text-amber-200 font-semibold">🏪 锈锚环礁废钢杂货铺 · <span class="text-amber-300">今日紧缺高价收购：${hotItem.name} (+35%)</span></span>
              <span class="text-emerald-300 font-bold">水币：🪙 ${state.credits} ${statusNote ? '· ' + statusNote : ''}</span>
            </div>
            <div id="shopGridWrap" class="grid grid-cols-3 sm:grid-cols-4 gap-2"></div>
            <div class="flex flex-wrap items-center justify-between gap-2 pt-2.5 text-xs text-amber-200/90">
              <span id="shopInspectHint">今日行市：淡水与黑泥土稀缺，海鱼、废钢与电路可即时售出。</span>
              <div class="flex items-center gap-2">
                <button id="shopSellAllBtn" type="button" ${totalSellableQty > 0 ? '' : 'disabled'} class="pixel-pill px-2.5 py-1 rounded ${totalSellableQty > 0 ? 'text-emerald-300' : 'text-slate-500 opacity-55 cursor-not-allowed'}">${totalSellableQty > 0 ? `一键卖出 ${totalSellableQty}件 (+🪙${totalSellableEarn})${(needExpandScrap && heldScrapQty > 0) ? ` · 含${heldScrapQty}废钢` : ''}` : '无可售物资'}</button>
                <button id="shopDoneBtn" type="button" class="pixel-pill active px-3 py-1 rounded">完成交易</button>
              </div>
            </div>
          `;
          const sg = wrap.querySelector('#shopGridWrap');
          const shopHintEl = wrap.querySelector('#shopInspectHint');
          Object.values(ITEMS_DB).forEach((item) => {
            const cnt = countAcrossAll(item.id);
            const isSellable = sellableIds.includes(item.id);
            const isHot = isSellable && item.id === hotSellId;
            const effPrice = isSellable ? getSellPrice(item) : item.price;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.title = item.desc;
            btn.className = isHot ? 'pixel-slot rounded p-2 text-left flex items-center gap-2 relative ring-1 ring-amber-400/80 bg-amber-950/35' : 'pixel-slot rounded p-2 text-left flex items-center gap-2 relative';
            btn.innerHTML = `
              <canvas width="40" height="40" class="pixel-img w-8 h-8 shrink-0"></canvas>
              <div class="min-w-0 flex-1">
                <div class="text-xs font-semibold text-amber-100 truncate">${item.name}${isHot ? ' 🔥' : ''}${(item.id === 'scrap' && needExpandScrap) ? ' <span class="text-[9px] text-amber-300">[扩舱用]</span>' : ''}</div>
                <div class="text-[10px] ${isHot ? 'text-amber-300 font-bold' : (isSellable ? 'text-emerald-300' : 'text-sky-300')}">${isSellable ? `售+🪙${effPrice}` : `买-🪙${effPrice}`} · 持:${cnt}</div>
              </div>
            `;
            drawItemIconToCanvas(btn.querySelector('canvas'), item.icon);
            btn.addEventListener('mouseenter', () => {
              if (shopHintEl) shopHintEl.innerHTML = `<b class="text-amber-200">${item.name}</b>：${item.desc}`;
            });
            btn.addEventListener('click', () => {
              if (isSellable) {
                const sold = consumeItemFromSlots(state.pocket, item.id, 1)
                  || consumeItemFromSlots(state.skiffCargoSlots, item.id, 1)
                  || consumeItemFromSlots(state.skiffFishSlots, item.id, 1)
                  || consumeItemFromSlots(state.shipHoldSlots, item.id, 1);
                if (sold) {
                  state.credits += effPrice;
                  state.flags.atollTradedOnce = true;
                  Sound.loot();
                  renderBottomPocketBar();
                  renderTopLeftPixelHud();
                  saveGameProgress();
                  renderModalContent(`卖出 ${item.name} +🪙${effPrice}`);
                } else {
                  renderModalContent(`没有可出售的 ${item.name}`);
                }
              } else if (state.credits >= item.price) {
                let buyDest = '';
                if (addItemToSlots(state.pocket, item.id, 1)) {
                  buyDest = 'pocket';
                } else if (state.segment === 'seg2_homeland' && addItemToSlots(state.skiffCargoSlots, item.id, 1)) {
                  buyDest = 'skiff';
                } else if (addItemToSlots(state.shipHoldSlots, item.id, 1)) {
                  buyDest = 'hold';
                } else if (addItemToSlots(state.skiffCargoSlots, item.id, 1)) {
                  buyDest = 'skiff';
                }
                if (buyDest) {
                  state.credits -= item.price;
                  state.flags.atollTradedOnce = true;
                  Sound.loot();
                  renderBottomPocketBar();
                  renderTopLeftPixelHud();
                  saveGameProgress();
                  const destText = buyDest === 'hold' ? '（已存入主船铁柜）' : (buyDest === 'skiff' ? '（已存入小船货箱）' : '');
                  renderModalContent(`购入 ${item.name}${destText}`);
                } else {
                  renderModalContent('随身栏、小船货箱与主船铁柜均已满！');
                }
              } else {
                renderModalContent('水币不足！');
              }
            });
            sg.appendChild(btn);
          });
          wrap.querySelector('#shopSellAllBtn').addEventListener('click', () => {
            let earned = 0, soldCount = 0;
            sellableIds.forEach((id) => {
              const it = ITEMS_DB[id];
              const pEach = getSellPrice(it);
              allTradePools.forEach((arr) => {
                for (let i = 0; i < arr.length; i++) {
                  if (arr[i] && arr[i].id === id) {
                    soldCount += arr[i].qty;
                    earned += arr[i].qty * pEach;
                    arr[i] = null;
                  }
                }
              });
            });
            if (soldCount > 0) {
              state.credits += earned;
              state.flags.atollTradedOnce = true;
              Sound.critLoot();
              renderBottomPocketBar();
              renderTopLeftPixelHud();
              saveGameProgress();
              renderModalContent(`一键卖出 ${soldCount} 件物资 +🪙${earned}`);
            } else {
              renderModalContent('随身栏、小船箱桶与主船铁柜均无可售物资');
            }
          });
          wrap.querySelector('#shopDoneBtn').addEventListener('click', () => {
            closeModal();
            if (state.flags.atollTradedOnce && !state.flags.atollSleptInBed) {
              startDialogue([
                { speaker: '杂货铺阿琳', bust: 6, text: '账结清啦！去右边二层你的集装箱房间躺床上盖被子睡一觉恢复体力吧。' }
              ]);
            }
          });
          return;
        }

        const usedP = state.pocket.filter(Boolean).length;
        const usedSk = state.skiffCargoSlots.filter(Boolean).length + state.skiffFishSlots.filter(Boolean).length;
        const usedH = state.shipHoldSlots.filter(Boolean).length;
        const keepConsumables = new Set(['water', 'jerky', 'soup']);
        const pocketNonConsumableQty = state.pocket.reduce((sum, s) => sum + (s && !keepConsumables.has(s.id) ? s.qty : 0), 0);
        const skiffTotalQty = [...state.skiffCargoSlots, ...state.skiffFishSlots].reduce((sum, s) => sum + (s ? s.qty : 0), 0);
        const calcVal = (arr) => arr.reduce((sum, s) => sum + (s && ITEMS_DB[s.id] ? ITEMS_DB[s.id].price * s.qty : 0), 0);
        const totalCargoVal = calcVal(state.pocket) + calcVal(state.skiffCargoSlots) + calcVal(state.skiffFishSlots) + calcVal(state.shipHoldSlots);
        wrap.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
            <span class="text-amber-200 font-semibold">🎒 船舱储物总览</span>
            <span class="text-sky-300">${statusNote || `水币 🪙${state.credits} · 物资总估价 🪙${totalCargoVal}`}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div class="pixel-slot rounded p-2.5">
              <div class="font-bold text-amber-200 mb-1.5">① 随身栏（${usedP}/8）</div>
              <div id="ovPocket" class="grid grid-cols-4 gap-1.5"></div>
            </div>
            <div class="pixel-slot rounded p-2.5">
              <div class="font-bold text-sky-300 mb-1.5">② 小船货箱 & 鱼桶（${usedSk}/10）</div>
              <div id="ovSkiff" class="grid grid-cols-5 gap-1"></div>
            </div>
            <div class="pixel-slot rounded p-2.5">
              <div class="font-bold text-emerald-300 mb-1.5">③ 主船舱内铁柜（${usedH}/12）</div>
              <div id="ovHold" class="grid grid-cols-4 gap-1.5"></div>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px]">
            <span id="bagInspectBar" class="text-slate-300">随身栏与船舱物资互通</span>
            <div class="flex items-center gap-1.5 shrink-0">
              <button id="bagPocketToHoldBtn" type="button" ${pocketNonConsumableQty > 0 ? '' : 'disabled'} class="pixel-pill px-2.5 py-1 rounded ${pocketNonConsumableQty > 0 ? 'text-amber-200' : 'text-slate-500 opacity-55 cursor-not-allowed'} shrink-0">${pocketNonConsumableQty > 0 ? `随身杂物归舱 (${pocketNonConsumableQty})` : '随身无杂物'}</button>
              <button id="bagSkiffToHoldBtn" type="button" ${skiffTotalQty > 0 ? '' : 'disabled'} class="pixel-pill px-2.5 py-1 rounded ${skiffTotalQty > 0 ? 'text-emerald-300' : 'text-slate-500 opacity-55 cursor-not-allowed'} shrink-0">${skiffTotalQty > 0 ? `小船一键归舱 (${skiffTotalQty})` : '小船空舱'}</button>
            </div>
          </div>
        `;
        const inspectEl = wrap.querySelector('#bagInspectBar');
        const renderMiniSlots = (containerEl, arr, targetArr, label, fallbackArr = null, fallbackLabel = '') => {
          arr.forEach((s, idx) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'h-10 rounded relative flex items-center justify-center transition';
            b.style.cssText = 'background:rgba(10,17,26,0.84);box-shadow:inset 0 1px 4px rgba(0,0,0,0.85),0 1px 0 rgba(255,255,255,0.06);';
            if (s && ITEMS_DB[s.id]) {
              const it = ITEMS_DB[s.id];
              b.title = `${it.name}（基准价值 🪙${it.price}）：${it.desc}`;
              b.innerHTML = `<canvas width="40" height="40" class="pixel-img w-7 h-7"></canvas>
                             <span class="absolute bottom-0 right-1 text-[10px] font-bold text-amber-200">${s.qty}</span>`;
              drawItemIconToCanvas(b.querySelector('canvas'), it.icon);
              b.addEventListener('mouseenter', () => {
                inspectEl.innerHTML = `<b class="text-amber-200">${it.name}</b>（🪙${it.price}）：${it.desc}`;
              });
              b.addEventListener('click', () => {
                let destLabel = label;
                let ok = false;
                const isFishItem = s.id === 'bass' || s.id === 'snapper';
                if (arr === state.pocket && targetArr === state.skiffCargoSlots && isFishItem) {
                  ok = addItemToSlots(state.skiffFishSlots, s.id, 1);
                  if (ok) destLabel = '小船活鱼桶';
                }
                if (!ok) {
                  ok = addItemToSlots(targetArr, s.id, 1);
                  if (ok) destLabel = label;
                }
                if (!ok && fallbackArr) {
                  ok = addItemToSlots(fallbackArr, s.id, 1);
                  if (ok) destLabel = fallbackLabel;
                }
                if (ok) {
                  s.qty--; if (s.qty <= 0) arr[idx] = null;
                  Sound.loot();
                  renderBottomPocketBar();
                  saveGameProgress();
                  renderModalContent(`已将 ${it.name} 移至${destLabel}`);
                } else {
                  renderModalContent(`${fallbackLabel ? label + '与' + fallbackLabel : label}已满！`);
                }
              });
            }
            containerEl.appendChild(b);
          });
        };
        const isOnMother = state.segment === 'mothership';
        const activeOther = isOnMother ? state.shipHoldSlots : state.skiffCargoSlots;
        const activeOtherName = isOnMother ? '主船铁柜' : '小船货箱';
        const fallbackOther = isOnMother ? state.skiffCargoSlots : state.shipHoldSlots;
        const fallbackOtherName = isOnMother ? '小船货箱' : '主船铁柜';
        renderMiniSlots(wrap.querySelector('#ovPocket'), state.pocket, activeOther, activeOtherName, fallbackOther, fallbackOtherName);
        renderMiniSlots(wrap.querySelector('#ovSkiff'), state.skiffCargoSlots, state.pocket, '随身栏');
        renderMiniSlots(wrap.querySelector('#ovSkiff'), state.skiffFishSlots, state.pocket, '随身栏');
        renderMiniSlots(wrap.querySelector('#ovHold'), state.shipHoldSlots, state.pocket, '随身栏');
        wrap.querySelector('#bagPocketToHoldBtn').addEventListener('click', () => {
          const keepOnPerson = new Set(['water', 'jerky', 'soup']);
          let eligibleStacks = 0, movedStacks = 0, movedQty = 0;
          for (let i = 0; i < state.pocket.length; i++) {
            const s = state.pocket[i];
            if (!s || keepOnPerson.has(s.id)) continue;
            eligibleStacks++;
            if (addItemToSlots(state.shipHoldSlots, s.id, s.qty)) {
              movedQty += s.qty;
              movedStacks++;
              state.pocket[i] = null;
            }
          }
          if (movedStacks > 0) {
            Sound.critLoot();
            renderBottomPocketBar();
            saveGameProgress();
            const left = eligibleStacks - movedStacks;
            renderModalContent(left > 0
              ? `已将随身 ${movedQty} 件杂物归入主船铁柜（铁柜已满，余 ${left} 组留随身栏）`
              : `已将随身 ${movedQty} 件杂物归入主船铁柜（保留饮水食物）`);
          } else if (eligibleStacks > 0) {
            Sound.talk();
            renderModalContent('主船铁柜已满，无法归舱！请先在环礁出售或清理铁柜空位。');
          } else {
            renderModalContent('随身栏暂无可归舱杂物（已自动保留饮水与食物）');
          }
        });
        wrap.querySelector('#bagSkiffToHoldBtn').addEventListener('click', () => {
          let eligibleStacks = 0, movedStacks = 0, movedQty = 0;
          [state.skiffCargoSlots, state.skiffFishSlots].forEach((arr) => {
            for (let i = 0; i < arr.length; i++) {
              const s = arr[i];
              if (!s) continue;
              eligibleStacks++;
              if (addItemToSlots(state.shipHoldSlots, s.id, s.qty)) {
                movedQty += s.qty;
                movedStacks++;
                arr[i] = null;
              }
            }
          });
          if (movedStacks > 0) {
            Sound.critLoot();
            saveGameProgress();
            const left = eligibleStacks - movedStacks;
            renderModalContent(left > 0
              ? `已将小船 ${movedQty} 件物资归入主船铁柜（铁柜已满，余 ${left} 组留小船）`
              : `已将小船 ${movedQty} 件物资归入主船铁柜`);
          } else if (eligibleStacks > 0) {
            Sound.talk();
            renderModalContent('主船铁柜已满，无法将小船物资归舱！');
          } else {
            renderModalContent('小船货箱与鱼桶目前为空，无可转移物资');
          }
        });
        return;
      }

      if (state.modalView === 'chart') {
        const sb = state.starterBoat;
        const canSail = state.segment === 'mothership';
        const discList = Array.isArray(sb.discoveredLandmarks) ? sb.discoveredLandmarks : ['shallows', 'atoll', 'battle'];
        wrap.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5">
            <span class="text-amber-200 font-semibold">🧭 迷雾海图 · 已探明 ${discList.length}/${SEA_MAP_LANDMARKS.length}</span>
            <span id="chartCoordHint" class="text-sky-300">${statusNote || (canSail ? '选定航向即可起航' : '选定海域后登船起航')}</span>
          </div>
          <div class="relative w-full flex justify-center">
            <canvas id="seaChartInteractiveCv" width="680" height="300" class="pixel-img w-full max-w-[740px] h-auto rounded cursor-crosshair shadow-xl"></canvas>
          </div>
          <div id="chartFooterStrip" class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-100/85 mt-1.5 px-1">
            <div class="flex items-center gap-2">
              <span id="chartAnchorStatus">⚓ 当前停泊：<b class="text-amber-200">${sb.regionLabel || (REGION_THEMES[sb.regionThemeKey] && REGION_THEMES[sb.regionThemeKey].name) || '微光浅滩沉舰'}</b> · ${(sb.targetMapX !== null && sb.targetMapY !== null) ? `正驶向 <b class="text-sky-300">${sb.targetLabel}</b>（约 ${Math.max(1, Math.round(Math.hypot(sb.targetMapX - sb.mapX, sb.targetMapY - sb.mapY) / 12))} 海里）` : '锚泊待命'}</span>
              <button id="btnChartStopAnchor" type="button" class="${(sb.targetMapX !== null && sb.targetMapY !== null) ? '' : 'hidden '}pixel-pill px-2 py-0.5 rounded text-[10px] text-amber-200">⚓ 就地抛锚</button>
            </div>
            <span id="chartHoverDetail" class="text-slate-300">悬停海域标记查看情报 · 首探新海域奖水币与稀缺物资</span>
          </div>
        `;
        const mapCv = wrap.querySelector('#seaChartInteractiveCv');
        drawInteractiveSeaChart(mapCv);
        const hoverDetailEl = wrap.querySelector('#chartHoverDetail');
        mapCv.addEventListener('mousemove', (e) => {
          if (!hoverDetailEl) return;
          const r = mapCv.getBoundingClientRect();
          const mx = ((e.clientX - r.left) / r.width) * 680;
          const my = ((e.clientY - r.top) / r.height) * 300;
          let hit = null;
          for (const lm of SEA_MAP_LANDMARKS) {
            if (Math.hypot(mx - lm.x, my - lm.y) <= 38) { hit = lm; break; }
          }
          if (hit) {
            const known = discList.includes(hit.id);
            const nm = Math.max(1, Math.round(Math.hypot(hit.x - sb.mapX, hit.y - sb.mapY) / 12));
            const rwTag = hit.bonusCredits ? ` · 首航奖🪙${hit.bonusCredits}+物资` : '';
            hoverDetailEl.textContent = known
              ? `✅ ${hit.name}（约 ${nm} 海里）· ${hit.lore || '可停泊探索并放艇打捞'}`
              : `🌫 未知迷雾海域 · 约 ${nm} 海里${rwTag}`;
            hoverDetailEl.className = known ? 'text-emerald-300 font-medium' : 'text-amber-300';
          } else {
            hoverDetailEl.textContent = '悬停海域标记查看情报 · 首探新海域奖水币与稀缺物资';
            hoverDetailEl.className = 'text-slate-300';
          }
        });

        mapCv.addEventListener('click', (e) => {
          const r = mapCv.getBoundingClientRect();
          const mx = Math.round(((e.clientX - r.left) / r.width) * 680);
          const my = Math.round(((e.clientY - r.top) / r.height) * 300);
          if (!canSail) jumpToChapter('mothership');
          let nearLm = null;
          for (const lm of SEA_MAP_LANDMARKS) {
            if (Math.hypot(lm.x - mx, lm.y - my) <= 32) { nearLm = lm; break; }
          }
          sb.targetMapX = nearLm ? nearLm.x : Math.max(28, Math.min(652, mx));
          sb.targetMapY = nearLm ? nearLm.y : Math.max(24, Math.min(276, my));
          const isKnownLm = nearLm && discList.includes(nearLm.id);
          sb.targetLabel = nearLm
            ? (isKnownLm ? nearLm.name : '未探索迷雾海域')
            : `迷雾海域 (${sb.targetMapX},${sb.targetMapY})`;
          Sound.loot();
          drawInteractiveSeaChart(mapCv);
          document.getElementById('chartCoordHint').textContent = `已设定航向 → ${sb.targetLabel}`;
          const anchorEl = document.getElementById('chartAnchorStatus');
          if (anchorEl) {
            const remNm = Math.max(1, Math.round(Math.hypot(sb.targetMapX - sb.mapX, sb.targetMapY - sb.mapY) / 12));
            anchorEl.innerHTML = `⚓ 当前停泊：<b class="text-amber-200">${sb.regionLabel || (REGION_THEMES[sb.regionThemeKey] && REGION_THEMES[sb.regionThemeKey].name) || '微光浅滩沉舰'}</b> · 正驶向 <b class="text-sky-300">${sb.targetLabel}</b>（约 ${remNm} 海里）`;
          }
          const stopBtn = wrap.querySelector('#btnChartStopAnchor');
          if (stopBtn) stopBtn.classList.remove('hidden');
        });
        const stopAnchorBtn = wrap.querySelector('#btnChartStopAnchor');
        if (stopAnchorBtn) {
          stopAnchorBtn.addEventListener('click', () => {
            sb.targetMapX = null;
            sb.targetMapY = null;
            sb.targetLabel = '';
            Sound.talk();
            drawInteractiveSeaChart(mapCv);
            stopAnchorBtn.classList.add('hidden');
            const hintEl = document.getElementById('chartCoordHint');
            if (hintEl) hintEl.textContent = '已就地抛锚停泊';
            const anchorEl = document.getElementById('chartAnchorStatus');
            if (anchorEl) {
              anchorEl.innerHTML = `⚓ 当前停泊：<b class="text-amber-200">${sb.regionLabel || (REGION_THEMES[sb.regionThemeKey] && REGION_THEMES[sb.regionThemeKey].name) || '微光浅滩沉舰'}</b> · 锚泊待命`;
            }
            saveGameProgress();
          });
        }
        return;
      }

      if (state.modalView === 'journal') {
        const disc = Array.isArray(state.starterBoat.discoveredLandmarks) ? state.starterBoat.discoveredLandmarks : ['shallows', 'atoll', 'battle'];
        const podsDone = DIVE_CACHES.filter((d) => d.used).length;
        const salvagedCnt = state.flags.seg2SalvagedCount || 0;
        const fishedCnt = state.flags.seg2FishedCount || 0;
        const cgsUnlocked = STORY_CGS.filter((c) => c.unlocked).length;
        wrap.innerHTML = `
          <div class="flex flex-col gap-2 text-xs">
            <div class="pixel-slot rounded p-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-0.5">
                <span class="text-amber-300 font-bold">📌 当前行动目标</span>
                <span class="text-[11px] text-slate-400">第 ${state.dayCount} 天 · 🪙${state.credits}</span>
              </div>
              <div class="text-sm text-slate-100 font-medium">${getActiveObjectiveText()}</div>
              <div class="flex flex-wrap gap-1.5 mt-2 text-[10px]">
                <span class="px-2 py-0.5 rounded bg-[#0c131c]/90 ${podsDone >= DIVE_CACHES.length ? 'text-emerald-300 font-bold' : 'text-sky-200'}">🤿 深潜补给舱 ${podsDone}/${DIVE_CACHES.length}</span>
                <span class="px-2 py-0.5 rounded bg-[#0c131c]/90 text-sky-200">⚓ 累计打捞 ${salvagedCnt} 次</span>
                <span class="px-2 py-0.5 rounded bg-[#0c131c]/90 text-amber-200">🎣 累计海钓 ${fishedCnt} 次</span>
                <span class="px-2 py-0.5 rounded bg-[#0c131c]/90 ${disc.length >= SEA_MAP_LANDMARKS.length ? 'text-emerald-300 font-bold' : 'text-sky-200'}">🧭 迷雾海图 ${disc.length}/${SEA_MAP_LANDMARKS.length}</span>
                <span class="px-2 py-0.5 rounded bg-[#0c131c]/90 ${state.starterBoat.hullCols >= 4 ? 'text-emerald-300 font-bold' : 'text-amber-200'}">🚢 起始船舱段 ${state.starterBoat.hullCols}/4</span>
                <span class="px-2 py-0.5 rounded bg-[#0c131c]/90 text-slate-300">📷 剧情画册 ${cgsUnlocked}/${STORY_CGS.length}</span>
              </div>
            </div>
            <div class="pixel-slot rounded p-2.5">
              <div class="flex flex-wrap items-center justify-between gap-1 mb-1.5">
                <span class="text-sky-300 font-bold">🧭 六大海域探索图鉴（已破雾 ${disc.length}/${SEA_MAP_LANDMARKS.length}）</span>
                <span class="text-[11px] text-amber-200/80">迷雾海图</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                ${SEA_MAP_LANDMARKS.map((lm) => {
                  const found = disc.includes(lm.id);
                  const specialty = (ITEMS_DB[lm.rewardItem] && ITEMS_DB[lm.rewardItem].name) || lm.rewardItem;
                  return `<button type="button" data-journal-chart="1" class="text-left rounded px-2 py-1.5 bg-[#0c131c]/85 hover:bg-[#132030] border border-sky-900/40 hover:border-sky-400/50 transition cursor-pointer">
                    <div class="flex items-center justify-between gap-1">
                      <span class="font-bold text-[11px] ${found ? 'text-emerald-300' : 'text-slate-500'}">${found ? '✓ ' + lm.name : '？ 未探索迷雾海域'}</span>
                      ${found ? `<span class="text-[9px] px-1 py-0.2 rounded bg-sky-950/90 text-amber-200 shrink-0">主产：${specialty}</span>` : ''}
                    </div>
                    <div class="text-[10px] text-slate-400 leading-snug mt-0.5">${found ? lm.lore : '尚未踏足的迷雾海域。'}</div>
                  </button>`;
                }).join('')}
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div class="pixel-slot rounded p-2.5">
                <div class="text-sky-300 font-bold mb-0.5">🤿 戴夫级深潜与双梯实验室</div>
                <p class="text-slate-300 leading-relaxed">双检修梯绕开漏电液池，海崖跳水潜入深海峡谷：躲避巡逻艇探照灯，贴近海底发光巨蚌回满氧气并开启补给舱。</p>
              </div>
              <div class="pixel-slot rounded p-2.5">
                <div class="text-emerald-300 font-bold mb-0.5">⚓ 双主角切换 RPG 起始船</div>
                <p class="text-slate-300 leading-relaxed">双人工作船：小汐与三七分工协作，扩建第4舱可启用废钢合成台，尾吊小船可随时下海探索外海。</p>
              </div>
            </div>
          </div>
        `;
        wrap.querySelectorAll('[data-journal-chart]').forEach((btn) => {
          btn.onclick = () => {
            Sound.talk();
            openModal('chart');
          };
        });
        return;
      }

      if (state.modalView === 'album') {
        wrap.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-xs text-amber-200 font-semibold">📷 航海画册 · ${STORY_CGS.filter((c) => c.unlocked).length}/${STORY_CGS.length}</span>
            <button id="btnAlbumReplayPrologue" type="button" class="pixel-pill px-2.5 py-1 rounded text-[11px] font-semibold text-amber-200 hover:brightness-110 shrink-0">▶ 连播三幕序幕</button>
          </div>
          <div class="grid grid-cols-3 gap-2" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
            ${STORY_CGS.map((cg, i) => `
              <button type="button" data-cg-idx="${i}" class="album-cg-btn pixel-slot rounded p-1.5 text-left flex flex-col gap-1">
                <canvas data-live-cg="${cg.imgKey}" width="320" height="180" class="album-cv pixel-img w-full h-auto rounded"></canvas>
                <div class="text-[11px] font-bold text-amber-100 truncate">${cg.title}</div>
                <div class="text-[10px] ${cg.unlocked ? 'text-emerald-300' : 'text-sky-300'}">${cg.unlocked ? '已解锁' : '预览'}</div>
              </button>
            `).join('')}
          </div>
        `;
        const replayBtn = wrap.querySelector('#btnAlbumReplayPrologue');
        if (replayBtn) {
          replayBtn.addEventListener('click', () => {
            Sound.talk();
            startPrologueSequence();
          });
        }
        wrap.querySelectorAll('.album-cg-btn').forEach((btn, idx) => {
          const cv = btn.querySelector('.album-cv');
          renderAnimatedPixelScene(cv.getContext('2d'), 320, 180, STORY_CGS[idx].imgKey, state.time);
          btn.addEventListener('click', () => {
            closeModal();
            openSingleCgView(idx, null);
          });
        });
        return;
      }

      if (state.modalView === 'settings') {
        const savedMeta = readSavedMeta();
        const savedLabel = savedMeta
          ? `<span class="text-emerald-300 font-semibold">当前存档：第${savedMeta.dayCount || 1}天 · ${SEGMENT_LABELS[savedMeta.segment] || '海上航程'}</span>`
          : `<span class="text-slate-400">暂无本地存档</span>`;
        wrap.innerHTML = `
          <div class="flex flex-col gap-3 text-xs">
            <div class="pixel-slot rounded p-3 flex items-center justify-between gap-2">
              <span>🔊 Web Audio 实时水花、气泡、脚步、海浪雨声与深潜声学音效</span>
              <button id="modalMuteToggle" type="button" class="pixel-pill px-3 py-1 rounded shrink-0">${Sound.muted ? '🔇 已静音' : '🔊 已开启'}</button>
            </div>
            <div class="pixel-slot rounded p-3 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div>💾 本地航程自动存档（船体扩建、三分离仓库、海图迷雾与CG进度）</div>
                <div id="modalSaveStatusLine" class="text-[11px] mt-0.5">${savedLabel}</div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button id="modalSaveNowBtn" type="button" class="pixel-pill px-2.5 py-1 rounded text-emerald-300">立即保存</button>
                <button id="modalResetSaveBtn" type="button" ${savedMeta ? '' : 'disabled'} class="pixel-pill px-2.5 py-1 rounded ${savedMeta ? 'text-amber-200' : 'text-slate-500 opacity-55 cursor-not-allowed'}">清除存档</button>
              </div>
            </div>
            <div class="pixel-slot rounded p-3">
              <div class="text-amber-200 font-bold mb-2">⚡ 章节直达与快速试玩（自由重温全六幕与双人起始船）</div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button type="button" data-mjump="title" class="mjump-btn pixel-pill ${state.titleOpen ? 'active font-bold' : ''} py-2 rounded">开始界面+动态像素序幕</button>
                <button type="button" data-mjump="seg1_lab" class="mjump-btn pixel-pill ${state.segment === 'seg1_lab' ? 'active font-bold' : ''} py-2 rounded">1-1A 双梯实验室+跳海弧线</button>
                <button type="button" data-mjump="seg1_dive" class="mjump-btn pixel-pill ${state.segment === 'seg1_dive' ? 'active font-bold' : ''} py-2 rounded">1-1B 深海珊瑚峡谷潜游</button>
                <button type="button" data-mjump="seg2_skiff" class="mjump-btn pixel-pill ${state.segment === 'seg2_homeland' && state.skiff.aboard ? 'active font-bold' : ''} py-2 rounded">1-2A 五层海面小船打捞</button>
                <button type="button" data-mjump="seg2_atoll" class="mjump-btn pixel-pill ${state.segment === 'seg2_homeland' && !state.skiff.aboard ? 'active font-bold' : ''} py-2 rounded">1-2B 锈锚三层环礁+交易</button>
                <button type="button" data-mjump="seg3_pirate" class="mjump-btn pixel-pill ${state.segment === 'seg3_pirate' && state.piratePlane === 'brig' ? 'active font-bold' : ''} py-2 rounded">1-4 底舱铁笼营救三七</button>
                <button type="button" data-mjump="seg3_deck" class="mjump-btn pixel-pill ${state.segment === 'seg3_pirate' && state.piratePlane !== 'brig' ? 'active font-bold' : ''} py-2 rounded">1-5 海盗炮舰甲板海战</button>
                <button type="button" data-mjump="mothership" class="mjump-btn pixel-pill ${state.segment === 'mothership' ? 'active font-bold' : ''} py-2 rounded">⚓ 双主角切换RPG起始船</button>
              </div>
            </div>
          </div>
        `;
        wrap.querySelector('#modalMuteToggle').addEventListener('click', () => {
          Sound.muted = !Sound.muted;
          try { window.localStorage.setItem(MUTE_STORAGE_KEY, Sound.muted ? '1' : '0'); } catch (_) {}
          document.getElementById('btnAudio').textContent = Sound.muted ? '🔇' : '🔊';
          renderModalContent();
        });
        wrap.querySelector('#modalSaveNowBtn').addEventListener('click', () => {
          saveGameProgress(); syncTitleContinueButton(); Sound.critLoot(); showLootToast('manual_save', '已手动保存当前航程进度');
          renderModalContent();
        });
        const resetSaveBtn = wrap.querySelector('#modalResetSaveBtn');
        let resetConfirmTimer = null;
        resetSaveBtn.addEventListener('click', () => {
          if (resetSaveBtn.dataset.confirmArmed !== '1') {
            resetSaveBtn.dataset.confirmArmed = '1';
            resetSaveBtn.textContent = '再点确认清除';
            resetSaveBtn.classList.remove('text-amber-200');
            resetSaveBtn.classList.add('text-rose-300', 'font-bold');
            Sound.talk();
            if (resetConfirmTimer) clearTimeout(resetConfirmTimer);
            resetConfirmTimer = setTimeout(() => {
              resetSaveBtn.dataset.confirmArmed = '0';
              resetSaveBtn.textContent = '清除存档';
              resetSaveBtn.classList.remove('text-rose-300', 'font-bold');
              resetSaveBtn.classList.add('text-amber-200');
            }, 3200);
            return;
          }
          if (resetConfirmTimer) clearTimeout(resetConfirmTimer);
          resetSaveBtn.dataset.confirmArmed = '0';
          resetSaveBtn.textContent = '清除存档';
          resetSaveBtn.classList.remove('text-rose-300', 'font-bold');
          resetSaveBtn.classList.add('text-amber-200');
          clearSavedGameProgress(); Sound.talk(); showLootToast('reset_save', '已清除本地存档记录'); renderModalContent();
        });
        wrap.querySelectorAll('.mjump-btn').forEach((b) => {
          b.addEventListener('click', () => { closeModal(); jumpToChapter(b.dataset.mjump); });
        });
      }
    }

    function drawInteractiveSeaChart(mapCv) {
      const c = mapCv.getContext('2d');
      const W = mapCv.width, H = mapCv.height;
      c.clearRect(0, 0, W, H);
      c.imageSmoothingEnabled = false;
      if (IMAGES.seaChartMap) c.drawImage(IMAGES.seaChartMap, 0, 0, W, H);

      const sb = state.starterBoat;
      const fogCv = document.createElement('canvas');
      fogCv.width = W; fogCv.height = H;
      const fc = fogCv.getContext('2d');
      fc.fillStyle = 'rgba(12, 19, 28, 0.80)';
      fc.fillRect(0, 0, W, H);
      fc.fillStyle = 'rgba(28, 41, 56, 0.45)';
      for (let fx = 30; fx < W; fx += 58) {
        for (let fy = 26; fy < H; fy += 48) {
          fc.beginPath(); fc.arc(fx + ((fy * 7) % 19), fy, 28, 0, Math.PI * 2); fc.fill();
        }
      }
      fc.globalCompositeOperation = 'destination-out';
      const allClear = [...sb.exploredPoints, { x: sb.mapX, y: sb.mapY, r: 78 }];
      allClear.forEach((pt) => {
        const g = fc.createRadialGradient(pt.x, pt.y, pt.r * 0.42, pt.x, pt.y, pt.r);
        g.addColorStop(0, 'rgba(0,0,0,1)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        fc.fillStyle = g;
        fc.beginPath(); fc.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); fc.fill();
      });
      c.drawImage(fogCv, 0, 0);

      const discIds = Array.isArray(sb.discoveredLandmarks) ? sb.discoveredLandmarks : ['shallows', 'atoll', 'battle'];
      SEA_MAP_LANDMARKS.forEach((lm) => {
        const isDiscovered = discIds.includes(lm.id);
        const isExplored = isDiscovered || allClear.some((pt) => Math.hypot(pt.x - lm.x, pt.y - lm.y) < pt.r * 0.82);
        if (isExplored) {
          c.fillStyle = lm.isAtoll ? '#f59e0b' : (isDiscovered ? '#10b981' : '#38bdf8');
          c.beginPath(); c.arc(lm.x, lm.y, 6, 0, Math.PI * 2); c.fill();
          c.strokeStyle = '#fef3c7'; c.lineWidth = 1.5; c.stroke();
          const labelTxt = isDiscovered ? `✓ ${lm.name}` : lm.name;
          c.font = 'bold 11px "Inter", "Noto Sans SC", sans-serif';
          const tw = Math.ceil(c.measureText(labelTxt).width) + 10;
          c.fillStyle = 'rgba(13, 19, 27, 0.88)';
          c.fillRect(lm.x - tw / 2, lm.y + 9, tw, 16);
          c.fillStyle = isDiscovered ? '#a7f3d0' : '#fef3c7'; c.textAlign = 'center';
          c.fillText(labelTxt, lm.x, lm.y + 21);
        } else {
          c.fillStyle = 'rgba(148, 163, 184, 0.45)';
          c.beginPath(); c.arc(lm.x, lm.y, 4, 0, Math.PI * 2); c.fill();
          c.fillStyle = 'rgba(148, 163, 184, 0.72)';
          c.font = 'bold 11px "Inter", "Noto Sans SC", sans-serif';
          c.textAlign = 'center';
          c.fillText('？迷雾海域', lm.x, lm.y + 18);
        }
      });

      if (sb.targetMapX !== null && sb.targetMapY !== null) {
        c.save();
        c.strokeStyle = '#fbbf24'; c.lineWidth = 2; c.setLineDash([6, 4]);
        c.beginPath(); c.moveTo(sb.mapX, sb.mapY); c.lineTo(sb.targetMapX, sb.targetMapY); c.stroke();
        c.restore();
        c.strokeStyle = '#ef4444'; c.lineWidth = 2;
        c.beginPath(); c.arc(sb.targetMapX, sb.targetMapY, 8, 0, Math.PI * 2); c.stroke();
      }

      // High-contrast golden radar halo + heading-aligned Starter Boat marker + "我船" tag
      c.strokeStyle = 'rgba(251, 191, 36, 0.80)';
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(sb.mapX, sb.mapY, 12, 0, Math.PI * 2);
      c.stroke();
      const headAng = (sb.targetMapX !== null && sb.targetMapY !== null)
        ? Math.atan2(sb.targetMapY - sb.mapY, sb.targetMapX - sb.mapX)
        : 0;
      c.save();
      c.translate(sb.mapX, sb.mapY);
      c.rotate(headAng);
      c.fillStyle = '#10b981';
      c.strokeStyle = '#f8fafc';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(10, 0);
      c.lineTo(-7, -6);
      c.lineTo(-4, 0);
      c.lineTo(-7, 6);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();
      const tagY = Math.max(14, sb.mapY - 16);
      c.fillStyle = 'rgba(13, 19, 27, 0.90)';
      c.fillRect(sb.mapX - 18, tagY - 11, 36, 14);
      c.fillStyle = '#34d399';
      c.font = 'bold 10px "Inter", "Noto Sans SC", sans-serif';
      c.textAlign = 'center';
      c.fillText('我船', sb.mapX, tagY);
    }

    function getActiveObjectiveText() {
      if (state.segment === 'seg1_lab') {
        if (!state.flags.labDoorUnlocked) return '穿过二层检修桥，拉下外墙防爆门的应急闸';
        return '冲出混凝土堡垒外墙，从海崖纵身入海';
      }
      if (state.segment === 'seg1_dive') {
        return '避开水面探照灯，借海底巨蚌气泡游向深渊裂口';
      }
      if (state.segment === 'seg2_homeland') {
        if (state.flags.pirateWarningActive) return '全速向东突围，甩开黑烟海盗舰';
        if (state.flags.drifterTalked) return '驾小船向西驶入漂流者提到的外海残骸带';
        if (state.flags.atollSleptInBed) return '去二层船壳酒馆前听听漂流者阿海的消息';
        if (state.flags.atollTradedOnce) return '回二层集装箱卧舱小憩一夜';
        if (state.skiff.aboard && (state.flags.seg2SalvagedCount < 1 || state.flags.seg2FishedCount < 1)) {
          return '在海面打捞浮物、钓起海鱼，随后向东靠泊锈锚环礁';
        }
        return '上二层找杂货铺阿琳交易渔获';
      }
      if (state.segment === 'seg3_pirate') {
        if (!state.flags.met37InBrig) return '去底舱铁笼看看被关押的少年';
        if (!state.flags.enemyPirateBurning) return '登上露天甲板装填主炮，轰瘫敌方炮舰的轮机舱';
        if (!state.flags.freedSanqiFromBrig) return '回到闭合底舱撬开铁笼，救出三七';
        return '带三七赶往船尾割断系缆，夺船逃离';
      }
      return '整备双人起始船，打开迷雾海图向未知海域起航';
    }

    // ============================================================================
    // 10. CHAPTER INITIALIZATION & TRANSITIONS
    // ============================================================================
    function populateSeaLootAndFish(regionTheme = null) {
      if (regionTheme === 'battle_oil') {
        state.floatingLoots = [
          { id: 'fl1', spriteCol: 1, itemId: 'scrap',   x: 690,  used: false, name: '战舰装甲废钢板' },
          { id: 'fl2', spriteCol: 3, itemId: 'circuit', x: 980,  used: false, name: '火控雷达电路箱' },
          { id: 'fl3', spriteCol: 4, itemId: 'shell',   x: 1260, used: false, name: '防水黄铜弹药浮箱' },
          { id: 'fl4', spriteCol: 1, itemId: 'scrap',   x: 1520, used: false, name: '铆接轮机残件' },
          { id: 'fl5', spriteCol: 4, itemId: 'filter',  x: 1760, used: false, name: '舰用铜网滤芯箱' }
        ];
        state.fishSchools = [
          { id: 'fs1', x: 840,  itemId: 'snapper', used: false },
          { id: 'fs2', x: 1410, itemId: 'snapper', used: false }
        ];
        return;
      }
      if (regionTheme === 'floating_farm') {
        state.floatingLoots = [
          { id: 'fl1', spriteCol: 0, itemId: 'seeds',  x: 680,  used: false, name: '漂浮活性菜种箱' },
          { id: 'fl2', spriteCol: 0, itemId: 'soil',   x: 990,  used: false, name: '密封黑泥土浮桶' },
          { id: 'fl3', spriteCol: 0, itemId: 'water',  x: 1320, used: false, name: '过滤雨水塑料桶' },
          { id: 'fl4', spriteCol: 1, itemId: 'scrap',  x: 1640, used: false, name: '浮耕架铆接废钢' }
        ];
        state.fishSchools = [
          { id: 'fs1', x: 840,  itemId: 'bass',    used: false },
          { id: 'fs2', x: 1480, itemId: 'snapper', used: false }
        ];
        return;
      }
      if (regionTheme === 'oil_derrick') {
        state.floatingLoots = [
          { id: 'fl1', spriteCol: 4, itemId: 'filter',  x: 680,  used: false, name: '工业铜网滤芯箱' },
          { id: 'fl2', spriteCol: 3, itemId: 'circuit', x: 980,  used: false, name: '钻井控制电路匣' },
          { id: 'fl3', spriteCol: 1, itemId: 'scrap',   x: 1310, used: false, name: '重型平台废钢板' },
          { id: 'fl4', spriteCol: 4, itemId: 'shell',   x: 1630, used: false, name: '防爆黄铜弹药筒' }
        ];
        state.fishSchools = [
          { id: 'fs1', x: 840,  itemId: 'snapper', used: false },
          { id: 'fs2', x: 1470, itemId: 'snapper', used: false }
        ];
        return;
      }
      if (regionTheme === 'sunken_abyss') {
        state.floatingLoots = [
          { id: 'fl1', spriteCol: 2, itemId: 'chart',   x: 680,  used: false, name: '深渊古航道密封筒' },
          { id: 'fl2', spriteCol: 3, itemId: 'circuit', x: 990,  used: false, name: '旧世服务器防水匣' },
          { id: 'fl3', spriteCol: 4, itemId: 'filter',  x: 1310, used: false, name: '高纯度反渗透滤芯' },
          { id: 'fl4', spriteCol: 0, itemId: 'soil',    x: 1620, used: false, name: '密封生态园黑泥土桶' }
        ];
        state.fishSchools = [
          { id: 'fs1', x: 830,  itemId: 'snapper', used: false },
          { id: 'fs2', x: 1470, itemId: 'snapper', used: false }
        ];
        return;
      }
      state.floatingLoots = [
        { id: 'fl1', spriteCol: 0, itemId: 'water',   x: regionTheme === 'shallows' ? 685 : 520, used: false, name: '蓝色塑料淡水桶' },
        { id: 'fl2', spriteCol: 1, itemId: 'scrap',   x: 890,  used: false, name: '缠网废钢齿轮' },
        { id: 'fl3', spriteCol: 2, itemId: 'chart',   x: 1240, used: false, name: '防水海图密封筒' },
        { id: 'fl4', spriteCol: 3, itemId: 'circuit', x: 1540, used: false, name: '军绿电子仪器箱' },
        { id: 'fl5', spriteCol: 4, itemId: 'filter',  x: 1790, used: false, name: '浮球合金补给箱' }
      ];
      state.fishSchools = [
        { id: 'fs1', x: 710,  itemId: 'bass',    used: false },
        { id: 'fs2', x: 1390, itemId: 'snapper', used: false }
      ];
    }

    function playTransitionCurtain(captionText, holdMs, callback) {
      const cur = document.getElementById('fadeCurtain');
      document.getElementById('curtainCaption').textContent = captionText;
      cur.style.opacity = '1';
      closeDialogue();
      closeSpatialContainer();
      state.nearPrompt = null;
      setTimeout(() => {
        if (callback) callback();
        setTimeout(() => { cur.style.opacity = '0'; }, 380);
      }, holdMs);
    }

    function jumpToChapter(key) {
      if (state._cliffJumpTimer) { clearTimeout(state._cliffJumpTimer); state._cliffJumpTimer = null; }
      const lt = document.getElementById('lootToast');
      if (lt) lt.classList.add('hidden');
      closeDialogue();
      closeModal();
      closeSpatialContainer();
      state.nearPrompt = null;
      state.fishingGame.active = false;
      state.cannonAim.active = false;
      state.cannonFlight.active = false;
      state.sleepAnim.active = false;
      state.diveParticles = [];

      if (key === 'title') { openTitleScreen(); return; }
      if (key === 'prologue') { startPrologueSequence(); return; }

      state.titleOpen = false;
      document.getElementById('titleScreenOverlay').classList.add('hidden');
      state.cgPlayer.open = false;
      document.getElementById('cgOverlay').classList.add('hidden');

      const highlightKey = key === 'seg3_deck' ? 'seg3_pirate' : key;
      document.querySelectorAll('.jump-seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.jump === highlightKey));

      if (key === 'seg1_lab' || key === 'seg1') {
        state.segment = 'seg1_lab';
        state.weatherIdx = 2;
        state.dayCount = 1;
        state.clockMinutes = 21 * 60 + 20;
        state.heroId = 'sanqi';
        state.sanqiWearingJacket = false;
        state.flags.labDoorUnlocked = false;
        state.flags.cliffCutsceneDone = false;
        state.player.mode = 'ground';
        state.player.x = 265;
        state.player.y = LAB_1F_Y;
        state.player.vx = 0; state.player.vy = 0;
        state.player.face = 1;
        state.partner.active = false;
        state.cameraX = 0; state.cameraY = 0;
        renderBottomPocketBar();
        startDialogue([
          { speaker: '实验品37号', bust: 3, text: '（电网刚断，封锁警报还在响……先得把头顶那道红色应急闸拉下来，趁他们反应过来之前冲向海崖！）' }
        ]);
        return;
      }

      if (key === 'seg1_dive') {
        state.segment = 'seg1_dive';
        state.weatherIdx = 2;
        state.heroId = 'sanqi';
        state.sanqiWearingJacket = false;
        state.oxygen = 94;
        state.player.mode = 'swim';
        state.player.x = 340;
        state.player.y = 220;
        state.player.vx = 0; state.player.vy = 0;
        state.player.face = 1;
        state.partner.active = false;
        state.cameraX = 0; state.cameraY = 0;
        renderBottomPocketBar();
        return;
      }

      if (key === 'seg2_skiff' || key === 'seg2_atoll') {
        state.segment = 'seg2_homeland';
        state.weatherIdx = 0;
        state.dayCount = 1;
        state.clockMinutes = 15 * 60 + 10;
        state.heroId = 'xiaoxi';
        state.partner.active = false;
        state.player.mode = 'ground';
        state.cameraY = 0;
        populateSeaLootAndFish();
        state.pirateChaser.active = false;
        state.flags.pirateWarningActive = false;
        state.skiff.fromMothership = false;

        if (key === 'seg2_skiff') {
          state.skiff.aboard = true;
          state.skiff.x = 640;
          state.skiff.localX = -55;
          state.skiff.steering = false;
          state.player.x = state.skiff.x + state.skiff.localX;
          state.player.y = SEA_MAIN_Y - 45;
          state.cameraX = 180;
          renderBottomPocketBar();
          startDialogue([
            { speaker: '小汐', bust: 0, text: '前面海面飘着不少残骸，先掌舵靠过去捞点废钢，顺便钓条鱼回锈锚环礁换些补给。' }
          ]);
        } else {
          state.skiff.aboard = false;
          state.skiff.steering = false;
          state.skiff.x = 1885;
          addItemToSlots(state.pocket, 'bass', 1);
          state.stamina = 36;
          state.player.x = 2230;
          state.player.y = ATOLL_T1_Y;
          state.cameraX = 2000;
          renderBottomPocketBar();
        }
        return;
      }

      if (key === 'seg3_pirate' || key === 'seg3_deck') {
        state.segment = 'seg3_pirate';
        state.weatherIdx = 1;
        state.clockMinutes = 18 * 60 + 40;
        state.heroId = 'xiaoxi';
        state.sanqiWearingJacket = true;
        state.partner.active = true;
        state.flags.carryingCannonShell = false;
        state.flags.enemyPirateBurning = false;
        state.flags.freedSanqiFromBrig = false;
        state.cameraX = 0; state.cameraY = 0;

        if (key === 'seg3_deck') {
          state.piratePlane = 'deck';
          state.flags.met37InBrig = true;
          state.flags.rivalPirateAttacked = true;
          state.player.mode = 'ground';
          state.player.x = 415;
          state.player.y = PIRATE_DECK_Y;
          state.player.face = 1;
          state.partner.plane = 'brig';
          renderBottomPocketBar();
        } else {
          state.piratePlane = 'brig';
          state.flags.met37InBrig = false;
          state.flags.rivalPirateAttacked = false;
          state.player.mode = 'ground';
          state.player.x = 310;
          state.player.y = 454;
          state.player.face = 1;
          state.partner.plane = 'brig';
          state.partner.x = 768;
          state.partner.y = 454;
          state.partner.face = -1;
          state.partner.mode = 'ground';
          renderBottomPocketBar();
          startDialogue([
            { speaker: '小汐', bust: 1, text: '被押进锈钩帮炮艇封闭的底舱了……右边铁笼栅栏里面，好像锁着一个穿破黄机修服的少年？' }
          ]);
        }
        return;
      }

      if (key === 'mothership') {
        const firstUnlock = !state.flags.mothershipUnlocked;
        state.segment = 'mothership';
        state.flags.mothershipUnlocked = true;
        state.sanqiWearingJacket = true;
        if (firstUnlock) {
          state.weatherIdx = 0;
          state.clockMinutes = 9 * 60 + 30;
        }
        state.cameraX = 0; state.cameraY = 0;
        // Point 4: Default RPG Control = Xiaoxi on Upper Deck, Partner AI = Sanqi inside Lower Cabin!
        state.heroId = 'xiaoxi';
        const geo = getStarterBoatGeometry();
        state.player.mode = 'ground';
        state.player.x = geo.helmX - 24;
        state.player.y = geo.upperDeckY;
        state.player.face = 1;
        state.player.moving = false;

        state.partner.active = true;
        state.partner.mode = 'ground';
        state.partner.deck = 1;
        state.partner.targetDeck = 1;
        state.partner.x = geo.distX + 36;
        state.partner.y = geo.lowerFloorY;
        state.partner.targetX = geo.distX + 36;
        state.partner.face = 1;
        state.partner.wait = 1.6;
        state.partner.task = '💧 照看蒸馏炉';
        renderBottomPocketBar();
        renderTopLeftPixelHud();
      }
    }

    function triggerPirateApproach() {
      state.flags.pirateWarningActive = true;
      state.pirateChaser.active = true;
      state.pirateChaser.x = state.skiff.x - 500;
      Sound.alarm();
      startDialogue([
        { speaker: '小汐', bust: 1, text: '桅顶红灯报警——是15节航速的【锈钩帮】柴油炮艇！快跑回船尾握住【船舵】往右全速逃跑！' }
      ]);
    }

    // ============================================================================
    // 11. SIMULATION UPDATE LOOP
    // ============================================================================
    let prevFootIdx = -1;
    let prevClimbIdx = -1;

    function updateSimulation(dt) {
      state.time += dt;
      if (state.screenShake > 0) state.screenShake = Math.max(0, state.screenShake - dt * 18);

      for (let i = 0; i < 85; i++) {
        const r = state.rainDrops[i];
        r.y += r.spd * dt;
        r.x -= 64 * dt;
        if (r.y > 540) { r.y = -12; r.x = Math.random() * 1020; }
        if (r.x < -20) r.x += 1000;
      }

      if (state.titleOpen) {
        renderAnimatedPixelScene(titleBgCtx, 960, 540, 'titleBg', state.time);
        return;
      }

      if (state.cgPlayer.open) {
        if (state.cgPlayer.phase === 'cg_image') {
          const cg = STORY_CGS[state.cgPlayer.slideIdx];
          if (cg) renderAnimatedPixelScene(cgCtx, 960, 540, cg.imgKey, state.time);
        }
        return;
      }

      if (state.modalOpen) {
        // Keep live 320x180 pixel animations ticking inside the CG Album grid!
        if (state.modalView === 'album') {
          document.querySelectorAll('canvas[data-live-cg]').forEach((cv) => {
            renderAnimatedPixelScene(cv.getContext('2d'), 320, 180, cv.dataset.liveCg, state.time);
          });
        }
        return;
      }

      if (!state.dialogue.open) {
        state.clockMinutes += dt * 1.4;
        if (state.clockMinutes >= 1440) { state.clockMinutes -= 1440; state.dayCount++; }
      }

      renderTopLeftPixelHud();
      updateSpatialContainerScreenPos();

      if (state.cannonFlight.active) {
        state.cannonFlight.t += dt;
        if (state.cannonFlight.t >= state.cannonFlight.dur) {
          state.cannonFlight.active = false;
          const wasCrit = Boolean(state.cannonFlight.isCrit);
          state.flags.enemyPirateBurning = true;
          state.screenShake = wasCrit ? 15 : 12;
          Sound.boom();
          state.explosions.push({ x: state.cannonFlight.endX, y: state.cannonFlight.endY, t: 0, maxT: 0.75 });
          if (wasCrit) {
            state.credits += 20;
            for (let i = 0; i < 14; i++) {
              state.cannonVfx.push({
                kind: 'spark',
                x: state.cannonFlight.endX + (Math.random() - 0.5) * 18,
                y: state.cannonFlight.endY + (Math.random() - 0.5) * 14,
                vx: (Math.random() - 0.5) * 190,
                vy: -75 - Math.random() * 110,
                t: 0, maxT: 0.55 + Math.random() * 0.35, sz: 3.5
              });
            }
            Sound.critLoot();
            showLootToast('shell', '🎯 精准直击轮机舱！战利品 +🪙20');
          }
          saveGameProgress();
          setTimeout(() => {
            const nextStepHint = state.flags.freedSanqiFromBrig
              ? '趁海盗全在救火，快冲到右侧船尾割断系缆，和三七一起夺船突围！'
              : '趁甲板上的海盗全在救火，快顺舱口铁梯下底舱救37号！';
            startDialogue([
              {
                speaker: '小汐', bust: 0,
                text: wasCrit
                  ? `完美锁定直击【蒸汽轮机舱】！敌舰炸出大片火星并爆出 🪙20 战利品——${nextStepHint}`
                  : `正中黑烟团敌舰【蒸汽轮机舱】！敌船起火冒黑烟了——${nextStepHint}`
              }
            ]);
          }, 520);
        }
      }
      if (state.cannonRecoil > 0) state.cannonRecoil = Math.max(0, state.cannonRecoil - dt * 3.8);
      state.cannonVfx = state.cannonVfx.filter((v) => {
        v.t += dt;
        v.x += v.vx * dt;
        v.y += v.vy * dt;
        if (v.kind === 'casing') v.vy += 290 * dt;
        else if (v.kind === 'spark') v.vy += 180 * dt;
        else { v.vx *= 0.94; v.vy -= 10 * dt; }
        return v.t < v.maxT;
      });
      state.skiffSplashes = state.skiffSplashes.filter((sp) => {
        sp.t += dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += 260 * dt;
        return sp.t < sp.maxT;
      });
      state.explosions.forEach((ex) => { ex.t += dt; });
      state.explosions = state.explosions.filter((ex) => ex.t < ex.maxT);

      if (state.cannonAim.active) {
        state.cannonAim.reticlePhase += dt * 2.25;
        return;
      }

      const locked = state.dialogue.open || state.sleepAnim.active;
      const dx = locked ? 0 : ((state.keys.right ? 1 : 0) - (state.keys.left ? 1 : 0));
      const dy = locked ? 0 : ((state.keys.down ? 1 : 0) - (state.keys.up ? 1 : 0));

      if (state.segment === 'seg1_lab') updateSeg1Lab(dt, dx, dy);
      else if (state.segment === 'seg1_dive') updateSeg1Dive(dt, dx, dy);
      else if (state.segment === 'seg2_homeland') updateSeg2Homeland(dt, dx, dy);
      else if (state.segment === 'seg3_pirate') updateSeg3Pirate(dt, dx, dy);
      else if (state.segment === 'mothership') updateStarterBoatRpg(dt, dx, dy);
    }

    // --- ACT 1-1A: ONSHORE CONCRETE BIO-LAB (Symmetric Left/Right Ladders + Bunker Cliff Seam + Parabolic Cliff Dive!) ---
    function updateSeg1Lab(dt, dx, dy) {
      const p = state.player;
      state.nearPrompt = null;
      if (p.actionTimer > 0) p.actionTimer = Math.max(0, p.actionTimer - dt);

      // Update splash particles during parabolic cliff jump!
      state.diveParticles.forEach((pt) => {
        pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 420 * dt; pt.alpha -= dt * 1.4;
      });
      state.diveParticles = state.diveParticles.filter((pt) => pt.alpha > 0);

      // Parabolic Cliff-Dive Jump Physics (NO instant teleport!)
      if (p.mode === 'cliff_jump') {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 540 * dt;
        state.cameraX += (Math.max(0, Math.min(1850 - 960, p.x - 420)) - state.cameraX) * Math.min(1, dt * 7);

        if (p.y >= 506 && !p._splashed) {
          p._splashed = true;
          Sound.splash();
          for (let i = 0; i < 24; i++) {
            state.diveParticles.push({
              x: p.x + (Math.random() - 0.5) * 26,
              y: 500,
              vx: (Math.random() - 0.5) * 180,
              vy: -120 - Math.random() * 170,
              r: 2 + Math.random() * 2.5,
              alpha: 1.0
            });
          }
          if (state._cliffJumpTimer) { clearTimeout(state._cliffJumpTimer); state._cliffJumpTimer = null; }
          state._cliffJumpTimer = setTimeout(() => {
            state._cliffJumpTimer = null;
            p._splashed = false;
            if (state.segment !== 'seg1_lab' || state.titleOpen) return;
            playTransitionCurtain('纵身跃入暴风夜海 · 潜入水下珊瑚峡谷 (深度 0m → 48m)', 750, () => {
              jumpToChapter('seg1_dive');
              saveGameProgress();
              startDialogue([
                { speaker: '实验品37号', bust: 3, text: '（水面两艘研究所巡逻艇正在用船底探照灯扫射海面！往深处游，靠近海底发光的巨蚌珊瑚泉就能补充氧气！）' }
              ]);
            });
          }, 340);
        }
        return;
      }

      // TWO Symmetric Ladders on 2F Catwalk: Left Ascent (x=432) & Right Descent (x=856)!
      const labLadders = [
        { x: 432, yTop: LAB_2F_Y, yBot: LAB_1F_Y },
        { x: 856, yTop: LAB_2F_Y, yBot: LAB_1F_Y }
      ];
      let activeLad = null;
      for (const ld of labLadders) {
        if (Math.abs(p.x - ld.x) <= 28) { activeLad = ld; break; }
      }

      if (p.mode === 'climb' && p._lad) {
        const ld = p._lad;
        p.moving = dy !== 0;
        if (dy !== 0) {
          p.y += dy * CLIMB_SPEED * dt;
          p.climbDist += Math.abs(dy * CLIMB_SPEED * dt);
          const ci = Math.floor(p.climbDist / CLIMB_STRIDE_PX) % 4;
          if (ci !== prevClimbIdx && ci % 2 === 0) Sound.climb();
          prevClimbIdx = ci;
        }
        p.x = ld.x;
        if (p.y <= ld.yTop) { p.y = ld.yTop; p.mode = 'ground'; p._lad = null; }
        else if (p.y >= ld.yBot) { p.y = ld.yBot; p.mode = 'ground'; p._lad = null; }
      } else {
        p.mode = 'ground';
        if (activeLad && dy !== 0) {
          if ((dy < 0 && p.y > activeLad.yTop + 2) || (dy > 0 && p.y < activeLad.yBot - 2)) {
            p.mode = 'climb'; p._lad = activeLad; p.x = activeLad.x;
          }
        }
        if (p.mode === 'ground') {
          p.moving = dx !== 0;
          if (dx !== 0) {
            p.face = dx > 0 ? 1 : -1;
            let nx = p.x + dx * WALK_SPEED * dt;
            if (Math.abs(p.y - LAB_2F_Y) < 6) {
              // Bounded cleanly by 2F guardrail (180..874) so player descends via Right Ladder x=856 (NO instant teleport drop!)
              nx = Math.max(180, Math.min(874, nx));
            } else {
              // Electrified spill at x = 515 .. 780 blocks 1F center
              if (p.x < 512 && nx >= 512) {
                nx = 511;
                state.screenShake = 4.5;
                Sound.alarm();
                startDialogue([{ speaker: '实验品37号', bust: 3, text: '地面营养液带电！走左边铁梯上二层检修桥，绕过去！' }]);
              } else if (p.x > 784 && nx <= 784) {
                nx = 785;
              }
              const rightBound = state.flags.labDoorUnlocked ? 1455 : 1030;
              if (!state.flags.labDoorUnlocked && nx >= 1028) {
                nx = 1026;
                startDialogue([{ speaker: '实验品37号', bust: 3, text: '外墙防爆门还锁着，先爬上二层拉下红色应急闸！' }]);
              }
              nx = Math.max(85, Math.min(rightBound, nx));
            }
            const dlt = Math.abs(nx - p.x);
            p.x = nx;
            p.walkDist += dlt;
            const fi = Math.floor(p.walkDist / WALK_STRIDE_PX) % 8;
            if (dlt > 0.05 && fi !== prevFootIdx && (fi === 1 || fi === 5)) Sound.step();
            prevFootIdx = fi;
          }
        }
      }

      if (!state.flags.labDoorUnlocked && Math.abs(p.y - LAB_2F_Y) < 10 && Math.abs(p.x - 660) < 56) {
        state.nearPrompt = {
          worldX: 660, worldY: LAB_2F_Y - 86, label: '[E] 应急闸',
          onTrigger: () => {
            state.flags.labDoorUnlocked = true;
            p.actionTimer = 0.45; p.actionFrame = 15;
            Sound.loot();
            saveGameProgress();
            startDialogue([{ speaker: '实验品37号', bust: 3, text: '防爆门弹开了！顺右边铁梯下去，冲出海崖！' }]);
          }
        };
      } else if (activeLad && p.mode === 'ground') {
        const onTop = Math.abs(p.y - LAB_2F_Y) < 10;
        state.nearPrompt = {
          worldX: activeLad.x, worldY: p.y - 86,
          label: onTop ? '[S / E] 顺检修梯爬下一层' : '[W / E] 爬检修梯上二层',
          onTrigger: () => {
            p.mode = 'climb';
            p._lad = activeLad;
            p.x = activeLad.x;
            p.y = onTop ? (activeLad.yTop + 8) : (activeLad.yBot - 8);
            Sound.climb();
          }
        };
      }

      // Reach Rocky Coastal Cliff Brink (x >= 1425) -> Trigger Parabolic Cliff-Dive Jump!
      if (!state.flags.cliffCutsceneDone && p.x >= 1420 && Math.abs(p.y - LAB_1F_Y) < 14) {
        state.flags.cliffCutsceneDone = true;
        Sound.alarm();
        startDialogue([
          { speaker: '岸上研究所安保长', bust: 5, text: '追上断崖了！37号就在崖边，快封死退路！' },
          {
            speaker: '实验品37号', bust: 3,
            text: '（深吸一口暴雨海风，颈侧银青鱼鳃张开——跳下去！）',
            onFinish: () => {
              p.mode = 'cliff_jump';
              p.face = 1;
              p.vx = 148;
              p.vy = -215;
              p._splashed = false;
              renderBottomPocketBar();
              Sound.climb();
            }
          }
        ]);
      }

      state.cameraX += (Math.max(0, Math.min(1820 - 960, p.x - 400)) - state.cameraX) * Math.min(1, dt * 7.5);
      state.cameraY = 0;
      document.getElementById('contextStatusHint').textContent = '1-1A 岸上混凝土基因实验室（双脚平踩+双检修梯+悬崖跳水动画）';
    }

    // --- ACT 1-1B: DEDICATED DAVE-THE-DIVER BENCHMARK UNDERWATER CANYON (2400x840) ---
    const PATROL_BOATS = [
      { baseX: 660,  amp: 65, spd: 0.9, phase: 0.2 },
      { baseX: 1290, amp: 80, spd: 1.1, phase: 2.0 },
      { baseX: 1840, amp: 70, spd: 1.0, phase: 3.8 }
    ];
    const CLAM_VENTS = [
      { x: 880,  y: 652 },
      { x: 1560, y: 682 }
    ];

    const DIVE_CACHES = [
      { id: 'dc1', x: 640,  y: 552, itemId: 'water',   name: '沉没应急淡水箱', used: false },
      { id: 'dc2', x: 1140, y: 616, itemId: 'filter',  name: '研究所净水滤芯匣', used: false },
      { id: 'dc3', x: 1590, y: 652, itemId: 'circuit', name: '密封防水电路舱', used: false },
      { id: 'dc4', x: 1975, y: 684, itemId: 'chart',   name: '深海测绘海图筒', used: false }
    ];

    function updateSeg1Dive(dt, dx, dy) {
      const p = state.player;
      state.nearPrompt = null;

      // Smooth Dave-the-Diver underwater inertia!
      const targetVx = dx * 148;
      const targetVy = dy * 126;
      p.vx += (targetVx - p.vx) * Math.min(1, dt * 8.5);
      p.vy += (targetVy - p.vy) * Math.min(1, dt * 8.5);
      p.moving = Math.hypot(p.vx, p.vy) > 14;
      if (dx !== 0) p.face = dx > 0 ? 1 : -1;

      p.x = Math.max(235, Math.min(2260, p.x + p.vx * dt));
      // Seafloor contour varies smoothly across canyon depth
      const floorLimit = p.x < 600 ? 590 : (p.x < 1350 ? 655 : 715);
      p.y = Math.max(126, Math.min(floorLimit, p.y + p.vy * dt));

      // Spawn swimming trail bubbles & Giant Clam Vent rising oxygen bubbles
      if (p.moving && Math.random() < 0.38) {
        state.diveParticles.push({
          x: p.x - p.face * 24, y: p.y + (Math.random() - 0.5) * 10,
          vx: -p.face * 12, vy: -35 - Math.random() * 25, r: 2, alpha: 0.85, isBubble: true
        });
      }
      CLAM_VENTS.forEach((v) => {
        if (Math.random() < 0.28) {
          state.diveParticles.push({
            x: v.x + (Math.random() - 0.5) * 26, y: v.y - 24,
            vx: Math.sin(state.time * 3) * 8, vy: -58 - Math.random() * 32, r: 2.5 + Math.random() * 2, alpha: 0.95, isBubble: true
          });
        }
      });
      state.diveParticles.forEach((pt) => {
        pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.alpha -= dt * 0.48;
      });
      state.diveParticles = state.diveParticles.filter((pt) => pt.alpha > 0 && pt.y > 92);

      // Update schools of reef fish (dart away when 37号 swims close!)
      state.diveFish.forEach((f) => {
        const dist = Math.hypot(f.x - p.x, f.y - p.y);
        if (dist < 95) {
          f.vx = Math.sign(f.x - p.x || 1) * 98;
        } else if (Math.abs(f.vx) > 36) {
          f.vx *= 0.96;
        }
        f.x += f.vx * dt;
        f.y = (f.baseY || f.y) + Math.sin(state.time * 2.1 + (f.phase || 0)) * 7;
        if (f.x < 290) { f.x = 290; f.vx = Math.abs(f.vx); }
        if (f.x > 2160) { f.x = 2160; f.vx = -Math.abs(f.vx); }
      });

      // Depth-scaled Oxygen drain + Giant Clam Coral Bubble Vent refill!
      const depthFactor = 1 + Math.max(0, (p.y - 120) / 600) * 0.45;
      state.oxygen = Math.max(8, state.oxygen - dt * 3.5 * depthFactor);

      for (const v of CLAM_VENTS) {
        if (Math.abs(p.x - v.x) < 58 && p.y < v.y + 20 && p.y > v.y - 180) {
          if (state.oxygen < 99 && Math.floor(state.time * 5) % 3 === 0) Sound.bubble();
          state.oxygen = Math.min(100, state.oxygen + dt * 45);
          state.nearPrompt = { worldX: v.x, worldY: v.y - 72, label: '巨蚌珊瑚气泡泉 · O₂急速回充中', onTrigger: () => {} };
        }
      }

      // v1.2.0 Sunken Bio-Lab Supply Cache Salvage along deep coral canyon shelves!
      for (const dc of DIVE_CACHES) {
        if (!dc.used && Math.hypot(p.x - dc.x, p.y - dc.y) < 48) {
          state.nearPrompt = {
            worldX: dc.x, worldY: dc.y - 44, label: `[E] 回收${dc.name}`,
            onTrigger: () => {
              dc.used = true;
              let podDest = '';
              let convertedVal = 0;
              if (addItemToSlots(state.pocket, dc.itemId, 1)) {
                podDest = 'pocket';
              } else if (addItemToSlots(state.shipHoldSlots, dc.itemId, 1)) {
                podDest = 'hold';
              } else if (addItemToSlots(state.skiffCargoSlots, dc.itemId, 1)) {
                podDest = 'skiff';
              } else {
                const itDef = ITEMS_DB[dc.itemId];
                convertedVal = Math.max(10, (itDef && itDef.price) ? itDef.price : 12);
                state.credits += convertedVal;
              }
              const allPodsDone = DIVE_CACHES.every((c) => c.used);
              if (allPodsDone) {
                state.oxygen = 100;
                state.credits += 25;
              } else {
                state.oxygen = Math.min(100, (state.oxygen || 0) + 18);
              }
              Sound.critLoot();
              renderBottomPocketBar();
              for (let bi = 0; bi < (allPodsDone ? 18 : 10); bi++) {
                state.diveParticles.push({
                  x: dc.x + (Math.random() - 0.5) * 24, y: dc.y - 8,
                  vx: (Math.random() - 0.5) * 45, vy: -45 - Math.random() * 48, r: 2.5, alpha: 1.0, isBubble: true
                });
              }
              saveGameProgress();
              const destNote = convertedVal > 0
                ? `三仓已满折币+🪙${convertedVal}`
                : (podDest === 'hold' ? '已存主船铁柜' : (podDest === 'skiff' ? '已存小艇货箱' : '深潜海底打捞'));
              if (allPodsDone) {
                showLootToast(dc.itemId, convertedVal > 0
                  ? `🏆4/4全回收！氧气全满 +🪙${25 + convertedVal} (${destNote})`
                  : `+1 · 🏆4/4全回收！氧气全满 +🪙25 (${destNote})`);
              } else {
                showLootToast(dc.itemId, convertedVal > 0
                  ? `氧气+18% (${destNote})`
                  : `+1 · 氧气+18% (${destNote})`);
              }
            }
          };
          break;
        }
      }

      if (state.diveHitCooldown > 0) state.diveHitCooldown = Math.max(0, state.diveHitCooldown - dt);
      if (state.diveAlertFlash > 0) state.diveAlertFlash = Math.max(0, state.diveAlertFlash - dt * 1.9);
      PATROL_BOATS.forEach((pb) => {
        const bx = pb.baseX + Math.sin(state.time * pb.spd + pb.phase) * pb.amp;
        const lensX = bx - 54;
        const lensY = 125;
        const angle = Math.sin(state.time * 1.45 + pb.phase) * 0.36;
        if (p.y > lensY && p.y < 605) {
          const dyBeam = p.y - lensY;
          const beamCenterAtY = lensX + Math.tan(angle) * dyBeam;
          const halfWidth = 14 + dyBeam * 0.14;
          if (Math.abs(p.x - beamCenterAtY) < halfWidth && state.diveHitCooldown <= 0) {
            state.diveHitCooldown = 0.72;
            state.diveAlertFlash = 1.0;
            state.screenShake = 5.0;
            state.hp = Math.max(35, state.hp - 8);
            Sound.alarm();
            showLootToast('dive_alert', '⚠️ 被巡逻艇探照灯扫中！生命-8 · 潜入深处躲避');
          }
        }
      });

      // Reach Deep Eastern Trench Trawl Net (x >= 2160) -> Trigger Animated Pixel CG-4!
      if (p.x >= 2160) {
        p.x = 2145;
        openSingleCgView(3, () => { jumpToChapter('seg2_skiff'); saveGameProgress(); });
      }

      state.cameraX += (Math.max(0, Math.min(2400 - 960, p.x - 420)) - state.cameraX) * Math.min(1, dt * 7);
      state.cameraY += (Math.max(0, Math.min(840 - 540, p.y - 260)) - state.cameraY) * Math.min(1, dt * 6);
      const depthM = ((p.y - 92) * 0.082).toFixed(1);
      document.getElementById('contextStatusHint').textContent = `1-1B 戴夫级深海峡谷 · 水深 ${depthM}m · O₂ ${Math.round(state.oxygen)}%`;
    }

    // --- ACT 2: 5-LAYER OCEAN + PURE 0° 3-TIER ATOLL ---
    function updateSeg2Homeland(dt, dx, dy) {
      const p = state.player;
      const sk = state.skiff;
      state.nearPrompt = null;
      if (p.actionTimer > 0) p.actionTimer = Math.max(0, p.actionTimer - dt);

      state.oceanBgShips.forEach((bs) => {
        bs.x += bs.spd * dt;
        if (bs.spd > 0 && bs.x > 2100) bs.x = -180;
        if (bs.spd < 0 && bs.x < -180) bs.x = 2050;
      });
      state.oceanSeagulls.forEach((g) => {
        g.x += g.spd * dt;
        if (g.x > 2400) g.x = -120;
      });

      if (state.sleepAnim.active) {
        state.sleepAnim.timer += dt;
        if (state.sleepAnim.timer >= 2.75 && !state.sleepAnim.fadingTriggered) {
          state.sleepAnim.fadingTriggered = true;
          const isFirstAtollNight = !state.flags.atollSleptInBed;
          const nextDayNum = state.dayCount + 1;
          const curtainMsg = isFirstAtollNight
            ? '浮筒下的潮声轻拍着集装箱铁壁，小汐拉紧粗布旧被沉沉睡去……\n\n次日清晨 · 环礁码头传来了救起落水漂流者的喧哗声'
            : `浮筒下的潮声轻拍着集装箱铁壁，一夜安眠……\n\n第 ${nextDayNum} 天清晨 · 环礁杂货铺行市、三层蒸馏器与盆栽菜种已刷新`;
          playTransitionCurtain(
            curtainMsg,
            1500,
            () => {
              state.sleepAnim.active = false;
              state.sleepAnim.fadingTriggered = false;
              state.stamina = state.maxStamina;
              state.hp = state.maxHp;
              state.dayCount++;
              state.clockMinutes = 6 * 60 + 45;
              state.weatherIdx = 0;
              state.flags.atollSleptInBed = true;
              state.flags.drifterSpawned = true;
              p.mode = 'ground';
              Sound.loot();
              renderBottomPocketBar();
              renderTopLeftPixelHud();
              saveGameProgress();
              if (isFirstAtollNight) {
                startDialogue([
                  { speaker: '小汐', bust: 0, text: '（盖着厚被子美美睡了一觉，体力全满！）右边船壳热汤酒馆前围了不少人，过去找那位刚获救的漂流者听听消息。' }
                ]);
              } else {
                const hotIt = ITEMS_DB[ATOLL_SELLABLE_IDS[(Math.max(1, state.dayCount) - 1) % ATOLL_SELLABLE_IDS.length]];
                showLootToast('atoll_morning', `🌅 第${state.dayCount}天清晨 · 体力生命全满 · 今日高价收购【${hotIt.name}】`);
              }
            }
          );
        }
        return;
      }

      if (sk.aboard) {
        p.y = SEA_MAIN_Y - 45;
        if (p.mode === 'fish') {
          p.moving = false;
          p.x = sk.x + sk.localX;
          if (state.fishingGame.active) {
            const fg = state.fishingGame;
            fg.cursor += fg.dir * fg.speed * dt;
            if (fg.cursor >= 0.96) { fg.cursor = 0.96; fg.dir = -1; }
            else if (fg.cursor <= 0.04) { fg.cursor = 0.04; fg.dir = 1; }
          }
        } else if (sk.steering) {
          closeSpatialContainer();
          p.moving = false;
          sk.localX = -132;
          if (dx !== 0) {
            p.face = dx > 0 ? 1 : -1;
            const prevX = sk.x;
            const minSkiffX = sk.fromMothership ? 645 : 250;
            sk.x = Math.max(minSkiffX, Math.min(1878, sk.x + dx * 158 * dt));
            sk.vx = (sk.x - prevX) / Math.max(0.001, dt);
          } else {
            p.face = 1;
            sk.vx = 0;
          }
          p.x = sk.x + sk.localX;

          if (!sk.fromMothership && state.flags.drifterTalked && !state.flags.pirateWarningActive && sk.x < 1040) {
            sk.steering = false;
            sk.localX = 46;
            p.x = sk.x + sk.localX;
            triggerPirateApproach();
          }

          const canDockBackToMother = sk.fromMothership && sk.x <= 685;
          state.nearPrompt = {
            worldX: p.x, worldY: p.y - 88,
            label: canDockBackToMother
              ? '[E] 登回主船'
              : (!sk.fromMothership && sk.x >= 1862 ? '[E] 靠岸' : '[E] 松舵'),
            onTrigger: () => {
              if (canDockBackToMother) {
                Sound.loot();
                jumpToChapter('mothership');
                saveGameProgress();
              } else {
                sk.steering = false;
                Sound.talk();
              }
            }
          };
        } else {
          sk.vx = 0;
          p.moving = dx !== 0;
          if (dx !== 0) {
            p.face = dx > 0 ? 1 : -1;
            const nlx = Math.max(-162, Math.min(185, sk.localX + dx * 94 * dt));
            const dlt = Math.abs(nlx - sk.localX);
            sk.localX = nlx;
            p.walkDist += dlt;
            const fi = Math.floor(p.walkDist / WALK_STRIDE_PX) % 8;
            if (dlt > 0.05 && fi !== prevFootIdx && (fi === 1 || fi === 5)) Sound.step();
            prevFootIdx = fi;

            if (!sk.fromMothership && sk.x >= 1860 && sk.localX >= 180 && !state.flags.pirateWarningActive) {
              closeSpatialContainer();
              sk.aboard = false;
              p.x = 2125;
              p.y = ATOLL_T1_Y;
              Sound.step();
              return;
            }
          }
          p.x = sk.x + sk.localX;

          const underLoot = state.floatingLoots.find((fl) => !fl.used && Math.abs(fl.x - p.x) <= 48);
          const nearFishSchool = state.fishSchools.find((fs) => !fs.used && Math.abs(fs.x - sk.x) <= 185);

          if (underLoot) {
            state.nearPrompt = {
              worldX: p.x, worldY: p.y - 88, label: `[E] 打捞 ${underLoot.name}`,
              onTrigger: () => {
                if (state.stamina < 10) {
                  startDialogue([{ speaker: '小汐', bust: 1, text: '没力气了…先吃点干粮，或者回环礁歇一觉吧。' }]);
                  return;
                }
                let salvDest = null;
                if (addItemToSlots(state.skiffCargoSlots, underLoot.itemId, 1)) salvDest = '存入小船铝货箱';
                else if (addItemToSlots(state.pocket, underLoot.itemId, 1)) salvDest = '货箱已满，装入随身栏';
                else if (addItemToSlots(state.shipHoldSlots, underLoot.itemId, 1)) salvDest = '已转存主船铁柜';
                if (!salvDest) {
                  Sound.alarm();
                  showLootToast(underLoot.itemId, '所有储物格已满，请先整理物资！');
                  return;
                }
                state.stamina -= 10;
                underLoot.used = true;
                p.actionTimer = 0.55; p.actionFrame = 14;
                Sound.splash();
                for (let si = 0; si < 12; si++) {
                  state.skiffSplashes.push({
                    x: underLoot.x + (Math.random() - 0.5) * 26,
                    y: SEA_LOWER_Y - 6,
                    vx: (Math.random() - 0.5) * 95,
                    vy: -75 - Math.random() * 75,
                    t: 0, maxT: 0.46 + Math.random() * 0.2,
                    r: 2 + Math.floor(Math.random() * 3)
                  });
                }
                state.flags.seg2SalvagedCount++;
                Sound.loot();
                renderBottomPocketBar();
                if (state.activeSpatialContainer === 'skiff_box') renderSpatialContainerDom();
                saveGameProgress();
                showLootToast(underLoot.itemId, `+1 (${salvDest})`);
              }
            };
          } else if (Math.abs(sk.localX - (-132)) <= 28) {
            state.nearPrompt = {
              worldX: sk.x - 132, worldY: p.y - 88, label: '[E] 掌舵',
              onTrigger: () => { sk.steering = true; Sound.talk(); }
            };
          } else if (Math.abs(sk.localX - 70) <= 28) {
            state.nearPrompt = {
              worldX: sk.x + 70, worldY: p.y - 88,
              label: nearFishSchool ? '[E] 甩竿' : '靠近鱼群涟漪',
              onTrigger: () => {
                if (!nearFishSchool) {
                  startDialogue([{ speaker: '小汐', bust: 0, text: '把小船停到前置鱼群涟漪旁边再抛竿吧。' }]);
                  return;
                }
                if (state.stamina < 8) {
                  startDialogue([{ speaker: '小汐', bust: 1, text: '胳膊发酸了，先喝口水垫垫肚子再甩竿。' }]);
                  return;
                }
                p.mode = 'fish';
                state.fishingGame.active = true;
                state.fishingGame.school = nearFishSchool;
                state.fishingGame.cursor = 0.12;
                state.fishingGame.dir = 1;
                state.fishingGame.speed = nearFishSchool.itemId === 'snapper' ? 1.56 : 1.32;
                renderBottomPocketBar();
                Sound.splash();
              }
            };
          } else if (Math.abs(sk.localX - (-62)) <= 26) {
            state.nearPrompt = {
              worldX: sk.x - 62, worldY: p.y - 88, label: '[E] 铝货箱',
              onTrigger: () => {
                state.activeSpatialContainer === 'skiff_box' ? closeSpatialContainer() : openSpatialContainer('skiff_box');
              }
            };
          } else if (Math.abs(sk.localX - 0) <= 24) {
            state.nearPrompt = {
              worldX: sk.x, worldY: p.y - 88, label: '[E] 活鱼桶',
              onTrigger: () => {
                state.activeSpatialContainer === 'skiff_bucket' ? closeSpatialContainer() : openSpatialContainer('skiff_bucket');
              }
            };
          } else if (sk.fromMothership && (sk.x <= 685 || sk.x >= 1780)) {
            state.nearPrompt = {
              worldX: p.x, worldY: p.y - 88, label: '[E] 回起始船',
              onTrigger: () => { Sound.loot(); jumpToChapter('mothership'); saveGameProgress(); }
            };
          } else if (!sk.fromMothership && sk.x >= 1860 && sk.localX >= 115 && !state.flags.pirateWarningActive) {
            state.nearPrompt = {
              worldX: 2105, worldY: ATOLL_T1_Y - 78, label: '[E] 登岸',
              onTrigger: () => { closeSpatialContainer(); sk.aboard = false; p.x = 2130; p.y = ATOLL_T1_Y; Sound.step(); saveGameProgress(); }
            };
          }
        }

        if (state.pirateChaser.active) {
          const ch = state.pirateChaser;
          const relSpeed = sk.steering && dx > 0 ? 115 : 185;
          ch.x += relSpeed * dt;
          if (ch.x >= sk.x - 250) {
            ch.active = false;
            state.flags.pirateWarningActive = false;
            if (sk.fromMothership) {
              const lostScrap = consumeItemFromSlots(state.skiffCargoSlots, 'scrap', 1) || consumeFromPocketOrHold('scrap', 1);
              renderBottomPocketBar();
              const activeHeroName = state.heroId === 'sanqi' ? '三七' : '小汐';
              const activeHeroBust = state.heroId === 'sanqi' ? 3 : 1;
              startDialogue([{
                speaker: activeHeroName, bust: activeHeroBust,
                text: lostScrap
                  ? '小艇航速只有7节被追上了！丢了1块废钢脱身，先回双人工作船！'
                  : '小艇航速只有7节被追上了！幸好船上没带废钢，趁浪涌脱身先回双人工作船！',
                onFinish: () => { jumpToChapter('mothership'); saveGameProgress(); }
              }]);
            } else {
              startDialogue([
                { speaker: '独眼海盗炮长', bust: 8, text: '哈哈哈，7节的小铝盆还想跑赢老子15节的双烟囱铁甲炮艇？钩索锁船，把这丫头押进底舱！' },
                {
                  speaker: '小汐', bust: 1,
                  text: '（船速差了一倍甩不掉……先冷静，看看他们底舱什么情况！）',
                  onFinish: () => playTransitionCurtain('锈钩帮铁甲炮艇收紧抓钩，将小汐押入四面封闭的钢铁底舱……', 950, () => { jumpToChapter('seg3_pirate'); saveGameProgress(); })
                }
              ]);
            }
          }
        }

        state.cameraX += (Math.max(0, Math.min(4640 - 960, sk.x - 420)) - state.cameraX) * Math.min(1, dt * 7);
        document.getElementById('contextStatusHint').textContent = sk.steering
          ? '1-2A 五层海面掌舵航行（浮物前置不遮挡）'
          : '海面小船甲板';
        return;
      }

      const ladders = [
        { x: 2810, yTop: ATOLL_T2_Y, yBot: ATOLL_T1_Y },
        { x: 3560, yTop: ATOLL_T3_Y, yBot: ATOLL_T2_Y }
      ];
      let activeLad = null;
      for (const ld of ladders) {
        if (Math.abs(p.x - ld.x) <= 26 && p.y >= ld.yTop - 6 && p.y <= ld.yBot + 6) {
          activeLad = ld; break;
        }
      }

      if (p.mode === 'climb' && p._lad) {
        const ld = p._lad;
        p.moving = dy !== 0;
        if (dy !== 0) {
          p.y += dy * CLIMB_SPEED * dt;
          p.climbDist += Math.abs(dy * CLIMB_SPEED * dt);
          const ci = Math.floor(p.climbDist / CLIMB_STRIDE_PX) % 4;
          if (ci !== prevClimbIdx && ci % 2 === 0) Sound.climb();
          prevClimbIdx = ci;
        }
        p.x = ld.x;
        if (p.y <= ld.yTop) { p.y = ld.yTop; p.mode = 'ground'; p._lad = null; }
        else if (p.y >= ld.yBot) { p.y = ld.yBot; p.mode = 'ground'; p._lad = null; }
      } else {
        p.mode = 'ground';
        if (activeLad && dy !== 0) {
          if ((dy < 0 && p.y > activeLad.yTop + 3) || (dy > 0 && p.y < activeLad.yBot - 3)) {
            p.mode = 'climb'; p._lad = activeLad; p.x = activeLad.x;
          }
        }
        if (p.mode === 'ground') {
          p.moving = dx !== 0;
          if (dx !== 0) {
            p.face = dx > 0 ? 1 : -1;
            let nx = p.x + dx * WALK_SPEED * dt;
            if (Math.abs(p.y - ATOLL_T3_Y) < 8) nx = Math.max(3500, Math.min(4140, nx));
            else if (Math.abs(p.y - ATOLL_T2_Y) < 8) nx = Math.max(2770, Math.min(4240, nx));
            else nx = Math.max(2100, Math.min(2850, nx));
            const dlt = Math.abs(nx - p.x);
            p.x = nx;
            p.walkDist += dlt;
            const fi = Math.floor(p.walkDist / WALK_STRIDE_PX) % 8;
            if (dlt > 0.05 && fi !== prevFootIdx && (fi === 1 || fi === 5)) Sound.step();
            prevFootIdx = fi;
          }
        }
      }

      const isT1 = Math.abs(p.y - ATOLL_T1_Y) < 12;
      const isT2 = Math.abs(p.y - ATOLL_T2_Y) < 12;
      const isT3 = Math.abs(p.y - ATOLL_T3_Y) < 12;

      if (isT1 && p.x <= 2165) {
        state.nearPrompt = {
          worldX: 2065, worldY: ATOLL_T1_Y - 82,
          label: state.flags.mothershipUnlocked ? '[E] 码头登船' : '[E] 登船出海',
          onTrigger: () => {
            if (state.flags.mothershipUnlocked) {
              startDialogue(
                [{ speaker: '小汐', bust: 0, text: '咱们的双人移动家园就锚泊在环礁港外，现在要回主船还是开工位小船在近海捞浮物？' }],
                [
                  { label: '返回【双人移动家园主船】', onPick: () => { Sound.loot(); jumpToChapter('mothership'); saveGameProgress(); } },
                  { label: '驾驶【工位小船】近海打捞钓鱼', onPick: () => { sk.aboard = true; sk.fromMothership = false; sk.x = 1868; sk.localX = 120; sk.steering = false; p.x = sk.x + sk.localX; Sound.step(); } }
                ]
              );
            } else {
              sk.aboard = true; sk.x = 1868; sk.localX = 120; sk.steering = false;
              p.x = sk.x + sk.localX; Sound.step();
            }
          }
        };
      } else if (isT1 && Math.abs(p.x - 2310) < 50) {
        state.nearPrompt = {
          worldX: 2310, worldY: ATOLL_T1_Y - 88, label: '[E] 老船匠鲁伯',
          onTrigger: () => {
            const unlocked = Boolean(state.flags.mothershipUnlocked);
            const cols = state.starterBoat.hullCols || 3;
            const intro = unlocked
              ? (cols >= 4
                ? '好家伙，你们把双人工作船扩满 4 舱段还架上了合成台！我这儿船坞边角料随时便宜卖你。'
                : `听说你们夺了艘模块化钢船（当前 ${cols}/4 舱段）！凑齐 6 块废钢板就能在船首扩建第 4 舱，我这儿废钢板比上面杂货铺便宜 1 水币。`)
              : '我留守在底层浮筒船坞替大伙焊船底。二层主街有杂货铺、你的集装箱卧舱和热汤酒馆，顺右边铁梯爬上去就行。';
            startDialogue(
              [{ speaker: '鲁伯', bust: 4, text: intro }],
              [
                {
                  label: '🔧 船坞现焊购入【铆接废钢板】（🪙14 · 扩舱急需）',
                  onPick: () => {
                    if (state.credits < 14) {
                      showLootToast('scrap_lack', '水币不足（船坞废钢需 🪙14）');
                      return;
                    }
                    let dest = '';
                    if (addItemToSlots(state.pocket, 'scrap', 1)) dest = 'pocket';
                    else if (addItemToSlots(state.skiffCargoSlots, 'scrap', 1)) dest = 'skiff';
                    else if (addItemToSlots(state.shipHoldSlots, 'scrap', 1)) dest = 'hold';
                    if (!dest) {
                      showLootToast('scrap_full', '随身栏、小船货箱与主船铁柜均已满！');
                      return;
                    }
                    state.credits -= 14;
                    Sound.loot();
                    renderBottomPocketBar();
                    saveGameProgress();
                    const msg = dest === 'hold' ? '+1 (船坞购入·已存主船铁柜)' : (dest === 'skiff' ? '+1 (船坞购入·已存小船货箱)' : '+1 (船坞购入·已放入随身栏)');
                    showLootToast('scrap', msg);
                  }
                },
                {
                  label: '🗣️ 请教环礁与改装门道',
                  onPick: () => startDialogue([
                    { speaker: '鲁伯', bust: 4, text: '底层西码头可出海打捞，二层找阿琳卖货、去热汤酒馆打听外海传闻，三层露台每天能白领一壶太阳能蒸馏淡水！' }
                  ])
                }
              ]
            );
          }
        };
      } else if (isT1 && Math.abs(p.x - 2520) < 52) {
        state.nearPrompt = {
          worldX: 2520, worldY: ATOLL_T1_Y - 88, label: '[E] 晒鱼台',
          onTrigger: () => {
            const hasBass = countItemInSlots(state.pocket, 'bass') + countItemInSlots(state.skiffFishSlots, 'bass') + countItemInSlots(state.shipHoldSlots, 'bass') > 0;
            if (!hasBass) {
              startDialogue([{ speaker: '小汐', bust: 0, text: '手头没有海鲈鱼，去海面钓一条回来就能晒咸鱼干。' }]);
              return;
            }
            const usedSrc = consumeItemFromSlots(state.pocket, 'bass', 1)
              ? 'pocket'
              : (consumeItemFromSlots(state.skiffFishSlots, 'bass', 1)
                ? 'bucket'
                : (consumeItemFromSlots(state.shipHoldSlots, 'bass', 1) ? 'hold' : null));
            if (usedSrc) {
              const dest = addItemToPocketOrHold('jerky', 1);
              if (!dest) {
                if (usedSrc === 'pocket') addItemToSlots(state.pocket, 'bass', 1);
                else if (usedSrc === 'bucket') addItemToSlots(state.skiffFishSlots, 'bass', 1);
                else addItemToSlots(state.shipHoldSlots, 'bass', 1);
                showLootToast('jerky', '随身栏与主船铁柜均已满，先腾一格吧');
                return;
              }
              Sound.loot();
              renderBottomPocketBar();
              saveGameProgress();
              showLootToast('jerky', dest === 'hold' ? '+1 (随身栏满，已转存主船铁柜)' : '+1 (已放入下方随身栏)');
            }
          }
        };
      } else if (isT1 && Math.abs(p.x - 2700) < 48) {
        state.nearPrompt = {
          worldX: 2700, worldY: ATOLL_T1_Y - 88, label: '[E] 悬赏布告',
          onTrigger: () => {
            const sellIds = ATOLL_SELLABLE_IDS;
            const hotIt = ITEMS_DB[sellIds[(Math.max(1, state.dayCount) - 1) % sellIds.length]];
            const foundCnt = Array.isArray(state.starterBoat.discoveredLandmarks) ? state.starterBoat.discoveredLandmarks.length : 3;
            startDialogue([
              { speaker: '', bust: -1, text: `【锈锚环礁布告 · 第${state.dayCount}天】二层杂货铺今日紧缺高价收购：【${hotIt.name}】(+35%，单价🪙${Math.round(hotIt.price * 1.35)})；三层露台设有公共太阳能蒸馏器；当前海图已探明 ${foundCnt}/${SEA_MAP_LANDMARKS.length} 处海域。` }
            ]);
          }
        };
      } else if (isT2 && Math.abs(p.x - 2975) < 68) {
        state.nearPrompt = {
          worldX: 2975, worldY: ATOLL_T2_Y - 88, label: '[E] 杂货铺阿琳',
          onTrigger: () => { Sound.talk(); openModal('shop'); }
        };
      } else if (isT2 && Math.abs(p.x - 3355) < 66) {
        state.nearPrompt = {
          worldX: 3355, worldY: ATOLL_T2_Y - 88, label: '[E] 小憩',
          onTrigger: () => {
            p.x = 3378;
            p.moving = false;
            state.sleepAnim.active = true;
            state.sleepAnim.timer = 0;
            state.sleepAnim.fadingTriggered = false;
            renderBottomPocketBar();
            Sound.talk();
          }
        };
      } else if (isT2 && state.flags.drifterSpawned && Math.abs(p.x - 3675) < 56) {
        state.nearPrompt = {
          worldX: 3675, worldY: ATOLL_T2_Y - 88, label: '[E] 漂流者阿海',
          onTrigger: () => {
            if (state.flags.drifterTalked) {
              startDialogue([
                { speaker: '漂流者阿海', bust: 7, text: '西外海那片海战漂浮物群还没散呢！下底层西码头开小船出去就能捞，不过小心海盗巡逻艇！' }
              ]);
              return;
            }
            state.flags.drifterTalked = true;
            saveGameProgress();
            openSingleCgView(4, () => {
              startDialogue([
                { speaker: '漂流者阿海', bust: 7, text: '多亏环礁这碗热鱼汤把我救活了！我漂过来那片西外海刚有两艘武装船干了一架，海面到处漂着无主的物资箱！' },
                { speaker: '小汐', bust: 0, text: '海战遗留的浮物群？！我现在就下底层西码头开小船出去捞一趟！' }
              ]);
            });
          }
        };
      } else if (isT2 && Math.abs(p.x - 3840) < 68) {
        state.nearPrompt = {
          worldX: 3840, worldY: ATOLL_T2_Y - 88, label: '[E] 船壳酒馆',
          onTrigger: () => {
            const sellIds = ATOLL_SELLABLE_IDS;
            const hotIt = ITEMS_DB[sellIds[(Math.max(1, state.dayCount) - 1) % sellIds.length]];
            const discovered = Array.isArray(state.starterBoat.discoveredLandmarks) ? state.starterBoat.discoveredLandmarks : ['shallows', 'atoll', 'battle'];
            const nextUndiscovered = SEA_MAP_LANDMARKS.find((lm) => !discovered.includes(lm.id));
            startDialogue(
              [{ speaker: '小汐', bust: 0, text: `正面剖开的旧钢船肚子里炉火正旺，整个锈锚环礁数这儿鱼汤最香。（当前水币 🪙${state.credits} · 体力 ${Math.round(state.stamina)}/100）` }],
              [
                {
                  label: '🍲 堂食热鱼汤（🪙16 · 体力+45 并回满生命）',
                  onPick: () => {
                    if (state.stamina >= 99 && state.hp >= 99) {
                      showLootToast('soup', '体力与生命已是满状态，省下水币吧！');
                      return;
                    }
                    if (state.credits < 16) {
                      showLootToast('soup', '水币不足（需 🪙16）');
                      return;
                    }
                    state.credits -= 16;
                    state.stamina = Math.min(100, state.stamina + 45);
                    state.hp = 100;
                    Sound.critLoot();
                    saveGameProgress();
                    showLootToast('soup', '喝下热鱼汤！体力+45 · 生命全满');
                  }
                },
                {
                  label: '🥡 打包【热气海鲜蔬菜汤】（🪙22 · 带上船随时喝）',
                  onPick: () => {
                    if (state.credits < 22) {
                      showLootToast('soup', '水币不足（需 🪙22）');
                      return;
                    }
                    const dest = addItemToPocketOrHold('soup', 1);
                    if (!dest) {
                      showLootToast('soup', '随身栏与主船铁柜均已满！');
                      return;
                    }
                    state.credits -= 22;
                    Sound.loot();
                    renderBottomPocketBar();
                    saveGameProgress();
                    showLootToast('soup', dest === 'hold' ? '+1 (打包热汤·已存主船铁柜)' : '+1 (打包热汤·已放入随身栏)');
                  }
                },
                {
                  label: '🗣️ 打听今日行市与未探明海域传闻',
                  onPick: () => {
                    const rumor = nextUndiscovered
                      ? `听说老水手们在海图外围提过【${nextUndiscovered.name}】——${nextUndiscovered.lore} 等有了双人起始船打开迷雾海图就能去破雾首航！`
                      : '六大海域的迷雾全都被你们俩破开了，现在整座酒馆都在传你们双人工作船的名号！';
                    startDialogue([
                      { speaker: '酒馆老板娘', bust: 6, text: `今天杂货铺阿琳正高价收【${hotIt.name}】（+35%，🪙${Math.round(hotIt.price * 1.35)}/件）！${rumor}` }
                    ]);
                  }
                }
              ]
            );
          }
        };
      } else if (isT3 && Math.abs(p.x - 3720) < 58) {
        const claimedToday = state.flags.lastAtollWaterDay === state.dayCount;
        state.nearPrompt = {
          worldX: 3720, worldY: ATOLL_T3_Y - 78,
          label: claimedToday ? '蒸馏器（明日再凝）' : '[E] 太阳能蒸馏器',
          onTrigger: () => {
            if (claimedToday) {
              startDialogue([{ speaker: '小汐', bust: 0, text: '今天的公共冷凝淡水已经领过啦，睡一觉到明天或者回主船炉灶蒸馏吧。' }]);
              return;
            }
            let dest = addItemToPocketOrHold('water', 1);
            if (!dest && addItemToSlots(state.skiffCargoSlots, 'water', 1)) dest = 'skiff';
            if (dest) {
              state.flags.lastAtollWaterDay = state.dayCount;
              Sound.loot(); renderBottomPocketBar(); saveGameProgress();
              const msg = dest === 'pocket' ? '+1 (今日配额装入随身栏)' : (dest === 'hold' ? '+1 (随身已满，已存入主船铁柜)' : '+1 (已存入小船货箱)');
              showLootToast('water', msg);
            } else {
              showLootToast('water', '随身栏、小船货箱与主船铁柜均已满，请先腾出空位！');
            }
          }
        };
      } else if (isT3 && Math.abs(p.x - 3990) < 58) {
        const seedClaimedToday = state.flags.lastAtollSeedDay === state.dayCount;
        state.nearPrompt = {
          worldX: 3990, worldY: ATOLL_T3_Y - 78,
          label: seedClaimedToday ? '盆栽架（明日再长）' : '[E] 泥土盆栽架',
          onTrigger: () => {
            if (seedClaimedToday) {
              startDialogue([
                { speaker: '小汐', bust: 0, text: '高处日照足、远离咸浪，四盆青菜长得真精神。今天的成熟菜种已经收过啦，明天再来采种吧！' }
              ]);
              return;
            }
            let dest = addItemToPocketOrHold('seeds', 1);
            if (!dest && addItemToSlots(state.skiffCargoSlots, 'seeds', 1)) dest = 'skiff';
            if (dest) {
              state.flags.lastAtollSeedDay = state.dayCount;
              Sound.loot(); renderBottomPocketBar(); saveGameProgress();
              const msg = dest === 'pocket' ? '+1 (今日活性菜种装入随身栏)' : (dest === 'hold' ? '+1 (随身已满，已存入主船铁柜)' : '+1 (已存入小船货箱)');
              showLootToast('seeds', msg);
            } else {
              showLootToast('seeds', '随身栏与主船铁柜均已满，请先腾出空位！');
            }
          }
        };
      } else if (activeLad && p.mode === 'ground') {
        const canUp = p.y > activeLad.yTop + 10;
        const canDn = p.y < activeLad.yBot - 10;
        state.nearPrompt = {
          worldX: activeLad.x, worldY: p.y - 86,
          label: canUp && canDn ? '[W/S] 爬梯' : (canUp ? '[W] 上梯' : '[S] 下梯'),
          onTrigger: () => {
            p.mode = 'climb';
            p._lad = activeLad;
            p.x = activeLad.x;
            p.y = canUp ? (activeLad.yBot - 8) : (activeLad.yTop + 8);
            Sound.climb();
          }
        };
      }

      state.cameraX += (Math.max(0, Math.min(4640 - 960, p.x - 440)) - state.cameraX) * Math.min(1, dt * 7.5);
      document.getElementById('contextStatusHint').textContent = '1-2B 纯0°零侧面三层立体环礁';
    }

    // --- ACT 3: CLOSED PIRIG BRIG <-> 100% TILE-ASSEMBLED PIRATE OPEN GUN DECK (Point 2 Fixed!) ---
    function updateSeg3Pirate(dt, dx, dy) {
      const p = state.player;
      state.nearPrompt = null;
      if (p.actionTimer > 0) p.actionTimer = Math.max(0, p.actionTimer - dt);

      if (state.piratePlane === 'deck') {
        state.pirateDeckCrew.forEach((pc) => {
          if (pc.spd > 0) {
            pc.x += pc.dir * pc.spd * dt;
            if (pc.x <= pc.minX) { pc.x = pc.minX; pc.dir = 1; }
            if (pc.x >= pc.maxX) { pc.x = pc.maxX; pc.dir = -1; }
          }
        });
        if (!state.flags.enemyPirateBurning) {
          state.enemySplashTimer -= dt;
          if (state.enemySplashTimer <= 0) {
            state.enemySplashTimer = 3.2 + Math.random() * 1.8;
            state.screenShake = 4.5;
            Sound.cannon();
            state.explosions.push({ x: 340 + Math.random() * 420, y: 355, t: 0, maxT: 0.45, isSplash: true });
          }
        }
      }

      if (state.piratePlane === 'brig') {
        const brigLad = { x: 252, yTop: 205, yBot: 454 };
        const nearLad = Math.abs(p.x - brigLad.x) <= 28;

        if (p.mode === 'climb') {
          p.moving = dy !== 0;
          if (dy !== 0) {
            p.y += dy * CLIMB_SPEED * dt;
            p.climbDist += Math.abs(dy * CLIMB_SPEED * dt);
            const ci = Math.floor(p.climbDist / CLIMB_STRIDE_PX) % 4;
            if (ci !== prevClimbIdx && ci % 2 === 0) Sound.climb();
            prevClimbIdx = ci;
          }
          p.x = brigLad.x;
          if (p.y <= brigLad.yTop + 8) {
            state.piratePlane = 'deck';
            p.mode = 'ground';
            p.x = 340;
            p.y = PIRATE_DECK_Y;
            state.cameraX = 0;
            if (state.flags.freedSanqiFromBrig) {
              state.partner.plane = 'deck';
              state.partner.x = 340;
              state.partner.y = PIRATE_DECK_Y + 34;
              state.partner.mode = 'climb';
            }
            Sound.step();
            return;
          } else if (p.y >= brigLad.yBot) {
            p.y = brigLad.yBot; p.mode = 'ground';
          }
        } else {
          if (nearLad && dy < 0 && state.flags.rivalPirateAttacked) {
            p.mode = 'climb'; p.x = brigLad.x;
          } else {
            p.moving = dx !== 0;
            if (dx !== 0) {
              p.face = dx > 0 ? 1 : -1;
              const nx = Math.max(145, Math.min(895, p.x + dx * WALK_SPEED * dt));
              const dlt = Math.abs(nx - p.x);
              p.x = nx;
              p.walkDist += dlt;
              const fi = Math.floor(p.walkDist / WALK_STRIDE_PX) % 8;
              if (dlt > 0.05 && fi !== prevFootIdx && (fi === 1 || fi === 5)) Sound.step();
              prevFootIdx = fi;
            }
          }
        }

        if (state.flags.freedSanqiFromBrig && state.partner.active && state.partner.plane === 'brig') {
          updateFollowerOnPlane(dt, state.partner, p, 252, 454);
        }

        if (p.mode === 'ground' && Math.abs(p.x - 735) < 68 && !state.flags.met37InBrig) {
          state.nearPrompt = {
            worldX: 768, worldY: 336, label: '[E] 铁笼',
            onTrigger: () => {
              state.flags.met37InBrig = true;
              startDialogue([
                { speaker: '小汐', bust: 0, text: '喂，笼子里穿黄黑工装的小哥，你也是被这艘锈钩帮铁甲船抓上来的？' },
                { speaker: '实验品37号', bust: 3, text: '我穿背心从岸上基因室跳海，被他们的深海拖网捞了上来。海盗见我懂管路，扔给我这件旧机修服干苦力，干完又锁回笼里。' },
                {
                  speaker: '独眼海盗炮长', bust: 8,
                  text: '（头顶舱盖轰隆巨震！）【黑烟团】的炮艇杀过来黑吃黑了！新抓那丫头，立刻顺左边铁梯爬上露天火炮甲板装弹开炮！',
                  onFinish: () => {
                    state.screenShake = 8;
                    Sound.boom();
                    state.flags.rivalPirateAttacked = true;
                  }
                }
              ]);
            }
          };
        } else if (p.mode === 'ground' && Math.abs(p.x - 735) < 68 && state.flags.enemyPirateBurning && !state.flags.freedSanqiFromBrig) {
          state.nearPrompt = {
            worldX: 768, worldY: 336, label: '[E] 撬开铁笼',
            onTrigger: () => {
              state.flags.freedSanqiFromBrig = true;
              state.partner.x = 745;
              state.partner.y = 454;
              state.partner.mode = 'ground';
              Sound.loot();
              saveGameProgress();
              openSingleCgView(5, () => {
                startDialogue([
                  { speaker: '小汐', bust: 0, text: '脚镣撬开了！以后我就叫你【三七】——抄上重管钳，跟紧我爬铁梯回露天甲板夺船！' },
                  { speaker: '三七', bust: 2, text: '好，三七就三七！我跟着你爬梯上去！' }
                ]);
              });
            }
          };
        } else if (nearLad && p.mode === 'ground' && state.flags.rivalPirateAttacked) {
          state.nearPrompt = {
            worldX: brigLad.x, worldY: p.y - 88, label: '[W / E] 爬舱口铁梯上瓦片火炮甲板',
            onTrigger: () => { p.mode = 'climb'; p.x = brigLad.x; p.y = 430; }
          };
        }

        state.cameraX = 0; state.cameraY = 0;
        document.getElementById('contextStatusHint').textContent = '1-4/1-6 闭合海盗底舱（男主位于铁笼背景层内）';
        return;
      }

      // Plane B: 100% TILE-ASSEMBLED FLAT 0° PIRATE OPEN GUN DECK (Walkable x = 285 .. 995, exact flat baseline y = PIRATE_DECK_Y = 366!)
      p.mode = 'ground';
      p.y = PIRATE_DECK_Y;
      p.moving = dx !== 0;
      if (dx !== 0) {
        p.face = dx > 0 ? 1 : -1;
        const nx = Math.max(290, Math.min(990, p.x + dx * WALK_SPEED * dt));
        const dlt = Math.abs(nx - p.x);
        p.x = nx;
        p.walkDist += dlt;
        const fi = Math.floor(p.walkDist / WALK_STRIDE_PX) % 8;
        if (dlt > 0.05 && fi !== prevFootIdx && (fi === 1 || fi === 5)) Sound.step();
        prevFootIdx = fi;
      }

      if (state.flags.freedSanqiFromBrig && state.partner.active && state.partner.plane === 'deck') {
        const pt = state.partner;
        if (pt.mode === 'climb' || pt.y > PIRATE_DECK_Y + 1) {
          pt.mode = 'climb';
          pt.x = 340;
          pt.y -= CLIMB_SPEED * dt;
          pt.climbDist += CLIMB_SPEED * dt;
          if (pt.y <= PIRATE_DECK_Y) { pt.y = PIRATE_DECK_Y; pt.mode = 'ground'; }
        } else {
          updateFollowerOnPlane(dt, pt, p, 340, PIRATE_DECK_Y);
        }
      }

      if (Math.abs(p.x - 340) <= 28 && dy > 0) {
        state.piratePlane = 'brig';
        p.x = 252; p.y = 232; p.mode = 'climb';
        if (state.flags.freedSanqiFromBrig) {
          state.partner.plane = 'brig';
          state.partner.x = 252; state.partner.y = 220; state.partner.mode = 'climb';
        }
        Sound.climb();
        return;
      }

      if (Math.abs(p.x - 565) < 48 && !state.flags.carryingCannonShell && !state.flags.enemyPirateBurning) {
        state.nearPrompt = {
          worldX: 565, worldY: PIRATE_DECK_Y - 76, label: '[E] 抱起破甲弹',
          onTrigger: () => {
            state.flags.carryingCannonShell = true;
            Sound.loot();
            showLootToast('shell', '已抱起 · 快去左侧主炮装填');
          }
        };
      } else if (Math.abs(p.x - 435) < 54 && !state.flags.enemyPirateBurning && !state.cannonFlight.active) {
        state.nearPrompt = {
          worldX: 435, worldY: PIRATE_DECK_Y - 82,
          label: state.flags.carryingCannonShell ? '[E] 装填开火' : '主炮（未装弹）',
          onTrigger: () => {
            if (!state.flags.carryingCannonShell) {
              startDialogue([{ speaker: '小汐', bust: 1, text: '先去右边黄铜弹药架抱一枚破甲弹过来上膛！' }]);
              return;
            }
            state.cannonAim.active = true;
            state.cannonAim.reticlePhase = 0;
            renderBottomPocketBar();
          }
        };
      } else if (Math.abs(p.x - 965) < 58 && state.flags.freedSanqiFromBrig) {
        state.nearPrompt = {
          worldX: 965, worldY: PIRATE_DECK_Y - 82,
          label: state.flags.enemyPirateBurning ? '[E] 割断尾缆' : '尾缆（敌舰仍在逼近）',
          onTrigger: () => {
            if (!state.flags.enemyPirateBurning) {
              startDialogue([{ speaker: '小汐', bust: 1, text: '敌方护卫舰炮口还盯着咱们！先去左侧弹药架取炮弹，用船首主炮轰瘫敌舰轮机舱再来割断尾缆！' }]);
              return;
            }
            Sound.loot();
            playTransitionCurtain(
              '小汐挥刀斩断紧绷的船尾系缆，三七推满露天舵杆——\n两人在漫天硝烟中驾着这艘精简的瓦片工作船驶入开阔大海！',
              1300,
              () => {
                jumpToChapter('mothership');
                saveGameProgress();
                startDialogue([
                  { speaker: '小汐', bust: 0, text: '总算甩开海盗了！以后这艘双人工作船就是咱们的家——三七，舱里的蒸馏炉交给你照看，我去甲板掌舵。' }
                ]);
              }
            );
          }
        };
      } else if (Math.abs(p.x - 340) <= 28) {
        state.nearPrompt = {
          worldX: 340, worldY: PIRATE_DECK_Y - 82, label: '[S / E] 顺舱梯下至封闭底舱',
          onTrigger: () => {
            state.piratePlane = 'brig';
            p.x = 252; p.y = 240; p.mode = 'climb';
            if (state.flags.freedSanqiFromBrig) {
              state.partner.plane = 'brig';
              state.partner.x = 252; state.partner.y = 225; state.partner.mode = 'climb';
            }
            Sound.climb();
          }
        };
      }

      state.cameraX += (Math.max(0, Math.min(1260 - 960, p.x - 450)) - state.cameraX) * Math.min(1, dt * 7.5);
      document.getElementById('contextStatusHint').textContent = '1-5/1-6 瓦片拼装海盗火炮甲板（双脚严丝合缝踩在0°甲板线上）';
    }

    function updateFollowerOnPlane(dt, pt, leader, ladderX, floorY) {
      if (leader.mode === 'climb' && leader.y < floorY - 12) {
        if (Math.abs(pt.x - ladderX) > 5 && pt.mode !== 'climb') {
          pt.mode = 'ground'; pt.y = floorY; pt.moving = true;
          pt.face = ladderX > pt.x ? 1 : -1;
          const step = Math.sign(ladderX - pt.x) * Math.min(Math.abs(ladderX - pt.x), WALK_SPEED * dt);
          pt.x += step; pt.walkDist += Math.abs(step);
        } else {
          pt.mode = 'climb'; pt.x = ladderX;
          const targetY = Math.min(floorY, leader.y + 42);
          const dy = targetY - pt.y;
          if (Math.abs(dy) > 3) {
            const cstep = Math.sign(dy) * Math.min(Math.abs(dy), CLIMB_SPEED * dt);
            pt.y += cstep; pt.climbDist += Math.abs(cstep);
          }
        }
        return;
      }
      if (pt.y < floorY - 3) {
        pt.mode = 'climb'; pt.x = ladderX;
        pt.y = Math.min(floorY, pt.y + CLIMB_SPEED * dt);
        pt.climbDist += CLIMB_SPEED * dt;
        return;
      }
      pt.mode = 'ground'; pt.y = floorY;
      const desiredX = leader.x - leader.face * 48;
      const diff = desiredX - pt.x;
      if (Math.abs(diff) > 8) {
        pt.moving = true; pt.face = diff > 0 ? 1 : -1;
        const step = Math.sign(diff) * Math.min(Math.abs(diff), WALK_SPEED * dt);
        pt.x += step; pt.walkDist += Math.abs(step);
      } else {
        pt.moving = false; pt.face = leader.face;
      }
    }

    function fireNavalCannonAtTarget() {
      if (!state.cannonAim.active) return;
      const isCritLock = Math.abs(Math.sin(state.cannonAim.reticlePhase) * 82) <= 38
        && Math.abs(Math.cos(state.cannonAim.reticlePhase * 1.3) * 14) <= 26;
      state.cannonAim.active = false;
      state.flags.carryingCannonShell = false;
      state.screenShake = 8.5;
      state.cannonRecoil = 1.0;
      Sound.cannon();
      renderBottomPocketBar();
      const sx = 415 - state.cameraX;
      const sy = PIRATE_DECK_Y - 46;
      state.cannonFlight.active = true;
      state.cannonFlight.isCrit = isCritLock;
      state.cannonFlight.t = 0;
      state.cannonFlight.startX = sx;
      state.cannonFlight.startY = sy;
      state.cannonFlight.endX = 725 - state.cameraX * 0.4;
      state.cannonFlight.endY = 278;
      // Spawn muzzle powder smoke puffs + ejected brass shell casing
      for (let i = 0; i < 10; i++) {
        state.cannonVfx.push({
          kind: 'smoke',
          x: sx + 8 + (Math.random() - 0.5) * 10,
          y: sy + (Math.random() - 0.5) * 8,
          vx: 38 + Math.random() * 68,
          vy: -24 - Math.random() * 34,
          t: 0, maxT: 0.48 + Math.random() * 0.32,
          sz: 5 + Math.random() * 6
        });
      }
      state.cannonVfx.push({
        kind: 'casing',
        x: sx - 28, y: sy + 2,
        vx: -55 - Math.random() * 22, vy: -95,
        t: 0, maxT: 0.85, sz: 4
      });
    }

    // --- POINT 3 & POINT 4: CALIBRATED TILE-ASSEMBLED STARTER BOAT IN DIRECT RPG CONTROL MODE + PARTNER AI! ---
    function getStarterBoatGeometry() {
      const sb = state.starterBoat;
      const cols = sb.hullCols; // 3 (384px cabin) or 4 (512px cabin)
      const sternW = 164, bowW = 156;
      const totalW = sternW + cols * 128 + bowW;
      const x0 = Math.round((960 - totalW) / 2);
      const cabinX0 = x0 + sternW;
      const upperDeckY = 258;
      const lowerFloorY = upperDeckY + 136 - 12; // 382: 124px interior headroom for 72px characters!
      const ladderX = cabinX0 + 118;
      const helmX = cabinX0 + cols * 128 - 54;
      const planterX = cabinX0 + 188;
      const bunkX = cabinX0 + 16;
      const distX = cabinX0 + 148;
      const benchX = cabinX0 + 276;
      const lockerX = cabinX0 + cols * 128 - 70;
      return {
        cols, sternW, bowW, totalW, x0, cabinX0,
        upperDeckY, lowerFloorY, ladderX,
        helmX, planterX, bunkX, distX, benchX, lockerX,
        lockerCenterX: lockerX + 26
      };
    }

    function updateStarterBoatRpg(dt, dx, dy) {
      const sb = state.starterBoat;
      const geo = getStarterBoatGeometry();
      const p = state.player;
      const pt = state.partner;
      state.nearPrompt = null; // Clear stale prompts cleanly!

      // 1) Sea Chart Auto-Sail & Fog Clearing
      const sailing = sb.targetMapX !== null && sb.targetMapY !== null;
      sb.scrollOffset += (sailing ? 66 : 14) * dt;
      if (sailing) {
        const mdx = sb.targetMapX - sb.mapX;
        const mdy = sb.targetMapY - sb.mapY;
        const dist = Math.hypot(mdx, mdy);
        const mapSpd = 26;
        if (dist <= mapSpd * dt + 1.5) {
          sb.mapX = sb.targetMapX; sb.mapY = sb.targetMapY;
          sb.targetMapX = null; sb.targetMapY = null;
          sb.exploredPoints.push({ x: sb.mapX, y: sb.mapY, r: 86 });
          let nearest = SEA_MAP_LANDMARKS[0], bestD = 9999;
          SEA_MAP_LANDMARKS.forEach((lm) => {
            const d = Math.hypot(lm.x - sb.mapX, lm.y - sb.mapY);
            if (d < bestD) { bestD = d; nearest = lm; }
          });
          sb.regionThemeKey = nearest.theme;
          sb.regionLabel = nearest.name;
          if (!Array.isArray(sb.discoveredLandmarks)) sb.discoveredLandmarks = ['shallows', 'atoll', 'battle'];
          const nearEnough = bestD <= 46;
          if (nearEnough && !sb.discoveredLandmarks.includes(nearest.id)) {
            sb.discoveredLandmarks.push(nearest.id);
            const allClearedNow = sb.discoveredLandmarks.length >= SEA_MAP_LANDMARKS.length;
            let totalBonus = (nearest.bonusCredits || 0) + (allClearedNow ? 80 : 0);
            const rwQty = nearest.rewardQty || 1;
            const rwItemDef = nearest.rewardItem ? ITEMS_DB[nearest.rewardItem] : null;
            const rwName = rwItemDef ? rwItemDef.name : '';
            let rwStoredDest = '';
            let rwConvertedCredits = 0;
            if (nearest.rewardItem) {
              if (addItemToSlots(state.pocket, nearest.rewardItem, rwQty)) {
                rwStoredDest = '随身口袋';
              } else if (addItemToSlots(state.shipHoldSlots, nearest.rewardItem, rwQty)) {
                rwStoredDest = '主船货舱';
              } else if (addItemToSlots(state.skiffCargoSlots, nearest.rewardItem, rwQty)) {
                rwStoredDest = '小艇货箱';
              } else {
                rwConvertedCredits = Math.max(12, (rwItemDef && rwItemDef.price ? rwItemDef.price : 15)) * rwQty;
                totalBonus += rwConvertedCredits;
              }
            }
            if (totalBonus > 0) state.credits += totalBonus;
            Sound.critLoot();
            renderBottomPocketBar();
            const rwToastFrag = rwConvertedCredits > 0
              ? `三仓已满(${rwName}折币+🪙${rwConvertedCredits})`
              : (rwName ? `+${rwName}${rwStoredDest && rwStoredDest !== '随身口袋' ? '(' + rwStoredDest + ')' : ''}` : '');
            showLootToast(
              nearest.rewardItem || 'chart',
              allClearedNow
                ? `🏆 六大海域全破雾！发现【${nearest.name}】${rwToastFrag} · +🪙${totalBonus}`
                : `首航发现【${nearest.name}】！${rwToastFrag}${totalBonus ? ' · +🪙' + totalBonus : ''}`
            );
            const rwDialFrag = rwConvertedCredits > 0
              ? `三仓已满，顺手把打捞到的 ${rwName} 折算成 🪙${rwConvertedCredits}，连同探索奖金共入账 ${totalBonus} 水币！`
              : `已顺手打捞到 ${rwName}（存入${rwStoredDest || '随身口袋'}）与 ${nearest.bonusCredits || 0} 水币！`;
            const arrivalLines = [
              { speaker: state.heroId === 'xiaoxi' ? '小汐' : '三七', bust: state.heroId === 'xiaoxi' ? 0 : 2, text: `【新海域破雾】抵达${nearest.name}！${nearest.lore} ${rwDialFrag}` }
            ];
            if (allClearedNow) {
              arrivalLines.push({
                speaker: state.heroId === 'xiaoxi' ? '三七' : '小汐',
                bust: state.heroId === 'xiaoxi' ? 2 : 0,
                text: '整张迷雾海图的六大海域全都探明了！额外结算 🪙80 远航探索奖金——整片汪洋现在都是咱俩的航道！'
              });
            }
            startDialogue(arrivalLines);
          } else {
            Sound.loot();
            showLootToast('chart', `已破雾抵达：${sb.targetLabel}`);
          }
          saveGameProgress();
        } else {
          sb.mapX += (mdx / dist) * mapSpd * dt;
          sb.mapY += (mdy / dist) * mapSpd * dt;
          const lastPt = sb.exploredPoints[sb.exploredPoints.length - 1];
          if (!lastPt || Math.hypot(lastPt.x - sb.mapX, lastPt.y - sb.mapY) > 24) {
            sb.exploredPoints.push({ x: sb.mapX, y: sb.mapY, r: 74 });
          }
        }
      }

      if (sb.hasPlanterBuilt && sb.potPlanted && sb.potGrowth < 100) {
        sb.potGrowth = Math.min(100, sb.potGrowth + dt * 6.5);
      }

      // 2) Active Controlled Hero RPG Movement & Cabin Ladder Climbing!
      const nearLad = Math.abs(p.x - geo.ladderX) <= 24;
      if (p.mode === 'climb') {
        p.moving = dy !== 0;
        if (dy !== 0) {
          p.y += dy * CLIMB_SPEED * dt;
          p.climbDist += Math.abs(dy * CLIMB_SPEED * dt);
          const ci = Math.floor(p.climbDist / CLIMB_STRIDE_PX) % 4;
          if (ci !== prevClimbIdx && ci % 2 === 0) Sound.climb();
          prevClimbIdx = ci;
        }
        p.x = geo.ladderX;
        if (p.y <= geo.upperDeckY) { p.y = geo.upperDeckY; p.mode = 'ground'; }
        else if (p.y >= geo.lowerFloorY) { p.y = geo.lowerFloorY; p.mode = 'ground'; }
      } else {
        if (nearLad && dy !== 0) {
          if ((dy < 0 && p.y > geo.upperDeckY + 3) || (dy > 0 && p.y < geo.lowerFloorY - 3)) {
            p.mode = 'climb'; p.x = geo.ladderX;
          }
        }
        if (p.mode === 'ground') {
          const onUpper = Math.abs(p.y - geo.upperDeckY) < 18;
          p.y = onUpper ? geo.upperDeckY : geo.lowerFloorY;
          const minX = onUpper ? (geo.cabinX0 - 24) : (geo.cabinX0 + 22);
          const maxX = onUpper ? (geo.cabinX0 + geo.cols * 128 + 18) : (geo.cabinX0 + geo.cols * 128 - 22);
          p.x = Math.max(minX, Math.min(maxX, p.x));
          p.moving = dx !== 0;
          if (dx !== 0) {
            p.face = dx > 0 ? 1 : -1;
            const nx = Math.max(minX, Math.min(maxX, p.x + dx * WALK_SPEED * dt));
            const dlt = Math.abs(nx - p.x);
            p.x = nx;
            p.walkDist += dlt;
            const fi = Math.floor(p.walkDist / WALK_STRIDE_PX) % 8;
            if (dlt > 0.05 && fi !== prevFootIdx && (fi === 1 || fi === 5)) Sound.step();
            prevFootIdx = fi;
          }
        }
      }

      // 3) Non-Controlled Partner Autonomous Crew AI (Strictly clamped inside Cabin/Deck bounds — NEVER outside hull!)
      const minCabinX = geo.cabinX0 + 26;
      const maxCabinX = geo.cabinX0 + geo.cols * 128 - 26;
      pt.x = Math.max(minCabinX, Math.min(maxCabinX, pt.x));

      const aiStations = [
        { deck: 0, x: geo.helmX - 18, task: '🧭 协助瞭望' },
        { deck: 0, x: geo.cabinX0 + 44, task: '🌊 巡检吊架' },
        { deck: 1, x: geo.bunkX + 42, task: '🛏 整理铺位' },
        { deck: 1, x: geo.distX + 38, task: '💧 照看蒸馏炉' }
      ];
      if (sb.hullCols >= 4) aiStations.push({ deck: 1, x: geo.benchX + 34, task: '🔧 检修合成台' });
      if (pt.wait > 0) {
        pt.moving = false;
        pt.wait -= dt;
        if (pt.wait <= 0) {
          const pDeck = Math.abs(p.y - geo.upperDeckY) < 18 ? 0 : 1;
          const spaced = aiStations.filter((st) => st.deck !== pDeck || Math.abs(st.x - p.x) > 58);
          const pool = spaced.length > 0 ? spaced : aiStations;
          const pick = pool[Math.floor(Math.random() * pool.length)];
          pt.targetDeck = pick.deck;
          pt.targetX = Math.max(minCabinX, Math.min(maxCabinX, pick.x));
          pt.nextTask = pick.task;
        }
      } else if (pt.deck !== pt.targetDeck || pt.mode === 'climb') {
        const goalY = pt.targetDeck === 0 ? geo.upperDeckY : geo.lowerFloorY;
        if (pt.mode !== 'climb' && Math.abs(pt.x - geo.ladderX) > 4) {
          pt.moving = true;
          pt.face = geo.ladderX > pt.x ? 1 : -1;
          const step = Math.sign(geo.ladderX - pt.x) * Math.min(Math.abs(geo.ladderX - pt.x), 56 * dt);
          pt.x += step; pt.walkDist += Math.abs(step);
          pt.y = pt.deck === 0 ? geo.upperDeckY : geo.lowerFloorY;
        } else {
          pt.mode = 'climb'; pt.moving = true; pt.x = geo.ladderX;
          const cdy = goalY - pt.y;
          if (Math.abs(cdy) > 3) {
            const cstep = Math.sign(cdy) * Math.min(Math.abs(cdy), 60 * dt);
            pt.y += cstep; pt.climbDist += Math.abs(cstep);
          } else {
            pt.y = goalY; pt.deck = pt.targetDeck; pt.mode = 'ground';
          }
        }
      } else {
        pt.y = pt.deck === 0 ? geo.upperDeckY : geo.lowerFloorY;
        const diff = pt.targetX - pt.x;
        if (Math.abs(diff) > 4) {
          pt.moving = true;
          pt.face = diff > 0 ? 1 : -1;
          const step = Math.sign(diff) * Math.min(Math.abs(diff), 54 * dt);
          pt.x += step; pt.walkDist += Math.abs(step);
        } else {
          pt.moving = false;
          pt.task = pt.nextTask || pt.task;
          pt.wait = 3.2 + Math.random() * 2.2;
        }
      }

      // 4) Tactile RPG Proximity Prompts on the Starter Boat (Zero Cluttering Permanent Labels!)
      if (p.mode === 'ground') {
        const onUpper = Math.abs(p.y - geo.upperDeckY) < 14;
        const scrapTotal = countItemInSlots(state.pocket, 'scrap') + countItemInSlots(state.shipHoldSlots, 'scrap') + countItemInSlots(state.skiffCargoSlots, 'scrap');
        const soilTotal = countItemInSlots(state.pocket, 'soil') + countItemInSlots(state.shipHoldSlots, 'soil') + countItemInSlots(state.skiffCargoSlots, 'soil');

        if (onUpper && p.x <= geo.cabinX0 + 18) {
          const atAtollHere = Math.hypot(sb.mapX - 232, sb.mapY - 238) < 34;
          const regName = sb.regionLabel || (REGION_THEMES[sb.regionThemeKey] && REGION_THEMES[sb.regionThemeKey].name) || '外海';
          state.nearPrompt = {
            worldX: geo.x0 + 115, worldY: geo.upperDeckY - 78,
            label: atAtollHere ? '[E] 放小船登岸' : `[E] 放小船 · ${regName}`,
            onTrigger: () => {
              Sound.loot();
              state.segment = 'seg2_homeland';
              state.heroId = 'xiaoxi';
              state.partner.active = false;
              state.player.mode = 'ground';
              state.cameraY = 0;
              state.pirateChaser.active = false;
              state.flags.pirateWarningActive = false;
              state.skiff.fromMothership = !atAtollHere;
              if (atAtollHere) {
                populateSeaLootAndFish('atoll_bay');
                state.skiff.aboard = false;
                state.skiff.steering = false;
                state.skiff.x = 1885;
                state.player.x = 2230;
                state.player.y = ATOLL_T1_Y;
                state.cameraX = 2000;
              } else {
                populateSeaLootAndFish(sb.regionThemeKey);
                state.skiff.aboard = true;
                state.skiff.x = 695;
                state.skiff.localX = -132;
                state.skiff.steering = true;
                state.cameraX = 0;
              }
              syncDualHeroSwitcherDom();
              renderBottomPocketBar();
              saveGameProgress();
            }
          };
        } else if (onUpper && Math.abs(p.x - (geo.helmX - 10)) <= 36) {
          state.nearPrompt = {
            worldX: geo.helmX - 10, worldY: geo.upperDeckY - 78, label: '[E] 掌舵航海',
            onTrigger: () => { Sound.talk(); openModal('chart'); }
          };
        } else if (onUpper && Math.abs(p.x - (geo.planterX + 18)) <= 36) {
          const pLbl = !sb.hasPlanterBuilt
            ? '[E] 搭育苗盆 (2废钢+1泥土)'
            : (sb.potPlanted ? (sb.potGrowth >= 100 ? '[E] 采收青菜' : `生长中 ${Math.round(sb.potGrowth)}%`) : '[E] 播种');
          state.nearPrompt = {
            worldX: geo.planterX + 18, worldY: geo.upperDeckY - 78, label: pLbl,
            onTrigger: () => {
              if (!sb.hasPlanterBuilt) {
                if (scrapTotal >= 2 && soilTotal >= 1) {
                  consumeFromPocketOrHold('scrap', 2);
                  consumeFromPocketOrHold('soil', 1);
                  sb.hasPlanterBuilt = true;
                  Sound.loot();
                  renderBottomPocketBar();
                  saveGameProgress();
                  showLootToast('soil', '已在甲板搭好育苗铁盆！');
                } else {
                  startDialogue([{ speaker: '三七', bust: 2, text: `搭甲板育苗铁盆需要 2块废钢板 + 1罐黑泥土（当前钢:${scrapTotal} 土:${soilTotal}）。` }]);
                }
              } else if (sb.potPlanted && sb.potGrowth >= 100) {
                let dest = addItemToPocketOrHold('soup', 1);
                if (!dest && addItemToSlots(state.skiffCargoSlots, 'soup', 1)) dest = 'skiff';
                if (dest) {
                  sb.potPlanted = false; sb.potGrowth = 0;
                  Sound.loot(); renderBottomPocketBar(); saveGameProgress();
                  const msg = dest === 'pocket' ? '+1 (收获鲜菜熬成热汤)' : (dest === 'hold' ? '+1 (随身已满，热汤已存入主船铁柜)' : '+1 (热汤已存入小船货箱)');
                  showLootToast('soup', msg);
                } else {
                  showLootToast('soup', '随身栏、小船货箱与主船铁柜均已满，请先腾出空位！');
                }
              } else if (!sb.potPlanted) {
                if (consumeFromPocketOrHold('seeds', 1)) {
                  sb.potPlanted = true; sb.potGrowth = 18;
                  Sound.loot(); renderBottomPocketBar(); saveGameProgress(); showLootToast('seeds', '已播撒菜种');
                } else {
                  startDialogue([{ speaker: '小汐', bust: 0, text: '需要1包【活性菜种】才能播种。' }]);
                }
              }
            }
          };
        } else if (onUpper && sb.hullCols < 4 && p.x >= geo.cabinX0 + geo.cols * 128 - 16) {
          state.nearPrompt = {
            worldX: geo.cabinX0 + geo.cols * 128 + 10, worldY: geo.upperDeckY - 78, label: '[E] 扩建第4舱 (6废钢)',
            onTrigger: () => {
              if (scrapTotal >= 6) {
                consumeFromPocketOrHold('scrap', 6);
                sb.hullCols = 4;
                Sound.critLoot();
                renderBottomPocketBar();
                saveGameProgress();
                showLootToast('scrap', '已扩建第4节钢板船舱，解锁合成台！');
              } else {
                startDialogue([{ speaker: '三七', bust: 2, text: `扩建第4节船舱还差废钢板（需 6 块，现有 ${scrapTotal} 块）。` }]);
              }
            }
          };
        } else if (!onUpper && Math.abs(p.x - (geo.bunkX + 44)) <= 42) {
          state.nearPrompt = {
            worldX: geo.bunkX + 44, worldY: geo.lowerFloorY - 78, label: '[E] 小憩',
            onTrigger: () => {
              playTransitionCurtain('伴随着引擎与海浪的低鸣，在底舱铁铺上安稳睡了一觉……', 850, () => {
                state.stamina = state.maxStamina;
                state.hp = state.maxHp;
                state.clockMinutes += 360;
                if (state.clockMinutes >= 1440) {
                  state.dayCount += Math.floor(state.clockMinutes / 1440);
                  state.clockMinutes %= 1440;
                }
                Sound.loot();
                renderTopLeftPixelHud();
                renderBottomPocketBar();
                saveGameProgress();
                showLootToast('bunk_rest', '🛏️ 体力与生命已完全恢复！');
              });
            }
          };
        } else if (!onUpper && Math.abs(p.x - (geo.distX + 42)) <= 40) {
          const totalNowMin = state.dayCount * 1440 + state.clockMinutes;
          const distillReady = typeof sb._nextWaterMin !== 'number' || totalNowMin >= sb._nextWaterMin;
          state.nearPrompt = {
            worldX: geo.distX + 42, worldY: geo.lowerFloorY - 78,
            label: distillReady ? '[E] 蒸馏炉灶 · 淡水就绪' : '[E] 蒸馏炉灶',
            onTrigger: () => {
              const hasFish = countItemInSlots(state.pocket, 'bass') + countItemInSlots(state.shipHoldSlots, 'bass') + countItemInSlots(state.skiffFishSlots, 'bass') + countItemInSlots(state.skiffCargoSlots, 'bass')
                + countItemInSlots(state.pocket, 'snapper') + countItemInSlots(state.shipHoldSlots, 'snapper') + countItemInSlots(state.skiffFishSlots, 'snapper') + countItemInSlots(state.skiffCargoSlots, 'snapper') > 0;
              const doCookSoup = () => {
                let usedFishId = null;
                let usedFromSkiff = false;
                if (consumeFromPocketOrHold('bass', 1)) usedFishId = 'bass';
                else if (consumeItemFromSlots(state.skiffFishSlots, 'bass', 1)) { usedFishId = 'bass'; usedFromSkiff = true; }
                else if (consumeFromPocketOrHold('snapper', 1)) usedFishId = 'snapper';
                else if (consumeItemFromSlots(state.skiffFishSlots, 'snapper', 1)) { usedFishId = 'snapper'; usedFromSkiff = true; }
                let dest = usedFishId ? addItemToPocketOrHold('soup', 1) : null;
                if (!dest && usedFishId && addItemToSlots(state.skiffCargoSlots, 'soup', 1)) dest = 'skiff';
                if (dest) {
                  Sound.critLoot(); renderBottomPocketBar(); saveGameProgress();
                  const msg = dest === 'pocket' ? '+1 (鲜鱼热汤装入随身栏)' : (dest === 'hold' ? '+1 (热汤已存入主船铁柜)' : '+1 (热汤已存入小船货箱)');
                  showLootToast('soup', msg);
                } else {
                  if (usedFishId) {
                    if (usedFromSkiff) addItemToSlots(state.skiffFishSlots, usedFishId, 1);
                    else if (!addItemToPocketOrHold(usedFishId, 1)) addItemToSlots(state.skiffCargoSlots, usedFishId, 1);
                  }
                  showLootToast('soup', '随身栏、小船货箱与主船铁柜均已满！');
                }
              };
              const doCollectWater = () => {
                let dest = addItemToPocketOrHold('water', 1);
                if (!dest && addItemToSlots(state.skiffCargoSlots, 'water', 1)) dest = 'skiff';
                if (dest) {
                  sb._nextWaterMin = totalNowMin + 150;
                  Sound.loot(); renderBottomPocketBar(); saveGameProgress();
                  const msg = dest === 'pocket' ? '+1 (蒸馏淡水装入随身栏)' : (dest === 'hold' ? '+1 (蒸馏淡水已存入主船铁柜)' : '+1 (蒸馏淡水已存入小船货箱)');
                  showLootToast('water', msg);
                } else {
                  showLootToast('water', '随身栏、小船货箱与主船铁柜均已满！');
                }
              };
              if (hasFish && distillReady) {
                const spk = state.heroId === 'sanqi' ? '三七' : '小汐';
                const bst = state.heroId === 'sanqi' ? 2 : 0;
                startDialogue(
                  [{ speaker: spk, bust: bst, text: '蒸馏炉灶冷凝水已蓄满，手头也正好有鲜鱼——先做哪一项？' }],
                  [
                    { label: '💧 接取冷凝【纯净淡水壶】(+15体力)', onPick: doCollectWater },
                    { label: '🍲 用1条鲜鱼熬制【热气海鲜蔬菜汤】(+55体力/+25生命)', onPick: doCookSoup }
                  ]
                );
              } else if (hasFish) {
                doCookSoup();
              } else if (distillReady) {
                doCollectWater();
              } else {
                const leftM = Math.max(1, Math.ceil(sb._nextWaterMin - totalNowMin));
                startDialogue([{ speaker: '三七', bust: 2, text: `冷凝管还在慢慢滴水，过会儿就蓄满了；手头有鲜鱼的话可以直接熬锅热汤。` }]);
              }
            }
          };
        } else if (!onUpper && sb.hullCols >= 4 && Math.abs(p.x - (geo.benchX + 36)) <= 40) {
          state.nearPrompt = {
            worldX: geo.benchX + 36, worldY: geo.lowerFloorY - 78, label: '[E] 精密合成台',
            onTrigger: () => {
              const nScrap = countItemInSlots(state.pocket, 'scrap') + countItemInSlots(state.shipHoldSlots, 'scrap') + countItemInSlots(state.skiffCargoSlots, 'scrap');
              const nCirc = countItemInSlots(state.pocket, 'circuit') + countItemInSlots(state.shipHoldSlots, 'circuit') + countItemInSlots(state.skiffCargoSlots, 'circuit');
              const nFish = countItemInSlots(state.pocket, 'bass') + countItemInSlots(state.shipHoldSlots, 'bass') + countItemInSlots(state.skiffFishSlots, 'bass') + countItemInSlots(state.skiffCargoSlots, 'bass')
                + countItemInSlots(state.pocket, 'snapper') + countItemInSlots(state.shipHoldSlots, 'snapper') + countItemInSlots(state.skiffFishSlots, 'snapper') + countItemInSlots(state.skiffCargoSlots, 'snapper');
              const canFilter = nScrap >= 2 && nCirc >= 1;
              const canJerky = nFish >= 1;
              const canChart = nScrap >= 3;
              const storeCrafted = (id, qty) => {
                let d = addItemToPocketOrHold(id, qty);
                if (!d && addItemToSlots(state.skiffCargoSlots, id, qty)) d = 'skiff';
                return d;
              };
              const refundCrafted = (id, qty) => {
                if (!addItemToPocketOrHold(id, qty)) addItemToSlots(state.skiffCargoSlots, id, qty);
              };
              startDialogue(
                [{ speaker: '三七', bust: 2, text: `合成台炉火正好（废钢 ${nScrap} · 电路 ${nCirc} · 鲜鱼 ${nFish}），要打点什么？` }],
                [
                  {
                    label: `${canFilter ? '✅' : '🔒'} 合成【铜网净水滤芯】(耗 2废钢 + 1旧电路，售价24水币)`,
                    onPick: () => {
                      if (nScrap >= 2 && nCirc >= 1) {
                        consumeFromPocketOrHold('scrap', 2); consumeFromPocketOrHold('circuit', 1);
                        const dest = storeCrafted('filter', 1);
                        if (!dest) {
                          refundCrafted('scrap', 2); refundCrafted('circuit', 1);
                          Sound.alarm(); renderBottomPocketBar();
                          showLootToast('filter', '随身栏、主船铁柜与小船货箱均已满！');
                          return;
                        }
                        Sound.critLoot(); renderBottomPocketBar(); saveGameProgress();
                        showLootToast('filter', dest === 'hold' ? '+1 (合成净水滤芯·已存主船铁柜)' : (dest === 'skiff' ? '+1 (合成净水滤芯·已存小船货箱)' : '+1 (合成净水滤芯)'));
                      } else showLootToast('craft_lack', '材料不足：需 2废钢 + 1旧世电路');
                    }
                  },
                  {
                    label: `${canJerky ? '✅' : '🔒'} 快烘【晒制咸鱼干×2】(耗 1条海鲈鱼或红鲷鱼)`,
                    onPick: () => {
                      if (nFish >= 1) {
                        let usedFishId = null, fromSkiff = false;
                        if (consumeFromPocketOrHold('bass', 1)) usedFishId = 'bass';
                        else if (consumeItemFromSlots(state.skiffFishSlots, 'bass', 1)) { usedFishId = 'bass'; fromSkiff = true; }
                        else if (consumeFromPocketOrHold('snapper', 1)) usedFishId = 'snapper';
                        else if (consumeItemFromSlots(state.skiffFishSlots, 'snapper', 1)) { usedFishId = 'snapper'; fromSkiff = true; }
                        if (!usedFishId) return;
                        const dest = storeCrafted('jerky', 2);
                        if (!dest) {
                          if (fromSkiff) addItemToSlots(state.skiffFishSlots, usedFishId, 1);
                          else refundCrafted(usedFishId, 1);
                          Sound.alarm(); renderBottomPocketBar();
                          showLootToast('jerky', '随身栏、主船铁柜与小船货箱均已满！');
                          return;
                        }
                        Sound.critLoot(); renderBottomPocketBar(); saveGameProgress();
                        showLootToast('jerky', dest === 'hold' ? '+2 (烘制咸鱼干·已存主船铁柜)' : (dest === 'skiff' ? '+2 (烘制咸鱼干·已存小船货箱)' : '+2 (引擎余热烘制咸鱼干)'));
                      } else showLootToast('craft_lack', '材料不足：需 1条鲜鱼（海鲈鱼/红鲷鱼）');
                    }
                  },
                  {
                    label: `${canChart ? '✅' : '🔒'} 锻造【防水海图密封筒】(耗 3废钢板，售价30水币)`,
                    onPick: () => {
                      if (nScrap >= 3) {
                        consumeFromPocketOrHold('scrap', 3);
                        const dest = storeCrafted('chart', 1);
                        if (!dest) {
                          refundCrafted('scrap', 3);
                          Sound.alarm(); renderBottomPocketBar();
                          showLootToast('chart', '随身栏、主船铁柜与小船货箱均已满！');
                          return;
                        }
                        Sound.critLoot(); renderBottomPocketBar(); saveGameProgress();
                        showLootToast('chart', dest === 'hold' ? '+1 (锻造海图筒·已存主船铁柜)' : (dest === 'skiff' ? '+1 (锻造海图筒·已存小船货箱)' : '+1 (锻造防水海图筒)'));
                      } else showLootToast('craft_lack', '材料不足：需 3块铆接废钢板');
                    }
                  }
                ]
              );
            }
          };
        } else if (!onUpper && Math.abs(p.x - geo.lockerCenterX) <= 38) {
          state.nearPrompt = {
            worldX: geo.lockerCenterX, worldY: geo.lowerFloorY - 78, label: '[E] 舱内铁柜',
            onTrigger: () => {
              state.activeSpatialContainer === 'ship_locker' ? closeSpatialContainer() : openSpatialContainer('ship_locker');
            }
          };
        } else if (nearLad) {
          state.nearPrompt = {
            worldX: geo.ladderX, worldY: p.y - 78,
            label: onUpper ? '[S / E] 顺舱梯下至底舱' : '[W / E] 爬舱梯上露天甲板',
            onTrigger: () => {
              p.mode = 'climb';
              p.x = geo.ladderX;
              p.y = onUpper ? (geo.upperDeckY + 8) : (geo.lowerFloorY - 8);
              Sound.climb();
            }
          };
        }
      }

      document.getElementById('contextStatusHint').textContent =
        `双人起始船 · ${state.heroId === 'xiaoxi' ? '小汐' : '三七'}`;
    }

    // ============================================================================
    // 12. SCENE RENDERERS
    // ============================================================================
    function drawHeroSprite(sheetImg, frameIdx, screenX, footY, faceDir = 1, scale = 1, isClimb = false, breathPhase = 0, isIdle = false) {
      if (!sheetImg) return;
      let useFrame = frameIdx;
      if (isIdle && !isClimb) {
        const wave = Math.sin(state.time * 2.8 + breathPhase);
        useFrame = wave > 0.25 ? 9 : 8; // Frame 9 has flat-planted feet + 1px chest breath!
      }
      const cw = 64, ch = 96, anchor = 92;
      const dw = Math.round(cw * scale);
      const dh = Math.round(ch * scale);
      if (!isClimb) {
        ctx.fillStyle = 'rgba(4, 9, 15, 0.38)';
        ctx.fillRect(Math.round(screenX - 12 * scale), Math.round(footY - 2), Math.round(24 * scale), 3);
      }
      ctx.save();
      ctx.translate(Math.round(screenX), Math.round(footY));
      if (!isClimb && faceDir < 0) ctx.scale(-1, 1);
      ctx.drawImage(sheetImg, useFrame * cw, 0, cw, ch, -Math.round(dw / 2), -Math.round(anchor * scale), dw, dh);
      ctx.restore();
    }

    function drawNpcWithBreath(npcCol, screenX, footY, faceDir = 1, scale = 1, breathPhase = 1.2) {
      if (!IMAGES.npcs) return;
      const wave = Math.sin(state.time * 2.6 + breathPhase);
      const breathScaleY = 1 + wave * 0.015;
      const dw = Math.round(80 * scale);
      const dh = Math.round(96 * scale * breathScaleY);
      ctx.fillStyle = 'rgba(4, 9, 15, 0.38)';
      ctx.fillRect(Math.round(screenX - 13 * scale), Math.round(footY - 2), Math.round(26 * scale), 3);
      ctx.save();
      ctx.translate(Math.round(screenX), Math.round(footY));
      if (faceDir < 0) ctx.scale(-1, 1);
      ctx.drawImage(IMAGES.npcs, npcCol * 80, 0, 80, 96, -Math.round(dw / 2), -Math.round(92 * scale * breathScaleY), dw, dh);
      ctx.restore();
    }

    // --- PLAN A / CELESTAY-GRADE LINELESS OUTDOOR OCEAN BACKDROP & MIRROR REFLECTION ENGINE ---
    const _WW_BG = (() => {
      const W = 960, H = 540, BASE_HY = 330;
      const BAYER4 = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
      const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123; return s - Math.floor(s); };
      const wrap = (v, m) => ((v % m) + m) % m;
      const hexToRgb = (h) => {
        const s = String(h || '#334155').replace('#', '');
        const n = parseInt(s.length === 3 ? s.split('').map(c => c + c).join('') : s, 16) || 0x334155;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      };
      const mix = (a, b, t) => [
        Math.round(a[0] + (b[0] - a[0]) * t),
        Math.round(a[1] + (b[1] - a[1]) * t),
        Math.round(a[2] + (b[2] - a[2]) * t)
      ];
      const rgbStr = (c, a) => (a === undefined ? `rgb(${c[0]},${c[1]},${c[2]})` : `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`);

      const reflSky = document.createElement('canvas');
      reflSky.width = W; reflSky.height = H;
      const reflCtx = reflSky.getContext('2d');
      reflCtx.imageSmoothingEnabled = false;

      function createCumulusTower(seed, cw, ch, blobs, flatBase) {
        const scale = 2;
        const gw = Math.ceil(cw / scale), gh = Math.ceil(ch / scale);
        const dens = new Float32Array(gw * gh);
        const shade = new Float32Array(gw * gh);
        for (let y = 0; y < gh; y++) {
          const py = y * scale + 1;
          for (let x = 0; x < gw; x++) {
            const px = x * scale + 1;
            let maxD = 0, bestL = 0;
            for (let bi = 0; bi < blobs.length; bi++) {
              const bl = blobs[bi];
              const dx = (px - bl[0]) / bl[2], dy = (py - bl[1]) / bl[3];
              const d2 = dx * dx + dy * dy;
              if (d2 >= 1.25) continue;
              const edge = Math.sin(px * 0.08 + seed) * 0.06 + Math.cos(py * 0.11 - seed * 0.7) * 0.05;
              const d = Math.max(0, 1 - Math.sqrt(d2) + edge);
              if (d > maxD) {
                maxD = d;
                bestL = 0.56 - dy * 0.62 - dx * 0.14;
              }
            }
            if (flatBase && maxD > 0) {
              const bf = (py - ch * 0.76) / (ch * 0.24);
              if (bf > 0) maxD *= Math.max(0, 1 - bf * 0.9);
            }
            const idx = y * gw + x;
            dens[idx] = maxD;
            shade[idx] = Math.max(0, Math.min(1, bestL));
          }
        }
        return { cw, ch, gw, gh, scale, dens, shade, seed, canvas: null, key: '' };
      }

      function renderCumulus(cl, pal, isStorm) {
        const key = `${pal.cloudLit}|${pal.cloudMid}|${pal.cloudDark}|${pal.haze}|${isStorm}`;
        if (cl.canvas && cl.key === key) return cl.canvas;
        if (!cl.canvas) {
          cl.canvas = document.createElement('canvas');
          cl.canvas.width = cl.cw; cl.canvas.height = cl.ch;
        }
        const g = cl.canvas.getContext('2d');
        g.clearRect(0, 0, cl.cw, cl.ch);
        const cDeep = isStorm ? mix(pal.cloudDark, [20, 28, 40], 0.35) : pal.cloudDark;
        const cShd1 = mix(cDeep, pal.cloudMid, 0.45);
        const cMid  = isStorm ? mix(pal.cloudMid, [52, 66, 82], 0.25) : pal.cloudMid;
        const cWarm = mix(cMid, pal.cloudLit, 0.58);
        const cLit  = isStorm ? mix(pal.cloudLit, pal.cloudMid, 0.28) : pal.cloudLit;
        const tones = [cDeep, cShd1, cMid, cWarm, cLit];
        for (let y = 0; y < cl.gh; y++) {
          const hFrac = y / cl.gh;
          const baseFade = hFrac > 0.72 ? (hFrac - 0.72) / 0.28 : 0;
          for (let x = 0; x < cl.gw; x++) {
            const idx = y * cl.gw + x;
            const d = cl.dens[idx];
            if (d <= 0.03) continue;
            const b = BAYER4[y % 4][x % 4] / 16;
            if (d < 0.12 && b > d * 7.8) continue;
            let lv = cl.shade[idx];
            if (hFrac > 0.68) lv -= (hFrac - 0.68) * 0.65;
            if (d < 0.24 && y < cl.gh * 0.55) lv += 0.22;
            const fi = Math.max(0, Math.min(4, Math.round(lv * 3.8 + (b - 0.5) * 0.35)));
            let col = tones[fi];
            if (baseFade > 0) col = mix(col, pal.haze, baseFade * 0.62);
            g.fillStyle = rgbStr(col);
            g.fillRect(x * cl.scale, y * cl.scale, cl.scale, cl.scale);
          }
        }
        cl.key = key;
        return cl.canvas;
      }

      const CLOUD_TOWER_PERIOD = 2640;
      const CLOUD_TOWERS = [
        { x: -40,  yOff: 4, sp: createCumulusTower(101, 460, 224, [[88,186,92,48],[162,148,86,74],[232,110,94,104],[308,144,82,78],[376,184,78,44],[130,174,64,52],[268,162,74,58],[198,128,58,64]], false) },
        { x: 740,  yOff: 6, sp: createCumulusTower(203, 520, 248, [[96,204,96,50],[174,162,92,86],[258,108,106,118],[346,154,96,90],[428,196,86,52],[156,192,70,56],[304,180,82,66],[224,136,64,70]], false) },
        { x: 1580, yOff: 4, sp: createCumulusTower(307, 420, 198, [[84,164,86,44],[158,124,88,78],[236,104,88,92],[306,142,84,62],[356,174,62,36],[196,150,70,52]], false) },
        { x: 2140, yOff: 6, sp: createCumulusTower(409, 440, 214, [[92,178,94,46],[172,134,88,80],[256,116,94,96],[344,158,82,60],[392,188,52,32]], false) },
      ];
      const HIGH_CLOUD_PERIOD = 2160;
      const HIGH_CLOUDS = [
        { x: 120,  y: 48, sp: createCumulusTower(511, 210, 44, [[46,26,44,12],[102,22,56,16],[158,28,44,11]], true) },
        { x: 640,  y: 34, sp: createCumulusTower(521, 180, 38, [[42,22,40,10],[96,18,52,14],[144,24,36,9]], true) },
        { x: 1220, y: 56, sp: createCumulusTower(531, 240, 48, [[54,28,50,14],[120,22,64,18],[184,30,48,12]], true) },
        { x: 1760, y: 38, sp: createCumulusTower(541, 190, 40, [[44,24,42,11],[100,20,54,15],[152,26,38,10]], true) },
      ];

      // 3 Core Sea-Zone Palettes (Safe Shallows / Dangerous Storm / Sunken City)
      const ZONE_META = {
        safe: {
          waveAmp: 1.9, waveSpeed: 1.4, fogStrength: 0.30, reflStrength: 0.62,
          pal: {
            dawn:  { skyTop: '#3e628e', skyMid: '#869bb8', skyBot: '#f5ccb0', haze: '#f2d3bd', cloudLit: '#fff4e3', cloudMid: '#e6beb0', cloudDark: '#8a89a6', seaTop: '#5ca9b5', seaMid: '#2a6f82', seaBot: '#123d52', foam: '#eef9f7', farSil: '#6a94a8', midSil: '#467385', sun: '#ffe8ba' },
            day:   { skyTop: '#2379bf', skyMid: '#70bae3', skyBot: '#e8f5f3', haze: '#dcf1ef', cloudLit: '#ffffff', cloudMid: '#dcebf2', cloudDark: '#8fb4c9', seaTop: '#4bb8c4', seaMid: '#217f96', seaBot: '#0f4a63', foam: '#f5fefd', farSil: '#6d9fb3', midSil: '#3e7287', sun: '#fff8de' },
            dusk:  { skyTop: '#4b3f72', skyMid: '#b56e7a', skyBot: '#f7ba82', haze: '#efb48a', cloudLit: '#ffe2be', cloudMid: '#c9948f', cloudDark: '#5b5678', seaTop: '#49738c', seaMid: '#21455e', seaBot: '#0e2438', foam: '#fce4c7', farSil: '#6b657e', midSil: '#3c4559', sun: '#ffd89c' },
            night: { skyTop: '#071429', skyMid: '#122b4d', skyBot: '#294875', haze: '#234069', cloudLit: '#d8e8f7', cloudMid: '#6b8eb5', cloudDark: '#213a5e', seaTop: '#193d61', seaMid: '#0b243d', seaBot: '#051221', foam: '#a8d3ed', farSil: '#1e3657', midSil: '#12243b', sun: '#f2f7ff' },
          }
        },
        danger: {
          waveAmp: 4.5, waveSpeed: 2.6, fogStrength: 0.48, reflStrength: 0.42,
          pal: {
            dawn:  { skyTop: '#222d40', skyMid: '#445269', skyBot: '#868594', haze: '#7e8494', cloudLit: '#b6bcc9', cloudMid: '#636d82', cloudDark: '#2f384a', seaTop: '#3e5a6e', seaMid: '#1f374a', seaBot: '#0c1b26', foam: '#d2e4ea', farSil: '#4b5a6e', midSil: '#2e3c4d', sun: '#eccbb0' },
            day:   { skyTop: '#243447', skyMid: '#455970', skyBot: '#8194a3', haze: '#7b8fa0', cloudLit: '#b9cad9', cloudMid: '#5f7487', cloudDark: '#304052', seaTop: '#34586c', seaMid: '#1a384a', seaBot: '#0a1b26', foam: '#dcf0f5', farSil: '#4c5f73', midSil: '#2e4152', sun: '#e8f3f7' },
            dusk:  { skyTop: '#1a2133', skyMid: '#3f445c', skyBot: '#8c6e75', haze: '#7a6973', cloudLit: '#bd9c9f', cloudMid: '#5c536b', cloudDark: '#27293b', seaTop: '#2d4257', seaMid: '#162738', seaBot: '#08121c', foam: '#d5cddb', farSil: '#434357', midSil: '#262b3b', sun: '#f5be95' },
            night: { skyTop: '#060c17', skyMid: '#111c30', skyBot: '#243452', haze: '#1d2b45', cloudLit: '#5b7296', cloudMid: '#24334d', cloudDark: '#0e1626', seaTop: '#142638', seaMid: '#091521', seaBot: '#040910', foam: '#8cb0cc', farSil: '#192538', midSil: '#0e1724', sun: '#dce9fa' },
          }
        },
        sunken: {
          waveAmp: 1.0, waveSpeed: 0.85, fogStrength: 0.62, reflStrength: 0.78,
          pal: {
            dawn:  { skyTop: '#527382', skyMid: '#8faab0', skyBot: '#e0d6c5', haze: '#d3d9d1', cloudLit: '#f7f1e3', cloudMid: '#bbc7c5', cloudDark: '#7a9196', seaTop: '#76a49e', seaMid: '#437373', seaBot: '#22474d', foam: '#e6f2ed', farSil: '#869ea1', midSil: '#506769', sun: '#fff0cf' },
            day:   { skyTop: '#5e8c9e', skyMid: '#9bbec7', skyBot: '#d9e8e3', haze: '#cde0dc', cloudLit: '#f8fdfb', cloudMid: '#bad0d4', cloudDark: '#7c9ba6', seaTop: '#74ada6', seaMid: '#437975', seaBot: '#234f4f', foam: '#ecf7f4', farSil: '#86a3aa', midSil: '#4d686b', sun: '#f7fffa' },
            dusk:  { skyTop: '#33485c', skyMid: '#727f8c', skyBot: '#d9b091', haze: '#c7aa96', cloudLit: '#f2d0b1', cloudMid: '#a09396', cloudDark: '#525a69', seaTop: '#597a7d', seaMid: '#315259', seaBot: '#183038', foam: '#ebd8ca', farSil: '#6f7982', midSil: '#404b54', sun: '#ffd8a8' },
            night: { skyTop: '#0b1826', skyMid: '#1c3447', skyBot: '#385869', haze: '#2d4959', cloudLit: '#a7c5d4', cloudMid: '#486675', cloudDark: '#1b2f3b', seaTop: '#214752', seaMid: '#112c34', seaBot: '#07171c', foam: '#96c5cc', farSil: '#26404d', midSil: '#14262e', sun: '#e3f4f7' },
          }
        }
      };

      const SAFE_PERIOD = 2400;
      const SAFE_ITEMS = [
        { x: 340,  kind: 'buoy_truss' },
        { x: 1020, kind: 'shoal_long' },
        { x: 1640, kind: 'buoy_solar' },
        { x: 2140, kind: 'shoal_small' },
      ];
      const DANGER_PERIOD = 2640;
      const DANGER_ITEMS = [
        { x: 260,  kind: 'rig_lattice' },
        { x: 820,  kind: 'mine_field' },
        { x: 1380, kind: 'rig_collapsed' },
        { x: 1960, kind: 'buoy_hazard' },
      ];
      const CITY_FAR_PERIOD = 2680;
      const CITY_FAR_ITEMS = [
        { x: 130,  kind: 'tower_lean_r', w: 64, h: 166, seed: 1 },
        { x: 430,  kind: 'bridge_twin',  w: 396, h: 186, seed: 2 },
        { x: 980,  kind: 'tower_stepped',w: 78, h: 134, seed: 3 },
        { x: 1210, kind: 'tower_tall',   w: 54, h: 192, seed: 4 },
        { x: 1520, kind: 'bridge_single',w: 256, h: 158, seed: 5 },
        { x: 1940, kind: 'tower_lean_l', w: 70, h: 148, seed: 6 },
        { x: 2240, kind: 'tower_broad',  w: 96, h: 104, seed: 7 },
      ];
      const CITY_MID_PERIOD = 2480;
      const CITY_MID_ITEMS = [
        { x: 110,  kind: 'ruin_apt',     w: 102, h: 86, seed: 11 },
        { x: 440,  kind: 'rebar_cluster',w: 58,  h: 34, seed: 12 },
        { x: 760,  kind: 'overpass_gap', w: 240, h: 58, seed: 13 },
        { x: 1290, kind: 'ruin_office',  w: 78,  h: 104, seed: 14 },
        { x: 1610, kind: 'rebar_slab',   w: 64,  h: 30, seed: 15 },
        { x: 1890, kind: 'ruin_wide',    w: 128, h: 54, seed: 16 },
        { x: 2220, kind: 'overpass_end', w: 148, h: 52, seed: 17 },
      ];
      const STARS = Array.from({ length: 84 }, (_, i) => ({
        x: Math.floor(hash(i + 1) * W),
        y: Math.floor(hash(i + 91) * 250),
        size: i % 10 === 0 ? 2 : 1,
        cross: i % 24 === 0,
        phase: hash(i + 19) * Math.PI * 2,
        speed: 0.9 + hash(i + 37) * 1.9,
        tint: i % 5 === 0 ? '#a5f3fc' : i % 7 === 0 ? '#fde68a' : '#f8fafc',
      }));
      const BIO_TRAILS = Array.from({ length: 38 }, (_, i) => ({
        x: hash(i + 1201) * 1400,
        depth: 0.06 + hash(i + 1266) * 0.9,
        phase: hash(i + 1311) * Math.PI * 2,
        w: 12 + Math.floor(hash(i + 1399) * 24),
      }));
      const FG_GULLS = Array.from({ length: 4 }, (_, i) => ({
        x: hash(i + 81) * 1600,
        y: 44 + hash(i + 99) * 130,
        spd: 22 + hash(i + 123) * 18,
        phase: hash(i + 155) * Math.PI * 2,
        big: i === 0,
      }));
      const FG_FISH = [
        { phase: 0.0, period: 6.4, baseX: 210, dir: 1 },
        { phase: 2.9, period: 7.6, baseX: 740, dir: -1 },
      ];

      function mapZone(themeKey) {
        if (themeKey === 'sunken_abyss') return 'sunken';
        if (themeKey === 'cliff_storm' || themeKey === 'battle_oil' || themeKey === 'oil_derrick') return 'danger';
        return 'safe';
      }
      function getTod() {
        const w = WEATHERS[state.weatherIdx];
        if (w.bioGlow) return 'night';
        const hr = (state.clockMinutes % 1440) / 60;
        if (hr >= 20.0 || hr < 5.0) return 'night';
        if (hr < 7.2) return 'dawn';
        if (hr >= 17.2) return 'dusk';
        return 'day';
      }

      return {
        W, H, BASE_HY, hash, wrap, hexToRgb, mix, rgbStr,
        reflSky, reflCtx, renderCumulus, CLOUD_TOWER_PERIOD, CLOUD_TOWERS,
        HIGH_CLOUD_PERIOD, HIGH_CLOUDS, ZONE_META,
        SAFE_PERIOD, SAFE_ITEMS, DANGER_PERIOD, DANGER_ITEMS,
        CITY_FAR_PERIOD, CITY_FAR_ITEMS, CITY_MID_PERIOD, CITY_MID_ITEMS,
        STARS, BIO_TRAILS, FG_GULLS, FG_FISH, mapZone, getTod
      };
    })();

    function drawRegionalBackdropAndSea(scrollX, themeKey) {
      const B = _WW_BG;
      const th = REGION_THEMES[themeKey] || REGION_THEMES.shallows;
      const w = WEATHERS[state.weatherIdx];
      const zone = B.mapZone(themeKey);
      const tod = B.getTod();
      const isRain = w.rain > 0;
      const isMist = Boolean(w.mist);
      const isBio = Boolean(w.bioGlow);
      const meta = B.ZONE_META[zone];
      const rawPal = meta.pal[tod];
      const pal = {};
      for (const k in rawPal) pal[k] = B.hexToRgb(rawPal[k]);
      const horizonY = Math.round(330 - state.cameraY);
      const t = state.time;

      const drawSafeFar = (g, hy) => {
        const off = B.wrap(scrollX * 0.16, B.SAFE_PERIOD);
        const base = B.mix(pal.farSil, pal.haze, 0.34);
        const lit = B.mix(pal.farSil, pal.haze, 0.65);
        for (let i = 0; i < B.SAFE_ITEMS.length; i++) {
          const it = B.SAFE_ITEMS[i];
          for (const sh of [-B.SAFE_PERIOD, 0, B.SAFE_PERIOD]) {
            const x = Math.round(it.x - off + sh);
            if (x < -120 || x > B.W + 120) continue;
            const bob = Math.round(Math.sin(t * 1.6 + it.x * 0.05) * 1.4);
            if (it.kind === 'buoy_truss' || it.kind === 'buoy_solar') {
              g.fillStyle = B.rgbStr(base);
              g.fillRect(x, hy - 8 + bob, 22, 8);
              g.fillRect(x + 5, hy - 28 + bob, 3, 20);
              g.fillRect(x + 14, hy - 28 + bob, 3, 20);
              g.fillRect(x + 5, hy - 18 + bob, 12, 2);
              g.fillRect(x + 7, hy - 32 + bob, 8, 5);
              g.fillRect(x + 10, hy - 42 + bob, 2, 10);
              g.fillStyle = B.rgbStr(lit);
              g.fillRect(x + 5, hy - 28 + bob, 1, 20);
              if (Math.sin(t * 3.0 + it.x) > 0.15) {
                g.fillStyle = tod === 'night' ? '#38bdf8' : '#fef08a';
                g.fillRect(x + 9, hy - 44 + bob, 4, 3);
              }
            } else {
              const sw = it.kind === 'shoal_long' ? 98 : 60;
              g.fillStyle = B.rgbStr(B.mix(base, pal.haze, 0.32));
              g.fillRect(x, hy - 6, sw, 6);
              g.fillRect(x + 14, hy - 12, sw - 30, 6);
              g.fillRect(x + 28, hy - 16, Math.max(12, sw - 60), 4);
            }
          }
        }
      };

      const drawDangerFar = (g, hy) => {
        if (themeKey === 'cliff_storm') {
          g.fillStyle = B.rgbStr(B.mix(pal.farSil, [15, 23, 35], 0.45));
          g.beginPath();
          g.moveTo(460, hy); g.lineTo(590, hy - 135); g.lineTo(725, hy - 165); g.lineTo(880, hy - 95); g.lineTo(960, hy);
          g.fill();
        }
        const off = B.wrap(scrollX * 0.18, B.DANGER_PERIOD);
        const base = B.mix(pal.farSil, pal.haze, 0.25);
        const dark = B.mix(pal.farSil, [18, 26, 36], 0.32);
        for (let i = 0; i < B.DANGER_ITEMS.length; i++) {
          const it = B.DANGER_ITEMS[i];
          for (const sh of [-B.DANGER_PERIOD, 0, B.DANGER_PERIOD]) {
            const x = Math.round(it.x - off + sh);
            if (x < -160 || x > B.W + 160) continue;
            if (it.kind === 'rig_lattice' || it.kind === 'rig_collapsed') {
              const tilt = it.kind === 'rig_lattice' ? 0.14 : -0.2;
              g.fillStyle = B.rgbStr(base);
              for (let ry = 0; ry < 58; ry += 2) {
                const lx = Math.round(ry * tilt);
                g.fillRect(x + lx, hy - ry, 6, 2);
                g.fillRect(x + 46 + lx, hy - ry, 6, 2);
                if (ry % 12 === 0) g.fillRect(x + lx, hy - ry, 52, 2);
              }
              const dx = Math.round(58 * tilt);
              g.fillStyle = B.rgbStr(dark);
              g.fillRect(x - 8 + dx, hy - 64, 72, 8);
              g.fillStyle = B.rgbStr(base);
              g.fillRect(x + 8 + dx, hy - 78, 20, 14);
              for (let ty = 0; ty < 40; ty += 2) {
                const hw = Math.max(2, Math.round(10 - ty * 0.2));
                g.fillRect(x + 36 + dx - hw, hy - 64 - ty, hw * 2, 2);
              }
              if (Math.sin(t * 3.8 + it.x) > 0.1) {
                g.fillStyle = '#fb7185';
                g.fillRect(x + 34 + dx, hy - 106, 4, 4);
              }
            } else {
              const bob = Math.round(Math.sin(t * 2.5 + it.x * 0.03) * 2.2);
              g.fillStyle = B.rgbStr(dark);
              g.fillRect(x, hy - 8 + bob, 14, 10);
              g.fillRect(x + 6, hy - 12 + bob, 2, 4);
              g.fillRect(x - 3, hy - 6 + bob, 3, 2);
              g.fillRect(x + 14, hy - 6 + bob, 3, 2);
            }
          }
        }
      };

      const drawSunkenFar = (g, hy) => {
        const off = B.wrap(scrollX * 0.14, B.CITY_FAR_PERIOD);
        const body = B.mix(pal.farSil, pal.haze, 0.34);
        const lit = B.mix(pal.farSil, pal.haze, 0.62);
        const winCol = B.mix(pal.haze, pal.skyTop, 0.26);
        for (let i = 0; i < B.CITY_FAR_ITEMS.length; i++) {
          const b = B.CITY_FAR_ITEMS[i];
          for (const sh of [-B.CITY_FAR_PERIOD, 0, B.CITY_FAR_PERIOD]) {
            const x = Math.round(b.x - off + sh);
            if (x + b.w < -60 || x > B.W + 60) continue;
            if (b.kind === 'bridge_twin' || b.kind === 'bridge_single') {
              g.fillStyle = B.rgbStr(body);
              g.fillRect(x + 28, hy - b.h, 14, b.h);
              g.fillRect(x + 62, hy - b.h, 14, b.h);
              g.fillRect(x + 28, hy - b.h + 22, 48, 8);
              g.fillRect(x + 28, hy - b.h + 62, 48, 8);
              g.fillStyle = B.rgbStr(lit, 0.7);
              g.fillRect(x + 28, hy - b.h, 3, b.h);
              g.fillStyle = B.rgbStr(body);
              g.fillRect(x, hy - 46, 152, 8);
              if (b.kind === 'bridge_twin') {
                g.fillRect(x + 278, hy - 128, 12, 128);
                g.fillRect(x + 308, hy - 122, 12, 122);
                g.fillRect(x + 278, hy - 98, 42, 7);
                g.fillRect(x + 216, hy - 44, 178, 8);
                for (let cx = 0; cx < 204; cx += 2) {
                  const u = cx / 204;
                  const sag = Math.sin(u * Math.PI) * 58;
                  g.fillRect(x + 76 + cx, Math.round(hy - b.h + 18 + u * 50 + sag), 2, 2);
                }
              }
            } else {
              const lean = b.kind === 'tower_lean_r' ? 0.09 : b.kind === 'tower_lean_l' ? -0.09 : 0;
              for (let ry = 0; ry < b.h; ry += 2) {
                if (ry > b.h - 14 && ((ry + b.seed * 7) % 10 > 5)) continue;
                const lx = x + Math.round(ry * lean);
                g.fillStyle = B.rgbStr(body);
                g.fillRect(lx, hy - ry, b.w, 2);
                g.fillStyle = B.rgbStr(lit, 0.65);
                g.fillRect(lx, hy - ry, 4, 2);
                if (ry % 12 === 4 && ry < b.h - 16) {
                  g.fillStyle = B.rgbStr(winCol, 0.55);
                  for (let wx = 8; wx < b.w - 10; wx += 10) g.fillRect(lx + wx, hy - ry, 5, 6);
                }
              }
            }
          }
        }
      };

      const renderAbove = (g, hy) => {
        if (hy <= 0) return;
        const grad = g.createLinearGradient(0, 0, 0, hy);
        let topC = pal.skyTop, midC = pal.skyMid, botC = pal.skyBot;
        if (isRain) {
          topC = B.mix(topC, [36, 48, 62], 0.50);
          midC = B.mix(midC, [52, 66, 82], 0.42);
          botC = B.mix(botC, [92, 108, 122], 0.34);
        }
        if (isMist) {
          topC = B.mix(topC, pal.haze, 0.22);
          midC = B.mix(midC, pal.haze, 0.34);
          botC = B.mix(botC, pal.haze, 0.48);
        }
        grad.addColorStop(0, B.rgbStr(topC));
        grad.addColorStop(0.55, B.rgbStr(midC));
        grad.addColorStop(1, B.rgbStr(botC));
        g.fillStyle = grad;
        g.fillRect(0, 0, B.W, Math.max(0, hy + 2));

        // Stars & Moon / Sun halo
        if (tod === 'night' && !isRain) {
          for (let i = 0; i < B.STARS.length; i++) {
            const s = B.STARS[i];
            const sy = s.y - (B.BASE_HY - hy) * 0.45;
            if (sy < 0 || sy > hy - 20) continue;
            const tw = 0.25 + 0.75 * Math.abs(Math.sin(t * s.speed + s.phase));
            g.fillStyle = s.tint;
            g.globalAlpha = tw * (isMist ? 0.4 : 0.92);
            g.fillRect(s.x, Math.round(sy), s.size, s.size);
            if (s.cross && tw > 0.72) {
              g.globalAlpha = tw * 0.4;
              g.fillRect(s.x - 2, Math.round(sy), 6, 1);
              g.fillRect(s.x, Math.round(sy) - 2, 1, 6);
            }
          }
          g.globalAlpha = 1;
          // CELESTAY-style occasional shooting stars streaking across clear night sky
          for (let mi = 0; mi < 2; mi++) {
            const mCycle = (t * 0.19 + mi * 0.53) % 1;
            if (mCycle < 0.16) {
              const mp = mCycle / 0.16;
              const sx0 = 190 + mi * 460 + mp * 110;
              const sy0 = 26 + mi * 32 + mp * 44;
              const ma = Math.sin(mp * Math.PI) * 0.85;
              g.strokeStyle = `rgba(224, 242, 254, ${ma.toFixed(2)})`;
              g.lineWidth = 1.2;
              g.beginPath(); g.moveTo(sx0, sy0); g.lineTo(sx0 - 26, sy0 - 11); g.stroke();
              g.fillStyle = `rgba(255, 255, 255, ${ma.toFixed(2)})`;
              g.fillRect(Math.round(sx0), Math.round(sy0), 2, 2);
            }
          }
          const mx = 480, my = hy - 196;
          // Concentric CELESTAY stepped pixel moon halo rings + soft glow
          const halo = g.createRadialGradient(mx, my, 8, mx, my, 74);
          halo.addColorStop(0, B.rgbStr(pal.sun, 0.42));
          halo.addColorStop(0.45, B.rgbStr(pal.sun, 0.14));
          halo.addColorStop(1, B.rgbStr(pal.sun, 0));
          g.fillStyle = halo;
          g.fillRect(mx - 74, my - 74, 148, 148);
          g.strokeStyle = B.rgbStr(pal.sun, 0.13);
          g.lineWidth = 2;
          g.beginPath(); g.arc(mx, my, 28, 0, Math.PI * 2); g.stroke();
          g.strokeStyle = B.rgbStr(pal.sun, 0.07);
          g.beginPath(); g.arc(mx, my, 46, 0, Math.PI * 2); g.stroke();
          g.fillStyle = B.rgbStr(pal.sun);
          for (let dy = -14; dy <= 14; dy += 2) {
            for (let dx = -14; dx <= 14; dx += 2) {
              if (dx * dx + dy * dy <= 196) g.fillRect(mx + dx, Math.round(my + dy), 2, 2);
            }
          }
        } else if (!isRain) {
          const sx = tod === 'day' ? 480 : 656;
          const sy = tod === 'day' ? hy - 190 : hy - 64;
          const rad = tod === 'day' ? 140 : 190;
          const halo = g.createRadialGradient(sx, sy, 10, sx, sy, rad);
          halo.addColorStop(0, B.rgbStr(pal.sun, tod === 'day' ? 0.35 : 0.62));
          halo.addColorStop(0.35, B.rgbStr(pal.sun, tod === 'day' ? 0.14 : 0.24));
          halo.addColorStop(1, B.rgbStr(pal.sun, 0));
          g.fillStyle = halo;
          g.fillRect(sx - rad, sy - rad, rad * 2, rad * 2);
          if (tod === 'dusk' || tod === 'dawn') {
            g.fillStyle = B.rgbStr(pal.sun, 0.94);
            for (let dy = -20; dy <= 20; dy += 2) {
              if (sy + dy > hy) continue;
              for (let dx = -20; dx <= 20; dx += 2) {
                if (dx * dx + dy * dy <= 400) g.fillRect(sx + dx, Math.round(sy + dy), 2, 2);
              }
            }
          }
        }

        // Distant sheet lightning glow in storm rain
        if (isRain && (t % 6.1 > 5.78 && t % 6.1 < 5.95)) {
          g.fillStyle = 'rgba(218, 236, 255, 0.16)';
          g.fillRect(0, 0, B.W, hy);
        }

        const isStormClouds = zone === 'danger' || isRain;
        // High wispy cirrus
        const hOff = B.wrap(scrollX * 0.028 + t * 2.5, B.HIGH_CLOUD_PERIOD);
        for (let i = 0; i < B.HIGH_CLOUDS.length; i++) {
          const c = B.HIGH_CLOUDS[i];
          const img = B.renderCumulus(c.sp, pal, isStormClouds);
          const bx = Math.round(c.x - hOff);
          const by = Math.round(hy - B.BASE_HY + c.y);
          for (const sh of [-B.HIGH_CLOUD_PERIOD, 0, B.HIGH_CLOUD_PERIOD]) {
            const px = bx + sh;
            if (px + c.sp.cw >= 0 && px <= B.W) g.drawImage(img, px, by);
          }
        }
        // Giant horizon-hugging sculpted cumulus towers
        const tSpeed = zone === 'danger' ? 9.5 : 3.2;
        const tOff = B.wrap(scrollX * 0.048 + t * tSpeed, B.CLOUD_TOWER_PERIOD);
        for (let i = 0; i < B.CLOUD_TOWERS.length; i++) {
          const c = B.CLOUD_TOWERS[i];
          const img = B.renderCumulus(c.sp, pal, isStormClouds);
          const bx = Math.round(c.x - tOff);
          const by = Math.round(hy - c.sp.ch + c.yOff);
          for (const sh of [-B.CLOUD_TOWER_PERIOD, 0, B.CLOUD_TOWER_PERIOD]) {
            const px = bx + sh;
            if (px + c.sp.cw >= 0 && px <= B.W) g.drawImage(img, px, by);
          }
        }

        // Soft horizon mist veil blending clouds into sea line
        const hGrad = g.createLinearGradient(0, hy - 82, 0, hy);
        hGrad.addColorStop(0, B.rgbStr(pal.haze, 0));
        hGrad.addColorStop(1, B.rgbStr(pal.haze, isMist ? 0.54 : meta.fogStrength * 0.65));
        g.fillStyle = hGrad;
        g.fillRect(0, hy - 82, B.W, 82);

        // 3 Core Sea-Zone Lineless Far Landmarks (strictly NO skyscrapers in safe waters!)
        if (zone === 'safe') drawSafeFar(g, hy);
        else if (zone === 'danger') drawDangerFar(g, hy);
        else drawSunkenFar(g, hy);

        // Soft slanted atmospheric light shafts in clear/mist
        if (!isRain) {
          const shOff = B.wrap(scrollX * 0.07, 960);
          g.fillStyle = tod === 'night' ? 'rgba(170,220,255,0.032)' : B.rgbStr(pal.sun, 0.045);
          for (let i = 0; i < 3; i++) {
            const x0 = B.wrap(i * 340 + 60 - shOff, 1140) - 140;
            const sw = 48 + (i % 2) * 32;
            g.beginPath();
            g.moveTo(x0, 0); g.lineTo(x0 + sw, 0);
            g.lineTo(x0 - 110 + sw * 1.4, hy); g.lineTo(x0 - 110, hy);
            g.closePath(); g.fill();
          }
        }
      };

      // Render sky + clouds + landmarks into offscreen mirror buffer AND onto main canvas
      if (horizonY > 0) {
        B.reflCtx.clearRect(0, 0, B.W, Math.min(B.H, horizonY + 4));
        renderAbove(B.reflCtx, horizonY);
        ctx.drawImage(B.reflSky, 0, 0, B.W, Math.min(B.H, horizonY + 2), 0, 0, B.W, Math.min(B.H, horizonY + 2));
      }

      // True CELESTAY-style scanline-rippled inverted mirror water reflection
      if (horizonY < B.H) {
        const y0 = Math.max(0, horizonY);
        const seaH = B.H - y0;
        const og = ctx.createLinearGradient(0, y0, 0, B.H);
        og.addColorStop(0, B.rgbStr(pal.seaTop));
        og.addColorStop(0.45, B.rgbStr(pal.seaMid));
        og.addColorStop(1, B.rgbStr(pal.seaBot));
        ctx.fillStyle = og;
        ctx.fillRect(0, y0, B.W, seaH);

        if (horizonY > 4) {
          const reflAlpha = meta.reflStrength * (isRain ? 0.58 : isMist ? 0.78 : 1.0);
          ctx.save();
          for (let dy = 0; dy < seaH; dy += 2) {
            const srcY = Math.round(horizonY - 2 - dy * 1.12);
            if (srcY < 0) break;
            const depth = dy / Math.max(1, seaH);
            const waveOff = Math.round(
              Math.sin(t * (meta.waveSpeed * 1.25) + dy * 0.22) * (1.5 + depth * meta.waveAmp * 2.1) +
              Math.sin(t * 0.9 + dy * 0.08 + scrollX * 0.02) * (depth * 4.0)
            );
            ctx.globalAlpha = reflAlpha * (1 - depth * 0.58);
            ctx.drawImage(B.reflSky, 0, srcY, B.W, 2, waveOff, y0 + dy, B.W, 2);
          }
          ctx.restore();
        }

        // Soft horizon mist seam blending mirror into sky
        const hSeam = ctx.createLinearGradient(0, y0, 0, y0 + 18);
        hSeam.addColorStop(0, B.rgbStr(pal.haze, zone === 'sunken' ? 0.55 : 0.30));
        hSeam.addColorStop(1, B.rgbStr(pal.haze, 0));
        ctx.fillStyle = hSeam;
        ctx.fillRect(0, y0, B.W, 18);

        // Vertical sun/moon shimmer ribbon rippling across water
        if (!isRain) {
          const gx = tod === 'night' ? 480 : (tod === 'day' ? 480 : 656);
          for (let y = y0 + 2; y < B.H; y += 3) {
            const depth = (y - y0) / Math.max(1, seaH);
            const spread = 18 + depth * (tod === 'night' ? 76 : 112);
            const wob = Math.round(Math.sin(t * 2.4 + y * 0.16) * (4 + depth * 12));
            const len = Math.max(8, Math.round(spread * (0.4 + 0.56 * Math.sin(t * 1.8 + y * 0.42))));
            ctx.fillStyle = B.rgbStr(pal.sun, (tod === 'night' ? 0.44 : 0.26) * (1 - depth * 0.45));
            ctx.fillRect(Math.round(gx + wob - len / 2), y, len, 2);
          }
        }

        // Sunken City mid-ground half-submerged concrete ruins (ONLY in sunken zone!)
        if (zone === 'sunken') {
          const off = B.wrap(scrollX * 0.34, B.CITY_MID_PERIOD);
          const body = pal.midSil;
          const shade = B.mix(pal.midSil, [12, 20, 26], 0.34);
          const lit = B.mix(pal.midSil, pal.haze, 0.36);
          const moss = B.mix(body, [62, 98, 76], 0.45);
          const rust = B.mix(body, [124, 72, 52], 0.42);
          const baseY = horizonY + 12;
          for (let i = 0; i < B.CITY_MID_ITEMS.length; i++) {
            const r = B.CITY_MID_ITEMS[i];
            for (const sh of [-B.CITY_MID_PERIOD, 0, B.CITY_MID_PERIOD]) {
              const x = Math.round(r.x - off + sh);
              if (x + r.w < -60 || x > B.W + 60) continue;
              if (r.kind === 'overpass_gap' || r.kind === 'overpass_end') {
                ctx.fillStyle = B.rgbStr(body);
                ctx.fillRect(x + 18, baseY - 36, 18, 36);
                ctx.fillRect(x, baseY - 48, r.kind === 'overpass_gap' ? 96 : 136, 12);
                ctx.fillStyle = B.rgbStr(lit);
                ctx.fillRect(x, baseY - 48, r.kind === 'overpass_gap' ? 96 : 136, 3);
                if (r.kind === 'overpass_gap') {
                  ctx.fillStyle = B.rgbStr(body);
                  ctx.fillRect(x + 196, baseY - 36, 18, 36);
                  ctx.fillRect(x + 136, baseY - 48, 100, 12);
                  ctx.fillStyle = B.rgbStr(lit);
                  ctx.fillRect(x + 136, baseY - 48, 100, 3);
                  ctx.fillStyle = B.rgbStr(rust);
                  ctx.fillRect(x + 96, baseY - 44, 12, 3);
                  ctx.fillRect(x + 124, baseY - 42, 12, 3);
                }
              } else if (r.kind === 'rebar_cluster' || r.kind === 'rebar_slab') {
                ctx.fillStyle = B.rgbStr(body);
                ctx.fillRect(x, baseY - r.h + 8, r.w, r.h - 8);
                ctx.fillStyle = B.rgbStr(lit);
                ctx.fillRect(x + 2, baseY - r.h + 8, r.w - 4, 3);
                ctx.fillStyle = B.rgbStr(moss);
                ctx.fillRect(x, baseY - 6, r.w, 6);
                ctx.fillStyle = B.rgbStr(rust);
                for (let rx = x + 6; rx < x + r.w - 6; rx += 10) ctx.fillRect(rx, baseY - r.h - 4, 2, 12);
              } else {
                ctx.fillStyle = B.rgbStr(body);
                ctx.fillRect(x, baseY - r.h, r.w, r.h);
                ctx.fillStyle = B.rgbStr(lit);
                ctx.fillRect(x, baseY - r.h, 6, r.h);
                ctx.fillRect(x, baseY - r.h, r.w, 4);
                ctx.fillStyle = B.rgbStr(shade);
                ctx.fillRect(x + r.w - 8, baseY - r.h, 8, r.h);
                ctx.fillStyle = B.rgbStr(moss, 0.72);
                ctx.fillRect(x, baseY - 12, r.w, 12);
                for (let wy = baseY - r.h + 14; wy < baseY - 18; wy += 18) {
                  for (let wx = x + 12; wx < x + r.w - 16; wx += 16) {
                    ctx.fillStyle = B.rgbStr(shade);
                    ctx.fillRect(wx, wy, 9, 11);
                    ctx.fillStyle = B.rgbStr(pal.haze, 0.16);
                    ctx.fillRect(wx, wy, 3, 11);
                  }
                }
              }
              const refH = Math.min(54, Math.round(r.h * 0.65));
              for (let ry = 0; ry < refH; ry += 2) {
                const ws = Math.round(Math.sin(t * 2.1 + ry * 0.22 + x * 0.04) * (1.2 + ry * 0.09));
                ctx.fillStyle = B.rgbStr(shade, 0.34 * (1 - ry / refH));
                ctx.fillRect(x + ws, baseY + ry, r.w, 2);
              }
            }
          }
        }

        // Perspective rolling wave-crest glints & whitecaps
        const rowCount = 9;
        for (let r = 0; r < rowCount; r++) {
          const pp = (r + 0.5) / rowCount;
          const depth = pp * pp;
          const ry = Math.round(y0 + 6 + depth * (seaH - 14));
          const rowScroll = scrollX * (0.22 + depth * 0.96) + t * (12 + depth * 28);
          const period = 420 + r * 43;
          const count = zone === 'danger' ? 7 : 5;
          const waveLen = Math.round(12 + depth * (zone === 'danger' ? 40 : 28));
          for (let k = 0; k < count; k++) {
            const wx = Math.round(B.wrap(k * (period / count) + B.hash(r * 19 + k) * 55 - rowScroll, period + 80)) - 40;
            if (wx + waveLen < 0 || wx > B.W) continue;
            const bobY = ry + Math.round(Math.sin(t * meta.waveSpeed + k * 2.2 + r) * meta.waveAmp * (0.2 + depth * 0.55));
            const fa = 0.22 + depth * (zone === 'danger' ? 0.52 : 0.30);
            if (zone === 'danger') {
              ctx.fillStyle = B.rgbStr(pal.seaBot, 0.36 + depth * 0.22);
              ctx.fillRect(wx - 4, bobY + 2, waveLen + 8, 3);
            }
            ctx.fillStyle = isBio ? `rgba(34, 211, 238, ${Math.min(0.95, fa * 1.4).toFixed(2)})` : B.rgbStr(pal.foam, fa);
            ctx.fillRect(wx, bobY, waveLen, depth > 0.58 ? 2 : 1);
          }
        }

        // Bioluminescent cyan sea-firefly shimmer ribbons
        if (isBio) {
          for (let i = 0; i < B.BIO_TRAILS.length; i++) {
            const sp = B.BIO_TRAILS[i];
            const y = Math.round(y0 + 10 + sp.depth * (seaH - 18));
            const spd = 0.26 + sp.depth * 0.92;
            const x = Math.round(B.wrap(sp.x - scrollX * spd - t * 22, B.W + 80)) - 40;
            const glow = 0.22 + 0.78 * Math.abs(Math.sin(t * 2.4 + sp.phase));
            ctx.fillStyle = `rgba(34, 211, 238, ${(glow * 0.72).toFixed(2)})`;
            ctx.fillRect(x, y, sp.w, 2);
            if (glow > 0.68) {
              ctx.fillStyle = 'rgba(207, 250, 254, 0.95)';
              ctx.fillRect(x + Math.floor(sp.w * 0.45), y, 3, 2);
            }
          }
        }

        // Sparse atmospheric background life: sweeping gulls & leaping flying-fish in safe waters
        if (!isRain && horizonY > 80) {
          const gCol = B.rgbStr(B.mix(pal.farSil, [240, 245, 250], tod === 'night' ? 0.15 : 0.62), 0.72);
          ctx.fillStyle = gCol;
          for (let i = 0; i < B.FG_GULLS.length; i++) {
            const g = B.FG_GULLS[i];
            const gx = Math.round(B.wrap(g.x + t * g.spd - scrollX * 0.22, 1300)) - 140;
            const gy = Math.round(g.y + Math.sin(t * 1.4 + g.phase) * 8);
            if (gx < -30 || gx > B.W + 30 || gy > horizonY - 18) continue;
            const flap = Math.sin(t * 4.8 + g.phase) > 0 ? -2 : 2;
            const s = g.big ? 2 : 1;
            ctx.fillRect(gx - 4 * s, gy + flap, 3 * s, s);
            ctx.fillRect(gx - s, gy, 2 * s, s);
            ctx.fillRect(gx + s, gy + flap, 3 * s, s);
          }
        }
        if (zone === 'safe' && !isRain) {
          for (let i = 0; i < B.FG_FISH.length; i++) {
            const ff = B.FG_FISH[i];
            const u = ((t + ff.phase) % ff.period) / ff.period;
            if (u > 0.22) continue;
            const p = u / 0.22;
            const fx = Math.round(B.wrap(ff.baseX + ff.dir * p * 116 - scrollX * 0.45, B.W));
            const fy = Math.round(y0 + 38 - Math.sin(p * Math.PI) * 36);
            const tilt = p < 0.5 ? -2 : 2;
            ctx.fillStyle = B.rgbStr(pal.foam, 0.90);
            ctx.fillRect(fx - 4, fy, 8, 3);
            ctx.fillStyle = 'rgba(125, 211, 252, 0.80)';
            ctx.fillRect(fx - ff.dir * 6, fy + tilt, 3, 2);
            ctx.fillRect(fx + ff.dir * 3, fy - 1, 2, 2);
            if (p < 0.18 || p > 0.82) {
              const spSpread = Math.round((p < 0.18 ? p / 0.18 : (1 - p) / 0.18) * 10);
              ctx.fillStyle = B.rgbStr(pal.foam, 0.72);
              ctx.fillRect(fx - 6 - spSpread, y0 + 37, 5, 2);
              ctx.fillRect(fx + 2 + spSpread, y0 + 37, 5, 2);
              ctx.fillRect(fx - 2, y0 + 33 - Math.round(spSpread * 0.6), 2, 2);
            }
          }
          // Orion Blue & CELESTAY inspired lineless foreground sea-kelp ribbons & spray shimmer
          for (let ki = 0; ki < 4; ki++) {
            const kx = Math.round(B.wrap(ki * 290 + 95 - scrollX * 1.15 - t * 9, 1180)) - 100;
            const ky = Math.round(522 + Math.sin(t * 2.1 + ki * 2.1) * 3);
            ctx.fillStyle = 'rgba(13, 108, 102, 0.42)';
            ctx.fillRect(kx, ky, 38, 4);
            ctx.fillStyle = 'rgba(45, 212, 191, 0.28)';
            ctx.fillRect(kx + 8, ky - 2, 18, 2);
          }
          for (let si = 0; si < 6; si++) {
            const spX = Math.round(B.wrap(si * 173 - scrollX * 1.28 - t * 30, 1060)) - 50;
            const spY = Math.round(494 + ((si * 23) % 40) + Math.sin(t * 2.8 + si) * 3);
            const spA = (0.12 + 0.12 * Math.sin(t * 2.4 + si * 1.7)).toFixed(2);
            ctx.fillStyle = `rgba(224, 242, 254, ${spA})`;
            ctx.fillRect(spX, spY, 12 + (si % 3) * 7, 2);
          }
        }
      }
    }

    // --- RENDER ACT 1-1A: INDOOR PIXEL BIO-LAB + EXTERIOR CONCRETE BUNKER FACADE + ROCKY CLIFF + PARABOLIC DIVE ---
    function renderSeg1Lab() {
      drawRegionalBackdropAndSea(state.cameraX, 'cliff_storm');

      // Sculpted Coastal Granite Headland Rock Cliff Mass (x = 0 .. 1485, y = LAB_1F_Y .. 540, with crashing white surf at y=504!)
      const cliffRight = Math.round(1476 - state.cameraX);
      ctx.fillStyle = '#1a232d';
      ctx.beginPath();
      ctx.moveTo(Math.round(-state.cameraX), LAB_1F_Y + 18);
      ctx.lineTo(cliffRight, LAB_1F_Y + 18);
      ctx.lineTo(cliffRight - 22, 488);
      ctx.lineTo(cliffRight + 10, 515);
      ctx.lineTo(cliffRight - 18, 540);
      ctx.lineTo(Math.round(-state.cameraX), 540);
      ctx.closePath();
      ctx.fill();

      // Layered granite rock strata details on cliff face (no flat black rectangle!)
      ctx.fillStyle = '#25313e';
      for (let rx = 1040; rx < 1450; rx += 86) {
        const sx = Math.round(rx - state.cameraX);
        ctx.fillRect(sx, LAB_1F_Y + 26, 56, 14);
        ctx.fillRect(sx + 14, LAB_1F_Y + 52, 48, 16);
      }

      // Clean Steel-Concrete Floor Slab inside Lab (0..1120) & Rugged Granite Cliff Top (1120..1475)
      if (IMAGES.tileConcrete) {
        for (let tx = 0; tx < 1344; tx += 192) {
          ctx.drawImage(IMAGES.tileConcrete, 0, 0, 192, 26, Math.round(tx - state.cameraX), LAB_1F_Y, 192, 24);
        }
        ctx.drawImage(IMAGES.tileConcrete, 0, 0, 135, 26, Math.round(1344 - state.cameraX), LAB_1F_Y, 135, 24);
      }

      // Crashing white ocean surf at base of coastal cliff (x = 1435 .. 1760, y = 504)
      ctx.fillStyle = 'rgba(224, 242, 254, 0.72)';
      for (let wi = 0; wi < 9; wi++) {
        const fx = Math.round(1445 + wi * 32 - state.cameraX + Math.sin(state.time * 5 + wi) * 6);
        ctx.fillRect(fx, 504 + (wi % 2) * 3, 18, 3);
      }

      // Tapered Exterior Reinforced-Concrete Facility Outer Wall & Sloped Storm Buttress (x = 1085 .. 1255) eliminating vertical cut!
      {
        const bx = Math.round(1100 - state.cameraX);
        ctx.fillStyle = '#1e2630';
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + 54, 0);
        ctx.lineTo(bx + 132, LAB_1F_Y - 152);
        ctx.lineTo(bx + 132, LAB_1F_Y);
        ctx.lineTo(bx, LAB_1F_Y);
        ctx.closePath();
        ctx.fill();
        // Sloped concrete parapet cap & rusted expansion joints
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(bx + 52, 0);
        ctx.lineTo(bx + 130, LAB_1F_Y - 152);
        ctx.stroke();
        ctx.fillStyle = '#141a22';
        for (let jy = 48; jy < LAB_1F_Y - 155; jy += 56) {
          ctx.fillRect(bx + 6, jy, 44 + Math.floor(jy * 0.22), 3);
        }
      }

      // True Pixel-Grid Indoor Bio-Lab Backdrop (x = 0 .. 1122)
      if (IMAGES.bgOnshoreLab) {
        ctx.drawImage(IMAGES.bgOnshoreLab, Math.round(-state.cameraX), LAB_1F_Y - 486, 1122, 490);
      }
      {
        const tankPulse = 0.78 + 0.22 * Math.sin(state.time * 2.2);
        [132, 276, 444, 622, 818, 962].forEach((tx, idx) => {
          const gx = Math.round(tx - state.cameraX);
          if (gx < -110 || gx > 1070) return;
          const localP = tankPulse * (0.86 + 0.14 * Math.sin(state.time * 3.4 + idx * 1.3));
          const tg = ctx.createLinearGradient(gx, LAB_1F_Y - 126, gx, LAB_1F_Y + 4);
          tg.addColorStop(0, `rgba(74, 222, 128, ${(0.04 * localP).toFixed(3)})`);
          tg.addColorStop(0.75, `rgba(52, 211, 153, ${(0.15 * localP).toFixed(3)})`);
          tg.addColorStop(1, `rgba(110, 231, 183, ${(0.22 * localP).toFixed(3)})`);
          ctx.fillStyle = tg; ctx.fillRect(gx - 42, LAB_1F_Y - 126, 84, 130);
          ctx.fillStyle = `rgba(167, 243, 208, ${(0.26 * localP).toFixed(3)})`;
          ctx.fillRect(gx - 34, LAB_1F_Y - 2, 68, 2);
        });
        if (!state.flags.labDoorUnlocked) {
          const beacon = 0.45 + 0.55 * Math.abs(Math.sin(state.time * 3.2));
          [{ x: Math.round(661 - state.cameraX), y: LAB_2F_Y - 40, r: 135, a: 0.22 }, { x: Math.round(1018 - state.cameraX), y: LAB_1F_Y - 108, r: 165, a: 0.28 }].forEach((b) => {
            if (b.x < -b.r || b.x > 960 + b.r) return;
            const rg = ctx.createRadialGradient(b.x, b.y, 4, b.x, b.y, b.r);
            rg.addColorStop(0, `rgba(239, 68, 68, ${(b.a * beacon).toFixed(3)})`);
            rg.addColorStop(0.55, `rgba(185, 28, 28, ${(b.a * 0.38 * beacon).toFixed(3)})`);
            rg.addColorStop(1, 'rgba(185, 28, 28, 0)');
            ctx.fillStyle = rg; ctx.fillRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
          });
        }
      }

      // Stepped 0° Brutalist Reinforced-Concrete Exterior Superstructure bridging Indoor Wall (490px) -> Airlock Bunker (168px)!
      {
        const wx0 = Math.round(1110 - state.cameraX);
        if (wx0 > -320 && wx0 < 1020) {
          // Upper mechanical concrete tower block (x = 1110..1242, y = 34..LAB_1F_Y-160)
          ctx.fillStyle = '#242f3b';
          ctx.fillRect(wx0, 34, 132, LAB_1F_Y - 190);
          // Stepped mid-tier storm buttress wing (x = 1242..1314, y = 148..LAB_1F_Y-160)
          ctx.fillStyle = '#1e2833';
          ctx.fillRect(wx0 + 132, 148, 72, LAB_1F_Y - 304);
          // Crisp lit concrete bevels & expansion joints
          ctx.fillStyle = '#3d4d5e';
          ctx.fillRect(wx0, 34, 134, 5);
          ctx.fillRect(wx0 + 130, 34, 4, 118);
          ctx.fillRect(wx0 + 132, 148, 74, 4);
          ctx.fillRect(wx0 + 202, 148, 4, LAB_1F_Y - 304);
          // Industrial louvered storm exhaust grille + hazard stripe band
          ctx.fillStyle = '#111821';
          ctx.fillRect(wx0 + 26, 68, 78, 56);
          ctx.fillStyle = '#2d3a48';
          for (let ly = 74; ly < 120; ly += 8) ctx.fillRect(wx0 + 30, ly, 70, 3);
          // Hazard yellow/black chevron band along exterior concrete lintel
          ctx.fillStyle = '#ca8a04';
          ctx.fillRect(wx0 + 18, 214, 174, 8);
          ctx.fillStyle = '#111821';
          for (let hx = wx0 + 22; hx < wx0 + 188; hx += 16) ctx.fillRect(hx, 214, 7, 8);
          // Vertical concrete partition pilaster at x = 1110
          ctx.fillStyle = '#334155';
          ctx.fillRect(wx0, 0, 16, LAB_1F_Y - 152);
          ctx.fillStyle = '#0f161e';
          ctx.fillRect(wx0 + 16, 0, 3, LAB_1F_Y - 152);
          // Blinking red coastal storm beacon on roof eave + downward bulkhead security floodlight
          const blink = 0.45 + 0.5 * Math.sin(state.time * 5.2);
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(wx0 + 124, 24, 8, 10);
          const rg = ctx.createRadialGradient(wx0 + 128, 28, 2, wx0 + 128, 28, 34);
          rg.addColorStop(0, `rgba(248, 113, 113, ${(0.65 * blink).toFixed(2)})`);
          rg.addColorStop(1, 'rgba(248, 113, 113, 0)');
          ctx.fillStyle = rg;
          ctx.fillRect(wx0 + 94, -6, 68, 68);
          // Exterior wall floodlight cone illuminating the airlock roof & cliff rain
          const lg = ctx.createLinearGradient(wx0 + 168, 176, wx0 + 210, LAB_1F_Y);
          lg.addColorStop(0, 'rgba(253, 224, 71, 0.28)');
          lg.addColorStop(1, 'rgba(253, 224, 71, 0)');
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.moveTo(wx0 + 164, 176); ctx.lineTo(wx0 + 174, 176);
          ctx.lineTo(wx0 + 265, LAB_1F_Y); ctx.lineTo(wx0 + 125, LAB_1F_Y);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(wx0 + 165, 172, 9, 5);
        }
      }

      // Seamless Exterior Concrete Bunker Blast-Door Facade bridging Lab Right Edge onto the Cliff (x = 1038 .. 1334)!
      if (IMAGES.labBunkerExt) {
        ctx.drawImage(IMAGES.labBunkerExt, Math.round(1038 - state.cameraX), LAB_1F_Y - 166, 296, 168);
      }

      // Cliff-Edge Rusted Steel Bollard, Broken Guard Post & Wind-Whipped Sea Spray at Jump Point (x = 1442..1470)
      {
        const jx = Math.round(1446 - state.cameraX);
        if (jx > -60 && jx < 1000) {
          ctx.fillStyle = '#334155';
          ctx.fillRect(jx, LAB_1F_Y - 26, 6, 26);
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(jx, LAB_1F_Y - 24, 6, 5);
          if (state.flags.labDoorUnlocked) {
            // Diegetic visual pull: pulsing amber cliff beacon & seaward wind-gust pixel chevrons
            for (let wi = 0; wi < 3; wi++) {
              const wp = (state.time * 1.6 + wi * 0.33) % 1;
              const wx = Math.round(jx - 18 + wp * 34);
              const wy = Math.round(LAB_1F_Y - 42 + wi * 9 - Math.sin(wp * Math.PI) * 5);
              ctx.fillStyle = `rgba(253, 224, 71, ${(0.78 * (1 - wp)).toFixed(2)})`;
              ctx.fillRect(wx, wy, 8, 2);
              ctx.fillRect(wx + 6, wy - 2, 2, 6);
            }
          }
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(jx + 1, LAB_1F_Y - 29, 4, 3);
          // Rising cliff-face storm spray droplets
          for (let si = 0; si < 6; si++) {
            const ph = (state.time * 1.8 + si * 0.19) % 1;
            const sy = Math.round(502 - ph * 64);
            const sx = Math.round(jx + 22 - ph * 18 + Math.sin(si * 3) * 6);
            ctx.fillStyle = `rgba(224, 242, 254, ${(0.62 * (1 - ph)).toFixed(2)})`;
            ctx.fillRect(sx, sy, 3, 3);
          }
        }
      }

      // 2F Steel Maintenance Catwalk (x = 176 .. 884) + BOTH Left (432) & Right (856) Vertical Iron Ladders!
      if (IMAGES.tileCatwalk) {
        for (let tx = 176; tx < 880; tx += 176) {
          ctx.drawImage(IMAGES.tileCatwalk, Math.round(tx - state.cameraX), LAB_2F_Y - 44, 176, 68);
        }
      }
      if (IMAGES.tileLadder) {
        ctx.drawImage(IMAGES.tileLadder, Math.round(432 - 20 - state.cameraX), LAB_2F_Y - 6, 40, LAB_1F_Y - LAB_2F_Y + 8);
        ctx.drawImage(IMAGES.tileLadder, Math.round(856 - 20 - state.cameraX), LAB_2F_Y - 6, 40, LAB_1F_Y - LAB_2F_Y + 8);
      }

      // 2F Red Emergency Lever (x = 660) & Right Blast Door Laser Bolt (x = 1044)
      const levX = Math.round(650 - state.cameraX), levY = LAB_2F_Y - 52;
      ctx.fillStyle = '#27313d';
      ctx.fillRect(levX, levY, 22, 30);
      // Ambient rising green pixel bubbles inside indoor bio-tanks (x = 95..950)
      for (let bi = 0; bi < 14; bi++) {
        const tankX = 115 + (bi % 7) * 128 + ((bi * 19) % 34) - state.cameraX;
        if (tankX < -20 || tankX > 980) continue;
        const cycle = (state.time * (0.45 + (bi % 3) * 0.14) + bi * 0.37) % 1;
        const by = Math.round(LAB_1F_Y - 26 - cycle * 112);
        const bx = Math.round(tankX + Math.sin(state.time * 3.1 + bi) * 3);
        ctx.fillStyle = `rgba(134, 239, 172, ${(0.55 * (1 - cycle * 0.6)).toFixed(2)})`;
        ctx.fillRect(bx, by, (bi % 2) ? 3 : 2, (bi % 2) ? 3 : 2);
      }
      // 2F Emergency Switch & 1F Exit Door pulsing red/green status LEDs
      const ledPulse = 0.55 + 0.45 * Math.sin(state.time * 6.0);
      const ledCol = state.flags.labDoorUnlocked ? '#22c55e' : '#ef4444';
      ctx.fillStyle = ledCol;
      ctx.fillRect(levX + 7, levY + (state.flags.labDoorUnlocked ? 16 : 5), 8, 9);
      const swHalo = ctx.createRadialGradient(levX + 11, levY + 10, 2, levX + 11, levY + 10, 24);
      swHalo.addColorStop(0, state.flags.labDoorUnlocked ? 'rgba(34,197,94,0.48)' : `rgba(239,68,68,${(0.58 * ledPulse).toFixed(2)})`);
      swHalo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = swHalo;
      ctx.fillRect(levX - 14, levY - 14, 50, 50);
      if (!state.flags.labDoorUnlocked && levX > -40 && levX < 960) {
        const swBob = Math.round(Math.sin(state.time * 4.2) * 2);
        ctx.fillStyle = 'rgba(15, 22, 31, 0.88)';
        ctx.fillRect(levX - 24, levY - 24 + swBob, 70, 17);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(levX - 24, levY - 24 + swBob, 2, 2); ctx.fillRect(levX + 44, levY - 24 + swBob, 2, 2);
        ctx.fillStyle = '#fca5a5';
        ctx.font = 'bold 10px "Inter", "Noto Sans SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('▼ 应急闸', levX + 11, levY - 12 + swBob);
      }
      // Compact riveted 1-1A Lab Escape Status Plaque (top-center, y=54..80)
      const lpx = 290, lpy = 54, lpw = 380, lph = 26;
      ctx.fillStyle = 'rgba(15, 22, 31, 0.88)';
      ctx.fillRect(lpx, lpy, lpw, lph);
      ctx.fillStyle = state.flags.labDoorUnlocked ? '#34d399' : '#ef4444';
      ctx.fillRect(lpx, lpy, 3, 3); ctx.fillRect(lpx + lpw - 3, lpy, 3, 3);
      ctx.fillRect(lpx, lpy + lph - 3, 3, 3); ctx.fillRect(lpx + lpw - 3, lpy + lph - 3, 3, 3);
      ctx.fillStyle = state.flags.labDoorUnlocked ? '#6ee7b7' : '#fecaca';
      ctx.font = 'bold 11px "Inter", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        state.flags.labDoorUnlocked
          ? '🟢 气闸已解锁 · 向右冲出实验室跃下海崖逃生'
          : '🔴 气闸封锁 · 爬梯上二层拉下红色应急闸',
        lpx + lpw / 2,
        lpy + 17
      );
      const doorLedX = Math.round(1026 - state.cameraX);
      if (doorLedX > -30 && doorLedX < 990) {
        ctx.fillStyle = '#111821';
        ctx.fillRect(doorLedX - 6, LAB_1F_Y - 124, 12, 10);
        ctx.fillStyle = ledCol;
        ctx.fillRect(doorLedX - 3, LAB_1F_Y - 121, 6, 4);
      }
      {
        const lx = Math.round(1044 - state.cameraX);
        if (lx > -30 && lx < 990) {
          if (!state.flags.labDoorUnlocked) {
            const lasP = 0.72 + 0.28 * Math.sin(state.time * 14);
            const lg = ctx.createLinearGradient(lx - 14, LAB_1F_Y - 130, lx + 21, LAB_1F_Y - 130);
            lg.addColorStop(0, 'rgba(239, 68, 68, 0)');
            lg.addColorStop(0.5, `rgba(239, 68, 68, ${(0.42 * lasP).toFixed(2)})`);
            lg.addColorStop(1, 'rgba(239, 68, 68, 0)');
            ctx.fillStyle = lg;
            ctx.fillRect(lx - 14, LAB_1F_Y - 130, 35, 130);
            ctx.fillStyle = `rgba(239, 68, 68, ${(0.82 * lasP).toFixed(2)})`;
            ctx.fillRect(lx, LAB_1F_Y - 130, 7, 130);
            ctx.fillStyle = `rgba(254, 226, 226, ${(0.92 * lasP).toFixed(2)})`;
            ctx.fillRect(lx + 2, LAB_1F_Y - 130, 3, 130);
            // Top & bottom steel emitter nodes
            ctx.fillStyle = '#334155';
            ctx.fillRect(lx - 3, LAB_1F_Y - 134, 13, 6);
            ctx.fillRect(lx - 3, LAB_1F_Y - 5, 13, 6);
          } else {
            // Subtle emerald unlocked clearance beacon on top emitter
            ctx.fillStyle = '#334155';
            ctx.fillRect(lx - 3, LAB_1F_Y - 134, 13, 6);
            ctx.fillStyle = '#34d399';
            ctx.fillRect(lx + 1, LAB_1F_Y - 132, 5, 3);
          }
        }
      }

      // 1F Electrified Green Nutrient Spill (x = 520 .. 775)
      const pudX = Math.round(520 - state.cameraX), pudY = LAB_1F_Y - 4;
      const spillPulse = 0.16 + Math.sin(state.time * 4.5) * 0.06;
      const spillGlow = ctx.createLinearGradient(pudX, pudY - 18, pudX, pudY + 5);
      spillGlow.addColorStop(0, 'rgba(56, 189, 248, 0)');
      spillGlow.addColorStop(1, `rgba(74, 222, 128, ${spillPulse.toFixed(2)})`);
      ctx.fillStyle = spillGlow;
      ctx.fillRect(pudX - 4, pudY - 18, 263, 23);
      ctx.fillStyle = 'rgba(74, 222, 128, 0.62)';
      ctx.fillRect(pudX, pudY, 255, 5);
      ctx.fillStyle = 'rgba(187, 247, 208, 0.45)';
      ctx.fillRect(pudX + 6, pudY + 1, 243, 1);
      if (Math.floor(state.time * 12) % 2 === 0) {
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pudX + 28, pudY); ctx.lineTo(pudX + 52, pudY - 15); ctx.lineTo(pudX + 78, pudY - 2);
        ctx.moveTo(pudX + 165, pudY); ctx.lineTo(pudX + 192, pudY - 17); ctx.lineTo(pudX + 215, pudY - 2);
        ctx.stroke();
      }
      for (let sp = 0; sp < 6; sp++) {
        const spLife = (state.time * 2.2 + sp * 0.31) % 1;
        const spCycle = Math.floor(state.time * 2.2 + sp * 0.31);
        const spX = Math.round(pudX + 18 + ((sp * 43 + spCycle * 19) % 220));
        const spY = Math.round(pudY - 2 - Math.sin(spLife * Math.PI) * (12 + (sp % 3) * 5));
        ctx.fillStyle = sp % 2 === 0
          ? `rgba(125, 211, 252, ${(1 - spLife).toFixed(2)})`
          : `rgba(253, 224, 71, ${(1 - spLife).toFixed(2)})`;
        ctx.fillRect(spX, spY, 2, 2);
      }

      // Draw 37号 (Flat-footed idle, walking, 4-frame pure back-view climbing, or parabolic cliff-dive leap!)
      const p = state.player;
      if (p.mode === 'cliff_jump') {
        if (p.vy > -40 && IMAGES.sanqiTankSwim) {
          ctx.save();
          ctx.translate(Math.round(p.x - state.cameraX), Math.round(p.y - 24));
          ctx.rotate(0.45);
          ctx.drawImage(IMAGES.sanqiTankSwim, 0, 0, 96, 96, -48, -48, 96, 96);
          ctx.restore();
        } else {
          drawHeroSprite(IMAGES.sanqiTanktop, 0, p.x - state.cameraX, p.y, 1, 1, false);
        }
      } else {
        const isClimb = p.mode === 'climb';
        let f = 8;
        if (isClimb) f = 10 + (Math.floor(p.climbDist / CLIMB_STRIDE_PX) % 4);
        else if (p.actionTimer > 0) f = p.actionFrame;
        else if (p.moving) f = Math.floor(p.walkDist / WALK_STRIDE_PX) % 8;
        drawHeroSprite(IMAGES.sanqiTanktop, f, p.x - state.cameraX, p.y, p.face, 1, isClimb, 0.3, !p.moving && p.actionTimer <= 0);
      }

      // Cliff-dive water splash droplets
      state.diveParticles.forEach((pt) => {
        ctx.fillStyle = `rgba(224, 242, 254, ${pt.alpha})`;
        ctx.fillRect(Math.round(pt.x - state.cameraX), Math.round(pt.y), Math.round(pt.r), Math.round(pt.r));
      });
    }

    // --- RENDER ACT 1-1B: BENCHMARKED TO DAVE THE DIVER UNDERWATER CANYON ---
    function renderSeg1Dive() {
      const cx = state.cameraX, cy = state.cameraY;
      const surfY = Math.round(108 - cy);

      // 1) Stormy Night Sky Strip Above Water Surface (y < surfY)
      if (surfY > 0) {
        const sg = ctx.createLinearGradient(0, 0, 0, surfY);
        sg.addColorStop(0, '#0a121c');
        sg.addColorStop(1, '#1c3147');
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, 960, surfY);
      }

      const depthT = Math.max(0, Math.min(1, cy / 320));
      const lerpC = (a, b, t) => Math.round(a + (b - a) * t);
      const ug = ctx.createLinearGradient(0, Math.max(0, surfY), 0, 540);
      ug.addColorStop(0, `rgb(${lerpC(22, 11, depthT)},${lerpC(112, 58, depthT)},${lerpC(146, 90, depthT)})`);
      ug.addColorStop(0.32, `rgb(${lerpC(13, 8, depthT)},${lerpC(68, 36, depthT)},${lerpC(102, 66, depthT)})`);
      ug.addColorStop(0.76, '#08213a');
      ug.addColorStop(1, `rgb(${lerpC(6, 4, depthT)},${lerpC(26, 15, depthT)},${lerpC(48, 31, depthT)})`);
      ctx.fillStyle = ug;
      ctx.fillRect(0, Math.max(0, surfY), 960, 540 - Math.max(0, surfY));

      const snellTop = Math.max(0, surfY);
      if (surfY > -140 && surfY < 540) {
        const snell = ctx.createLinearGradient(0, snellTop, 0, snellTop + 120);
        snell.addColorStop(0, 'rgba(186, 242, 255, 0.34)');
        snell.addColorStop(0.28, 'rgba(103, 232, 249, 0.14)');
        snell.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = snell;
        ctx.fillRect(0, snellTop, 960, 120);
      }

      for (let i = 0; i < 7; i++) {
        const drift = Math.sin(state.time * 0.55 + i * 1.4) * 18;
        const rayX = ((i * 195 + drift - cx * 0.28) % 1365 + 1365) % 1365 - 180;
        const topW = 36 + (i % 3) * 20;
        const botW = topW + 68 + (i % 2) * 24;
        const rayLen = 330 + (i % 3) * 65;
        const alpha = (0.045 + 0.032 * (0.5 + 0.5 * Math.sin(state.time * 1.15 + i * 2.1))) * (1 - depthT * 0.45);
        const rg = ctx.createLinearGradient(rayX, snellTop, rayX - 95, snellTop + rayLen);
        rg.addColorStop(0, `rgba(186, 242, 255, ${(alpha * 1.45).toFixed(3)})`);
        rg.addColorStop(0.45, `rgba(103, 232, 249, ${alpha.toFixed(3)})`);
        rg.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(rayX, snellTop);
        ctx.lineTo(rayX + topW, snellTop);
        ctx.lineTo(rayX - 60 + botW * 0.5, snellTop + rayLen);
        ctx.lineTo(rayX - 60 - botW * 0.5, snellTop + rayLen);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = '#07223a';
      ctx.beginPath(); ctx.moveTo(0, 540);
      for (let rx = 0; rx <= 960; rx += 24) {
        const wx = rx + cx * 0.14;
        ctx.lineTo(rx, Math.round(372 - cy * 0.18 + Math.sin(wx * 0.0042) * 44 + Math.cos(wx * 0.011 + 1.3) * 20 + Math.sin(wx * 0.024 + 0.7) * 8));
      }
      ctx.lineTo(960, 540); ctx.closePath(); ctx.fill();

      [
        { x: 140, w: 54, h: 175, slant: -5, gap: true }, { x: 330, w: 38, h: 120, slant: 2, gap: false },
        { x: 560, w: 72, h: 205, slant: 6, gap: true }, { x: 820, w: 46, h: 148, slant: -3, gap: false },
        { x: 1090, w: 62, h: 185, slant: 4, gap: true }, { x: 1320, w: 40, h: 132, slant: -2, gap: false }
      ].forEach((tw, ti) => {
        const tx = Math.round(tw.x - cx * 0.30);
        if (tx < -100 || tx > 1060) return;
        const baseY = Math.round(525 - cy * 0.28), topY = baseY - tw.h;
        ctx.fillStyle = ti % 2 === 0 ? 'rgba(9, 34, 56, 0.72)' : 'rgba(11, 40, 65, 0.56)';
        ctx.beginPath();
        ctx.moveTo(tx, baseY); ctx.lineTo(tx + tw.slant, topY + (tw.gap ? 16 : 0));
        ctx.lineTo(tx + tw.slant + tw.w * 0.62, topY); ctx.lineTo(tx + tw.slant + tw.w, topY + 22);
        ctx.lineTo(tx + tw.w, baseY); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
        for (let wy = topY + 34; wy < baseY - 24; wy += 18) {
          for (let wx = 8; wx < tw.w - 12; wx += 14) {
            if ((wx + wy + ti * 7) % 3 !== 0) ctx.fillRect(tx + wx + Math.round(tw.slant * 0.5), wy, 6, 8);
          }
        }
      });

      for (let m = 0; m < 2; m++) {
        const mx = Math.round((((state.time * (16 + m * 6) + m * 680) % 1300) - 160) - cx * 0.22);
        const my = Math.round((255 + m * 125) + Math.sin(state.time * 0.9 + m * 2.4) * 14 - cy * 0.25);
        const wing = Math.round(Math.sin(state.time * 2.4 + m) * 5);
        if (mx > -90 && mx < 1050 && my > surfY + 24 && my < 510) {
          ctx.fillStyle = 'rgba(12, 46, 74, 0.52)';
          ctx.fillRect(mx - 22, my - 3, 44, 6);
          ctx.fillRect(mx - 14, my - 6 + wing, 24, 4); ctx.fillRect(mx - 14, my + 2 - wing, 24, 4);
          ctx.fillRect(mx - 6, my - 9 + wing, 10, 4); ctx.fillRect(mx - 36, my - 1, 16, 2);
        }
      }

      const fogG = ctx.createLinearGradient(0, 320, 0, 540);
      fogG.addColorStop(0, 'rgba(7, 30, 52, 0)'); fogG.addColorStop(1, 'rgba(6, 23, 42, 0.72)');
      ctx.fillStyle = fogG; ctx.fillRect(0, 320, 960, 220);

      for (let bi = 0; bi < 11; bi++) {
        const kx = Math.round((bi * 168 + 60 - cx * 0.46) % 1848);
        if (kx < -30 || kx > 990) continue;
        const kh = 9 + (bi % 4) * 2, kBase = Math.round(520 - cy * 0.34);
        ctx.fillStyle = 'rgba(10, 58, 72, 0.45)';
        for (let s = 0; s < kh; s++) {
          ctx.fillRect(kx + Math.round(Math.sin(state.time * 1.4 + bi * 1.3 + s * 0.42) * (s * 1.2)), kBase - s * 10, 4 + (s < 3 ? 2 : 0), 11);
        }
      }

      // 3) PHYSICAL ARMED PATROL BOATS ON WATER SURFACE + PIVOTING UNDER-HULL SEARCHLIGHT CONES!
      PATROL_BOATS.forEach((pb) => {
        const worldBoatX = pb.baseX + Math.sin(state.time * pb.spd + pb.phase) * pb.amp;
        const bob = Math.sin(state.time * 2.4 + pb.phase) * 2.5;
        const bx = Math.round(worldBoatX - cx);
        const by = Math.round(108 - 88 + bob - cy); // Entire patrol boat sits cleanly in y=20..141 on wave line y=108!

        // Pivoting volumetric searchlight cone originating strictly from the boat's physical under-bow searchlight lens!
        const lensX = bx - 54;
        const lensY = by + 105;
        const angle = Math.sin(state.time * 1.45 + pb.phase) * 0.36;
        const beamLen = 520;
        const endCenterX = lensX + Math.tan(angle) * beamLen;

        const bg = ctx.createLinearGradient(lensX, lensY, endCenterX, lensY + beamLen);
        bg.addColorStop(0, 'rgba(254, 202, 202, 0.48)');
        bg.addColorStop(0.25, 'rgba(239, 68, 68, 0.26)');
        bg.addColorStop(1, 'rgba(239, 68, 68, 0.02)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.moveTo(lensX - 7, lensY);
        ctx.lineTo(lensX + 7, lensY);
        ctx.lineTo(endCenterX + 86, lensY + beamLen);
        ctx.lineTo(endCenterX - 86, lensY + beamLen);
        ctx.closePath();
        ctx.fill();

        // Draw the Physical Surface Patrol Boat Hull + Pure 0° Surface Wake & Under-Hull Engine Bubbles!
        if (IMAGES.patrolBoatSurf && bx > -240 && bx < 1180) {
          const moveDir = Math.cos(state.time * pb.spd + pb.phase) >= 0 ? 1 : -1;
          const wakeSign = -moveDir;
          const sternX = bx + wakeSign * 86;
          // Pure 0° flat horizontal surface wake foam streaks trailing behind moving patrol boat
          for (let wi = 0; wi < 5; wi++) {
            const wp = (state.time * 1.4 + wi * 0.2 + pb.phase) % 1;
            const wx = Math.round(sternX + wakeSign * wp * 78);
            const ww = Math.max(4, Math.round(18 * (1 - wp)));
            ctx.fillStyle = `rgba(224, 242, 254, ${(0.58 * (1 - wp)).toFixed(2)})`;
            ctx.fillRect(wx, Math.round(surfY + 1 + (wi % 2)), ww, 2);
          }
          // Under-hull propeller bubbles trailing beneath stern
          for (let bi = 0; bi < 4; bi++) {
            const bp = (state.time * 1.1 + bi * 0.25 + pb.phase) % 1;
            const ubx = Math.round(sternX + wakeSign * bp * 44);
            const uby = Math.round(surfY + 10 + Math.sin(state.time * 6 + bi) * 3 + bp * 12);
            ctx.fillStyle = `rgba(186, 230, 253, ${(0.55 * (1 - bp)).toFixed(2)})`;
            ctx.fillRect(ubx, uby, 2, 2);
          }
          ctx.drawImage(IMAGES.patrolBoatSurf, bx - 108, by, 216, 121);
        }
        // Bright glowing lens hotspot right on the under-bow projector!
        ctx.fillStyle = '#fef2f2';
        ctx.beginPath(); ctx.arc(lensX, lensY, 5, 0, Math.PI * 2); ctx.fill();
      });

      if (surfY > -16 && surfY < 540) {
        // CELESTAY-style Fresnel refraction sheen + luminous dual-wave meniscus ribbon
        const refG = ctx.createLinearGradient(0, Math.max(0, surfY - 2), 0, surfY + 26);
        refG.addColorStop(0, 'rgba(224, 242, 254, 0.55)');
        refG.addColorStop(0.28, 'rgba(125, 211, 252, 0.28)');
        refG.addColorStop(1, 'rgba(14, 116, 144, 0)');
        ctx.fillStyle = refG;
        ctx.fillRect(0, Math.max(0, surfY - 2), 960, 28);
        for (let wx = 0; wx < 960; wx += 4) {
          const wy = surfY + Math.round(Math.sin(state.time * 3.1 + (wx + cx) * 0.032) * 2.2 + Math.cos(state.time * 1.9 + (wx + cx) * 0.075) * 1.1);
          ctx.fillStyle = 'rgba(125, 211, 252, 0.58)'; ctx.fillRect(wx, wy + 2, 4, 3);
          ctx.fillStyle = (wx + Math.floor(state.time * 24)) % 16 < 10 ? 'rgba(240, 249, 255, 0.92)' : 'rgba(186, 230, 253, 0.78)';
          ctx.fillRect(wx, wy, 4, 2);
        }
        ctx.fillStyle = 'rgba(186, 230, 253, 0.30)';
        for (let wx = 0; wx < 960; wx += 26) {
          const wy = surfY + 8 + Math.round(Math.sin(state.time * 4.2 + (wx + cx) * 0.06) * 2);
          ctx.fillRect(wx, wy, 12, 1);
        }
      }
      const cliffEdgeX = (wy) => 176 + Math.round(Math.sin(wy * 0.017) * 18) + Math.round(Math.cos(wy * 0.041 + 0.8) * 10) + (wy > 420 ? 34 : 0);
      if (Math.round(235 - cx) > -40) {
        ctx.fillStyle = '#0c1f2e'; ctx.beginPath(); ctx.moveTo(0, Math.round(62 - cy));
        for (let wy = 62; wy <= 820; wy += 16) ctx.lineTo(Math.round(cliffEdgeX(wy) - cx), Math.round(wy - cy));
        ctx.lineTo(0, Math.round(820 - cy)); ctx.closePath(); ctx.fill();
        [{ off: -10, col: '#123042' }, { off: -32, col: '#194054' }, { off: -66, col: '#0f2838' }].forEach((st) => {
          ctx.fillStyle = st.col;
          for (let wy = 78; wy <= 800; wy += 16) {
            const ex = Math.round(cliffEdgeX(wy) + st.off - cx);
            if (ex > 0) ctx.fillRect(0, Math.round(wy - cy), ex, 12);
          }
        });
      }
      const floorBaseY = (wx) => (wx < 260 ? 548 : (wx < 600 ? 572 + Math.round((wx - 260) * 0.08) : (wx < 1350 ? 600 + Math.round((wx - 600) * 0.068) : 651 + Math.round((wx - 1350) * 0.055))));
      ctx.fillStyle = '#0b1e2e'; ctx.beginPath(); ctx.moveTo(0, 540);
      for (let sx = 0; sx <= 960; sx += 12) {
        const wx = sx + cx;
        ctx.lineTo(sx, Math.round(floorBaseY(wx) + Math.round(Math.sin(wx * 0.019) * 10 + Math.cos(wx * 0.047) * 5) - cy));
      }
      ctx.lineTo(960, 540); ctx.closePath(); ctx.fill();
      for (let sx = 0; sx < 960; sx += 8) {
        const wx = sx + cx;
        const topY = Math.round(floorBaseY(wx) + Math.round(Math.sin(wx * 0.019) * 10 + Math.cos(wx * 0.047) * 5) - cy);
        ctx.fillStyle = '#1b495d'; ctx.fillRect(sx, topY, 8, 5);
        ctx.fillStyle = '#123347'; ctx.fillRect(sx, topY + 5, 8, 12);
      }
      if (IMAGES.reefCliffBlock) {
        [
          { sx: 0, sy: 0, sw: 180, sh: 112, x: 0, y: 98, w: 202, h: 110, flip: true },
          { sx: 68, sy: 14, sw: 196, sh: 122, x: 0, y: 224, w: 222, h: 120, flip: false },
          { sx: 14, sy: 20, sw: 210, sh: 124, x: 0, y: 368, w: 212, h: 118, flip: true },
          { sx: 84, sy: 0, sw: 184, sh: 132, x: 0, y: 512, w: 228, h: 136, flip: false }
        ].forEach((cs) => {
          const dx = Math.round(cs.x - cx), dy = Math.round(cs.y - cy);
          if (dx + cs.w < -20 || dx > 980) return;
          ctx.save();
          // Feather-blend outcrop into the dark slate left cliff wall to avoid hard rectangular cutout seams
          ctx.beginPath();
          ctx.moveTo(dx, dy);
          ctx.lineTo(dx + cs.w - 34, dy);
          ctx.lineTo(dx + cs.w - 18, dy + 14);
          ctx.lineTo(dx + cs.w - 6, dy + Math.round(cs.h * 0.42));
          ctx.lineTo(dx + cs.w, dy + Math.round(cs.h * 0.72));
          ctx.lineTo(dx + cs.w - 14, dy + cs.h);
          ctx.lineTo(dx, dy + cs.h);
          ctx.closePath();
          ctx.clip();
          if (cs.flip) { ctx.translate(dx + cs.w, dy); ctx.scale(-1, 1); ctx.drawImage(IMAGES.reefCliffBlock, cs.sx, cs.sy, cs.sw, cs.sh, 0, 0, cs.w, cs.h); }
          else ctx.drawImage(IMAGES.reefCliffBlock, cs.sx, cs.sy, cs.sw, cs.sh, dx, dy, cs.w, cs.h);
          const lgFade = ctx.createLinearGradient(dx, dy, dx + 58, dy);
          lgFade.addColorStop(0, 'rgba(13, 30, 43, 0.92)');
          lgFade.addColorStop(0.55, 'rgba(13, 30, 43, 0.45)');
          lgFade.addColorStop(1, 'rgba(13, 30, 43, 0)');
          ctx.fillStyle = lgFade;
          ctx.fillRect(dx, dy, 60, cs.h);
          const botFade = ctx.createLinearGradient(dx, dy + cs.h - 24, dx, dy + cs.h);
          botFade.addColorStop(0, 'rgba(10, 26, 38, 0)');
          botFade.addColorStop(1, 'rgba(10, 26, 38, 0.92)');
          ctx.fillStyle = botFade;
          ctx.fillRect(dx, dy + cs.h - 24, cs.w, 24);
          const topFade = ctx.createLinearGradient(dx, dy, dx, dy + 16);
          topFade.addColorStop(0, 'rgba(12, 31, 44, 0.65)');
          topFade.addColorStop(1, 'rgba(12, 31, 44, 0)');
          ctx.fillStyle = topFade;
          ctx.fillRect(dx, dy, cs.w, 16);
          ctx.restore();
        });
        [
          { x: 160, y: 534, flip: true, w: 256 }, { x: 390, y: 556, flip: false, w: 268 },
          { x: 635, y: 576, flip: true, w: 260 }, { x: 870, y: 586, flip: false, w: 272 },
          { x: 1120, y: 602, flip: true, w: 268 }, { x: 1360, y: 612, flip: false, w: 276 },
          { x: 1615, y: 632, flip: true, w: 268 }, { x: 1860, y: 642, flip: false, w: 276 },
          { x: 2100, y: 654, flip: true, w: 250 }
        ].forEach((ft) => {
          const sx = Math.round(ft.x - cx), sy = Math.round(ft.y - cy);
          if (sx < -300 || sx > 1020) return;
          ctx.save();
          if (ft.flip) { ctx.translate(sx + ft.w, sy); ctx.scale(-1, 1); ctx.drawImage(IMAGES.reefCliffBlock, 0, 0, 268, 152, 0, 0, ft.w, 152); }
          else ctx.drawImage(IMAGES.reefCliffBlock, 0, 0, 268, 152, sx, sy, ft.w, 152);
          ctx.restore();
        });
      }
      [295, 520, 785, 1080, 1365, 1655, 1935].forEach((kx, ki) => {
        const sx = Math.round(kx - cx);
        if (sx < -40 || sx > 990) return;
        const baseY = Math.round(floorBaseY(kx) + 6 - cy);
        [-6, 0, 7].forEach((ox, bi) => {
          const hSegs = (bi === 1 ? 8 : 5) + (ki % 2);
          for (let seg = 0; seg < hSegs; seg++) {
            const sway = Math.round(Math.sin(state.time * 2.1 + ki + bi * 0.9 + seg * 0.48) * (seg * 1.45));
            const bw = seg < 3 ? 4 : (seg < 6 ? 3 : 2);
            ctx.fillStyle = seg % 2 === 0 ? '#0d6b66' : '#14b8a6';
            ctx.fillRect(sx + ox + sway, baseY - seg * 8, bw, 9);
            if (seg > 1 && seg < hSegs - 1 && seg % 2 === 1) ctx.fillRect(sx + ox + sway + ((bi + seg) % 2 === 0 ? -3 : bw), baseY - seg * 8 + 2, 3, 4);
          }
        });
      });
      for (let mi = 0; mi < 26; mi++) {
        const rise = (state.time * (10 + (mi % 4) * 5) + mi * 41) % 410;
        const mx = Math.round(((mi * 137 - cx * 0.55 + Math.sin(state.time * 1.2 + mi) * 14) % 980 + 980) % 980);
        const my = Math.round(525 - rise);
        if (my < surfY + 6) continue;
        if (mi % 4 === 0) {
          ctx.fillStyle = 'rgba(224, 242, 254, 0.46)'; ctx.fillRect(mx, my, 2, 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.72)'; ctx.fillRect(mx, my, 1, 1);
        } else {
          ctx.fillStyle = mi % 3 === 0 ? 'rgba(103, 232, 249, 0.42)' : 'rgba(186, 230, 253, 0.24)'; ctx.fillRect(mx, my, 2, 2);
        }
      }

      // 4B) SUNKEN RIVETED WATERPROOF SUPPLY CAPSULES ON CORAL LEDGES (Pure 0° Pixel Capsule + Blinking Beacon)
      DIVE_CACHES.forEach((dc, dIdx) => {
        if (dc.used) return;
        const sx = Math.round(dc.x - cx), sy = Math.round(dc.y - cy);
        if (sx < -60 || sx > 1020) return;
        // Upward sonar bubble trail beckoning divers down from upper canyon
        for (let b = 0; b < 5; b++) {
          const prog = (state.time * 0.34 + b * 0.2 + dIdx * 0.13) % 1;
          const by = Math.round(sy - 20 - prog * 190);
          const bx = Math.round(sx + Math.sin(state.time * 2.8 + b * 1.7 + dIdx) * 6);
          if (by > 70 && by < 530) {
            ctx.fillStyle = b === 0 ? `rgba(253, 224, 71, ${(0.55 * (1 - prog)).toFixed(2)})` : `rgba(125, 211, 252, ${(0.52 * (1 - prog)).toFixed(2)})`;
            ctx.fillRect(bx, by, b % 2 ? 2 : 3, b % 2 ? 2 : 3);
          }
        }
        const pulse = 0.45 + Math.sin(state.time * 4.8 + dc.x) * 0.3;
        const hg = ctx.createRadialGradient(sx, sy - 12, 2, sx, sy - 12, 34);
        hg.addColorStop(0, `rgba(251, 191, 36, ${pulse.toFixed(2)})`);
        hg.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = hg;
        ctx.fillRect(sx - 34, sy - 46, 68, 68);
        // Dark 1px pixel silhouette outline & steel capsule body
        ctx.fillStyle = '#09111a';
        ctx.fillRect(sx - 18, sy - 23, 36, 23);
        ctx.fillStyle = '#334155';
        ctx.fillRect(sx - 16, sy - 21, 32, 19);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(sx - 15, sy - 21, 30, 3);
        // End-cap steel ribs
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(sx - 17, sy - 20, 4, 17);
        ctx.fillRect(sx + 13, sy - 20, 4, 17);
        // Hazard amber band & glowing cyan pressure window
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(sx - 12, sy - 10, 24, 4);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(sx - 5, sy - 17, 10, 5);
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(sx - 4, sy - 16, 4, 2);
        // Top blinking locator LED + rising micro-bubble
        ctx.fillStyle = pulse > 0.5 ? '#fef08a' : '#ef4444';
        ctx.fillRect(sx + 9, sy - 26, 4, 3);
        const bPh = (state.time * 0.9 + dc.x * 0.01) % 1;
        ctx.fillStyle = `rgba(165, 243, 252, ${(0.75 * (1 - bPh)).toFixed(2)})`;
        ctx.fillRect(sx - 9, Math.round(sy - 24 - bPh * 26), 2, 2);
      });

      // 5) AUTHENTIC BIOLUMINESCENT GIANT CLAM & TUBE-CORAL OXYGEN BUBBLE VENTS!
      CLAM_VENTS.forEach((v, vIdx) => {
        const vx = Math.round(v.x - cx), vy = Math.round(v.y - cy);
        if (vx < -140 || vx > 1050) return;
        const nearClam = Math.hypot(state.player.x - v.x, state.player.y - (v.y - 24)) < 94;
        const glowPulse = nearClam ? (0.48 + 0.16 * Math.sin(state.time * 6.0)) : (0.28 + 0.08 * Math.sin(state.time * 2.6 + vIdx));
        const glowRad = nearClam ? 86 : 72;
        const cg = ctx.createRadialGradient(vx, vy - 18, 6, vx, vy - 18, glowRad);
        cg.addColorStop(0, `rgba(56, 189, 248, ${glowPulse.toFixed(2)})`);
        cg.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = cg;
        ctx.fillRect(vx - glowRad, vy - 18 - glowRad, glowRad * 2, glowRad * 2);
        if (IMAGES.clamBubbleVent) {
          ctx.drawImage(IMAGES.clamBubbleVent, vx - 59, vy - 56, 118, 67);
        }
        // Rising pixel O2 bubble column above each giant clam
        const bCount = nearClam ? 6 : 4;
        for (let bi = 0; bi < bCount; bi++) {
          const prog = (state.time * (nearClam ? 0.62 : 0.38) + bi / bCount + vIdx * 0.17) % 1;
          const bx = Math.round(vx + Math.sin(state.time * 3.4 + bi * 1.9 + vIdx) * 14);
          const by = Math.round(vy - 34 - prog * 96);
          const ba = (0.82 * (1 - prog)).toFixed(2);
          const bsz = (bi % 2 === 0) ? 3 : 2;
          ctx.fillStyle = `rgba(186, 242, 255, ${ba})`;
          ctx.fillRect(bx, by, bsz, bsz);
        }
        if (nearClam && state.oxygen < 99.5) {
          const tagY = vy - 72 + Math.round(Math.sin(state.time * 5.0) * 2);
          ctx.fillStyle = 'rgba(8, 28, 42, 0.88)';
          ctx.fillRect(vx - 38, tagY - 12, 76, 16);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(vx - 38, tagY - 12, 2, 2); ctx.fillRect(vx + 36, tagY - 12, 2, 2);
          ctx.fillRect(vx - 38, tagY + 2, 2, 2); ctx.fillRect(vx + 36, tagY + 2, 2, 2);
          ctx.fillStyle = '#7dd3fc';
          ctx.font = 'bold 10px "Inter", "Noto Sans SC", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('O₂ 快速充能', vx, tagY);
        }
      });

      const FISH_PAL = {
        chromis:   { ol: '#0b2540', body: '#38bdf8', hi: '#bae6fd', belly: '#e0f2fe', fin: '#0284c7' },
        butterfly: { ol: '#271a06', body: '#facc15', hi: '#fef08a', belly: '#fef9c3', fin: '#ea580c' },
        anthias:   { ol: '#3b0d2a', body: '#f472b6', hi: '#fbcfe8', belly: '#fce7f3', fin: '#fb923c' },
        lantern:   { ol: '#0a1f36', body: '#6366f1', hi: '#a5b4fc', belly: '#e0e7ff', fin: '#22d3ee' }
      };
      state.diveFish.forEach((f, idx) => {
        const fx = Math.round(f.x - cx), fy = Math.round(f.y - cy);
        if (fx < -30 || fx > 990 || fy < 98 - cy || fy > 540) return;
        const sp = f.species || 'chromis', pal = FISH_PAL[sp] || FISH_PAL.chromis;
        const dir = f.vx >= 0 ? 1 : -1;
        const wag = Math.round(Math.sin(state.time * 11.5 + (f.phase || idx * 1.7)) * 1.6);
        const w = sp === 'butterfly' ? 16 : 18, h = sp === 'butterfly' ? 12 : 10;
        ctx.save(); ctx.translate(fx, fy); ctx.scale(dir, 1);
        ctx.fillStyle = pal.ol;
        ctx.fillRect(-7, -5, w - 4, h); ctx.fillRect(-9, -3, w, h - 4);
        ctx.fillRect(-13, -5 + wag, 5, 4); ctx.fillRect(-13, 1 + wag, 5, 4);
        ctx.fillStyle = pal.fin;
        ctx.fillRect(-12, -4 + wag, 4, 3); ctx.fillRect(-12, 1 + wag, 4, 3);
        ctx.fillRect(-4, -7, 6, 3); ctx.fillRect(-1, 1, 3, 3);
        ctx.fillStyle = pal.body;
        ctx.fillRect(-6, -4, w - 6, h - 2); ctx.fillRect(-8, -2, w - 2, h - 6);
        ctx.fillStyle = pal.hi; ctx.fillRect(-5, -4, w - 8, 2);
        ctx.fillStyle = pal.belly; ctx.fillRect(-4, 2, w - 9, 2);
        if (sp === 'butterfly') { ctx.fillStyle = pal.ol; ctx.fillRect(-1, -4, 2, h - 2); }
        else if (sp === 'lantern') { ctx.fillStyle = '#67e8f9'; ctx.fillRect(9, -3, 2, 2); }
        ctx.fillStyle = '#09111a'; ctx.fillRect(4, -2, 2, 2);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(5, -2, 1, 1);
        ctx.restore();
      });
      [740, 1280, 1790].forEach((jx0, ji) => {
        const jx = Math.round(jx0 + Math.sin(state.time * 0.7 + ji * 2) * 28 - cx);
        const jy = Math.round(310 + ji * 55 + Math.cos(state.time * 1.15 + ji) * 18 - cy);
        if (jx < -40 || jx > 1000 || jy < surfY + 28 || jy > 530) return;
        const pulse = Math.round(Math.sin(state.time * 3.4 + ji) * 1.5);
        const glow = ctx.createRadialGradient(jx, jy, 2, jx, jy, 22);
        glow.addColorStop(0, 'rgba(103, 232, 249, 0.28)'); glow.addColorStop(1, 'rgba(103, 232, 249, 0)');
        ctx.fillStyle = glow; ctx.fillRect(jx - 22, jy - 22, 44, 44);
        ctx.fillStyle = '#164e63'; ctx.fillRect(jx - 7 - pulse, jy - 5, 14 + pulse * 2, 7);
        ctx.fillStyle = '#67e8f9'; ctx.fillRect(jx - 6 - pulse, jy - 4, 12 + pulse * 2, 5);
        ctx.fillStyle = '#ecfeff'; ctx.fillRect(jx - 4, jy - 4, 8, 2);
        for (let tt = -4; tt <= 4; tt += 4) {
          const ts = Math.round(Math.sin(state.time * 4.2 + tt + ji) * 2);
          ctx.fillStyle = 'rgba(165, 243, 252, 0.72)';
          ctx.fillRect(jx + tt, jy + 2, 1, 7); ctx.fillRect(jx + tt + ts, jy + 9, 1, 8);
        }
      });

      // Eastern Trench Pirate Deep-Sea Trawl Net at x = 2170..2340 + Cross-Mesh & Blinking Marker Strobes
      const netX = Math.round(2175 - cx);
      if (netX > -220 && netX < 1020) {
        const swayNet = Math.round(Math.sin(state.time * 2.2) * 3);
        ctx.strokeStyle = 'rgba(186, 200, 216, 0.62)';
        ctx.lineWidth = 1.5;
        for (let ny = 140; ny < 760; ny += 24) {
          ctx.beginPath();
          ctx.moveTo(netX, ny - cy);
          ctx.lineTo(netX + 165 + swayNet, ny + 26 - cy);
          ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.36)';
        for (let ny = 152; ny < 760; ny += 48) {
          ctx.beginPath();
          ctx.moveTo(netX + 165 + swayNet, ny - cy);
          ctx.lineTo(netX, ny + 26 - cy);
          ctx.stroke();
        }
        // Blinking crimson/amber trawl-net depth marker strobes along leading cable
        const strobeOn = Math.floor(state.time * 3.5) % 2 === 0;
        [220, 380, 540].forEach((my) => {
          const sy = Math.round(my - cy);
          if (sy < 0 || sy > 540) return;
          if (strobeOn) {
            const sg = ctx.createRadialGradient(netX, sy, 1, netX, sy, 18);
            sg.addColorStop(0, 'rgba(239, 68, 68, 0.52)');
            sg.addColorStop(1, 'rgba(239, 68, 68, 0)');
            ctx.fillStyle = sg;
            ctx.fillRect(netX - 18, sy - 18, 36, 36);
          }
          ctx.fillStyle = strobeOn ? '#fca5a5' : '#7f1d1d';
          ctx.fillRect(netX - 2, sy - 2, 4, 4);
        });
        if (state.player.x > 1680) {
          const tx = Math.min(820, Math.max(120, netX - 10));
          const ty = Math.max(88, Math.min(430, Math.round(state.player.y - cy - 58)));
          ctx.fillStyle = 'rgba(24, 14, 18, 0.88)';
          ctx.fillRect(tx - 78, ty, 156, 18);
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(tx - 78, ty, 2, 2); ctx.fillRect(tx + 76, ty, 2, 2);
          ctx.fillStyle = '#fecaca';
          ctx.font = 'bold 10px "Inter", "Noto Sans SC", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('⚠ 海盗深海拖网区（终点）', tx, ty + 12);
        }
      }

      // Rising Oxygen & Swim Bubbles
      state.diveParticles.forEach((pt) => {
        const bx = Math.round(pt.x - cx), by = Math.round(pt.y - cy);
        ctx.strokeStyle = `rgba(165, 243, 252, ${pt.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(bx, by, pt.r, 0, Math.PI * 2); ctx.stroke();
      });

      // Passing lineless foreground sunken wreckage & deep kelp silhouettes (1.22x parallax, sunken abyss only)
      const fgOff = -Math.floor((cx * 1.22) % 920);
      ctx.fillStyle = 'rgba(4, 12, 24, 0.68)';
      for (let fx = fgOff - 920; fx < 1100; fx += 920) {
        ctx.fillRect(fx + 140, 470, 26, 76);
        ctx.fillRect(fx + 132, 466, 66, 11);
        ctx.fillRect(fx + 168, 477, 14, 6);
        ctx.fillRect(fx + 560, 448, 14, 98);
        ctx.fillRect(fx + 544, 492, 92, 10);
        for (let s = 0; s < 8; s++) {
          const sw = Math.round(Math.sin(state.time * 1.7 + s * 0.45 + fx * 0.01) * (s * 1.5));
          ctx.fillRect(fx + 760 + sw, 536 - s * 11, 6, 12);
        }
      }

      // 6) Draw Swimming Tank-Top 37号 + Dave-the-Diver Compact Floating O2 & Depth Gauge!
      const p = state.player;
      const px = Math.round(p.x - cx), py = Math.round(p.y - cy);
      if (IMAGES.sanqiTankSwim) {
        const col = Math.floor(state.time * 5.5) % 2;
        ctx.save();
        ctx.translate(px, py);
        if (p.face < 0) ctx.scale(-1, 1);
        ctx.drawImage(IMAGES.sanqiTankSwim, col * 96, 0, 96, 96, -44, -44, 88, 88);
        ctx.restore();
      }

      // Low-oxygen hypoxic edge vignette when O2 <= 25%
      const oxLow = state.oxygen <= 25;
      if (oxLow) {
        const pulse = 0.14 + 0.14 * Math.abs(Math.sin(state.time * 4.4));
        const vig = ctx.createRadialGradient(480, 270, 210, 480, 270, 540);
        vig.addColorStop(0, 'rgba(185, 28, 28, 0)');
        vig.addColorStop(1, `rgba(220, 38, 38, ${pulse.toFixed(3)})`);
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, 960, 540);
      }

      // Compact Dave-the-Diver Dive Gauge Pill right next to 37号!
      const gx = Math.max(12, Math.min(856, px - 45));
      const gy = Math.max(58, py - 54);
      const depthM = ((p.y - 92) * 0.082).toFixed(1);
      const oxPulse = Math.sin(state.time * 6.5) > 0;
      ctx.fillStyle = oxLow ? 'rgba(38, 12, 16, 0.92)' : 'rgba(9, 18, 29, 0.86)';
      ctx.fillRect(gx, gy, 92, 20);
      if (oxLow) {
        ctx.fillStyle = oxPulse ? '#ef4444' : '#f97316';
        ctx.fillRect(gx, gy, 2, 2); ctx.fillRect(gx + 90, gy, 2, 2);
        ctx.fillRect(gx, gy + 18, 2, 2); ctx.fillRect(gx + 90, gy + 18, 2, 2);
      }
      ctx.fillStyle = oxLow ? (oxPulse ? '#ef4444' : '#f97316') : (state.oxygen < 35 ? '#f97316' : '#38bdf8');
      ctx.fillRect(gx + 3, gy + 14, Math.round(86 * (state.oxygen / 100)), 3);
      ctx.fillStyle = oxLow ? '#fecaca' : '#e0f2fe';
      ctx.font = 'bold 10px "Inter", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`O₂ ${Math.round(state.oxygen)}% ${depthM}m`, gx + 4, gy + 11);
      if (oxLow) {
        const wx = Math.max(12, Math.min(808, px - 70));
        const wy = Math.max(36, gy - 20);
        ctx.fillStyle = 'rgba(127, 29, 29, 0.90)';
        ctx.fillRect(wx, wy, 140, 17);
        ctx.fillStyle = '#fef2f2';
        ctx.font = 'bold 10px "Inter", "Noto Sans SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⚠ 低氧！贴近巨蚌或上浮', wx + 70, wy + 12);
      }
      // Compact riveted 1-1B Dive Objective Plaque (top-center, y=54..80)
      const openedPods = DIVE_CACHES.filter((dc) => dc.used).length;
      const dpx = 290, dpy = 54, dpw = 380, dph = 26;
      ctx.fillStyle = 'rgba(9, 18, 29, 0.86)';
      ctx.fillRect(dpx, dpy, dpw, dph);
      ctx.fillStyle = oxLow ? '#ef4444' : '#38bdf8';
      ctx.fillRect(dpx, dpy, 3, 3); ctx.fillRect(dpx + dpw - 3, dpy, 3, 3);
      ctx.fillRect(dpx, dpy + dph - 3, 3, 3); ctx.fillRect(dpx + dpw - 3, dpy + dph - 3, 3, 3);
      ctx.fillStyle = oxLow ? '#fecaca' : '#bae6fd';
      ctx.font = 'bold 11px "Inter", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        `🤿 躲避探照灯向右潜逃 · 补给舱 ${openedPods}/${DIVE_CACHES.length} · 巨蚌可回氧`,
        dpx + dpw / 2,
        dpy + 17
      );
    }

    // --- RENDER ACT 2: 5-LAYER OCEAN + PURE 0° 3-TIER ATOLL ---
    const _reflCanvas = document.createElement('canvas');
    const _reflCtx = _reflCanvas.getContext('2d');
    if (_reflCtx) _reflCtx.imageSmoothingEnabled = false;

    function drawRippledReflection(srcImg, sx, sy, sw, sh, dx, waterY, dw, dh, opts = {}) {
      if (!srcImg || !_reflCtx) return;
      const stripH = opts.stripH || 2;
      const maxH = Math.min(opts.maxH || dh, 540 - waterY);
      if (maxH <= 0) return;
      const baseAlpha = opts.alpha ?? 0.34, amp = opts.amp ?? 1.8, freq = opts.freq ?? 0.24, speed = opts.speed ?? 2.6;
      const aoAlpha = opts.aoAlpha ?? 0.52, aoInset = opts.aoInset ?? 6, tint = opts.tint || null;
      if (_reflCanvas.width !== dw || _reflCanvas.height !== dh) { _reflCanvas.width = dw; _reflCanvas.height = dh; }
      _reflCtx.clearRect(0, 0, dw, dh);
      _reflCtx.save(); _reflCtx.translate(0, dh); _reflCtx.scale(1, -1);
      _reflCtx.drawImage(srcImg, sx, sy, sw, sh, 0, 0, dw, dh);
      if (tint) { _reflCtx.globalCompositeOperation = 'source-atop'; _reflCtx.fillStyle = tint; _reflCtx.fillRect(0, 0, dw, dh); }
      _reflCtx.restore();
      if (aoAlpha > 0) {
        ctx.fillStyle = `rgba(6, 22, 34, ${aoAlpha.toFixed(2)})`;
        ctx.fillRect(Math.round(dx + aoInset), Math.round(waterY - 2), Math.max(8, dw - aoInset * 2), 3);
      }
      for (let ry = 0; ry < maxH; ry += stripH) {
        const tNorm = ry / Math.max(1, maxH);
        const shift = Math.round(Math.sin(state.time * speed + ry * freq + dx * 0.02) * (amp * (0.4 + tNorm * 1.15)));
        ctx.save(); ctx.globalAlpha = Math.max(0.03, baseAlpha * (1 - tNorm * 0.86));
        ctx.drawImage(_reflCanvas, 0, ry, dw, stripH, Math.round(dx + shift), Math.round(waterY + ry), dw, stripH);
        ctx.restore();
      }
    }

    function drawWarmReflectColumn(cx, waterY, baseW, rows, rgbStr, baseAlpha, speed = 3.4) {
      for (let i = 0; i < rows; i++) {
        const ry = Math.round(waterY + 2 + i * 3);
        if (ry >= 538) break;
        const p = i / rows;
        const w = Math.max(3, Math.round(baseW * (1 - p * 0.55) + Math.sin(state.time * speed * 1.4 + i * 1.7) * 2));
        const ox = Math.round(Math.sin(state.time * speed + i * 0.85) * (1.8 + p * 3.2));
        ctx.fillStyle = `rgba(${rgbStr}, ${(baseAlpha * (1 - p * 0.82)).toFixed(2)})`;
        ctx.fillRect(Math.round(cx - w / 2 + ox), ry, w, 2);
      }
    }

    function renderSeg2() {
      const inAtoll = !state.skiff.fromMothership && state.cameraX > 1520;
      const themeKey = state.flags.pirateWarningActive
        ? 'battle_oil'
        : (state.skiff.fromMothership ? (state.starterBoat.regionThemeKey || 'shallows') : (inAtoll ? 'atoll_bay' : 'shallows'));

      drawRegionalBackdropAndSea(state.cameraX, themeKey);

      // Mid-Upper Distant Ships
      state.oceanBgShips.forEach((bs) => {
        const im = IMAGES[bs.kind];
        if (!im) return;
        const sx = Math.round(bs.x - state.cameraX * 0.72);
        if (sx < -240 || sx > 1020) return;
        const dw = Math.round(im.width * bs.scale), dh = Math.round(im.height * bs.scale);
        const bob = Math.round(Math.sin(state.time * 1.7 + bs.x * 0.01) * 1.5);
        ctx.save();
        ctx.globalAlpha = 0.86;
        ctx.translate(sx + Math.round(dw / 2), SEA_UPPER_Y - Math.round(dh * 0.82) + bob);
        if (bs.dir < 0) ctx.scale(-1, 1);
        ctx.drawImage(im, -Math.round(dw / 2), 0, dw, dh);
        ctx.restore();
      });

      if (!state.skiff.fromMothership) {
        renderThreeTierAtoll();
        if (state.flags.pirateWarningActive) {
          const chPulse = Math.sin(state.time * 7.5) > 0;
          const cx0 = 370, cy0 = 54, cw0 = 220, ch0 = 26;
          ctx.fillStyle = 'rgba(42, 12, 16, 0.92)';
          ctx.fillRect(cx0, cy0, cw0, ch0);
          ctx.fillStyle = chPulse ? '#ef4444' : '#f59e0b';
          ctx.fillRect(cx0, cy0, 3, 3); ctx.fillRect(cx0 + cw0 - 3, cy0, 3, 3);
          ctx.fillRect(cx0, cy0 + ch0 - 3, 3, 3); ctx.fillRect(cx0 + cw0 - 3, cy0 + ch0 - 3, 3, 3);
          ctx.fillStyle = chPulse ? '#fecaca' : '#fde68a';
          ctx.font = 'bold 11px "Inter", "Noto Sans SC", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('黑烟舰逼近 · 向东突围 →', cx0 + cw0 / 2, cy0 + 17);
        }
      } else if (IMAGES.shipTileStern && IMAGES.shipTileBow) {
        // Render our anchored 2-Person Starter Boat on the left of the excursion sea (worldX = 80..450) with Sanqi on watch!
        const mbX = Math.round(70 - state.cameraX);
        const mbBob = Math.round(Math.sin(state.time * 1.8) * 2);
        const mbDeckY = SEA_MAIN_Y - 98 + mbBob;
        const midCols = state.starterBoat.hullCols >= 4 ? 3 : 2;
        const midSpan = midCols * 96;
        if (mbX > -(260 + midSpan) && mbX < 960) {
          ctx.drawImage(IMAGES.shipTileStern, mbX, mbDeckY - 62, 124, 174);
          for (let c = 0; c < midCols; c++) {
            const cx0 = mbX + 124 + c * 96;
            if (IMAGES.shipTileRail) ctx.drawImage(IMAGES.shipTileRail, cx0, mbDeckY - 19, 96, 19);
            const wt = (c % 2 === 1) ? IMAGES.shipTilePorthole : IMAGES.shipTileSteel;
            if (wt) ctx.drawImage(wt, cx0, mbDeckY, 96, 102);
          }
          ctx.drawImage(IMAGES.shipTileBow, mbX + 124 + midSpan, mbDeckY - 24, 118, 126);
          if (IMAGES.propOpenHelm) ctx.drawImage(IMAGES.propOpenHelm, mbX + 86 + midSpan, mbDeckY - 38, 27, 38);
          const mbHour = (state.clockMinutes % 1440) / 60;
          if (mbHour >= 17.8 || mbHour < 6.5) {
            const lx = mbX + 82 + midSpan, ly = mbDeckY - 40;
            const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 42);
            lg.addColorStop(0, 'rgba(253, 224, 71, 0.44)');
            lg.addColorStop(1, 'rgba(251, 146, 60, 0)');
            ctx.fillStyle = lg;
            ctx.fillRect(lx - 42, ly - 42, 84, 84);
          }
          drawHeroSprite(IMAGES.sanqi, 8, mbX + 68 + midSpan, mbDeckY, 1, 0.76, false, 1.1, true);
          // Pure 0° horizontal waterline foam streaks beneath the anchored Starter Boat
          const mbHullRight = mbX + 230 + midSpan;
          for (let fx = mbX + 26; fx < mbHullRight; fx += 64) {
            const fShift = Math.round(Math.sin(state.time * 2.5 + fx * 0.04) * 4);
            ctx.fillStyle = 'rgba(224, 242, 254, 0.42)';
            ctx.fillRect(fx + fShift, mbDeckY + 98, Math.min(40, mbHullRight - fx), 2);
          }
          // Subtle riveted beacon tag over anchored Starter Boat so player knows left-docking returns aboard
          const tagX = Math.max(76, mbX + 115 + Math.round(midSpan * 0.65));
          const tagY = mbDeckY - 94;
          ctx.fillStyle = 'rgba(13, 19, 28, 0.84)';
          ctx.fillRect(tagX - 38, tagY, 76, 17);
          ctx.fillStyle = '#d9a441';
          ctx.fillRect(tagX - 38, tagY, 2, 2); ctx.fillRect(tagX + 36, tagY, 2, 2);
          ctx.fillStyle = '#fde68a';
          ctx.font = 'bold 10px "Inter", "Noto Sans SC", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('⚓ 起始船', tagX, tagY + 12);
        }
        // Compact riveted Outer-Sea Excursion Regional Status Plaque (top-center, y=54..80)
        const thInfo = REGION_THEMES[themeKey] || REGION_THEMES.shallows;
        const leftLoot = state.floatingLoots.filter((fl) => !fl.used).length;
        const leftFish = state.fishSchools.filter((fs) => !fs.used).length;
        const allCleared = leftLoot === 0 && leftFish === 0;
        const rx = 290, ry = 54, rw = 380, rh = 26;
        ctx.fillStyle = 'rgba(15, 22, 31, 0.88)';
        ctx.fillRect(rx, ry, rw, rh);
        ctx.fillStyle = allCleared ? '#34d399' : '#d9a441';
        ctx.fillRect(rx, ry, 3, 3); ctx.fillRect(rx + rw - 3, ry, 3, 3);
        ctx.fillRect(rx, ry + rh - 3, 3, 3); ctx.fillRect(rx + rw - 3, ry + rh - 3, 3, 3);
        ctx.fillStyle = allCleared ? '#6ee7b7' : '#fde68a';
        ctx.font = 'bold 11px "Inter", "Noto Sans SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          allCleared
            ? `✅ ${thInfo.name} · 物资已清空，左靠母船返航`
            : `🧭 ${thInfo.name} · 待打捞 ${leftLoot} | 鱼群 ${leftFish}`,
          rx + rw / 2,
          ry + 17
        );
      }

      // Mid-Center Player Skiff
      const sk = state.skiff;
      const skBob = Math.round(Math.sin(state.time * 2.5) * 2);
      const skLeft = Math.round(sk.x - 220 - state.cameraX);
      const skTop = SEA_MAIN_Y - 136 + skBob;
      if (IMAGES.walkableSkiff && skLeft > -480 && skLeft < 1020) {
        const skWl = skTop + 132;
        drawRippledReflection(IMAGES.walkableSkiff, 0, 0, IMAGES.walkableSkiff.width, IMAGES.walkableSkiff.height, skLeft, skWl, 440, 164, { stripH: 2, maxH: 52, alpha: 0.36, amp: 1.9, speed: 2.5, aoAlpha: 0.56, aoInset: 26, tint: 'rgba(8, 36, 48, 0.24)' });
        const skLap = Math.round(Math.sin(state.time * 2.4) * 3);
        ctx.fillStyle = 'rgba(224, 242, 254, 0.38)';
        ctx.fillRect(skLeft + 34 + skLap, skWl - 1, 56, 2);
        ctx.fillRect(skLeft + 150 - skLap, skWl, 72, 2);
        ctx.fillRect(skLeft + 294 + skLap, skWl - 1, 68, 2);
        ctx.drawImage(IMAGES.walkableSkiff, skLeft, skTop, 440, 164);
        if (Math.abs(sk.vx || 0) > 15) {
          const movingRight = sk.vx > 0;
          const prowX = movingRight ? (skLeft + 412) : (skLeft + 26);
          const wakeX = movingRight ? (skLeft + 18) : (skLeft + 418);
          const wakeDir = movingRight ? -1 : 1;
          const skWl = skTop + 132;
          for (let i = 0; i < 7; i++) {
            const ph = (state.time * 2.8 + i * 0.31) % 1;
            const sx = Math.round(prowX - wakeDir * 6 + wakeDir * ph * 26);
            const sy = Math.round(skWl - Math.sin(ph * Math.PI) * (10 + (i % 3) * 4));
            ctx.fillStyle = `rgba(224, 242, 254, ${(0.82 * (1 - ph)).toFixed(2)})`;
            ctx.fillRect(sx, sy, 3, 3);
          }
          for (let i = 0; i < 10; i++) {
            const ph = (state.time * 2.2 + i * 0.22) % 1;
            const kx = Math.round(wakeX + wakeDir * ph * 115);
            const ky = Math.round(skWl + 3 + Math.sin(i * 2.5 + state.time * 6) * 3);
            ctx.fillStyle = `rgba(186, 230, 253, ${(0.65 * (1 - ph)).toFixed(2)})`;
            ctx.fillRect(kx, ky, Math.max(3, Math.round(11 * (1 - ph))), 2);
          }
        }
        const skHour = (state.clockMinutes % 1440) / 60;
        const skDim = (skHour >= 18.0 || skHour < 6.4) || (WEATHERS[state.weatherIdx] && WEATHERS[state.weatherIdx].night > 0.15);
        if (skDim) {
          // Warm bow searchlight cone illuminating water ahead at dusk/night
          const hlX = skLeft + 394, hlY = skTop + 76;
          const beamG = ctx.createLinearGradient(hlX, hlY, hlX + 145, hlY + 38);
          beamG.addColorStop(0, 'rgba(254, 240, 138, 0.42)');
          beamG.addColorStop(1, 'rgba(254, 240, 138, 0)');
          ctx.fillStyle = beamG;
          ctx.beginPath();
          ctx.moveTo(hlX, hlY - 4);
          ctx.lineTo(hlX + 148, hlY + 18);
          ctx.lineTo(hlX + 132, hlY + 56);
          ctx.lineTo(hlX, hlY + 8);
          ctx.closePath();
          ctx.fill();
          // Warm amber stern mast navigation lantern (when red alarm isn't overriding)
          if (!state.flags.pirateWarningActive) {
            const sg = ctx.createRadialGradient(skLeft + 40, skTop + 14, 2, skLeft + 40, skTop + 14, 28);
            sg.addColorStop(0, 'rgba(253, 224, 71, 0.55)');
            sg.addColorStop(1, 'rgba(253, 224, 71, 0)');
            ctx.fillStyle = sg;
            ctx.fillRect(skLeft + 12, skTop - 14, 56, 56);
          }
        }
        if (state.flags.pirateWarningActive && Math.floor(state.time * 8) % 2 === 0) {
          const rg = ctx.createRadialGradient(skLeft + 40, skTop + 12, 3, skLeft + 40, skTop + 12, 38);
          rg.addColorStop(0, 'rgba(239, 68, 68, 0.92)');
          rg.addColorStop(1, 'rgba(239, 68, 68, 0)');
          ctx.fillStyle = rg;
          ctx.fillRect(skLeft + 2, skTop - 26, 76, 76);
        }
      }

      if (state.pirateChaser.active && IMAGES.pirateHull) {
        const px = Math.round(state.pirateChaser.x - 198 - state.cameraX);
        const py = SEA_MAIN_Y - 214 + Math.round(Math.sin(state.time * 3) * 3);
        // Dark diesel exhaust smoke puffs trailing behind the pursuing gunboat funnel
        for (let si = 0; si < 6; si++) {
          const prog = (state.time * 0.72 + si * 0.166) % 1;
          const sx = Math.round(px + 150 - prog * 92 + Math.sin(state.time * 4 + si) * 5);
          const sy = Math.round(py + 62 - prog * 54);
          const ssz = Math.round(7 + prog * 10);
          ctx.fillStyle = `rgba(24, 30, 40, ${(0.52 * (1 - prog * 0.85)).toFixed(2)})`;
          ctx.fillRect(sx, sy, ssz, Math.round(ssz * 0.78));
        }
        ctx.save();
        ctx.translate(px + 198, py);
        ctx.scale(-1, 1);
        ctx.drawImage(IMAGES.pirateHull, -198, 0, 396, 295);
        if (IMAGES.flagL1) ctx.drawImage(IMAGES.flagL1, -198 + 242, 6);
        ctx.restore();
        // Menacing crimson forward searchlight cone sweeping ahead of the chaser bow
        const bowX = px + 368, bowY = py + 156;
        const sweepY = Math.round(Math.sin(state.time * 4.2) * 18);
        const redBeam = ctx.createLinearGradient(bowX, bowY, bowX + 190, bowY + 34 + sweepY);
        redBeam.addColorStop(0, 'rgba(239, 68, 68, 0.44)');
        redBeam.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = redBeam;
        ctx.beginPath();
        ctx.moveTo(bowX, bowY - 4);
        ctx.lineTo(bowX + 190, bowY - 12 + sweepY);
        ctx.lineTo(bowX + 190, bowY + 62 + sweepY);
        ctx.lineTo(bowX, bowY + 5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fca5a5';
        ctx.fillRect(bowX - 3, bowY - 3, 5, 5);
        // Turbulent 0° bow wave spray & white-water wake droplets at waterline
        const chWl = SEA_MAIN_Y + 4;
        for (let wi = 0; wi < 8; wi++) {
          const ph = (state.time * 3.4 + wi * 0.25) % 1;
          const wx = Math.round(bowX + 10 - ph * 38);
          const wy = Math.round(chWl - Math.sin(ph * Math.PI) * (12 + (wi % 3) * 5));
          ctx.fillStyle = `rgba(224, 242, 254, ${(0.82 * (1 - ph)).toFixed(2)})`;
          ctx.fillRect(wx, wy, 4, 3);
        }
      }

      const p = state.player;
      const deckFootY = skTop + 91;
      if (sk.aboard) {
        if (p.mode === 'fish' && IMAGES.specialPoses) {
          const fx = Math.round(p.x - state.cameraX);
          ctx.drawImage(IMAGES.specialPoses, 2 * 96, 0, 96, 96, fx - 48, deckFootY - 90, 96, 96);
          const tipX = fx + 44, tipY = deckFootY - 62;
          const fg = state.fishingGame;
          const inCrit = fg.active && fg.cursor >= fg.critStart && fg.cursor <= (fg.critStart + fg.critWidth);
          const inZone = fg.active && fg.cursor >= fg.zoneStart && fg.cursor <= (fg.zoneStart + fg.zoneWidth);
          const bitePulse = (inCrit || inZone) ? 1 : 0;
          const lineEndX = tipX + 46 + Math.sin(state.time * (bitePulse ? 14 : 3.4)) * (bitePulse ? 5 : 2.5);
          const lineEndY = SEA_MAIN_Y + 34 + Math.sin(state.time * (bitePulse ? 18 : 2.8)) * (bitePulse ? 3.2 : 1.5);
          // Orion Blue-inspired catenary fishing line that snaps taut on bite
          const sag = bitePulse ? 10 : 28;
          ctx.strokeStyle = inCrit ? 'rgba(254, 240, 138, 0.96)' : (bitePulse ? 'rgba(110, 231, 183, 0.92)' : 'rgba(226, 232, 240, 0.85)');
          ctx.lineWidth = bitePulse ? 1.5 : 1.15;
          ctx.beginPath();
          ctx.moveTo(tipX, tipY);
          ctx.quadraticCurveTo((tipX + lineEndX) * 0.5 + (bitePulse ? 4 : 12), Math.max(tipY, lineEndY) + sag, lineEndX, lineEndY);
          ctx.stroke();

          // Dual expanding lineless water ripples & underwater approaching fish shadow
          const bxBob = Math.round(lineEndX), byBob = Math.round(lineEndY);
          for (let ri = 0; ri < 2; ri++) {
            const rPh = (state.time * (bitePulse ? 2.4 : 1.05) + ri * 0.5) % 1;
            const rW = Math.round(8 + rPh * (bitePulse ? 30 : 20));
            ctx.fillStyle = `rgba(224, 242, 254, ${(0.72 * (1 - rPh)).toFixed(2)})`;
            ctx.fillRect(bxBob - Math.floor(rW / 2), byBob + 2 + ri * 2, rW, 2);
          }
          const fishPhase = (state.time * (bitePulse ? 1.9 : 0.9)) % 1;
          const approach = Math.sin(fishPhase * Math.PI);
          const shX = Math.round(bxBob + (1 - approach) * 28 - 4);
          const shY = Math.round(byBob + 12 + Math.cos(state.time * 4.5) * 1.5);
          ctx.fillStyle = bitePulse ? 'rgba(10, 24, 40, 0.58)' : 'rgba(10, 24, 40, 0.36)';
          ctx.fillRect(shX - 8, shY - 2, 16, 5);
          ctx.fillRect(shX + 8, shY - 3, 5, 2);
          ctx.fillRect(shX + 8, shY + 2, 5, 2);
          // Sel-Out high-contrast bobber + bite cue tick
          ctx.fillStyle = '#0f172a'; ctx.fillRect(bxBob - 3, byBob - 5, 6, 8);
          ctx.fillStyle = '#ef4444'; ctx.fillRect(bxBob - 2, byBob - 4, 4, 3);
          ctx.fillStyle = '#f8fafc'; ctx.fillRect(bxBob - 2, byBob - 1, 4, 3);
          if (bitePulse) {
            ctx.fillStyle = '#fef08a';
            ctx.fillRect(bxBob - 1, byBob - 11, 2, 4);
          }

          if (fg.active) {
            const bw = 186, bh = 16;
            const bx = Math.max(12, Math.min(948 - bw, fx - Math.floor(bw / 2)));
            const by = deckFootY - 122;
            ctx.fillStyle = inCrit ? 'rgba(35, 28, 11, 0.95)' : (inZone ? 'rgba(11, 34, 26, 0.95)' : 'rgba(15, 23, 34, 0.94)');
            ctx.fillRect(bx - 4, by - 19, bw + 8, bh + 24);
            ctx.strokeStyle = inCrit ? '#fde047' : (inZone ? '#34d399' : '#475569');
            ctx.lineWidth = 1;
            ctx.strokeRect(bx - 3.5, by - 18.5, bw + 7, bh + 23);
            const rivetCol = inCrit ? '#fde047' : (inZone ? '#34d399' : '#d9a441');
            ctx.fillStyle = rivetCol;
            ctx.fillRect(bx - 4, by - 19, 3, 3); ctx.fillRect(bx + bw + 1, by - 19, 3, 3);
            ctx.fillRect(bx - 4, by + bh + 2, 3, 3); ctx.fillRect(bx + bw + 1, by + bh + 2, 3, 3);
            ctx.fillStyle = inCrit ? '#fef08a' : (inZone ? '#6ee7b7' : '#fde68a');
            ctx.font = 'bold 10px "Inter", "Noto Sans SC", sans-serif';
            ctx.textAlign = 'center';
            const fName = (ITEMS_DB[fg.fishId] && ITEMS_DB[fg.fishId].name) || '海鱼';
            const barTitle = inCrit
              ? `✦ 完美收竿 · ${fName}`
              : (inZone ? `收竿 · ${fName}` : `${fName}`);
            ctx.fillText(barTitle, bx + bw / 2, by - 5);
            ctx.fillStyle = '#0f172a'; ctx.fillRect(bx, by, bw, bh);
            ctx.fillStyle = '#1e293b'; ctx.fillRect(bx + 1, by + 1, bw - 2, bh - 2);
            const zx = bx + Math.round(fg.zoneStart * bw), zw = Math.round(fg.zoneWidth * bw);
            ctx.fillStyle = '#059669'; ctx.fillRect(zx, by + 2, zw, bh - 4);
            ctx.fillStyle = '#34d399'; ctx.fillRect(zx, by + 2, zw, 3);
            const cxZ = bx + Math.round(fg.critStart * bw), cwZ = Math.round(fg.critWidth * bw);
            ctx.fillStyle = '#d97706'; ctx.fillRect(cxZ, by + 1, cwZ, bh - 2);
            ctx.fillStyle = '#fde047'; ctx.fillRect(cxZ, by + 1, cwZ, 3);
            ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
            for (let ti = 1; ti < 4; ti++) ctx.fillRect(bx + Math.round(bw * ti / 4), by + bh - 4, 1, 3);
            const cxNeedle = bx + Math.round(fg.cursor * bw);
            ctx.fillStyle = '#090d14'; ctx.fillRect(cxNeedle - 3, by - 3, 6, bh + 6);
            ctx.fillStyle = inCrit ? '#fef08a' : (inZone ? '#6ee7b7' : '#f8fafc');
            ctx.fillRect(cxNeedle - 2, by - 2, 4, bh + 4);
          }
        } else {
          let f = 8;
          if (p.actionTimer > 0) f = p.actionFrame;
          else if (p.moving) f = Math.floor(p.walkDist / WALK_STRIDE_PX) % 8;
          drawHeroSprite(IMAGES.xiaoxi, f, p.x - state.cameraX, deckFootY, p.face, 1, false, 0.5, !p.moving && p.actionTimer <= 0);
        }
      }

      // Mid-Lower Front Floating Loot & Fish Ripples (NEVER occluded by skiff!)
      state.floatingLoots.forEach((fl) => {
        if (fl.used || !IMAGES.floatLoot5) return;
        const sx = Math.round(fl.x - state.cameraX - 38);
        if (sx < -100 || sx > 1000) return;
        const bob = Math.round(Math.sin(state.time * 2.8 + fl.x * 0.02) * 3);
        const fy = SEA_LOWER_Y - 34 + bob;
        // Pure 0° flat horizontal waterline foam streaks + salvage-range glint (zero ellipses)
        const foamPulse = Math.round(Math.sin(state.time * 3.2 + fl.x * 0.03) * 3);
        const inSalvageRange = Math.abs(state.skiff.x - fl.x) <= 135;
        ctx.fillStyle = inSalvageRange ? 'rgba(253, 224, 71, 0.65)' : 'rgba(224, 242, 254, 0.55)';
        ctx.fillRect(sx + 8 - foamPulse, fy + 39, 60 + foamPulse * 2, 2);
        ctx.fillStyle = inSalvageRange ? 'rgba(254, 240, 138, 0.38)' : 'rgba(186, 230, 253, 0.34)';
        ctx.fillRect(sx + 16 + foamPulse, fy + 43, 44 - foamPulse * 2, 1);
        ctx.drawImage(IMAGES.floatLoot5, fl.spriteCol * 76, 0, 76, 56, sx, fy, 76, 56);
        if (inSalvageRange) {
          const glintA = 0.48 + Math.sin(state.time * 6.5 + fl.x * 0.04) * 0.38;
          ctx.fillStyle = `rgba(254, 240, 138, ${glintA.toFixed(2)})`;
          ctx.fillRect(sx + 36, fy + 6, 4, 4);
          ctx.fillRect(sx + 37, fy + 3, 2, 10);
          ctx.fillRect(sx + 33, fy + 7, 10, 2);
        }
      });

      state.fishSchools.forEach((fs, fIdx) => {
        if (fs.used) return;
        const sx = Math.round(fs.x - state.cameraX);
        if (sx < -80 || sx > 1000) return;
        const isSnapper = fs.itemId === 'snapper';
        // Pure 0° flat horizontal surface ripple ticks
        const ripPhase = (state.time * 1.45 + fIdx * 0.37) % 1;
        const ripSpan = Math.round(10 + ripPhase * 22);
        ctx.fillStyle = isSnapper
          ? `rgba(253, 224, 71, ${(0.72 * (1 - ripPhase)).toFixed(2)})`
          : `rgba(186, 230, 253, ${(0.78 * (1 - ripPhase)).toFixed(2)})`;
        ctx.fillRect(sx - ripSpan, SEA_LOWER_Y + 3, 6, 2);
        ctx.fillRect(sx + ripSpan - 6, SEA_LOWER_Y + 3, 6, 2);
        ctx.fillStyle = `rgba(224, 242, 254, ${(0.45 * (1 - ripPhase)).toFixed(2)})`;
        ctx.fillRect(sx - Math.round(ripSpan * 0.6), SEA_LOWER_Y + 6, Math.round(ripSpan * 1.2), 1);
        // Articulated leaping pixel fish (silver-cyan Sea Bass vs crimson-gold rare Red Snapper)
        const jumpSin = Math.sin(state.time * 3.5 + fs.x * 0.03);
        const jumpY = Math.abs(jumpSin) * 16;
        const fy = Math.round(SEA_LOWER_Y - 2 - jumpY);
        const dir = jumpSin >= 0 ? 1 : -1;
        ctx.fillStyle = isSnapper ? '#fb7185' : '#7dd3fc';
        ctx.fillRect(sx - 5, fy - 2, 10, 4);
        ctx.fillStyle = isSnapper ? '#fde047' : '#e0f2fe';
        ctx.fillRect(sx - 3, fy - 3, 6, 2); // dorsal crest shimmer
        ctx.fillStyle = isSnapper ? '#f43f5e' : '#38bdf8';
        ctx.fillRect(sx - dir * 7, fy - 3, 3, 2); // forked tail upper
        ctx.fillRect(sx - dir * 7, fy + 1, 3, 2); // forked tail lower
        ctx.fillStyle = '#09111a';
        ctx.fillRect(sx + dir * 3, fy - 1, 1, 1); // crisp pixel eye
      });

      // Salvage & Fishing Water Splash Droplets
      state.skiffSplashes.forEach((sp) => {
        const pr = sp.t / sp.maxT;
        const sx = Math.round(sp.x - state.cameraX);
        if (sx < -20 || sx > 980) return;
        ctx.fillStyle = `rgba(224, 242, 254, ${(0.88 * (1 - pr)).toFixed(2)})`;
        ctx.fillRect(sx, Math.round(sp.y), sp.r, sp.r);
      });

      // Foreground Reef Rocks & Seagulls
      if (IMAGES.oceanFgReef) {
        [240, 1180, 1980].forEach((rx) => {
          const sx = Math.round(rx - state.cameraX * 1.26);
          if (sx > -240 && sx < 1020) ctx.drawImage(IMAGES.oceanFgReef, sx, 540 - 66, 190, 78);
        });
      }
      if (IMAGES.oceanFgGulls) {
        state.oceanSeagulls.forEach((g) => {
          const sx = Math.round(g.x - state.cameraX * 1.15);
          if (sx > -60 && sx < 1000) {
            const wingCol = Math.floor(state.time * 4.5 + g.phase) % 2;
            const gy = Math.round(g.y + Math.sin(state.time * 2.2 + g.phase) * 6);
            ctx.drawImage(IMAGES.oceanFgGulls, wingCol * 44, 0, 44, 32, sx, gy, 36, 26);
          }
        });
      }
    }

    function renderThreeTierAtoll() {
      // Clean Structural Concrete Pillars under Tier 2 & Steel Columns under Tier 3
      for (let px = 2810; px <= 4210; px += 280) {
        const sx = Math.round(px - state.cameraX);
        if (sx > -80 && sx < 1000) {
          ctx.fillStyle = '#27323d'; ctx.fillRect(sx, ATOLL_T2_Y + 20, 36, 540 - ATOLL_T2_Y);
          ctx.fillStyle = '#1b242d'; ctx.fillRect(sx + 25, ATOLL_T2_Y + 20, 11, 540 - ATOLL_T2_Y);
          ctx.fillStyle = '#3b4a58'; ctx.fillRect(sx - 3, ATOLL_T2_Y + 20, 42, 8);
          ctx.fillStyle = '#94a3b8'; ctx.fillRect(sx, ATOLL_T2_Y + 23, 2, 2); ctx.fillRect(sx + 34, ATOLL_T2_Y + 23, 2, 2);
          ctx.fillStyle = '#1b3536'; ctx.fillRect(sx, 502, 36, 22);
          ctx.fillStyle = 'rgba(6, 22, 34, 0.56)'; ctx.fillRect(sx - 2, 519, 40, 4);
          const pLap = Math.round(Math.sin(state.time * 2.2 + px * 0.03) * 2);
          ctx.fillStyle = 'rgba(224, 242, 254, 0.34)'; ctx.fillRect(sx - 4 + pLap, 521, 44, 2);
        }
      }
      for (let px = 3510; px <= 4130; px += 305) {
        const sx = Math.round(px - state.cameraX);
        if (sx > -60 && sx < 1000) {
          ctx.fillStyle = '#2d3844';
          ctx.fillRect(sx, ATOLL_T3_Y + 14, 14, ATOLL_T2_Y - ATOLL_T3_Y);
        }
      }

      // Warm overhead string lights
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.8)';
      ctx.beginPath();
      for (let lx = 2860; lx < 4050; lx += 220) {
        const sx1 = lx - state.cameraX, sx2 = lx + 220 - state.cameraX;
        if (sx2 < -40 || sx1 > 1000) continue;
        ctx.moveTo(sx1, ATOLL_T2_Y - 175);
        ctx.quadraticCurveTo((sx1 + sx2) / 2, ATOLL_T2_Y - 154, sx2, ATOLL_T2_Y - 175);
      }
      ctx.stroke();
      const atollHr = (state.clockMinutes % 1440) / 60;
      const atollDim = (atollHr >= 17.5 || atollHr < 6.5) || (WEATHERS[state.weatherIdx] && WEATHERS[state.weatherIdx].night > 0.12);
      for (let lx = 2915, li = 0; lx < 4050; lx += 110, li++) {
        const sx = Math.round(lx - state.cameraX);
        if (sx > -36 && sx < 996) {
          const ly = ATOLL_T2_Y - 163;
          const flick = 0.80 + 0.20 * Math.sin(state.time * 3.8 + li * 1.3);
          const gR = atollDim ? 28 : 14;
          const g = ctx.createRadialGradient(sx, ly + 2, 1, sx, ly + 2, gR);
          g.addColorStop(0, `rgba(254, 240, 138, ${((atollDim ? 0.46 : 0.16) * flick).toFixed(2)})`);
          g.addColorStop(1, 'rgba(251, 146, 60, 0)');
          ctx.fillStyle = g; ctx.fillRect(sx - gR, ly - gR + 2, gR * 2, gR * 2);
          ctx.fillStyle = '#1e293b'; ctx.fillRect(sx - 2, ly - 2, 4, 2);
          ctx.fillStyle = atollDim ? '#fef08a' : '#fde68a'; ctx.fillRect(sx - 2, ly, 4, 4);
          ctx.fillStyle = '#ffffff'; ctx.fillRect(sx - 1, ly + 1, 1, 1);
        }
      }
      // Rising hot seafood soup steam wisps outside 2F Hull Tavern (x = 3808)
      const tavSteamX = Math.round(3808 - state.cameraX);
      if (tavSteamX > -40 && tavSteamX < 1000) {
        for (let si = 0; si < 5; si++) {
          const prog = (state.time * 0.45 + si * 0.2) % 1;
          const sx = Math.round(tavSteamX + Math.sin(state.time * 2.8 + si * 1.7) * 5);
          const sy = Math.round(ATOLL_T2_Y - 46 - prog * 38);
          ctx.fillStyle = `rgba(241, 245, 249, ${(0.42 * (1 - prog)).toFixed(2)})`;
          ctx.fillRect(sx, sy, si % 2 === 0 ? 4 : 3, 3);
        }
      }

      // Tier 3 Cantilevered Steel Terrace (Distiller proportionally scaled to 70x96 so it fits cleanly on screen!)
      if (IMAGES.tileCatwalk) {
        for (let tx = 3490; tx < 4160; tx += 172) {
          const sx = Math.round(tx - state.cameraX);
          if (sx > -200 && sx < 980) ctx.drawImage(IMAGES.tileCatwalk, sx, ATOLL_T3_Y - 40, 172, 62);
        }
      }
      if (IMAGES.propDistiller) {
        ctx.drawImage(IMAGES.propDistiller, Math.round(3680 - state.cameraX), ATOLL_T3_Y - 96, 72, 96);
        if (state.flags.lastAtollWaterDay !== state.dayCount) {
          const dx = Math.round(3716 - state.cameraX);
          const bob = Math.round(Math.sin(state.time * 4.2) * 3);
          const dg = ctx.createRadialGradient(dx, ATOLL_T3_Y - 102 + bob, 2, dx, ATOLL_T3_Y - 102 + bob, 20);
          dg.addColorStop(0, 'rgba(56, 189, 248, 0.55)');
          dg.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = dg;
          ctx.fillRect(dx - 20, ATOLL_T3_Y - 122 + bob, 40, 40);
          // Crisp pixel water droplet signifier
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(dx - 1, ATOLL_T3_Y - 109 + bob, 2, 3);
          ctx.fillRect(dx - 3, ATOLL_T3_Y - 106 + bob, 6, 5);
          ctx.fillRect(dx - 2, ATOLL_T3_Y - 101 + bob, 4, 2);
          ctx.fillStyle = '#e0f2fe';
          ctx.fillRect(dx - 1, ATOLL_T3_Y - 105 + bob, 2, 2);
        }
      }
      if (IMAGES.atollPlanters) {
        ctx.drawImage(IMAGES.atollPlanters, Math.round(3940 - state.cameraX), ATOLL_T3_Y - IMAGES.atollPlanters.height);
        if (state.flags.lastAtollSeedDay !== state.dayCount) {
          const px = Math.round(3996 - state.cameraX);
          const bob = Math.round(Math.sin(state.time * 4.0 + 1.2) * 3);
          const pg = ctx.createRadialGradient(px, ATOLL_T3_Y - IMAGES.atollPlanters.height - 10 + bob, 2, px, ATOLL_T3_Y - IMAGES.atollPlanters.height - 10 + bob, 20);
          pg.addColorStop(0, 'rgba(52, 211, 153, 0.55)');
          pg.addColorStop(1, 'rgba(52, 211, 153, 0)');
          ctx.fillStyle = pg;
          ctx.fillRect(px - 20, ATOLL_T3_Y - IMAGES.atollPlanters.height - 30 + bob, 40, 40);
          // Crisp pixel sprout signifier
          ctx.fillStyle = '#34d399';
          ctx.fillRect(px - 1, ATOLL_T3_Y - IMAGES.atollPlanters.height - 14 + bob, 2, 7);
          ctx.fillRect(px - 5, ATOLL_T3_Y - IMAGES.atollPlanters.height - 16 + bob, 4, 3);
          ctx.fillRect(px + 1, ATOLL_T3_Y - IMAGES.atollPlanters.height - 17 + bob, 4, 3);
          ctx.fillStyle = '#d1fae5';
          ctx.fillRect(px + 2, ATOLL_T3_Y - IMAGES.atollPlanters.height - 16 + bob, 2, 1);
        }
      }

      // Tier 2 Pure 0° Zero-Side-Wall Buildings + Clean 22px Steel-Concrete Bridge Girder (No dangling pier stubs!)
      [
        { img: 'atollShop0',    x: 2880, y: ATOLL_T2_Y },
        { img: 'atollBedroom0', x: 3235, y: ATOLL_T2_Y },
        { img: 'atollTavern0',  x: 3735, y: ATOLL_T2_Y }
      ].forEach((b) => {
        const im = IMAGES[b.img];
        if (!im) return;
        const sx = Math.round(b.x - state.cameraX);
        if (sx > -260 && sx < 1000) ctx.drawImage(im, sx, b.y - im.height);
      });
      const drawHarborOverlay = (worldX, baseY, awningCol, stripeCol, iconKind, glowRgb) => {
        const sx = Math.round(worldX - state.cameraX);
        if (sx < -220 || sx > 1020) return;
        ctx.fillStyle = '#1e293b'; ctx.fillRect(sx + 8, baseY - 108, 128, 3);
        for (let ax = 0; ax < 128; ax += 12) {
          ctx.fillStyle = (ax / 12) % 2 === 0 ? awningCol : stripeCol;
          ctx.fillRect(sx + 8 + ax, baseY - 105, Math.min(12, 128 - ax), 10);
        }
        ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(sx + 8, baseY - 95, 128, 4);
        const brX = sx + 142, brY = baseY - 102;
        ctx.fillStyle = '#334155'; ctx.fillRect(brX, brY, 18, 2);
        ctx.fillRect(brX + 4, brY + 2, 1, 4); ctx.fillRect(brX + 13, brY + 2, 1, 4);
        ctx.fillStyle = '#111827'; ctx.fillRect(brX + 1, brY + 6, 16, 16);
        ctx.fillStyle = '#d9a441';
        ctx.fillRect(brX + 1, brY + 6, 2, 2); ctx.fillRect(brX + 15, brY + 6, 2, 2);
        ctx.fillRect(brX + 1, brY + 20, 2, 2); ctx.fillRect(brX + 15, brY + 20, 2, 2);
        if (iconKind === 'gear') { ctx.fillStyle = '#fde047'; ctx.fillRect(brX + 6, brY + 11, 6, 6); ctx.fillStyle = '#111827'; ctx.fillRect(brX + 8, brY + 13, 2, 2); }
        else if (iconKind === 'moon') { ctx.fillStyle = '#7dd3fc'; ctx.fillRect(brX + 6, brY + 10, 5, 8); ctx.fillStyle = '#111827'; ctx.fillRect(brX + 8, brY + 11, 4, 6); }
        else if (iconKind === 'soup') { ctx.fillStyle = '#fb923c'; ctx.fillRect(brX + 4, brY + 14, 10, 5); ctx.fillStyle = '#e0f2fe'; ctx.fillRect(brX + 7, brY + 10, 1, 3); ctx.fillRect(brX + 10, brY + 9, 1, 4); }
        if (glowRgb) drawWarmReflectColumn(sx + 72, 498, 22, 8, glowRgb, atollDim ? 0.28 : 0.10, 2.8);
      };
      drawHarborOverlay(2880, ATOLL_T2_Y, '#475569', '#b45309', 'gear', '251, 191, 36');
      drawHarborOverlay(3235, ATOLL_T2_Y, '#334155', '#0e7490', 'moon', '125, 211, 252');
      drawHarborOverlay(3735, ATOLL_T2_Y, '#7c2d12', '#475569', 'soup', '251, 146, 60');

      if (state.sleepAnim.active) {
        const t = state.sleepAnim.timer;
        const bedX = Math.round(3235 + 88 - state.cameraX);
        const bedY = ATOLL_T2_Y - 42;
        if (t < 0.65) {
          drawHeroSprite(IMAGES.xiaoxi, 14, bedX + 44, ATOLL_T2_Y - 6, -1, 0.94, false);
        } else if (t < 1.25) {
          if (IMAGES.xiaoxiBedQuilt) {
            ctx.save(); ctx.globalAlpha = 0.65; ctx.drawImage(IMAGES.xiaoxiBedQuilt, bedX, bedY + 3); ctx.restore();
          }
        } else {
          const breathDy = Math.round(Math.sin(state.time * 2.8) * 1);
          if (IMAGES.xiaoxiBedQuilt) ctx.drawImage(IMAGES.xiaoxiBedQuilt, bedX, bedY + 2 + breathDy);
          ctx.fillStyle = '#fef3c7'; ctx.font = 'bold 11px monospace';
          const zOff = Math.round((t * 14) % 18);
          ctx.fillText('z', bedX + 74, bedY - 4 - zOff);
          ctx.fillText('Z', bedX + 84, bedY - 14 - zOff);
        }
      }

      if (IMAGES.tileConcrete) {
        // Crop top 24px solid riveted steel-concrete girder beam so bottom sits flush on pillars!
        for (let tx = 2760; tx < 4260; tx += 188) {
          const sx = Math.round(tx - state.cameraX);
          if (sx > -200 && sx < 980) ctx.drawImage(IMAGES.tileConcrete, 0, 0, 192, 26, sx, ATOLL_T2_Y, 188, 22);
        }
      }

      // Tier 1 Floating Blue HDPE Pontoon Dock + Bioluminescent Kelp Lamp Glow & Pure 0° Waterline Foam
      if (IMAGES.propKelpLamp) {
        const kx = Math.round(2150 - state.cameraX);
        const ky = ATOLL_T1_Y - IMAGES.propKelpLamp.height;
        const lampNight = (state.clockMinutes >= 1020 || state.clockMinutes < 390);
        if (kx > -80 && kx < 1020) {
          const kPulse = 0.78 + 0.22 * Math.sin(state.time * 3.4);
          const kg = ctx.createRadialGradient(kx + 22, ky + 18, 2, kx + 22, ky + 18, lampNight ? 44 : 26);
          kg.addColorStop(0, `rgba(110, 231, 183, ${((lampNight ? 0.44 : 0.22) * kPulse).toFixed(2)})`);
          kg.addColorStop(0.55, `rgba(56, 189, 248, ${((lampNight ? 0.18 : 0.08) * kPulse).toFixed(2)})`);
          kg.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = kg;
          ctx.fillRect(kx - 24, ky - 26, 92, 88);
        }
        ctx.drawImage(IMAGES.propKelpLamp, kx, ky);
      }
      if (IMAGES.propRebarNet) ctx.drawImage(IMAGES.propRebarNet, Math.round(2435 - state.cameraX), ATOLL_T1_Y - IMAGES.propRebarNet.height);
      if (IMAGES.atollNotice) ctx.drawImage(IMAGES.atollNotice, Math.round(2655 - state.cameraX), ATOLL_T1_Y - IMAGES.atollNotice.height);
      if (IMAGES.propKelpLamp) {
        const kx = Math.round(2150 - state.cameraX);
        const lampNight = (state.clockMinutes >= 1020 || state.clockMinutes < 390);
        if (kx > -80 && kx < 1020) drawWarmReflectColumn(kx + 22, ATOLL_T1_Y + 46, 16, 11, '110, 231, 183', lampNight ? 0.42 : 0.22, 3.0);
      }
      if (IMAGES.tilePontoon) {
        for (let tx = 2090; tx < 2858; tx += 192) {
          const sx = Math.round(tx - state.cameraX);
          if (sx > -200 && sx < 980) {
            drawRippledReflection(IMAGES.tilePontoon, 0, 0, 192, 52, sx, ATOLL_T1_Y + 46, 192, 36, { stripH: 2, maxH: 36, alpha: 0.32, amp: 1.5, speed: 2.2, aoAlpha: 0.56, aoInset: 0, tint: 'rgba(10, 40, 56, 0.24)' });
            ctx.drawImage(IMAGES.tilePontoon, sx, ATOLL_T1_Y, 192, 52);
            const lap = Math.round(Math.sin(state.time * 2.6 + tx * 0.015) * 4);
            ctx.fillStyle = 'rgba(224, 242, 254, 0.42)';
            ctx.fillRect(sx + 10 + lap, ATOLL_T1_Y + 46, 68, 2);
            ctx.fillRect(sx + 104 - lap, ATOLL_T1_Y + 47, 74, 2);
          }
        }
      }
      // Swaying steel/HDPE mooring buoys tethered to Tier 1 pontoon dock (ZERO wood)
      [2235, 2745].forEach((bxWorld, idx) => {
        const bsx = Math.round(bxWorld - state.cameraX);
        if (bsx < -40 || bsx > 1000) return;
        const sway = Math.sin(state.time * 2.6 + idx * 1.9) * 3;
        const by = ATOLL_T1_Y + 54 + Math.round(Math.sin(state.time * 2.2 + idx) * 1.5);
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.72)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(bsx, ATOLL_T1_Y + 14); ctx.quadraticCurveTo(bsx + sway * 1.4, ATOLL_T1_Y + 36, bsx + sway, by); ctx.stroke();
        const bxPos = Math.round(bsx + sway);
        ctx.fillStyle = '#0f172a'; ctx.fillRect(bxPos - 4, by - 4, 8, 7);
        ctx.fillStyle = idx === 0 ? '#f97316' : '#38bdf8'; ctx.fillRect(bxPos - 3, by - 3, 6, 5);
        ctx.fillStyle = 'rgba(224, 242, 254, 0.35)'; ctx.fillRect(bxPos - 5, by + 3, 10, 1);
      });
      const spX = Math.round(2558 - state.cameraX);
      if (spX > -40 && spX < 990) {
        ctx.fillStyle = '#334155'; ctx.fillRect(spX, ATOLL_T1_Y - 56, 4, 56);
        ctx.fillStyle = '#0f172a'; ctx.fillRect(spX - 18, ATOLL_T1_Y - 52, 42, 11);
        ctx.fillStyle = '#b45309'; ctx.fillRect(spX - 17, ATOLL_T1_Y - 51, 36, 9);
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(spX + 18, ATOLL_T1_Y - 49, 4, 5);
        ctx.fillStyle = '#1e293b'; ctx.fillRect(spX - 14, ATOLL_T1_Y - 48, 22, 2);
      }
      const lrX = Math.round(2762 - state.cameraX), lrY = ATOLL_T1_Y - 14;
      if (lrX > -24 && lrX < 984) {
        ctx.fillStyle = '#f97316'; ctx.fillRect(lrX - 8, lrY - 8, 16, 16);
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(lrX - 8, lrY - 2, 16, 4); ctx.fillRect(lrX - 2, lrY - 8, 4, 16);
        ctx.fillStyle = '#1f2937'; ctx.fillRect(lrX - 4, lrY - 4, 8, 8);
      }

      if (IMAGES.tileLadder) {
        ctx.drawImage(IMAGES.tileLadder, Math.round(2810 - 20 - state.cameraX), ATOLL_T2_Y - 4, 40, ATOLL_T1_Y - ATOLL_T2_Y + 8);
        ctx.drawImage(IMAGES.tileLadder, Math.round(3560 - 20 - state.cameraX), ATOLL_T3_Y - 4, 40, ATOLL_T2_Y - ATOLL_T3_Y + 8);
      }

      drawNpcWithBreath(0, 2310 - state.cameraX, ATOLL_T1_Y, state.player.x < 2310 ? -1 : 1, 1, 0.4);
      drawNpcWithBreath(4, 3085 - state.cameraX, ATOLL_T2_Y, state.player.x < 3085 ? -1 : 1, 1, 1.8);
      if (!state.dialogue.open && !state.modalOpen && !state.sleepAnim.active) {
        const sellIds = ATOLL_SELLABLE_IDS;
        const todayHot = ITEMS_DB[sellIds[(Math.max(1, state.dayCount) - 1) % sellIds.length]];
        const npcBubbles = [
          { x: 2310, y: ATOLL_T1_Y - 104, text: '鲁伯：浮筒铆钉刚焊牢，出海放心！' },
          { x: 3085, y: ATOLL_T2_Y - 104, text: `阿琳：今日高价收${todayHot.name}(+35%)！` }
        ];
        npcBubbles.forEach((nb) => {
          const distP = Math.hypot(state.player.x - nb.x, state.player.y - (nb.y + 104));
          const sx = Math.round(nb.x - state.cameraX);
          if (distP > 72 && distP < 280 && sx > 90 && sx < 870) {
            ctx.font = '10px "Inter", "Noto Sans SC", sans-serif';
            const bw = Math.ceil(ctx.measureText(nb.text).width) + 14;
            const bx = Math.round(sx - bw / 2);
            ctx.fillStyle = 'rgba(13, 19, 28, 0.84)';
            ctx.fillRect(bx, nb.y, bw, 18);
            ctx.fillStyle = '#d9a441';
            ctx.fillRect(bx, nb.y, 2, 2); ctx.fillRect(bx + bw - 2, nb.y, 2, 2);
            ctx.fillStyle = '#fde68a';
            ctx.textAlign = 'center';
            ctx.fillText(nb.text, sx, nb.y + 12);
          }
        });
      }
      if (state.flags.drifterSpawned) {
        drawNpcWithBreath(5, 3675 - state.cameraX, ATOLL_T2_Y, -1, 1, 2.9);
      }

      const p = state.player;
      if (!state.skiff.aboard && !state.sleepAnim.active) {
        const isClimb = p.mode === 'climb';
        let f = 8;
        if (isClimb) f = 10 + (Math.floor(p.climbDist / CLIMB_STRIDE_PX) % 4);
        else if (p.actionTimer > 0) f = p.actionFrame;
        else if (p.moving) f = Math.floor(p.walkDist / WALK_STRIDE_PX) % 8;
        drawHeroSprite(IMAGES.xiaoxi, f, p.x - state.cameraX, p.y, p.face, 1, isClimb, 0.7, !p.moving && p.actionTimer <= 0);
      }
    }

    // --- RENDER ACT 3: CLOSED BRIG | 100% MODULAR 0° TILE-ASSEMBLED PIRATE OPEN GUN DECK ---
    function renderSeg3() {
      const p = state.player;

      if (state.piratePlane === 'brig') {
        ctx.fillStyle = '#090d12';
        ctx.fillRect(0, 0, 960, 540);
        const swayY = Math.round(Math.sin(state.time * 1.9) * 2);
        if (IMAGES.bgPirateBrig) {
          ctx.drawImage(IMAGES.bgPirateBrig, -40, swayY, 1040, 540);
        }
        [88, 308, 468, 608, 728, 892].forEach((rx) => {
          ctx.fillStyle = '#18202b'; ctx.fillRect(rx, 118, 10, 338);
          ctx.fillStyle = '#334155'; ctx.fillRect(rx + 1, 118, 2, 338);
          ctx.fillStyle = '#0d131a'; ctx.fillRect(rx + 9, 118, 2, 338);
          ctx.fillStyle = '#475569';
          for (let ry = 142; ry < 448; ry += 28) ctx.fillRect(rx + 4, ry, 2, 2);
        });
        [156, 538, 832].forEach((px, pIdx) => {
          const py = 186 + swayY, pr = 19;
          ctx.fillStyle = '#0f1722'; ctx.beginPath(); ctx.arc(px, py, pr + 6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(px, py, pr + 4, 0, Math.PI * 2); ctx.fill();
          ctx.save(); ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.clip();
          const sg = ctx.createLinearGradient(px, py - pr, px, py + pr);
          sg.addColorStop(0, '#1e2f44'); sg.addColorStop(0.48, '#364d63');
          sg.addColorStop(0.52, '#0d2638'); sg.addColorStop(1, '#071724');
          ctx.fillStyle = sg; ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
          const waveY = py + 2 + Math.round(Math.sin(state.time * 2.6 + pIdx * 1.7) * 4);
          ctx.fillStyle = '#12364f'; ctx.fillRect(px - pr, waveY, pr * 2, pr + 8);
          ctx.fillStyle = 'rgba(224, 242, 254, 0.72)';
          for (let wx = -pr; wx < pr; wx += 7) {
            ctx.fillRect(px + wx, waveY + Math.round(Math.sin(state.time * 4.2 + wx * 0.25 + pIdx) * 1.5), 5, 2);
          }
          const spT = (state.time * 0.9 + pIdx * 0.37) % 1;
          ctx.fillStyle = `rgba(224, 242, 254, ${(0.65 * (1 - spT)).toFixed(2)})`;
          ctx.fillRect(Math.round(px - pr + spT * pr * 2), py - 8 + (pIdx % 2) * 5, 4, 2);
          ctx.fillStyle = 'rgba(186, 230, 253, 0.22)';
          ctx.fillRect(px - 10, py - 12, 3, 14); ctx.fillRect(px - 6, py - 14, 2, 10);
          ctx.restore();
          ctx.fillStyle = '#94a3b8';
          for (let bi = 0; bi < 8; bi++) {
            const a = (bi / 8) * Math.PI * 2;
            ctx.fillRect(Math.round(px + Math.cos(a) * (pr + 2.5)) - 1, Math.round(py + Math.sin(a) * (pr + 2.5)) - 1, 2, 2);
          }
          const mg = ctx.createLinearGradient(px, py + pr, px, py + 72);
          mg.addColorStop(0, 'rgba(125, 211, 252, 0.14)'); mg.addColorStop(1, 'rgba(125, 211, 252, 0)');
          ctx.fillStyle = mg; ctx.fillRect(px - 16, py + pr, 32, 52);
        });
        ctx.fillStyle = '#151c25'; ctx.fillRect(0, 118, 960, 15);
        ctx.fillStyle = '#334155'; ctx.fillRect(0, 131, 960, 2);
        ctx.fillStyle = '#475569';
        for (let bx = 12; bx < 950; bx += 24) ctx.fillRect(bx, 124, 2, 2);
        ctx.fillStyle = '#070a0f'; ctx.fillRect(226, 118, 52, 17);
        ctx.fillStyle = '#475569'; ctx.fillRect(224, 131, 56, 3);
        // Subtle cool storm-hatch rim glow spilling down the steel ladder opening
        const hatchG = ctx.createLinearGradient(252, 134, 252, 330);
        hatchG.addColorStop(0, 'rgba(148, 197, 253, 0.16)');
        hatchG.addColorStop(1, 'rgba(148, 197, 253, 0)');
        ctx.fillStyle = hatchG;
        ctx.beginPath();
        ctx.moveTo(226, 134); ctx.lineTo(278, 134);
        ctx.lineTo(314, 330); ctx.lineTo(190, 330);
        ctx.closePath(); ctx.fill();
        [406, 672].forEach((lx, idx) => {
          const swingX = Math.sin(state.time * 2.1 + idx * 1.1) * 14;
          const topY = 202 + swayY;
          const fl = 0.88 + 0.12 * Math.sin(state.time * 6.8 + idx * 2.3);
          const cg = ctx.createLinearGradient(lx, topY, lx + swingX, 456);
          cg.addColorStop(0, `rgba(253, 224, 71, ${(0.24 * fl).toFixed(3)})`);
          cg.addColorStop(0.55, `rgba(245, 158, 11, ${(0.11 * fl).toFixed(3)})`);
          cg.addColorStop(1, 'rgba(245, 158, 11, 0.02)');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.moveTo(lx - 8, topY); ctx.lineTo(lx + 8, topY);
          ctx.lineTo(lx + 96 + swingX, 456); ctx.lineTo(lx - 96 + swingX, 456);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(lx - 1, 133, 2, topY - 142);
          ctx.fillRect(lx - 7, topY - 10, 14, 4);
          ctx.fillRect(lx - 6, topY + 6, 12, 3);
          ctx.fillStyle = '#fde68a'; ctx.fillRect(lx - 4, topY - 6, 8, 12);
          ctx.fillStyle = '#fef9c3'; ctx.fillRect(lx - 2, topY - 4, 4, 8);
          const pg = ctx.createRadialGradient(lx + swingX, 456, 4, lx + swingX, 456, 86);
          pg.addColorStop(0, `rgba(251, 191, 36, ${(0.24 * fl).toFixed(3)})`);
          pg.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.fillStyle = pg; ctx.fillRect(lx + swingX - 86, 444, 172, 24);
        });
        [
          { x: 132, w: 68, col: 'rgba(125, 211, 252, 0.24)' },
          { x: 320, w: 96, col: 'rgba(251, 191, 36, 0.20)' },
          { x: 522, w: 74, col: 'rgba(125, 211, 252, 0.22)' },
          { x: 640, w: 88, col: 'rgba(251, 191, 36, 0.22)' }
        ].forEach((pd, i) => {
          const sh = Math.round(Math.sin(state.time * 2.4 + i) * 3);
          ctx.fillStyle = 'rgba(10, 18, 28, 0.58)'; ctx.fillRect(pd.x, 453, pd.w, 5);
          ctx.fillStyle = pd.col;
          ctx.fillRect(pd.x + 8 + sh, 454, pd.w - 22, 1);
          ctx.fillRect(pd.x + 18 - sh, 456, Math.round(pd.w * 0.45), 1);
        });
        if (IMAGES.tileLadder) ctx.drawImage(IMAGES.tileLadder, 252 - 20, 120, 40, 336);

        // Subtle boiler-pipe steam puffs drifting inside the humid steel brig
        for (let sp = 0; sp < 6; sp++) {
          const prog = (state.time * 0.42 + sp * 0.17) % 1;
          const ox = sp % 2 === 0 ? 488 : 614;
          const oy = (sp % 2 === 0 ? 248 : 262) + swayY;
          const px = Math.round(ox + prog * 18 + Math.sin(state.time * 2 + sp) * 4);
          const py = Math.round(oy - prog * 28);
          const sz = Math.round(4 + prog * 7);
          ctx.fillStyle = `rgba(203, 213, 225, ${(0.18 * (1 - prog)).toFixed(2)})`;
          ctx.fillRect(px, py, sz, Math.max(3, Math.round(sz * 0.7)));
        }
        // Overhead steel-pipe condensation drips falling onto bilge floor with pure 0° horizontal splash ticks
        [156, 342, 548, 868].forEach((dx, dIdx) => {
          const dCycle = (state.time * 0.52 + dIdx * 0.27) % 1;
          if (dCycle < 0.78) {
            const fallT = dCycle / 0.78;
            const dy = Math.round(146 + swayY + fallT * fallT * (308 - swayY));
            ctx.fillStyle = 'rgba(186, 230, 253, 0.72)';
            ctx.fillRect(dx, dy, 2, 4);
            ctx.fillStyle = 'rgba(224, 242, 254, 0.9)';
            ctx.fillRect(dx, dy + 2, 2, 2);
          } else {
            const splT = (dCycle - 0.78) / 0.22;
            const splA = (0.72 * (1 - splT)).toFixed(2);
            const spread = Math.round(2 + splT * 8);
            ctx.fillStyle = `rgba(186, 230, 253, ${splA})`;
            ctx.fillRect(dx - spread, 454, 3, 1);
            ctx.fillRect(dx + spread - 1, 454, 3, 1);
            ctx.fillRect(dx - Math.round(spread * 0.5), 452 - Math.round(Math.sin(splT * Math.PI) * 4), 2, 2);
          }
        });
        if (!state.flags.freedSanqiFromBrig && IMAGES.sanqiCaged) {
          const lf = 0.78 + Math.sin(state.time * 7.4) * 0.14 + Math.cos(state.time * 13.1) * 0.08;
          const lg = ctx.createRadialGradient(772, 416 + swayY, 6, 772, 416 + swayY, 74);
          lg.addColorStop(0, `rgba(251, 191, 36, ${(0.28 * lf).toFixed(2)})`);
          lg.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.fillStyle = lg;
          ctx.fillRect(696, 340 + swayY, 152, 152);
          const breathH = Math.round(68 * (1 + Math.sin(state.time * 2.5) * 0.015));
          ctx.drawImage(IMAGES.sanqiCaged, 742, 452 - breathH + swayY, 58, breathH);
        }
        if (IMAGES.pirCage) {
          const cagePulse = (!state.flags.met37InBrig || (state.flags.enemyPirateBurning && !state.flags.freedSanqiFromBrig));
          if (cagePulse) {
            const ga = 0.35 + 0.45 * Math.abs(Math.sin(state.time * 4.2));
            drawSpriteEdgeGlow(IMAGES.pirCage, 718, 348 + swayY, IMAGES.pirCage.width, IMAGES.pirCage.height, '#fde68a', ga);
          }
          ctx.drawImage(IMAGES.pirCage, 718, 348 + swayY);
        }

        if (state.flags.freedSanqiFromBrig && state.partner.active && state.partner.plane === 'brig') {
          const pt = state.partner;
          const pClimb = pt.mode === 'climb';
          const pf = pClimb ? (10 + Math.floor(pt.climbDist / CLIMB_STRIDE_PX) % 4) : (pt.moving ? Math.floor(pt.walkDist / WALK_STRIDE_PX) % 8 : 8);
          drawHeroSprite(IMAGES.sanqi, pf, pt.x, pt.y + swayY, pt.face, 1, pClimb, 1.4, !pt.moving);
        }

        const isClimb = p.mode === 'climb';
        let f = 8;
        if (isClimb) f = 10 + (Math.floor(p.climbDist / CLIMB_STRIDE_PX) % 4);
        else if (p.actionTimer > 0) f = p.actionFrame;
        else if (p.moving) f = Math.floor(p.walkDist / WALK_STRIDE_PX) % 8;
        drawHeroSprite(IMAGES.xiaoxi, f, p.x, p.y + swayY, p.face, 1, isClimb, 0.2, !p.moving && p.actionTimer <= 0);

        // Caged Sanqi ambient callout bubble & riveted Brig Objective Plaque (y=54..80)
        const brigMet = Boolean(state.flags.met37InBrig);
        const brigDone = Boolean(state.flags.freedSanqiFromBrig);
        const brigReady = Boolean(state.flags.enemyPirateBurning) && !brigDone;
        if (!brigDone) {
          const callMsg = !brigMet
            ? '喂…这边铁笼里有人！'
            : (brigReady ? '趁乱快帮我撬开铁笼！' : '先上甲板轰瘫黑烟团炮艇！');
          const cbX = 762, cbY = 326 + swayY + Math.round(Math.sin(state.time * 2.6) * 1.5);
          ctx.fillStyle = 'rgba(15, 22, 31, 0.88)';
          ctx.fillRect(cbX - 78, cbY - 18, 156, 20);
          ctx.fillStyle = brigReady ? '#34d399' : (brigMet ? '#f59e0b' : '#38bdf8');
          ctx.fillRect(cbX - 78, cbY - 18, 2, 2); ctx.fillRect(cbX + 76, cbY - 18, 2, 2);
          ctx.fillStyle = brigReady ? '#a7f3d0' : (brigMet ? '#fde68a' : '#bae6fd');
          ctx.font = 'bold 10px "Inter", "Noto Sans SC", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(callMsg, cbX, cbY - 4);
        }
        // Diegetic visual cue: warm amber lantern glow at left hatch ladder when player needs to climb up
        if (state.flags.met37InBrig && (!state.flags.enemyPirateBurning || state.flags.freedSanqiFromBrig)) {
          const lp = 0.35 + 0.40 * Math.abs(Math.sin(state.time * 4.5));
          ctx.fillStyle = `rgba(253, 224, 71, ${lp.toFixed(2)})`;
          ctx.fillRect(194, 174, 24, 3);
          ctx.fillRect(198, 168, 16, 2);
        }
        return;
      }

      // PLANE B: 100% TILE-ASSEMBLED 0° PIRATE OPEN GUN DECK (Fixes floating foot bug AND flying enemy ship bug!)
      drawRegionalBackdropAndSea(state.cameraX + state.time * 42, 'battle_oil');

      // Rival "Black Smoke Clan" Pirate Ship Seated IN the Mid-Upper Ocean Waterline (Submerged below y=358!)
      const enemyImg = state.flags.enemyPirateBurning ? IMAGES.pirateBurning : IMAGES.pirateHull;
      const ex = Math.round(605 - state.cameraX * 0.4);
      const ey = Math.round(194 + Math.sin(state.time * 2.4) * 2.2); // Waterline sits at y=344 (below horizon 330, above foreground rail y=361!)
      if (enemyImg) {
        ctx.save();
        // Clip rival ship below its waterline y=345 so underwater spiked ram is submerged in the sea!
        ctx.beginPath();
        ctx.rect(0, 0, 960, 345);
        ctx.clip();
        ctx.drawImage(enemyImg, ex, ey, 256, state.flags.enemyPirateBurning ? 200 : 190);
        if (IMAGES.flagL2) ctx.drawImage(IMAGES.flagL2, ex + 155, ey + 4, 30, 22);
        ctx.restore();
        ctx.fillStyle = 'rgba(4, 9, 16, 0.52)'; ctx.fillRect(ex + 10, 345, 236, 5);
        ctx.save(); ctx.beginPath(); ctx.rect(0, 345, 960, 34); ctx.clip();
        ctx.globalAlpha = state.flags.enemyPirateBurning ? 0.30 : 0.22;
        for (let row = 0; row < 16; row++) {
          const srcY = Math.max(0, enemyImg.height - 46 - row * 2);
          const waveShift = Math.round(Math.sin(state.time * 3.8 + row * 0.7) * (1.2 + row * 0.18));
          ctx.drawImage(enemyImg, 0, srcY, enemyImg.width, 2, ex + waveShift, 346 + row * 2, 256, 2);
        }
        ctx.restore();
        if (state.flags.enemyPirateBurning) {
          const rf = 0.22 + 0.10 * Math.sin(state.time * 8.2);
          ctx.fillStyle = `rgba(251, 146, 60, ${rf.toFixed(2)})`;
          ctx.fillRect(ex + 106, 346, 52, 3); ctx.fillRect(ex + 118, 351, 34, 2); ctx.fillRect(ex + 124, 355, 22, 2);
        }

        if (state.flags.enemyPirateBurning) {
          const fx = ex + 132, fy = ey + 86;
          const flick = 0.78 + 0.22 * Math.sin(state.time * 9.5);
          const fg = ctx.createRadialGradient(fx, fy, 4, fx, fy, 52);
          fg.addColorStop(0, `rgba(251, 146, 60, ${(0.42 * flick).toFixed(2)})`);
          fg.addColorStop(1, 'rgba(239, 68, 68, 0)');
          ctx.fillStyle = fg;
          ctx.fillRect(fx - 52, fy - 52, 104, 104);
          // Rising dark smoke puffs from crippled steam engine room
          for (let si = 0; si < 7; si++) {
            const prog = (state.time * 0.48 + si * 0.143) % 1;
            const sx = Math.round(fx - 8 + prog * 28 + Math.sin(state.time * 3.1 + si * 1.9) * 8);
            const sy = Math.round(fy - 10 - prog * 92);
            const ssz = Math.round(7 + prog * 11);
            ctx.fillStyle = `rgba(30, 36, 46, ${(0.52 * (1 - prog * 0.85)).toFixed(2)})`;
            ctx.fillRect(sx, sy, ssz, Math.round(ssz * 0.8));
          }
          // Flickering pixel fire tongues & rising orange-gold embers
          for (let ei = 0; ei < 9; ei++) {
            const prog = (state.time * 0.85 + ei * 0.111) % 1;
            const ex0 = Math.round(fx - 18 + ((ei * 13) % 38) + Math.sin(state.time * 6 + ei) * 5);
            const ey0 = Math.round(fy - prog * 74);
            ctx.fillStyle = ei % 2 === 0
              ? `rgba(253, 224, 71, ${(0.88 * (1 - prog)).toFixed(2)})`
              : `rgba(249, 115, 22, ${(0.82 * (1 - prog)).toFixed(2)})`;
            ctx.fillRect(ex0, ey0, ei % 3 === 0 ? 3 : 2, ei % 3 === 0 ? 3 : 2);
          }
        }
        // Ocean wave band & white hull wake foam separating rival ship (y=344) from our foreground railing (y=361)!
        ctx.fillStyle = 'rgba(253, 224, 171, 0.55)';
        for (let wx = ex - 6; wx < ex + 254; wx += 18) {
          ctx.fillRect(wx, 344 + Math.round(Math.sin(state.time * 4 + wx * 0.2) * 1), 11, 2);
        }
      }



      const deckBob = Math.round(Math.sin(state.time * 2.3) * 2);
      const deckY = PIRATE_DECK_Y + deckBob; // 366: 100% Razor-Flat 0° Walkable Tile Baseline!

      // Moored 2-Person Escape Workboat floating at the stern of the Pirate Ship (worldX = 1030)
      if (IMAGES.shipTileStern && IMAGES.shipTileBow) {
        const escX = Math.round(1058 - state.cameraX);
        const escDeckY = 408 + Math.round(Math.sin(state.time * 2.7 + 1) * 2.5);
        ctx.strokeStyle = '#d6b370';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(Math.round(1038 - state.cameraX), deckY - 18);
        ctx.lineTo(escX + 14, escDeckY - 6);
        ctx.stroke();
        ctx.drawImage(IMAGES.shipTileStern, escX, escDeckY - 48, 96, 135);
        ctx.drawImage(IMAGES.shipTileBow, escX + 94, escDeckY - 19, 92, 98);
        // Pure 0° horizontal waterline foam streaks beneath moored escape workboat
        const escLap = Math.round(Math.sin(state.time * 3.1) * 3);
        ctx.fillStyle = 'rgba(224, 242, 254, 0.48)';
        ctx.fillRect(escX + 10 + escLap, escDeckY + 72, 76, 2);
        ctx.fillRect(escX + 98 - escLap, escDeckY + 73, 74, 2);
      }

      // ASSEMBLE WALKABLE PIRATE IRONCLAD GUN DECK 100% FROM 0° MODULAR STEEL TILES!
      // 1) Left Raked Steel Pirate Bow (worldX = 124 .. 280, flipped left so pointed bow faces left!)
      if (IMAGES.shipTileBow) {
        ctx.save();
        ctx.translate(Math.round(280 - state.cameraX), deckY - 32);
        ctx.scale(-1, 1);
        ctx.drawImage(IMAGES.shipTileBow, 0, 0, 156, 168);
        ctx.restore();
      }

      // 2) 6 x 128px Modular 0° Steel Hull & Walkable Flat Gun Deck Tiles (worldX = 280 .. 1048, top edge = deckY!)
      for (let col = 0; col < 6; col++) {
        const tx = Math.round(280 + col * 128 - state.cameraX);
        if (IMAGES.shipTileRail) ctx.drawImage(IMAGES.shipTileRail, tx, deckY - 25);
        const hullTile = (col % 2 === 1) ? IMAGES.shipTilePorthole : IMAGES.shipTileSteel;
        if (hullTile) ctx.drawImage(hullTile, tx, deckY);
        if (IMAGES.shipTileBeam) ctx.drawImage(IMAGES.shipTileBeam, tx, deckY);
      }
      // Warm dusk rail rim lighting & dynamic orange bounce light from burning rival ship
      {
        const burn = !!state.flags.enemyPirateBurning;
        const firePulse = burn ? (0.78 + Math.sin(state.time * 9.5) * 0.14 + Math.cos(state.time * 15.2) * 0.08) : 0.42;
        const rimStartX = Math.round(280 - state.cameraX);
        const rimW = 6 * 128;
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = burn
          ? `rgba(251, 146, 60, ${(0.52 * firePulse).toFixed(3)})`
          : 'rgba(253, 224, 171, 0.24)';
        ctx.fillRect(rimStartX, deckY - 25, rimW, 2);
        ctx.fillStyle = burn
          ? `rgba(249, 115, 22, ${(0.34 * firePulse).toFixed(3)})`
          : 'rgba(251, 191, 36, 0.14)';
        ctx.fillRect(rimStartX, deckY, rimW, 3);
        if (burn) {
          const fgX = ex + 128;
          const bGrad = ctx.createRadialGradient(fgX, deckY - 12, 16, fgX, deckY - 12, 260);
          bGrad.addColorStop(0, `rgba(249, 115, 22, ${(0.28 * firePulse).toFixed(3)})`);
          bGrad.addColorStop(0.55, `rgba(234, 88, 12, ${(0.14 * firePulse).toFixed(3)})`);
          bGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');
          ctx.fillStyle = bGrad;
          ctx.fillRect(Math.max(0, fgX - 260), Math.max(0, deckY - 140), 520, 240);
        }
        ctx.restore();
      }

      // 3) Armored Pirate Twin-Smokestack Bridge Superstructure seated FLUSH on deckY (worldX = 710 .. 906)
      if (IMAGES.pirSuperstruct) {
        const supX = Math.round(712 - state.cameraX);
        ctx.drawImage(IMAGES.pirSuperstruct, supX, deckY - 134, 196, 134);
        // Crisp pixel black diesel smoke plumes from twin pirate funnels
        for (let fi = 0; fi < 6; fi++) {
          const prog = (state.time * 0.52 + fi / 6) % 1;
          const sz1 = Math.round(10 + prog * 14);
          const sz2 = Math.round(9 + prog * 12);
          ctx.fillStyle = `rgba(22, 26, 32, ${(0.56 * (1 - prog * 0.85)).toFixed(2)})`;
          ctx.fillRect(Math.round(supX + 80 + prog * 70 + Math.sin(state.time * 2.5 + fi) * 4), Math.round(deckY - 140 - prog * 48), sz1, Math.round(sz1 * 0.78));
          ctx.fillRect(Math.round(supX + 126 + prog * 66 + Math.cos(state.time * 2.2 + fi) * 4), Math.round(deckY - 126 - prog * 44), sz2, Math.round(sz2 * 0.78));
        }
      }

      // 4) Hatch Opening & Ladder down to Lower Brig (worldX = 340) + Cannon (worldX = 415) + Brass Shell Rack (worldX = 555) + Stern Bollard (worldX = 965)
      const hx = Math.round(340 - state.cameraX);
      ctx.fillStyle = '#0d131a';
      ctx.fillRect(hx - 18, deckY - 4, 36, 10);
      if (IMAGES.tileLadder) ctx.drawImage(IMAGES.tileLadder, hx - 15, deckY - 6, 30, 26);

      if (IMAGES.pirAmmo) {
        const amX = Math.round(542 - state.cameraX);
        if (!state.flags.enemyPirateBurning && !state.flags.carryingCannonShell) {
            const ga = 0.42 + 0.45 * Math.abs(Math.sin(state.time * 4.8));
            drawSpriteEdgeGlow(IMAGES.pirAmmo, amX, deckY - 44, 52, 44, '#fde68a', ga);
          }
          ctx.drawImage(IMAGES.pirAmmo, amX, deckY - 44, 52, 44);
        if (!state.flags.enemyPirateBurning && !state.carryingShell) {
          const gA = 0.55 + 0.4 * Math.sin(state.time * 6.2);
          const bobA = Math.round(Math.sin(state.time * 4.5) * 2);
          ctx.fillStyle = `rgba(253, 224, 71, ${gA.toFixed(2)})`;
          ctx.fillRect(amX + 24, deckY - 56 + bobA, 4, 4);
          ctx.fillRect(amX + 22, deckY - 52 + bobA, 8, 2);
          ctx.fillRect(amX + 25, deckY - 50 + bobA, 2, 2);
        }
      }
      if (IMAGES.pirCannon) {
        const recoilDx = (state.cannonFlight.active && state.cannonFlight.t < 0.14) ? 5 : 0;
        const cnX = Math.round(388 - state.cameraX + recoilDx);
        if (!state.flags.enemyPirateBurning && state.flags.carryingCannonShell) {
            const ga = 0.45 + 0.45 * Math.abs(Math.sin(state.time * 5.2));
            drawSpriteEdgeGlow(IMAGES.pirCannon, cnX, deckY - 62, 92, 62, '#6ee7b7', ga);
          }
          ctx.drawImage(IMAGES.pirCannon, cnX, deckY - 62, 92, 62);
        if (state.carryingShell && !state.flags.enemyPirateBurning && !state.cannonAim.active) {
          const gA = 0.58 + 0.38 * Math.sin(state.time * 6.8);
          const bobC = Math.round(Math.sin(state.time * 4.8) * 2);
          ctx.fillStyle = `rgba(52, 211, 153, ${gA.toFixed(2)})`;
          ctx.fillRect(cnX + 44, deckY - 74 + bobC, 4, 4);
          ctx.fillRect(cnX + 42, deckY - 70 + bobC, 8, 2);
          ctx.fillRect(cnX + 45, deckY - 68 + bobC, 2, 2);
        }
      }
      if (IMAGES.pirBollard) {
        const blX = Math.round(952 - state.cameraX);
        if (state.flags.enemyPirateBurning && state.flags.freedSanqiFromBrig) {
            const ga = 0.45 + 0.45 * Math.abs(Math.sin(state.time * 5.2));
            drawSpriteEdgeGlow(IMAGES.pirBollard, blX, deckY - 38, 44, 38, '#fde68a', ga);
          }
          ctx.drawImage(IMAGES.pirBollard, blX, deckY - 38, 44, 38);
        if (state.flags.freedSanqiFromBrig) {
          const gA = 0.58 + 0.38 * Math.sin(state.time * 6.2);
          const bobB = Math.round(Math.sin(state.time * 4.5) * 2);
          ctx.fillStyle = `rgba(253, 224, 71, ${gA.toFixed(2)})`;
          ctx.fillRect(blX + 20, deckY - 52 + bobB, 4, 4);
          ctx.fillRect(blX + 18, deckY - 48 + bobB, 8, 2);
          ctx.fillRect(blX + 21, deckY - 46 + bobB, 2, 2);
        }
      }

      // Churning White Bow Wave Foam cutting the sea at left bow (y = deckY + 102 = 468)
      const wl = deckY + 102;
      ctx.fillStyle = 'rgba(240, 249, 255, 0.78)';
      for (let wi = 0; wi < 7; wi++) {
        const fx = Math.round(135 + wi * 20 - state.cameraX + Math.sin(state.time * 6 + wi) * 5);
        ctx.fillRect(fx, wl - 2 + (wi % 2) * 2, 14, 3);
      }

      // 5) Pirate Deck Crew & Heroes ALL Standing 100% FLUSH on deckY!
      if (IMAGES.pirBattleCrew) {
        state.pirateDeckCrew.forEach((pc, idx) => {
          const px = Math.round(pc.x - state.cameraX);
          const bob = pc.spd > 0 ? Math.round(Math.abs(Math.sin(state.time * 9 + idx)) * 2) : 0;
          ctx.save();
          ctx.translate(px, deckY - bob);
          if (pc.dir < 0) ctx.scale(-1, 1);
          ctx.drawImage(IMAGES.pirBattleCrew, pc.col * 80, 0, 80, 96, -40, -92, 80, 96);
          ctx.restore();
        });
      }

      if (state.flags.freedSanqiFromBrig && state.partner.active && state.partner.plane === 'deck') {
        const pt = state.partner;
        const pClimb = pt.mode === 'climb';
        const pf = pClimb ? (10 + Math.floor(pt.climbDist / CLIMB_STRIDE_PX) % 4) : (pt.moving ? Math.floor(pt.walkDist / WALK_STRIDE_PX) % 8 : 8);
        drawHeroSprite(IMAGES.sanqi, pf, pt.x - state.cameraX, pt.y + deckBob, pt.face, 1, pClimb, 1.3, !pt.moving);
      }

      let f = 8;
      if (p.actionTimer > 0) f = p.actionFrame;
      else if (p.moving) f = Math.floor(p.walkDist / WALK_STRIDE_PX) % 8;
      drawHeroSprite(IMAGES.xiaoxi, f, p.x - state.cameraX, deckY, p.face, 1, false, 0.2, !p.moving && p.actionTimer <= 0);

      if (state.flags.carryingCannonShell && IMAGES.uiItems) {
        ctx.drawImage(IMAGES.uiItems, 10 * 40, 0, 40, 40, Math.round(p.x - state.cameraX - 14), deckY - 102, 28, 28);
      }

      // Live Ballistic Cannonball Arc & Explosions
      if (state.cannonFlight.active) {
        const cf = state.cannonFlight;
        const u = Math.min(1, cf.t / cf.dur);
        const curX = cf.startX + (cf.endX - cf.startX) * u;
        const curY = cf.startY + (cf.endY - cf.startY) * u - Math.sin(u * Math.PI) * 74;

        if (cf.t < 0.14) {
          ctx.fillStyle = '#fef08a';
          ctx.beginPath(); ctx.arc(cf.startX - 18, cf.startY, 20, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#f97316';
          ctx.beginPath(); ctx.arc(cf.startX - 12, cf.startY, 12, 0, Math.PI * 2); ctx.fill();
        }
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let s = Math.max(0, u - 0.22); s <= u; s += 0.04) {
          const tx = cf.startX + (cf.endX - cf.startX) * s;
          const ty = cf.startY + (cf.endY - cf.startY) * s - Math.sin(s * Math.PI) * 74;
          if (s === Math.max(0, u - 0.22)) ctx.moveTo(tx, ty); else ctx.lineTo(tx, ty);
        }
        ctx.stroke();

        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.arc(curX, curY, 6, 0, Math.PI * 2); ctx.fill();
      }

      // Cannon smoke puffs, spinning brass shell casings & sparks
      state.cannonVfx.forEach((v) => {
        const pr = v.t / v.maxT;
        if (v.kind === 'smoke') {
          ctx.fillStyle = `rgba(226, 232, 240, ${(0.72 * (1 - pr)).toFixed(2)})`;
          const s = Math.round(v.sz + pr * 10);
          ctx.fillRect(Math.round(v.x - s / 2), Math.round(v.y - s / 2), s, s);
        } else if (v.kind === 'casing') {
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(Math.round(v.x), Math.round(v.y), 6, 3);
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(Math.round(v.x + 1), Math.round(v.y + 1), 3, 2);
        }
      });

      state.explosions.forEach((exObj) => {
        const pRatio = exObj.t / exObj.maxT;
        if (exObj.isSplash) {
          const sh = Math.sin(pRatio * Math.PI) * 58;
          ctx.fillStyle = `rgba(224, 242, 254, ${1 - pRatio})`;
          ctx.fillRect(exObj.x - 7, exObj.y - sh, 14, sh);
        } else {
          const rad = 14 + pRatio * 54;
          ctx.fillStyle = `rgba(249, 115, 22, ${1 - pRatio})`;
          ctx.beginPath(); ctx.arc(exObj.x, exObj.y, rad, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = `rgba(254, 240, 138, ${Math.max(0, 0.9 - pRatio * 1.2)})`;
          ctx.beginPath(); ctx.arc(exObj.x, exObj.y, rad * 0.52, 0, Math.PI * 2); ctx.fill();
        }
      });

      // Foreground Sea Waterline Wash over Lower Hull (y >= wl)
      const subG = ctx.createLinearGradient(0, wl, 0, 540);
      subG.addColorStop(0, 'rgba(38, 56, 64, 0.68)');
      subG.addColorStop(1, 'rgba(11, 19, 26, 0.92)');
      ctx.fillStyle = subG;
      ctx.fillRect(0, wl, 960, 540 - wl);

      if (!state.cannonAim.active) {
        const px = 312, py = 54, pw = 336, ph = 34;
        ctx.fillStyle = 'rgba(17, 24, 33, 0.90)';
        ctx.fillRect(px, py, pw, ph);
        ctx.fillStyle = state.flags.enemyPirateBurning ? '#34d399' : '#b48a3e';
        ctx.fillRect(px, py, 3, 3); ctx.fillRect(px + pw - 3, py, 3, 3);
        ctx.fillRect(px, py + ph - 3, 3, 3); ctx.fillRect(px + pw - 3, py + ph - 3, 3, 3);
        ctx.fillStyle = state.flags.enemyPirateBurning ? '#10b981' : '#f59e0b';
        ctx.fillRect(px + 8, py + 11, 8, 12);
        ctx.fillStyle = state.flags.enemyPirateBurning ? '#a7f3d0' : '#ef4444';
        ctx.fillRect(px + 10, py + 13, 4, 8);
        ctx.font = 'bold 11px "Inter", "Noto Sans SC", sans-serif';
        ctx.textAlign = 'left';
        if (!state.flags.enemyPirateBurning) {
          ctx.fillStyle = '#fde68a';
          ctx.fillText('黑烟护卫舰 · 轮机舱运转中', px + 22, py + 15);
          ctx.fillStyle = state.flags.carryingCannonShell ? '#6ee7b7' : '#cbd5e1';
          ctx.fillText(
            state.flags.carryingCannonShell ? '已持黄铜破甲弹' : '主炮空膛',
            px + 22, py + 29
          );
        } else if (!state.flags.freedSanqiFromBrig) {
          ctx.fillStyle = '#6ee7b7';
          ctx.fillText('敌舰轮机舱起火瘫痪', px + 22, py + 15);
          ctx.fillStyle = '#fef3c7';
          ctx.fillText('底舱铁笼待开启', px + 22, py + 29);
        } else {
          ctx.fillStyle = '#6ee7b7';
          ctx.fillText('三七已脱困归队', px + 22, py + 15);
          ctx.fillStyle = '#fef08a';
          ctx.fillText('船尾系缆待割断', px + 22, py + 29);
        }
      }

      if (state.cannonAim.active) {
        ctx.fillStyle = 'rgba(5, 9, 15, 0.50)';
        ctx.fillRect(0, 0, 960, 540);
        const targetX = ex + 132, targetY = ey + 92;
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2;
        ctx.strokeRect(targetX - 38, targetY - 26, 76, 52);
        ctx.fillStyle = '#fde68a'; ctx.font = 'bold 12px "Inter", "Noto Sans SC", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('蒸汽轮机舱', targetX, targetY - 34);

        const rx = targetX + Math.sin(state.cannonAim.reticlePhase) * 82;
        const ry = targetY + Math.cos(state.cannonAim.reticlePhase * 1.3) * 14;
        const isLocked = Math.abs(rx - targetX) <= 38 && Math.abs(ry - targetY) <= 26;
        // Pixel-dotted parabolic aiming arc from harpoon cannon muzzle to live reticle
        const muzzleX = 415 - state.cameraX, muzzleY = PIRATE_DECK_Y - 46;
        const arcShift = (state.time * 2.2) % 1;
        for (let step = 1; step <= 11; step++) {
          const t = Math.min(0.98, (step - 0.5 + arcShift * 0.45) / 11.5);
          const ax = Math.round(muzzleX + (rx - muzzleX) * t);
          const ay = Math.round(muzzleY + (ry - muzzleY) * t - Math.sin(t * Math.PI) * 74);
          const dotAlpha = (0.35 + 0.55 * Math.sin(t * Math.PI)).toFixed(2);
          ctx.fillStyle = isLocked ? `rgba(52, 211, 153, ${dotAlpha})` : `rgba(251, 191, 36, ${dotAlpha})`;
          ctx.fillRect(ax - 2, ay - 2, 4, 4);
        }
        ctx.strokeStyle = isLocked ? '#34d399' : '#ef4444';
        ctx.lineWidth = isLocked ? 2.5 : 2;
        ctx.beginPath(); ctx.arc(rx, ry, 16, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(rx - 22, ry); ctx.lineTo(rx + 22, ry); ctx.moveTo(rx, ry - 22); ctx.lineTo(rx, ry + 22); ctx.stroke();

        // Handcrafted riveted plaque positioned cleanly ABOVE the bottom pocket bar (y=414..452)
        const bx = 350, by = 414, bw = 260, bh = 34;
        ctx.fillStyle = '#151c24'; ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = isLocked ? '#34d399' : '#d9a441';
        ctx.fillRect(bx, by, 4, 4); ctx.fillRect(bx + bw - 4, by, 4, 4);
        ctx.fillRect(bx, by + bh - 4, 4, 4); ctx.fillRect(bx + bw - 4, by + bh - 4, 4, 4);
        ctx.fillStyle = isLocked ? '#6ee7b7' : '#fef3c7';
        ctx.font = 'bold 13px "Inter", "Noto Sans SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(isLocked ? '✦ 锁定 · [E] 开火' : '瞄准轮机舱 · [E] 开火', 480, by + 21);
      }
    }

    // --- RENDER FINALE: HUMAN-SCALED 0° TILE STARTER BOAT IN DIRECT RPG MODE ---
    function renderStarterBoatScene() {
      const sb = state.starterBoat;
      const geo = getStarterBoatGeometry();
      state.cameraX = 0; state.cameraY = 0;

      drawRegionalBackdropAndSea(sb.scrollOffset, sb.regionThemeKey);

      const bob = Math.round(Math.sin(state.time * 1.9) * 2);
      const deckY = geo.upperDeckY + bob;
      const floorY = geo.lowerFloorY + bob;

      const totalHullW = geo.sternW + geo.cols * 128 + geo.bowW - 26;
      const waterReflectY = floorY + 15;
      if (_reflCtx) {
        if (_reflCanvas.width !== 960 || _reflCanvas.height !== 150) { _reflCanvas.width = 960; _reflCanvas.height = 150; }
        _reflCtx.clearRect(0, 0, 960, 150);
        _reflCtx.save(); _reflCtx.translate(0, 150); _reflCtx.scale(1, -1);
        const shiftY = waterReflectY - 150;
        if (IMAGES.shipTileStern) _reflCtx.drawImage(IMAGES.shipTileStern, geo.x0, (deckY - 82) - shiftY);
        for (let col = 0; col < geo.cols; col++) {
          const tx = geo.cabinX0 + col * 128;
          if (IMAGES.shipTileRail) _reflCtx.drawImage(IMAGES.shipTileRail, tx, (deckY - 25) - shiftY);
          const wallImg = (col % 2 === 1) ? IMAGES.shipTilePorthole : IMAGES.shipTileSteel;
          if (wallImg) _reflCtx.drawImage(wallImg, tx, deckY - shiftY);
        }
        if (IMAGES.shipTileBow) _reflCtx.drawImage(IMAGES.shipTileBow, geo.cabinX0 + geo.cols * 128, (deckY - 32) - shiftY);
        _reflCtx.restore();
        _reflCtx.save(); _reflCtx.globalCompositeOperation = 'source-atop';
        _reflCtx.fillStyle = 'rgba(8, 36, 48, 0.28)'; _reflCtx.fillRect(0, 0, 960, 150); _reflCtx.restore();
        ctx.fillStyle = 'rgba(6, 22, 34, 0.58)'; ctx.fillRect(geo.x0 + 18, waterReflectY - 2, totalHullW - 24, 3);
        const maxReflH = Math.min(82, 540 - waterReflectY);
        for (let ry = 0; ry < maxReflH; ry += 2) {
          const tNorm = ry / Math.max(1, maxReflH);
          const rx = Math.round(Math.sin(state.time * 2.4 + ry * 0.22) * (1.5 + tNorm * 2.8));
          ctx.save(); ctx.globalAlpha = Math.max(0.04, 0.38 * (1 - tNorm * 0.84));
          ctx.drawImage(_reflCanvas, geo.x0, ry, totalHullW + 26, 2, geo.x0 + rx, waterReflectY + ry, totalHullW + 26, 2);
          ctx.restore();
        }
      }
      const sbHrNow = (state.clockMinutes % 1440) / 60;
      const sbDimNow = (sbHrNow >= 18.0 || sbHrNow < 6.4) || (WEATHERS[state.weatherIdx] && WEATHERS[state.weatherIdx].night > 0.15);
      drawWarmReflectColumn(geo.distX + 26, waterReflectY, 22, 11, '251, 191, 36', sbDimNow ? 0.44 : 0.22, 3.8);
      for (let col = 0; col < geo.cols; col++) {
        if (col % 2 === 1) drawWarmReflectColumn(geo.cabinX0 + col * 128 + 64, waterReflectY, 16, 8, '253, 224, 71', sbDimNow ? 0.30 : 0.12, 3.1);
      }

      // 1) Calibrated Stern Module (deck_y = 82) + Live Underwater Propeller Churn & Pure 0° Hull Waterline Foam
      if (IMAGES.shipTileStern) ctx.drawImage(IMAGES.shipTileStern, geo.x0, deckY - 82);
      const propX = geo.x0 + 38, propY = floorY + 12;
      const sailBoost = sb.sailing ? 2.4 : 1.0;
      const bubbleCount = sb.sailing ? 9 : 5;
      for (let bi = 0; bi < bubbleCount; bi++) {
        const bp = (state.time * (0.58 * sailBoost) + bi / bubbleCount) % 1;
        const bx = Math.round(propX - 8 - bp * (sb.sailing ? 72 : 34));
        const by = Math.round(propY + Math.sin(state.time * 5 + bi * 1.9) * 5 - bp * 8);
        const bSz = bi % 2 === 0 ? 3 : 2;
        ctx.fillStyle = `rgba(224, 242, 254, ${(0.58 * (1 - bp)).toFixed(2)})`;
        ctx.fillRect(bx, by, bSz, bSz);
      }
      // Pure 0° horizontal waterline foam streaks along the modular hull
      const hullFoamRight = geo.cabinX0 + geo.cols * 128 + 102;
      for (let fx = geo.x0 + 46; fx < hullFoamRight; fx += 72) {
        const shift = Math.round(Math.sin(state.time * (2.4 * sailBoost) + fx * 0.04) * 5);
        const fw = Math.min(46, hullFoamRight - fx);
        ctx.fillStyle = sb.sailing ? 'rgba(224, 242, 254, 0.56)' : 'rgba(224, 242, 254, 0.36)';
        ctx.fillRect(fx + shift, floorY + 13, fw, 2);
      }
      if (sb.sailing) {
        for (let sp = 0; sp < 5; sp++) {
          const spP = (state.time * 2.1 + sp * 0.2) % 1;
          const spX = Math.round(hullFoamRight + 4 - spP * 26);
          const spY = Math.round(floorY + 10 - Math.sin(spP * Math.PI) * 14);
          ctx.fillStyle = `rgba(240, 249, 255, ${(0.75 * (1 - spP)).toFixed(2)})`;
          ctx.fillRect(spX, spY, 2, 2);
        }
      }

      // 2) Modular 128x136 0° Steel Cabin Columns + 25px Hip-High Railing
      for (let col = 0; col < geo.cols; col++) {
        const tx = geo.cabinX0 + col * 128;
        if (IMAGES.shipTileRail) ctx.drawImage(IMAGES.shipTileRail, tx, deckY - 25);
        const wallImg = (col % 2 === 1) ? IMAGES.shipTilePorthole : IMAGES.shipTileSteel;
        if (wallImg) ctx.drawImage(wallImg, tx, deckY);
        if (IMAGES.shipTileBeam) {
          ctx.drawImage(IMAGES.shipTileBeam, tx, deckY);
          ctx.drawImage(IMAGES.shipTileBeam, tx, deckY + 136 - 12);
        }
      }
      if (IMAGES.shipTileBulkhead) {
        ctx.drawImage(IMAGES.shipTileBulkhead, geo.cabinX0, deckY);
        ctx.drawImage(IMAGES.shipTileBulkhead, geo.cabinX0 + geo.cols * 128 - 14, deckY);
      }

      // 3) Calibrated Sleek Bow Module (deck_y = 32)
      if (IMAGES.shipTileBow) ctx.drawImage(IMAGES.shipTileBow, geo.cabinX0 + geo.cols * 128, deckY - 32);

      // 4) Vertical Cabin Hatch Ladder
      if (IMAGES.tileLadder) ctx.drawImage(IMAGES.tileLadder, geo.ladderX - 16, deckY - 4, 32, 132);

      // 5) Davit-Hung 0° Exploration Skiff
      if (IMAGES.walkableSkiff) {
        const nearSkiff = state.player.onUpperDeck && Math.abs(state.player.x - (geo.x0 + 112)) < 68;
        if (nearSkiff) drawSpriteEdgeGlow(IMAGES.walkableSkiff, geo.x0 + 50, deckY - 36, 128, 48, '#fde68a', 0.55 + 0.35 * Math.abs(Math.sin(state.time * 5)));
        ctx.drawImage(IMAGES.walkableSkiff, geo.x0 + 50, deckY - 36, 128, 48);
      }

      // 6) Human-Scaled Proportional Ship Stations (50px Open Helm, Optional Planter, 74px Bunk, 78px Distiller, 72px Locker)
      if (IMAGES.propOpenHelm) {
        const nearHelm = state.player.onUpperDeck && Math.abs(state.player.x - geo.helmX) < 58;
        if (nearHelm) drawSpriteEdgeGlow(IMAGES.propOpenHelm, geo.helmX - 18, deckY - IMAGES.propOpenHelm.height, IMAGES.propOpenHelm.width, IMAGES.propOpenHelm.height, '#fde68a', 0.58 + 0.32 * Math.abs(Math.sin(state.time * 5)));
        ctx.drawImage(IMAGES.propOpenHelm, geo.helmX - 18, deckY - IMAGES.propOpenHelm.height);
      }
      if (sb.hasPlanterBuilt && IMAGES.atollPlanters) {
        ctx.drawImage(IMAGES.atollPlanters, 0, 0, 82, IMAGES.atollPlanters.height, geo.planterX, deckY - 38, 60, 38);
        if (sb.potPlanted) {
          const pct = Math.max(0, Math.min(100, sb.potGrowth || 0));
          const sway = Math.round(Math.sin(state.time * 3.2) * 1.5);
          // 3-stage pixel sprouts growing from steel planter box
          const h = pct >= 100 ? 15 : (pct >= 40 ? 10 : 5);
          [14, 29, 44].forEach((ox, idx) => {
            const sx = geo.planterX + ox;
            const sy = deckY - 36;
            ctx.fillStyle = pct >= 100 ? '#4ade80' : '#22c55e';
            ctx.fillRect(sx, sy - h, 2, h);
            ctx.fillRect(sx - 3 + sway, sy - h + 2, 3, 2);
            ctx.fillRect(sx + 2 + sway, sy - Math.max(3, h - 3), 3, 2);
            if (pct >= 100) {
              ctx.fillStyle = '#fde047';
              ctx.fillRect(sx - 1 + sway, sy - h - 2, 4, 2);
            }
          });
          // Compact riveted growth bar + bobbing golden harvest plaque when 100% ripe
          const bx = geo.planterX + 8, by = deckY - 56;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
          ctx.fillRect(bx, by, 44, 6);
          ctx.fillStyle = pct >= 100 ? '#facc15' : '#34d399';
          ctx.fillRect(bx + 1, by + 1, Math.round(42 * (pct / 100)), 4);
          if (pct >= 100) {
            const hb = Math.round(Math.sin(state.time * 4.2) * 2);
            const px = geo.planterX - 2, py = deckY - 78 + hb;
            ctx.fillStyle = 'rgba(17, 24, 33, 0.90)';
            ctx.fillRect(px, py, 64, 17);
            ctx.fillStyle = '#facc15';
            ctx.fillRect(px, py, 2, 2); ctx.fillRect(px + 62, py, 2, 2);
            ctx.fillRect(px, py + 15, 2, 2); ctx.fillRect(px + 62, py + 15, 2, 2);
            ctx.fillStyle = '#fef08a';
            ctx.font = 'bold 10px "Inter", "Noto Sans SC", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('🌾 可采收', px + 32, py + 12);
          }
        }
      } else {
        // Subtle dashed steel deck mount pad showing where a planter pot can be built
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
        ctx.strokeRect(geo.planterX + 4, deckY - 4, 38, 4);
      }
      if (sb.hullCols < 4) {
        // Pure 0° riveted steel expansion flange & pulsing weld marker on bow bulkhead
        const bx = geo.cabinX0 + geo.cols * 128 - 4;
        const bob = Math.round(Math.sin(state.time * 3.2) * 2);
        const pulseA = 0.55 + 0.35 * Math.abs(Math.sin(state.time * 3.8));
        ctx.fillStyle = '#334155';
        ctx.fillRect(bx, deckY - 14, 14, 14);
        ctx.fillStyle = `rgba(251, 191, 36, ${pulseA.toFixed(2)})`;
        ctx.fillRect(bx + 2, deckY - 12, 3, 3);
        ctx.fillRect(bx + 9, deckY - 12, 3, 3);
        ctx.fillRect(bx + 2, deckY - 5, 3, 3);
        ctx.fillRect(bx + 9, deckY - 5, 3, 3);
        // Diegetic expansion flange cue: when >=6 scrap, subtle emerald-gold weld-frame glints replace text billboard
        const scrapNow = countItemInSlots(state.pocket, 'scrap') + countItemInSlots(state.shipHoldSlots, 'scrap') + countItemInSlots(state.skiffCargoSlots, 'scrap');
        const bayReady = scrapNow >= 6;
        if (bayReady) {
          const glowA = 0.35 + 0.45 * Math.abs(Math.sin(state.time * 4.4));
          ctx.save();
          ctx.strokeStyle = `rgba(110, 231, 183, ${glowA.toFixed(2)})`;
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.strokeRect(bx - 1, deckY - 15, 16, 16);
          ctx.restore();
        }
      }
      if (IMAGES.propBunk2) {
        const nearBunk = !state.player.onUpperDeck && Math.abs(state.player.x - (geo.bunkX + 46)) < 62;
        if (nearBunk) drawSpriteEdgeGlow(IMAGES.propBunk2, geo.bunkX, floorY - IMAGES.propBunk2.height, IMAGES.propBunk2.width, IMAGES.propBunk2.height, '#fde68a', 0.55 + 0.35 * Math.abs(Math.sin(state.time * 5)));
        ctx.drawImage(IMAGES.propBunk2, geo.bunkX, floorY - IMAGES.propBunk2.height);
      }
      if (IMAGES.propDistStove) {
        const stoveTopY = floorY - IMAGES.propDistStove.height;
        const nearDist = !state.player.onUpperDeck && Math.abs(state.player.x - (geo.distX + 45)) < 62;
        const waterReadyNow = (state.dayCount * 1440 + state.clockMinutes) >= (sb._nextWaterMin || 0);
        if (nearDist || waterReadyNow) {
          const gCol = nearDist ? '#fde68a' : '#7dd3fc';
          const gA = (nearDist ? 0.55 : 0.25) + 0.30 * Math.abs(Math.sin(state.time * 4.5));
          drawSpriteEdgeGlow(IMAGES.propDistStove, geo.distX, stoveTopY, IMAGES.propDistStove.width, IMAGES.propDistStove.height, gCol, gA);
        }
        ctx.drawImage(IMAGES.propDistStove, geo.distX, stoveTopY);
        // Live warm amber firebox glow pulsing inside the distillation stove base
        const fireFlicker = 0.26 + Math.sin(state.time * 8.5) * 0.08 + Math.cos(state.time * 13.7) * 0.05;
        const fg = ctx.createRadialGradient(geo.distX + 26, floorY - 14, 2, geo.distX + 26, floorY - 14, 22);
        fg.addColorStop(0, `rgba(251, 146, 60, ${fireFlicker.toFixed(2)})`);
        fg.addColorStop(1, 'rgba(251, 146, 60, 0)');
        ctx.fillStyle = fg;
        ctx.fillRect(geo.distX + 4, floorY - 36, 44, 36);
        // Rising white/cyan distillation steam wisps from top condenser pipe
        for (let st = 0; st < 4; st++) {
          const stP = (state.time * 0.62 + st * 0.25) % 1;
          const stX = Math.round(geo.distX + 24 + Math.sin(state.time * 3.1 + st * 1.9) * 4);
          const stY = Math.round(stoveTopY - 2 - stP * 22);
          const stSz = Math.round(3 + stP * 4);
          ctx.fillStyle = `rgba(224, 242, 254, ${(0.42 * (1 - stP)).toFixed(2)})`;
          ctx.fillRect(stX, stY, stSz, Math.max(2, stSz - 1));
        }
        const totalNowMin = state.dayCount * 1440 + state.clockMinutes;
        if (totalNowMin >= (sb._nextWaterMin || 0)) {
          const dropBob = Math.round(Math.sin(state.time * 4.0) * 2);
          const plW = 72, plX = geo.distX + 56, plY = stoveTopY + 10 + dropBob;
          ctx.fillStyle = 'rgba(10, 28, 40, 0.9)';
          ctx.fillRect(plX, plY, plW, 17);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(plX, plY, 2, 2); ctx.fillRect(plX + plW - 2, plY, 2, 2);
          ctx.fillRect(plX, plY + 15, 2, 2); ctx.fillRect(plX + plW - 2, plY + 15, 2, 2);
          ctx.fillStyle = '#bae6fd';
          ctx.font = 'bold 9px "Inter", "Noto Sans SC", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('💧 淡水就绪', plX + plW / 2, plY + 12);
        }
      }
      if (geo.cols >= 4) {
        // High-Contrast Pure 0° Riveted Rust-Orange & Brushed-Steel Salvage Workbench + Vise + Gooseneck Work Lamp!
        const wx = geo.benchX, wy = floorY;
        // Dark 1px pixel silhouette backing for lower industrial tool cabinet
        ctx.fillStyle = '#0b1017';
        ctx.fillRect(wx + 2, wy - 42, 72, 42);
        // Heavy steel legs & recessed toe-kick shadow
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(wx + 4, wy - 40, 68, 38);
        // Left 2-drawer rust-orange industrial steel tool chest + right open parts shelf
        ctx.fillStyle = '#9a3412';
        ctx.fillRect(wx + 6, wy - 38, 34, 15);
        ctx.fillRect(wx + 6, wy - 21, 34, 15);
        ctx.fillStyle = '#c2410c';
        ctx.fillRect(wx + 6, wy - 38, 34, 3);
        ctx.fillRect(wx + 6, wy - 21, 34, 3);
        // Brass drawer pulls
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(wx + 18, wy - 32, 10, 2);
        ctx.fillRect(wx + 18, wy - 15, 10, 2);
        // Right lower steel shelf with spare copper coil & scrap stack
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(wx + 43, wy - 38, 27, 32);
        ctx.fillStyle = '#475569';
        ctx.fillRect(wx + 43, wy - 22, 27, 3);
        ctx.fillStyle = '#d97706';
        ctx.fillRect(wx + 47, wy - 30, 8, 8);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(wx + 58, wy - 15, 10, 6);
        // Brushed-steel anvil tabletop slab (bright top bevel + brass rivets + dark outline)
        ctx.fillStyle = '#090e15';
        ctx.fillRect(wx - 1, wy - 49, 78, 9);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(wx, wy - 48, 76, 7);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(wx, wy - 48, 76, 2);
        ctx.fillStyle = '#fbbf24';
        for (let rx = wx + 5; rx < wx + 73; rx += 13) ctx.fillRect(rx, wy - 45, 2, 2);
        // Heavy cast-iron bench vise on left corner
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(wx + 5, wy - 60, 18, 11);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(wx + 6, wy - 59, 16, 8);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(wx + 4, wy - 61, 20, 3);
        ctx.fillRect(wx + 2, wy - 56, 3, 7);
        // Framed dark steel tool pegboard on wall
        ctx.fillStyle = '#090e15';
        ctx.fillRect(wx + 28, wy - 81, 44, 30);
        ctx.fillStyle = '#17202b';
        ctx.fillRect(wx + 30, wy - 79, 40, 26);
        ctx.fillStyle = '#d97706';
        ctx.fillRect(wx + 29, wy - 80, 3, 3); ctx.fillRect(wx + 68, wy - 80, 3, 3);
        ctx.fillRect(wx + 29, wy - 55, 3, 3); ctx.fillRect(wx + 68, wy - 55, 3, 3);
        // Crisp hanging spanner wrench, saw blade & brass gear on pegboard
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(wx + 36, wy - 75, 3, 16);
        ctx.fillRect(wx + 34, wy - 76, 7, 3);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(wx + 47, wy - 73, 7, 7);
        ctx.fillStyle = '#17202b';
        ctx.fillRect(wx + 49, wy - 71, 3, 3);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(wx + 58, wy - 75, 8, 4);
        ctx.fillRect(wx + 60, wy - 71, 4, 10);
        // Articulated gooseneck work lamp + warm amber glow pool over workbench
        ctx.fillStyle = '#475569';
        ctx.fillRect(wx + 66, wy - 90, 3, 10);
        ctx.fillRect(wx + 57, wy - 91, 11, 3);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(wx + 54, wy - 89, 8, 5);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(wx + 55, wy - 85, 6, 2);
        const wg = ctx.createRadialGradient(wx + 48, wy - 62, 4, wx + 48, wy - 62, 42);
        wg.addColorStop(0, 'rgba(251, 191, 36, 0.24)');
        wg.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = wg;
        ctx.fillRect(wx + 6, wy - 92, 74, 54);
      }
      if (IMAGES.propSteelLocker) {
        const nearLock = !state.player.onUpperDeck && Math.abs(state.player.x - geo.lockerCenterX) < 58;
        if (nearLock) drawSpriteEdgeGlow(IMAGES.propSteelLocker, geo.lockerX, floorY - IMAGES.propSteelLocker.height, IMAGES.propSteelLocker.width, IMAGES.propSteelLocker.height, '#fde68a', 0.55 + 0.35 * Math.abs(Math.sin(state.time * 5)));
        ctx.drawImage(IMAGES.propSteelLocker, geo.lockerX, floorY - IMAGES.propSteelLocker.height);
      }

      // 7) Draw Non-Controlled Partner AI First (0.92x Full RPG Scale!)
      const pt = state.partner;
      const partnerSheet = state.heroId === 'xiaoxi' ? IMAGES.sanqi : IMAGES.xiaoxi;
      const ptClimb = pt.mode === 'climb';
      const ptFrame = ptClimb ? (10 + Math.floor(pt.climbDist / CLIMB_STRIDE_PX) % 4) : (pt.moving ? Math.floor(pt.walkDist / WALK_STRIDE_PX) % 8 : 8);
      drawHeroSprite(partnerSheet, ptFrame, pt.x, pt.y + bob, pt.face, 0.92, ptClimb, 1.6, !pt.moving && !ptClimb);
      if (!pt.moving && !ptClimb) {
        const nearActiveHero = Math.abs(pt.x - state.player.x) < 50 && Math.abs(pt.y - state.player.y) < 26;
        const badgeTop = pt.y + bob - (nearActiveHero ? 98 : 82);
        ctx.fillStyle = 'rgba(13, 19, 28, 0.82)';
        ctx.fillRect(Math.round(pt.x - 38), badgeTop, 76, 14);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '10px "Inter", "Noto Sans SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pt.task, Math.round(pt.x), badgeTop + 10);
      }

      // 8) Draw Active Player-Controlled Hero (0.92x Full RPG Scale + Subtle Golden Active Marker!)
      const p = state.player;
      const playerSheet = state.heroId === 'xiaoxi' ? IMAGES.xiaoxi : IMAGES.sanqi;
      const pClimb = p.mode === 'climb';
      const pFrame = pClimb ? (10 + Math.floor(p.climbDist / CLIMB_STRIDE_PX) % 4) : (p.moving ? Math.floor(p.walkDist / WALK_STRIDE_PX) % 8 : 8);
      drawHeroSprite(playerSheet, pFrame, p.x, p.y + bob, p.face, 0.92, pClimb, 0.3, !p.moving && !pClimb);
      // Small golden active control chevron above active character's head
      ctx.fillStyle = '#fbbf24';
      const chy = p.y + bob - 82 + Math.round(Math.sin(state.time * 4.5) * 1.5);
      ctx.beginPath();
      ctx.moveTo(p.x - 4, chy - 4); ctx.lineTo(p.x + 4, chy - 4); ctx.lineTo(p.x, chy + 1);
      ctx.closePath(); ctx.fill();

      // 8.5) Cozy Warm Amber Cabin Overhead Lamps & Helm Navigation Lantern at Dusk/Night/Storm
      const sbHour = (state.clockMinutes % 1440) / 60;
      const sbDim = (sbHour >= 18.0 || sbHour < 6.4) || (WEATHERS[state.weatherIdx] && WEATHERS[state.weatherIdx].night > 0.15);
      if (sbDim) {
        const lampXs = [geo.bunkX + 44, geo.distX + 38, geo.lockerCenterX];
        if (sb.hullCols >= 4) lampXs.push(geo.benchX + 36);
        lampXs.forEach((lx, idx) => {
          const ly = deckY + 20;
          const flick = 0.84 + 0.16 * Math.sin(state.time * 4.2 + idx * 1.7);
          const lg = ctx.createRadialGradient(lx, ly, 3, lx, ly, 58);
          lg.addColorStop(0, `rgba(253, 224, 71, ${(0.34 * flick).toFixed(3)})`);
          lg.addColorStop(0.55, `rgba(251, 146, 60, ${(0.14 * flick).toFixed(3)})`);
          lg.addColorStop(1, 'rgba(251, 146, 60, 0)');
          ctx.fillStyle = lg;
          ctx.fillRect(lx - 58, ly - 14, 116, 86);
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(Math.round(lx - 3), Math.round(ly - 2), 6, 3);
        });
        // Warm brass navigation lantern atop the upper-deck helm
        const hx = geo.helmX + 4, hy = deckY - 46;
        const hFlick = 0.8 + 0.2 * Math.sin(state.time * 5.0);
        const hg = ctx.createRadialGradient(hx, hy, 2, hx, hy, 34);
        hg.addColorStop(0, `rgba(254, 240, 138, ${(0.42 * hFlick).toFixed(3)})`);
        hg.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = hg;
        ctx.fillRect(hx - 34, hy - 34, 68, 68);
      }

      // 9) Regional Waterline Refraction + Hull Contact AO + Live Sailing Bow Spray, Stern Propeller Foam & Exhaust Puffs
      const wl = deckY + 114;
      const isSailing = sb.targetMapX !== null && sb.targetMapY !== null;
      const th = REGION_THEMES[sb.regionThemeKey] || REGION_THEMES.atoll_bay;
      const hullLeftX = geo.x0 + 24;
      const hullRightX = geo.cabinX0 + geo.cols * 128 + 118;
      const aoG = ctx.createLinearGradient(0, wl - 2, 0, wl + 18);
      aoG.addColorStop(0, 'rgba(4, 12, 22, 0.42)');
      aoG.addColorStop(1, 'rgba(4, 12, 22, 0)');
      ctx.fillStyle = aoG;
      ctx.fillRect(hullLeftX - 8, wl - 2, (hullRightX - hullLeftX) + 16, 20);
      const subG = ctx.createLinearGradient(0, wl, 0, 540);
      subG.addColorStop(0, th.subTop);
      subG.addColorStop(0.5, 'rgba(10, 32, 48, 0.72)');
      subG.addColorStop(1, 'rgba(6, 18, 30, 0.88)');
      ctx.fillStyle = subG;
      ctx.fillRect(0, wl, 960, 540 - wl);
      const foamShift = isSailing ? Math.floor((state.time * 88) % 24) : 0;
      for (let wx = -foamShift; wx < 980; wx += 24) {
        const onHull = wx >= hullLeftX - 10 && wx <= hullRightX + 10;
        const wy = wl + Math.round(Math.sin(state.time * (isSailing ? 5.5 : 2.8) + wx * 0.05) * (onHull ? 1.0 : 1.5));
        ctx.fillStyle = onHull ? 'rgba(224, 242, 254, 0.66)' : th.foam;
        ctx.fillRect(wx, wy, onHull ? 16 : 8 + (Math.abs(wx) % 6), onHull ? 3 : 1);
        if (onHull) {
          ctx.fillStyle = 'rgba(224, 242, 254, 0.26)';
          ctx.fillRect(wx + 2, wy + 3, 12, 2);
        }
      }
      if (isSailing) {
        const bowWaterX = geo.cabinX0 + geo.cols * 128 + 118;
        const sternWaterX = geo.x0 + 28;
        // Bow pixel spray droplets arcing forward/upward off the prow
        for (let i = 0; i < 9; i++) {
          const ph = (state.time * 2.6 + i * 0.37) % 1;
          const sx = Math.round(bowWaterX + 8 - ph * 34 + Math.sin(i * 4) * 5);
          const sy = Math.round(wl - Math.sin(ph * Math.PI) * (14 + (i % 3) * 6));
          ctx.fillStyle = `rgba(224, 242, 254, ${(0.85 * (1 - ph)).toFixed(2)})`;
          ctx.fillRect(sx, sy, 4, 3);
        }
        // Stern ducted propeller foam wake streaming left
        for (let i = 0; i < 14; i++) {
          const ph = (state.time * 1.9 + i * 0.21) % 1;
          const kx = Math.round(sternWaterX - ph * 165);
          const ky = Math.round(wl + 6 + Math.sin(i * 3.1 + state.time * 6) * 5);
          ctx.fillStyle = `rgba(186, 230, 253, ${(0.68 * (1 - ph)).toFixed(2)})`;
          ctx.fillRect(kx, ky, Math.max(3, Math.round(14 * (1 - ph))), 3);
        }
        // Subtle pixel diesel/steam exhaust puffs rising from the distiller/engine stack
        for (let i = 0; i < 5; i++) {
          const ph = (state.time * 0.85 + i * 0.2) % 1;
          const px = Math.round(geo.distX + 28 - ph * 46);
          const py = Math.round(deckY - 12 - ph * 38);
          const sz = Math.round(4 + ph * 6);
          ctx.fillStyle = `rgba(203, 213, 225, ${(0.42 * (1 - ph)).toFixed(2)})`;
          ctx.fillRect(px, py, sz, sz);
        }
        // Top-center riveted Voyage Navigation Plaque (y=54..80)
        const sailNm = Math.max(1, Math.round(Math.hypot(sb.targetMapX - sb.mapX, sb.targetMapY - sb.mapY) / 10));
        const vx = 290, vy = 54, vw = 380, vh = 26;
        ctx.fillStyle = 'rgba(15, 22, 31, 0.88)';
        ctx.fillRect(vx, vy, vw, vh);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(vx, vy, 3, 3); ctx.fillRect(vx + vw - 3, vy, 3, 3);
        ctx.fillRect(vx, vy + vh - 3, 3, 3); ctx.fillRect(vx + vw - 3, vy + vh - 3, 3, 3);
        ctx.fillStyle = '#bae6fd';
        ctx.font = 'bold 11px "Inter", "Noto Sans SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`⛵ 正破雾驶向：${sb.targetLabel || '迷雾海域'} · 剩余 ${sailNm} 海里`, vx + vw / 2, vy + 17);
      }
    }

    const _edgeGlowCache = new Map();
    function getGlowSilhouette(img, color) {
      if (!img || !img.complete || !img.naturalWidth) return null;
      const key = (img.src ? img.src.slice(-28) : '') + '|' + img.naturalWidth + 'x' + img.naturalHeight + '|' + color;
      if (_edgeGlowCache.has(key)) return _edgeGlowCache.get(key);
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const g = c.getContext('2d');
      g.imageSmoothingEnabled = false;
      g.drawImage(img, 0, 0);
      g.globalCompositeOperation = 'source-in';
      g.fillStyle = color;
      g.fillRect(0, 0, c.width, c.height);
      _edgeGlowCache.set(key, c);
      return c;
    }

    function drawSpriteEdgeGlow(img, dx, dy, dw, dh, color = '#fde68a', alpha = 0.68) {
      const sil = getGlowSilhouette(img, color);
      if (!sil) return;
      const w = dw || img.naturalWidth;
      const h = dh || img.naturalHeight;
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.drawImage(sil, dx - 1, dy, w, h);
      ctx.drawImage(sil, dx + 1, dy, w, h);
      ctx.drawImage(sil, dx, dy - 1, w, h);
      ctx.drawImage(sil, dx, dy + 1, w, h);
      ctx.restore();
    }

    function drawPromptTag(worldX, worldY, text) {
      ctx.save();
      const sx = Math.round(worldX - state.cameraX);
      const sy = Math.round(worldY - state.cameraY + Math.sin(state.time * 4.2) * 1.5);
      ctx.font = '600 11px "Inter", "Noto Sans SC", sans-serif';
      const tw = Math.ceil(ctx.measureText(text).width);
      const bw = tw + 14, bh = 21;
      const bx = Math.max(8, Math.min(952 - bw, sx - Math.floor(bw / 2)));
      const by = Math.max(52, sy - bh);
      state._promptRect = { x: bx, y: by, w: bw, h: bh };

      ctx.fillStyle = '#151c24';
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = '#d9a441';
      ctx.fillRect(bx, by, 3, 3);
      ctx.fillRect(bx + bw - 3, by, 3, 3);
      ctx.fillRect(bx, by + bh - 3, 3, 3);
      ctx.fillRect(bx + bw - 3, by + bh - 3, 3, 3);

      ctx.fillStyle = '#fef3c7';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, bx + bw / 2, by + bh / 2 + 0.5);
      ctx.restore();
    }

    function renderFrame() {
      ctx.imageSmoothingEnabled = false;
      state._promptRect = null;

      if (loadedCount < totalAssets) {
        ctx.fillStyle = '#081018';
        ctx.fillRect(0, 0, 960, 540);
        ctx.fillStyle = '#fde68a';
        ctx.font = '14px "Inter", "Noto Sans SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`正在载入《水世界》320×180像素动态CG与戴夫级深潜瓦片资产 (${loadedCount}/${totalAssets})...`, 480, 270);
        return;
      }

      if (state.titleOpen) return;

      ctx.save();
      if (state.screenShake > 0.2) {
        const jx = (Math.random() - 0.5) * state.screenShake * 1.8;
        const jy = (Math.random() - 0.5) * state.screenShake * 1.4;
        ctx.translate(Math.round(jx), Math.round(jy));
      }

      if (state.segment === 'seg1_lab') renderSeg1Lab();
      else if (state.segment === 'seg1_dive') renderSeg1Dive();
      else if (state.segment === 'seg2_homeland') renderSeg2();
      else if (state.segment === 'seg3_pirate') renderSeg3();
      else if (state.segment === 'mothership') renderStarterBoatScene();

      // Weather Rain & Night Overlay (STRICTLY DISABLED Underwater in seg1_dive & Closed Brig!)
      const w = WEATHERS[state.weatherIdx];
      const isUnderwater = state.segment === 'seg1_dive';
      const isIndoorBrig = state.segment === 'seg3_pirate' && state.piratePlane === 'brig';
      const isIndoorLab = state.segment === 'seg1_lab' && state.player.x < 1050;
      const rainCount = (isUnderwater || isIndoorBrig || isIndoorLab) ? 0 : (state.segment === 'seg1_lab' ? 74 : w.rain);

      if (rainCount > 0) {
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.34)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < rainCount; i++) {
          const r = state.rainDrops[i];
          ctx.moveTo(r.x, r.y);
          ctx.lineTo(r.x - 4, r.y + r.len);
        }
        ctx.stroke();
        // Pure 0-degree flat horizontal raindrop splash ticks along sea surface in outdoor ocean scenes
        if (rainCount >= 35 && (state.segment === 'seg2_homeland' || state.segment === 'mothership' || state.segment === 'seg3_pirate')) {
          const seaY = state.segment === 'mothership' ? 378 : (state.segment === 'seg3_pirate' ? 430 : SEA_MAIN_Y + 6);
          for (let i = 0; i < 14; i++) {
            const ph = (state.time * 2.4 + i * 0.29) % 1;
            const rx = Math.round(((i * 73 + Math.floor(state.time * 40) * 17) % 920) + 20);
            const ry = seaY + ((i % 3) * 18);
            const wTick = Math.round(4 + ph * 8);
            ctx.fillStyle = `rgba(224, 242, 254, ${(0.52 * (1 - ph)).toFixed(2)})`;
            ctx.fillRect(rx - Math.floor(wTick / 2), ry, wTick, 2);
            if (ph < 0.45) ctx.fillRect(rx - 1, ry - 3, 2, 2);
          }
        }
        // Subtle distant storm lightning upper-sky flash during heavy storm weather
        if (w.rain >= 60 && !isIndoorLab) {
          const lCycle = (state.time * 0.16) % 1;
          if (lCycle > 0.965 && lCycle < 0.985) {
            const lAlpha = Math.sin(((lCycle - 0.965) / 0.02) * Math.PI) * 0.22;
            ctx.fillStyle = `rgba(224, 242, 254, ${lAlpha.toFixed(3)})`;
            ctx.fillRect(0, 0, 960, 290);
          }
        }
      }
      if (w.mist && !isUnderwater && !isIndoorBrig) {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.13)';
        ctx.fillRect(0, 180, 960, 240);
      }
      const hour = (state.clockMinutes % 1440) / 60;
      let clockDark = 0;
      if (hour >= 20.5 || hour < 4.8) clockDark = 0.68;
      else if (hour >= 18.0) clockDark = ((hour - 18.0) / 2.5) * 0.68;
      else if (hour < 6.8) clockDark = ((6.8 - hour) / 2.0) * 0.68;
      const totalDark = Math.max(w.night, clockDark);

      const ambMode = (state.titleOpen || state.cgPlayer.open)
        ? 'silent'
        : (isUnderwater ? 'underwater' : (rainCount >= 30 ? 'storm' : 'ocean'));
      Sound.updateAmbience(ambMode);

      if (totalDark > 0.05 && !state.cannonAim.active && !isUnderwater && !isIndoorBrig) {
        ctx.fillStyle = `rgba(6, 13, 26, ${(totalDark * 0.48).toFixed(3)})`;
        ctx.fillRect(0, 0, 960, 540);

        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const glowAlpha = Math.min(0.55, totalDark * 0.58);
        const drawWarmHalo = (gx, gy, r) => {
          if (gx < -r || gx > 960 + r) return;
          const rg = ctx.createRadialGradient(gx, gy, 3, gx, gy, r);
          rg.addColorStop(0, `rgba(253, 224, 138, ${glowAlpha})`);
          rg.addColorStop(0.45, `rgba(245, 158, 11, ${glowAlpha * 0.42})`);
          rg.addColorStop(1, 'rgba(245, 158, 11, 0)');
          ctx.fillStyle = rg;
          ctx.fillRect(gx - r, gy - r, r * 2, r * 2);
        };
        if (state.segment === 'mothership') {
          const geo = getStarterBoatGeometry();
          const bob = Math.round(Math.sin(state.time * 1.9) * 2);
          drawWarmHalo(geo.distX + 45, geo.lowerFloorY - 38 + bob, 68);
          for (let col = 0; col < geo.cols; col++) {
            if (col % 2 === 1) drawWarmHalo(geo.cabinX0 + col * 128 + 64, geo.upperDeckY + 62 + bob, 52);
          }
          drawWarmHalo(geo.helmX - 4, geo.upperDeckY - 34 + bob, 42);
        } else if (state.segment === 'seg2_homeland') {
          drawWarmHalo(Math.round(state.skiff.x - 180 - state.cameraX), SEA_MAIN_Y - 122, 46);
          drawWarmHalo(Math.round(2172 - state.cameraX), ATOLL_T1_Y - 62, 68);
          for (let lx = 2915; lx < 4050; lx += 220) {
            drawWarmHalo(Math.round(lx - state.cameraX), ATOLL_T2_Y - 163, 56);
          }
          [2975, 3355, 3840].forEach((lx) => drawWarmHalo(Math.round(lx - state.cameraX), ATOLL_T2_Y - 54, 72));
          drawWarmHalo(Math.round(3720 - state.cameraX), ATOLL_T3_Y - 46, 56);
        }
        ctx.restore();
      }

      if (isUnderwater && state.oxygen < 30) {
        const lowRatio = Math.max(0, Math.min(1, (30 - state.oxygen) / 22));
        const pulse = 0.55 + 0.45 * Math.sin(state.time * 5.2);
        const vg = ctx.createRadialGradient(480, 270, 210, 480, 270, 520);
        vg.addColorStop(0, 'rgba(14, 165, 233, 0)');
        vg.addColorStop(1, `rgba(14, 165, 233, ${(lowRatio * pulse * 0.34).toFixed(3)})`);
        ctx.fillStyle = vg;
        ctx.fillRect(0, 0, 960, 540);
      }
      if (isUnderwater && state.diveAlertFlash > 0.02) {
        ctx.fillStyle = `rgba(239, 68, 68, ${(state.diveAlertFlash * 0.28).toFixed(3)})`;
        ctx.fillRect(0, 0, 960, 540);
      }

      // Crisp black letterbox framing for indoor scenes to compress vertical height
      if (isIndoorBrig) {
        // Low-ceiling claustrophobic pirate brig hold (compresses 540px -> 360px band, keeping hatch/bubble/cage/floor intact)
        const topBar = 118, botBar = 62;
        ctx.fillStyle = '#05070a';
        ctx.fillRect(0, 0, 960, topBar);
        ctx.fillRect(0, 540 - botBar, 960, botBar);
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(0, topBar, 960, 2);
        ctx.fillRect(0, 540 - botBar - 2, 960, 2);
        // Subtle hull bulkhead shadow gradient beneath ceiling trim
        const cg = ctx.createLinearGradient(0, topBar + 2, 0, topBar + 24);
        cg.addColorStop(0, 'rgba(0,0,0,0.55)');
        cg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = cg;
        ctx.fillRect(0, topBar + 2, 960, 22);
      } else if (state.segment === 'seg1_lab') {
        // Smoothly compress lab ceiling height indoors, open up to full sky when exiting onto the cliff
        const indoorT = Math.max(0, Math.min(1, (1080 - state.player.x) / 140));
        if (indoorT > 0.02) {
          const topBar = Math.round(48 * indoorT);
          const botBar = Math.round(52 * indoorT);
          ctx.fillStyle = '#05070a';
          ctx.fillRect(0, 0, 960, topBar);
          ctx.fillRect(0, 540 - botBar, 960, botBar);
          ctx.fillStyle = `rgba(51, 65, 85, ${(0.85 * indoorT).toFixed(2)})`;
          ctx.fillRect(0, topBar, 960, 1);
          ctx.fillRect(0, 540 - botBar - 1, 960, 1);
          const lcg = ctx.createLinearGradient(0, topBar + 1, 0, topBar + 34);
          lcg.addColorStop(0, `rgba(0, 0, 0, ${(0.58 * indoorT).toFixed(3)})`);
          lcg.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = lcg; ctx.fillRect(0, topBar + 1, 960, 33);
        }
      }

      ctx.restore();

      if (state.nearPrompt && !state.activeSpatialContainer && !state.fishingGame.active && !state.dialogue.open && !state.modalOpen && !state.cgPlayer.open && !state.cannonAim.active && !state.sleepAnim.active) {
        drawPromptTag(state.nearPrompt.worldX, state.nearPrompt.worldY, state.nearPrompt.label);
      }
    }

    // ============================================================================
    // 13. INPUT & EVENT WIRING
    // ============================================================================
    function resolveFishingReelStrike() {
      const fg = state.fishingGame;
      if (!fg.active) return;
      fg.active = false;
      state.player.mode = 'ground';
      renderBottomPocketBar();
      const school = fg.school;
      fg.school = null;
      if (!school) return;

      const c = fg.cursor;
      const inCrit = c >= fg.critStart && c <= (fg.critStart + fg.critWidth);
      const inSweet = c >= fg.zoneStart && c <= (fg.zoneStart + fg.zoneWidth);

      if (inCrit || inSweet) {
        const qty = inCrit ? 2 : 1;
        const catchId = (inCrit && school.itemId === 'bass') ? 'snapper' : school.itemId;
        let fishDest = null;
        if (addItemToSlots(state.skiffFishSlots, catchId, qty)) fishDest = '存入活鱼桶';
        else if (addItemToSlots(state.pocket, catchId, qty)) fishDest = '鱼桶已满，装入随身栏';
        else if (addItemToSlots(state.shipHoldSlots, catchId, qty)) fishDest = '已转存主船铁柜';
        if (!fishDest) {
          Sound.alarm();
          showLootToast(catchId, '所有储物格已满，请先整理物资！');
          return;
        }
        state.stamina = Math.max(0, state.stamina - 8);
        for (let si = 0; si < 14; si++) {
          state.skiffSplashes.push({
            x: school.x + (Math.random() - 0.5) * 24,
            y: SEA_LOWER_Y - 4,
            vx: (Math.random() - 0.5) * 110,
            vy: -88 - Math.random() * 82,
            t: 0, maxT: 0.5 + Math.random() * 0.22,
            r: 2 + Math.floor(Math.random() * 3)
          });
        }
        school.used = true;
        state.flags.seg2FishedCount++;
        if (inCrit) Sound.critLoot(); else Sound.loot();
        renderBottomPocketBar();
        if (state.activeSpatialContainer === 'skiff_bucket') renderSpatialContainerDom();
        saveGameProgress();
        showLootToast(
          catchId,
          inCrit ? `+${qty} 暴击满竿！(${fishDest})` : `+1 (${fishDest})`
        );
      } else {
        state.stamina = Math.max(0, state.stamina - 3);
        Sound.splash();
        showLootToast('fish_miss', '收竿偏早/偏晚，鱼脱钩了（可再甩竿）');
      }
    }

    function handlePrimaryInteract() {
      Sound.unlock();
      if (state.titleOpen) { startPrologueSequence(); return; }
      if (state.cgPlayer.open) { advanceCgOverlay(); return; }
      if (state.modalOpen || state.sleepAnim.active) return;
      if (state.fishingGame.active) { if (state.segment === 'seg2_homeland') { resolveFishingReelStrike(); return; } state.fishingGame.active = false; }
      if (state.cannonAim.active) { fireNavalCannonAtTarget(); return; }
      if (state.dialogue.open) { advanceDialogue(); return; }
      if (state.nearPrompt && typeof state.nearPrompt.onTrigger === 'function') {
        state.nearPrompt.onTrigger();
      }
    }

    function bindHold(btnId, keyName) {
      const el = document.getElementById(btnId);
      if (!el) return;
      const setH = (v) => { Sound.unlock(); state.keys[keyName] = v; el.classList.toggle('pressed', v); };
      el.addEventListener('contextmenu', (e) => e.preventDefault());
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); setH(true); });
      el.addEventListener('pointerup', () => setH(false));
      el.addEventListener('pointerleave', () => setH(false));
      el.addEventListener('pointercancel', () => setH(false));
    }

    function cycleWeatherTest() {
      Sound.unlock();
      state.weatherIdx = (state.weatherIdx + 1) % WEATHERS.length;
      Sound.talk();
      showLootToast('weather_cycle', `⛅ 天象切换：${WEATHERS[state.weatherIdx].name}`);
    }

    function setupEvents() {
      bindHold('btnLeft', 'left');
      bindHold('btnRight', 'right');
      bindHold('btnUp', 'up');
      bindHold('btnDown', 'down');

      const btnCont = document.getElementById('btnContinueGame');
      if (btnCont) {
        btnCont.addEventListener('click', () => {
          Sound.unlock(); Sound.critLoot();
          state.titleOpen = false;
          document.getElementById('titleScreenOverlay').classList.add('hidden');
          if (!loadSavedGameProgress()) startPrologueSequence();
        });
      }
      document.getElementById('btnStartNewGame').addEventListener('click', () => {
        Sound.unlock(); Sound.loot(); startPrologueSequence();
      });
      document.getElementById('btnTitleChapters').addEventListener('click', () => {
        Sound.unlock(); Sound.talk();
        state.titleOpen = false;
        document.getElementById('titleScreenOverlay').classList.add('hidden');
        jumpToChapter('seg1_lab');
        openModal('settings');
      });
      document.getElementById('btnTitleAlbum').addEventListener('click', () => {
        Sound.unlock(); Sound.talk();
        state.titleOpen = false;
        document.getElementById('titleScreenOverlay').classList.add('hidden');
        jumpToChapter('seg1_lab');
        openModal('album');
      });

      // Dual-Hero Switcher on Starter Boat RPG Mode!
      document.getElementById('btnSwitchXiaoxi').addEventListener('click', () => {
        Sound.unlock(); switchStarterBoatHero('xiaoxi');
      });
      document.getElementById('btnSwitchSanqi').addEventListener('click', () => {
        Sound.unlock(); switchStarterBoatHero('sanqi');
      });

      document.getElementById('btnInteract').addEventListener('click', () => handlePrimaryInteract());
      document.getElementById('dialogueStrip').addEventListener('click', () => advanceDialogue());
      document.getElementById('hudPlateCanvas').addEventListener('click', () => {
        Sound.unlock(); Sound.talk();
        state.dossierCharId = state.heroId === 'sanqi' ? 'sanqi' : 'xiaoxi';
        openModal('character');
      });
      document.getElementById('timeWeatherCanvas').addEventListener('click', () => cycleWeatherTest());

      document.getElementById('btnSpatialClose').addEventListener('click', () => closeSpatialContainer());
      document.getElementById('btnSpatialTakeAll').addEventListener('click', () => {
        const info = getContainerSlotsByKey(state.activeSpatialContainer);
        if (!info) return;
        const initialCount = info.slots.filter(Boolean).length;
        if (initialCount === 0) {
          showLootToast('take_empty', '储物格目前是空的');
          return;
        }
        let moved = 0;
        info.slots.forEach((s, idx) => {
          if (s && addItemToSlots(state.pocket, s.id, s.qty)) {
            info.slots[idx] = null; moved++;
          }
        });
        const remaining = info.slots.filter(Boolean).length;
        if (moved > 0) {
          Sound.loot();
          saveGameProgress();
          showLootToast('take_ok', remaining > 0 ? `已取出 ${moved} 组物资（随身栏满，余 ${remaining} 组留箱）` : `已将 ${moved} 组物资全部装入随身栏`);
        } else {
          showLootToast('take_full', '随身栏已满，请先腾出空位');
        }
        renderSpatialContainerDom();
        renderBottomPocketBar();
      });
      const btnStashAll = document.getElementById('btnSpatialStashAll');
      if (btnStashAll) {
        btnStashAll.addEventListener('click', () => {
          const info = getContainerSlotsByKey(state.activeSpatialContainer);
          if (!info) return;
          const keepOnPerson = new Set(['water', 'jerky', 'soup']);
          const fishOnly = state.activeSpatialContainer === 'skiff_bucket';
          let eligible = 0, moved = 0;
          state.pocket.forEach((s, idx) => {
            if (!s) return;
            if (fishOnly && s.id !== 'bass' && s.id !== 'snapper') return;
            if (!fishOnly && keepOnPerson.has(s.id)) return;
            eligible++;
            if (addItemToSlots(info.slots, s.id, s.qty)) {
              state.pocket[idx] = null; moved++;
            }
          });
          const boxLabel = info.title.replace(/^.+?\s/, '');
          if (moved > 0) {
            Sound.loot();
            saveGameProgress();
            const left = eligible - moved;
            showLootToast('stash_ok', left > 0
              ? `已存入 ${moved} 组物资（${boxLabel}已满，余 ${left} 组留随身栏）`
              : `已将随身 ${moved} 组物资存入${boxLabel}`);
          } else if (eligible > 0) {
            Sound.talk();
            showLootToast('stash_full', `${boxLabel}已满，无法继续存入`);
          } else {
            showLootToast('stash_none', fishOnly ? '随身栏暂无可入桶海鱼' : '随身栏暂无可入箱物资（已保留饮水食物）');
          }
          renderSpatialContainerDom();
          renderBottomPocketBar();
        });
      }

      document.getElementById('tbTitleBtn').addEventListener('click', () => { Sound.unlock(); Sound.talk(); openTitleScreen(); });
      document.getElementById('tbWeatherBtn').addEventListener('click', () => cycleWeatherTest());
      document.getElementById('hudDossierBtn').addEventListener('click', () => { Sound.unlock(); Sound.talk(); openModal('character'); });
      document.getElementById('tbBagBtn').addEventListener('click', () => { Sound.unlock(); Sound.talk(); openModal('bag'); });
      document.getElementById('tbChartBtn').addEventListener('click', () => { Sound.unlock(); Sound.talk(); openModal('chart'); });
      document.getElementById('tbJournalBtn').addEventListener('click', () => { Sound.unlock(); Sound.talk(); openModal('journal'); });
      document.getElementById('tbAlbumBtn').addEventListener('click', () => { Sound.unlock(); Sound.talk(); openModal('album'); });
      document.getElementById('tbSettingsBtn').addEventListener('click', () => { Sound.unlock(); Sound.talk(); openModal('settings'); });

      document.getElementById('closeDossierBtn').addEventListener('click', () => closeModal());
      document.querySelectorAll('.modal-nav-btn').forEach((b) => {
        b.addEventListener('click', () => { state.modalView = b.dataset.modalView; Sound.talk(); renderModalContent(); });
      });

      document.getElementById('nextCgBtn').addEventListener('click', (e) => { e.stopPropagation(); advanceCgOverlay(); });
      document.getElementById('cgBlackTextLayer').addEventListener('click', () => advanceCgOverlay());
      document.getElementById('cgViewCanvas').addEventListener('click', () => advanceCgOverlay());
      document.getElementById('skipCgBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        const cb = state.cgPlayer.onDone;
        state.cgPlayer.onDone = null;
        state.cgPlayer.open = false;
        document.getElementById('cgOverlay').classList.add('hidden');
        if (typeof cb === 'function') {
          cb();
        } else if (state.cgPlayer.singleMode) {
          openModal('album');
        } else {
          jumpToChapter('seg1_lab');
        }
        renderBottomPocketBar();
      });

      document.querySelectorAll('.jump-seg-btn').forEach((b) => {
        b.addEventListener('click', () => {
          Sound.unlock(); Sound.talk();
          jumpToChapter(b.dataset.jump);
        });
      });

      const btnAudioEl = document.getElementById('btnAudio');
      if (btnAudioEl) {
        btnAudioEl.textContent = Sound.muted ? '🔇' : '🔊';
        btnAudioEl.addEventListener('click', (e) => {
          Sound.unlock();
          Sound.muted = !Sound.muted;
          try { window.localStorage.setItem(MUTE_STORAGE_KEY, Sound.muted ? '1' : '0'); } catch (_) {}
          e.currentTarget.textContent = Sound.muted ? '🔇' : '🔊';
          if (state.modalOpen && state.modalView === 'settings') renderModalContent();
        });
      }

      canvas.addEventListener('click', (e) => {
        Sound.unlock();
        if (state.fishingGame.active) { resolveFishingReelStrike(); return; }
        if (state.cannonAim.active) { fireNavalCannonAtTarget(); return; }
        const rect = canvas.getBoundingClientRect();
        const cx = ((e.clientX - rect.left) / rect.width) * 960;
        const cy = ((e.clientY - rect.top) / rect.height) * 540;
        if (state._promptRect) {
          const pr = state._promptRect;
          if (cx >= pr.x - 14 && cx <= pr.x + pr.w + 14 && cy >= pr.y - 14 && cy <= pr.y + pr.h + 14) {
            handlePrimaryInteract();
          }
        }
      });

      window.addEventListener('keydown', (e) => {
        Sound.unlock();
        const k = e.key.toLowerCase();
        if (state.titleOpen && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault(); startPrologueSequence(); return;
        }
        if (state.cgPlayer.open && state.cgPlayer.singleMode && !state.cgPlayer.onDone && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
          e.preventDefault();
          const delta = e.key === 'ArrowRight' ? 1 : -1;
          state.cgPlayer.slideIdx = (state.cgPlayer.slideIdx + delta + STORY_CGS.length) % STORY_CGS.length;
          state.cgPlayer.phase = 'cg_image';
          Sound.talk();
          syncCgOverlayDom();
          return;
        }
        if (state.cgPlayer.open && (e.key === 'Enter' || e.key === 'ArrowRight')) {
          e.preventDefault(); advanceCgOverlay(); return;
        }
        if (state.cgPlayer.open && e.key === 'ArrowLeft' && !state.cgPlayer.singleMode) {
          e.preventDefault();
          if (state.cgPlayer.phase === 'cg_image' && STORY_CGS[state.cgPlayer.slideIdx]?.blackText) {
            state.cgPlayer.phase = 'black_text';
            Sound.talk(); syncCgOverlayDom();
          } else if (state.cgPlayer.slideIdx > 0) {
            state.cgPlayer.slideIdx--;
            state.cgPlayer.phase = 'cg_image';
            Sound.talk(); syncCgOverlayDom();
          }
          return;
        }
        if (e.key === 'Tab' && state.segment === 'mothership' && !state.titleOpen && !state.modalOpen && !state.dialogue.open && !state.sleepAnim.active && !state.cgPlayer.open) {
          e.preventDefault();
          switchStarterBoatHero(state.heroId === 'xiaoxi' ? 'sanqi' : 'xiaoxi');
          return;
        }
        if (k === 'a' || e.key === 'ArrowLeft') state.keys.left = true;
        else if (k === 'd' || e.key === 'ArrowRight') state.keys.right = true;
        else if (k === 'w' || e.key === 'ArrowUp') { state.keys.up = true; e.preventDefault(); }
        else if (k === 's' || e.key === 'ArrowDown') { state.keys.down = true; e.preventDefault(); }
        else if (k === 'e' || e.key === ' ') { e.preventDefault(); handlePrimaryInteract(); }
        else if (k === 'c' && !state.titleOpen && !state.cgPlayer.open && !state.fishingGame.active && !state.cannonAim.active && !state.sleepAnim.active && state.player.mode !== 'cliff_jump') { e.preventDefault(); state.modalOpen && state.modalView === 'character' ? closeModal() : openModal('character'); }
        else if (k === 'b' && !state.titleOpen && !state.cgPlayer.open && !state.fishingGame.active && !state.cannonAim.active && !state.sleepAnim.active && state.player.mode !== 'cliff_jump') { e.preventDefault(); state.modalOpen && state.modalView === 'bag' ? closeModal() : openModal('bag'); }
        else if (k === 'm' && !state.titleOpen && !state.cgPlayer.open && !state.fishingGame.active && !state.cannonAim.active && !state.sleepAnim.active && state.player.mode !== 'cliff_jump') { e.preventDefault(); state.modalOpen && state.modalView === 'chart' ? closeModal() : openModal('chart'); }
        else if (k === 'j' && !state.titleOpen && !state.cgPlayer.open && !state.fishingGame.active && !state.cannonAim.active && !state.sleepAnim.active && state.player.mode !== 'cliff_jump') { e.preventDefault(); state.modalOpen && state.modalView === 'journal' ? closeModal() : openModal('journal'); }
        else if (k === 'g' && !state.titleOpen && !state.cgPlayer.open && !state.fishingGame.active && !state.cannonAim.active && !state.sleepAnim.active && state.player.mode !== 'cliff_jump') { e.preventDefault(); state.modalOpen && state.modalView === 'album' ? closeModal() : openModal('album'); }
        else if (k === 'o' && !state.titleOpen && !state.cgPlayer.open && !state.fishingGame.active && !state.cannonAim.active && !state.sleepAnim.active && state.player.mode !== 'cliff_jump') { e.preventDefault(); state.modalOpen && state.modalView === 'settings' ? closeModal() : openModal('settings'); }
        else if (e.key === 'Escape') {
          if (state.cannonAim && state.cannonAim.active) { state.cannonAim.active = false; renderBottomPocketBar(); }
          else if (state.fishingGame && state.fishingGame.active) { state.fishingGame.active = false; state.player.mode = 'ground'; renderBottomPocketBar(); }
          else if (state.activeSpatialContainer) closeSpatialContainer();
          else if (state.modalOpen) closeModal();
          else if (state.cgPlayer.open) document.getElementById('skipCgBtn').click();
          else if (state.dialogue.open) {
            const pendingFns = (!state.dialogue.choices || state.dialogue.choices.length === 0)
              ? state.dialogue.lines.slice(state.dialogue.idx).map((l) => l && l.onFinish).filter((fn) => typeof fn === 'function')
              : [];
            closeDialogue();
            pendingFns.forEach((fn) => fn());
          }
        } else if (state.dialogue.open && state.dialogue.choices && ['1', '2', '3', '4', '5'].includes(k)) {
          const ch = state.dialogue.choices[parseInt(k, 10) - 1];
          if (ch) { Sound.talk(); closeDialogue(); if (typeof ch.onPick === 'function') ch.onPick(); }
        } else if (!state.titleOpen && !state.cgPlayer.open && !state.modalOpen && !state.dialogue.open && !state.sleepAnim.active && !state.fishingGame.active && !state.cannonAim.active && state.player.mode !== 'cliff_jump' && /^[1-8]$/.test(k)) {
          const slotIdx = parseInt(k, 10) - 1;
          const slotBtns = document.querySelectorAll('#bottomPocketBar button');
          if (slotBtns[slotIdx]) {
            e.preventDefault();
            slotBtns[slotIdx].click();
          }
        }
      });

      window.addEventListener('keyup', (e) => {
        const k = e.key.toLowerCase();
        if (k === 'a' || e.key === 'ArrowLeft') state.keys.left = false;
        else if (k === 'd' || e.key === 'ArrowRight') state.keys.right = false;
        else if (k === 'w' || e.key === 'ArrowUp') state.keys.up = false;
        else if (k === 's' || e.key === 'ArrowDown') state.keys.down = false;
      });
      const releaseAllMovementKeys = () => {
        state.keys.left = state.keys.right = state.keys.up = state.keys.down = false;
        ['btnLeft', 'btnRight', 'btnUp', 'btnDown'].forEach((id) => {
          const b = document.getElementById(id);
          if (b) b.classList.remove('pressed');
        });
      };
      window.addEventListener('blur', releaseAllMovementKeys);
      document.addEventListener('visibilitychange', () => { if (document.hidden) releaseAllMovementKeys(); });
    }

    let rafId = null, lastTs = 0;
    function loop(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      updateSimulation(dt);
      renderFrame();
      rafId = requestAnimationFrame(loop);
    }


    // Android WebView hardware Back navigation hook & automated test API
    window.__handleAndroidBack = function () {
      if ((state.sleepAnim && state.sleepAnim.active) || state.player.mode === 'cliff_jump') {
        return 'TRANSITION_LOCKED';
      }
      if (state.cannonAim && state.cannonAim.active) {
        state.cannonAim.active = false;
        renderBottomPocketBar();
        return 'CANNON_AIM_CLOSED';
      }
      if (state.fishingGame && state.fishingGame.active) {
        state.fishingGame.active = false;
        state.player.mode = 'ground';
        renderBottomPocketBar();
        return 'FISHING_CLOSED';
      }
      if (state.activeSpatialContainer) {
        closeSpatialContainer();
        return 'MODAL_CLOSED';
      }
      if (state.modalOpen) {
        closeModal();
        return 'MODAL_CLOSED';
      }
      if (state.cgPlayer && state.cgPlayer.open) {
        const skipBtn = document.getElementById('skipCgBtn');
        if (skipBtn) skipBtn.click();
        else {
          state.cgPlayer.open = false;
          const ov = document.getElementById('cgOverlay');
          if (ov) ov.classList.add('hidden');
        }
        return 'MODAL_CLOSED';
      }
      if (state.dialogue && state.dialogue.open) {
        const pendingFns = (!state.dialogue.choices || state.dialogue.choices.length === 0)
          ? state.dialogue.lines.slice(state.dialogue.idx).map((l) => l && l.onFinish).filter((fn) => typeof fn === 'function')
          : [];
        closeDialogue();
        pendingFns.forEach((fn) => fn());
        return 'MODAL_CLOSED';
      }
      return 'ROOT';
    };

    window.WaterworldRPG = {
      getState: () => state,
      jumpToChapter,
      switchStarterBoatHero,
      openModal,
      closeModal,
      saveGameProgress,
      loadSavedGameProgress,
      clearSavedGameProgress,
      resolveFishingReelStrike,
      DIVE_CACHES,
      STORY_CGS,
      SEA_MAP_LANDMARKS
    };

    window.onload = function () {
      setupEvents();
      populateSeaLootAndFish();

      Object.entries(ASSET_PATHS).forEach(([key, url]) => {
        const img = new Image();
        img.onload = () => {
          IMAGES[key] = img;
          loadedCount++;
          if (loadedCount === totalAssets) {
            paintToolbarIcons();
            openTitleScreen();
          }
        };
        img.onerror = () => { loadedCount++; };
        img.src = url;
      });

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(loop);
    };
})();
