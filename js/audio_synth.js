/**
 * 《沉城 (Sunken City)》 - 原生 Web Audio 合成音效与水下动态声学滤波引擎
 * 模块: audio_synth.js (挂载于 window.SoundEngine，同时兼容 CommonJS / Node 单元测试)
 *
 * 核心特性:
 * 1. 零外部音频文件依赖，纯原生 Web Audio API 实时程序化物理建模与减法/FM合成。
 * 2. 首次用户交互自动解锁 AudioContext，支持 toggleMute() / setMuted()。
 * 3. GDD 10.7 水下深度动态声学系统 setDepthFilter(depthMeters):
 *    - 随深度 0m -> 360m 平滑指数衰减 BiquadFilter lowpass 截止频率 (6000Hz -> 320Hz) 并提升腔体 Q 值；
 *    - 动态混响湿声比 (ConvolverNode 程序化深海暗混响脉冲响应 0.08 -> 0.56)；
 *    - 叠加深海水压低频脉动无人机音 (Hydrostatic Sub-bass Pressure Drone + LFO 呼吸脉动)。
 * 4. 完整 15+ 项打击感清脆的游戏事件合成音效。
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.SoundEngine = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (root) {
  'use strict';

  function clamp(val, min, max) {
    if (!Number.isFinite(val)) return min;
    return val < min ? min : (val > max ? max : val);
  }

  class SoundEngineCore {
    constructor(options = {}) {
      this.AudioContextCtor = options.AudioContextCtor ||
        (root && (root.AudioContext || root.webkitAudioContext)) ||
        null;

      this.ctx = null;
      this.isMuted = Boolean(options.muted);
      this.isUnlocked = false;
      this.masterVolume = clamp(options.masterVolume !== undefined ? options.masterVolume : 0.8, 0, 1);
      this.currentDepth = 0;
      this.maxFilterDepth = 360;
      this.surfaceCutoffHz = 6000;
      this.abyssCutoffHz = 320;
      this.ambientEnabled = options.ambientEnabled !== undefined ? Boolean(options.ambientEnabled) : true;

      // 核心音频总线节点
      this.masterGain = null;
      this.compressor = null;
      this.sfxInputGain = null;
      this.depthLowpass = null;
      this.reverbConvolver = null;
      this.reverbWetGain = null;
      this.reverbDryGain = null;

      // 深海水压脉动环境音节点
      this.pressureBusGain = null;
      this.pressureOscSub = null;
      this.pressureOscHarm = null;
      this.pressureLfo = null;
      this.pressureLfoDepth = null;
      this.pressureNoiseSource = null;
      this.pressureNoiseFilter = null;

      // 预生成噪声缓存
      this._whiteNoiseBuffer = null;
      this._brownNoiseBuffer = null;
      this._gestureBound = false;

      this._bindAutoUnlock();
    }

    /**
     * 监听浏览器首次用户点击/按键以自动解锁 AudioContext
     */
    _bindAutoUnlock() {
      if (this._gestureBound || !root || typeof root.addEventListener !== 'function') {
        return;
      }
      this._gestureBound = true;
      const events = ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'click'];
      const unlockHandler = () => {
        this.unlock();
        if (this.isUnlocked) {
          for (let i = 0; i < events.length; i++) {
            root.removeEventListener(events[i], unlockHandler, true);
          }
        }
      };
      for (let i = 0; i < events.length; i++) {
        root.addEventListener(events[i], unlockHandler, { capture: true, passive: true });
      }
    }

    /**
     * 初始化 Web Audio 节点拓扑（支持惰性创建）
     */
    init() {
      if (this.ctx) return true;
      if (!this.AudioContextCtor) return false;

      try {
        this.ctx = new this.AudioContextCtor();
      } catch (_err) {
        this.ctx = null;
        return false;
      }

      const ctx = this.ctx;
      const now = ctx.currentTime;

      // 1. 主输出增益与防削波动态压缩器
      this.masterGain = ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0.0 : this.masterVolume, now);

      this.compressor = ctx.createDynamicsCompressor();
      if (this.compressor.threshold) {
        this.compressor.threshold.setValueAtTime(-14, now);
        this.compressor.knee.setValueAtTime(18, now);
        this.compressor.ratio.setValueAtTime(6, now);
        this.compressor.attack.setValueAtTime(0.003, now);
        this.compressor.release.setValueAtTime(0.18, now);
      }

      // 2. 水下深度动态低通滤波器 + 混响压迫感总线
      this.sfxInputGain = ctx.createGain();
      this.sfxInputGain.gain.setValueAtTime(1.0, now);

      this.depthLowpass = ctx.createBiquadFilter();
      this.depthLowpass.type = 'lowpass';
      this.depthLowpass.frequency.setValueAtTime(this.surfaceCutoffHz, now);
      this.depthLowpass.Q.setValueAtTime(0.75, now);

      this.reverbDryGain = ctx.createGain();
      this.reverbDryGain.gain.setValueAtTime(0.92, now);

      this.reverbWetGain = ctx.createGain();
      this.reverbWetGain.gain.setValueAtTime(0.08, now);

      this.reverbConvolver = ctx.createConvolver();
      this._whiteNoiseBuffer = this._createNoiseBuffer(2.0, 'white');
      this._brownNoiseBuffer = this._createNoiseBuffer(3.0, 'brown');
      this.reverbConvolver.buffer = this._createUnderwaterImpulseBuffer(2.1, 3.2);

      // 拓扑连接: sfxInputGain -> depthLowpass -> (Dry + Convolver Wet) -> compressor -> masterGain -> destination
      this.sfxInputGain.connect(this.depthLowpass);
      this.depthLowpass.connect(this.reverbDryGain);
      this.reverbDryGain.connect(this.compressor);

      this.depthLowpass.connect(this.reverbConvolver);
      this.reverbConvolver.connect(this.reverbWetGain);
      this.reverbWetGain.connect(this.compressor);

      this.compressor.connect(this.masterGain);
      this.masterGain.connect(ctx.destination);

      // 3. 启动深海水压低频脉动持续合成层（初始在 0m 处增益为 0）
      this._initHydrostaticPressureDrone();

      // 同步当前缓存的深度参数
      this.setDepthFilter(this.currentDepth);

      if (ctx.state === 'running') {
        this.isUnlocked = true;
      }
      return true;
    }

    /**
     * 解锁并恢复挂起的 AudioContext
     */
    unlock() {
      if (!this.init()) return false;
      if (this.ctx.state === 'suspended' && typeof this.ctx.resume === 'function') {
        const p = this.ctx.resume();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            this.isUnlocked = true;
          }).catch(() => {});
        }
      } else if (this.ctx.state === 'running') {
        this.isUnlocked = true;
      }
      return true;
    }

    /**
     * 生成程序化白噪声或布朗噪声 AudioBuffer
     */
    _createNoiseBuffer(durationSec, mode = 'white') {
      const ctx = this.ctx;
      const sampleRate = ctx.sampleRate || 44100;
      const length = Math.max(1, Math.floor(sampleRate * durationSec));
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);

      let lastOut = 0.0;
      for (let i = 0; i < length; i++) {
        // 使用确定性+伪随机混合避免空无声
        const white = Math.random() * 2 - 1;
        if (mode === 'brown') {
          lastOut = (lastOut + 0.025 * white) / 1.025;
          data[i] = clamp(lastOut * 3.2, -1, 1);
        } else {
          data[i] = white;
        }
      }
      return buffer;
    }

    /**
     * 生成深海幽闭空间的立体声脉冲响应 (Impulse Response)
     */
    _createUnderwaterImpulseBuffer(durationSec = 2.0, decay = 3.0) {
      const ctx = this.ctx;
      const sampleRate = ctx.sampleRate || 44100;
      const length = Math.max(1, Math.floor(sampleRate * durationSec));
      const buffer = ctx.createBuffer(2, length, sampleRate);

      for (let ch = 0; ch < 2; ch++) {
        const channelData = buffer.getChannelData(ch);
        let lpState = 0;
        for (let i = 0; i < length; i++) {
          const t = i / length;
          const env = Math.pow(1 - t, decay);
          const raw = (Math.random() * 2 - 1) * env;
          // 随混响尾音逐渐加深低通阻尼，模拟海水高频吸收
          const alpha = 0.14 + 0.25 * (1 - t);
          lpState += alpha * (raw - lpState);
          channelData[i] = lpState * 0.65;
        }
      }
      return buffer;
    }

    /**
     * 初始化深海环境水压脉动音（Sub-bass + LFO 心跳水压调制 + 暗流噪声）
     */
    _initHydrostaticPressureDrone() {
      const ctx = this.ctx;
      const now = ctx.currentTime;

      this.pressureBusGain = ctx.createGain();
      this.pressureBusGain.gain.setValueAtTime(0.0001, now);

      // 超低频水压基音 (42Hz -> 27Hz)
      this.pressureOscSub = ctx.createOscillator();
      this.pressureOscSub.type = 'sine';
      this.pressureOscSub.frequency.setValueAtTime(42, now);

      // 次谐波金属船壳/耳膜共鸣 (63Hz -> 40.5Hz)
      this.pressureOscHarm = ctx.createOscillator();
      this.pressureOscHarm.type = 'triangle';
      this.pressureOscHarm.frequency.setValueAtTime(63, now);

      const harmGain = ctx.createGain();
      harmGain.gain.setValueAtTime(0.28, now);

      // 水压脉动 LFO (0.22Hz -> 0.72Hz 慢速压迫脉动)
      const pulseModGain = ctx.createGain();
      pulseModGain.gain.setValueAtTime(0.68, now);

      this.pressureLfo = ctx.createOscillator();
      this.pressureLfo.type = 'sine';
      this.pressureLfo.frequency.setValueAtTime(0.22, now);

      this.pressureLfoDepth = ctx.createGain();
      this.pressureLfoDepth.gain.setValueAtTime(0.32, now);

      this.pressureLfo.connect(this.pressureLfoDepth);
      this.pressureLfoDepth.connect(pulseModGain.gain);

      // 深海暗流低频轰鸣
      this.pressureNoiseSource = ctx.createBufferSource();
      this.pressureNoiseSource.buffer = this._brownNoiseBuffer;
      this.pressureNoiseSource.loop = true;

      this.pressureNoiseFilter = ctx.createBiquadFilter();
      this.pressureNoiseFilter.type = 'lowpass';
      this.pressureNoiseFilter.frequency.setValueAtTime(95, now);
      this.pressureNoiseFilter.Q.setValueAtTime(1.8, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.35, now);

      this.pressureOscSub.connect(pulseModGain);
      this.pressureOscHarm.connect(harmGain);
      harmGain.connect(pulseModGain);

      this.pressureNoiseSource.connect(this.pressureNoiseFilter);
      this.pressureNoiseFilter.connect(noiseGain);
      noiseGain.connect(pulseModGain);

      pulseModGain.connect(this.pressureBusGain);
      this.pressureBusGain.connect(this.compressor);

      this.pressureOscSub.start(now);
      this.pressureOscHarm.start(now);
      this.pressureLfo.start(now);
      this.pressureNoiseSource.start(now);
    }

    /**
     * 切换静音状态
     * @returns {boolean} 当前是否处于静音状态 (isMuted)
     */
    toggleMute() {
      return this.setMuted(!this.isMuted);
    }

    /**
     * 显式设置静音状态
     * @param {boolean} muted
     * @returns {boolean}
     */
    setMuted(muted) {
      this.isMuted = Boolean(muted);
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this._smoothParam(this.masterGain.gain, this.isMuted ? 0.0 : this.masterVolume, now, 0.025);
      }
      return this.isMuted;
    }

    /**
     * 设置主音量 (0.0 ~ 1.0)
     */
    setMasterVolume(volume) {
      this.masterVolume = clamp(volume, 0, 1);
      if (this.ctx && this.masterGain && !this.isMuted) {
        this._smoothParam(this.masterGain.gain, this.masterVolume, this.ctx.currentTime, 0.03);
      }
      return this.masterVolume;
    }

    /**
     * 开关深海环境水压脉动层
     */
    setAmbientEnabled(enabled) {
      this.ambientEnabled = Boolean(enabled);
      this.setDepthFilter(this.currentDepth);
      return this.ambientEnabled;
    }

    /**
     * 计算给定深度 (0m ~ 360m+) 对应的声学参数快照（纯函数，便于 UI 仪表显示与 Node 单测校验）
     * @param {number} depthMeters
     */
    computeDepthAcoustics(depthMeters) {
      const d = clamp(depthMeters, 0, 600);
      const ratio = clamp(d / this.maxFilterDepth, 0, 1);
      // 指数插值：6000Hz -> 320Hz，符合人耳对数频率感知
      const cutoffHz = this.surfaceCutoffHz * Math.pow(this.abyssCutoffHz / this.surfaceCutoffHz, ratio);
      const filterQ = 0.75 + ratio * 1.35;
      const reverbWet = 0.08 + ratio * 0.48;
      const reverbDry = 0.94 - ratio * 0.28;
      // 超过 8m 进入水体后平滑涌现水压脉动音
      const submergence = d <= 3 ? 0 : clamp((d - 3) / 357, 0, 1);
      const pressureGain = this.ambientEnabled ? (submergence * (0.045 + 0.175 * Math.pow(ratio, 1.25))) : 0;
      const pulseRateHz = 0.20 + ratio * 0.54;
      const subFreqHz = 42 - ratio * 14.5;

      return {
        depthMeters: d,
        depthRatio: ratio,
        cutoffHz,
        filterQ,
        reverbWet,
        reverbDry,
        pressureGain,
        pulseRateHz,
        subFreqHz
      };
    }

    /**
     * GDD 10.7 水下深度动态低通滤波 + 混响压迫感 + 深海水压脉动音
     * @param {number} depthMeters 当前下潜深度（米，0m 海面 -> 360m 深渊带）
     */
    setDepthFilter(depthMeters) {
      const acoustics = this.computeDepthAcoustics(depthMeters);
      this.currentDepth = acoustics.depthMeters;

      if (!this.ctx || !this.depthLowpass) {
        return acoustics;
      }

      const now = this.ctx.currentTime;
      const tau = 0.075;

      this._smoothParam(this.depthLowpass.frequency, acoustics.cutoffHz, now, tau);
      this._smoothParam(this.depthLowpass.Q, acoustics.filterQ, now, tau);
      this._smoothParam(this.reverbWetGain.gain, acoustics.reverbWet, now, tau);
      this._smoothParam(this.reverbDryGain.gain, acoustics.reverbDry, now, tau);

      if (this.pressureBusGain) {
        this._smoothParam(this.pressureBusGain.gain, acoustics.pressureGain, now, 0.12);
        this._smoothParam(this.pressureLfo.frequency, acoustics.pulseRateHz, now, 0.15);
        this._smoothParam(this.pressureOscSub.frequency, acoustics.subFreqHz, now, 0.15);
        this._smoothParam(this.pressureOscHarm.frequency, acoustics.subFreqHz * 1.5, now, 0.15);
      }

      return acoustics;
    }

    _smoothParam(audioParam, targetValue, now, timeConstant = 0.05) {
      if (!audioParam) return;
      const safeVal = Number.isFinite(targetValue) ? targetValue : 0;
      if (typeof audioParam.setTargetAtTime === 'function') {
        audioParam.setTargetAtTime(safeVal, now, timeConstant);
      } else if (typeof audioParam.setValueAtTime === 'function') {
        audioParam.setValueAtTime(safeVal, now);
      }
    }

    /**
     * 准备播放合成音效：若已静音则静默跳过，否则确保上下文初始化
     */
    _preparePlay() {
      if (this.isMuted) return null;
      if (!this.ctx && !this.init()) return null;
      if (this.ctx.state === 'suspended' && typeof this.ctx.resume === 'function') {
        try {
          this.ctx.resume();
        } catch (_e) {}
      }
      return this.ctx;
    }

    /**
     * 内部工具：创建带 ADSR 包络的振荡器声部并接入水下滤波总线
     */
    _spawnTone({
      type = 'sine',
      freqStart = 440,
      freqEnd = null,
      freqCurve = 'exp',
      startTime = null,
      attack = 0.004,
      duration = 0.15,
      gainPeak = 0.25,
      detune = 0,
      destination = null
    }) {
      const ctx = this.ctx;
      if (!ctx) return null;
      const t0 = startTime !== null ? startTime : ctx.currentTime;
      const tEnd = t0 + Math.max(0.015, duration);

      const osc = ctx.createOscillator();
      const env = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(12, freqStart), t0);
      if (detune !== 0 && osc.detune) {
        osc.detune.setValueAtTime(detune, t0);
      }
      if (freqEnd !== null && Number.isFinite(freqEnd)) {
        const safeEnd = Math.max(12, freqEnd);
        if (freqCurve === 'exp') {
          osc.frequency.exponentialRampToValueAtTime(safeEnd, tEnd);
        } else {
          osc.frequency.linearRampToValueAtTime(safeEnd, tEnd);
        }
      }

      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(Math.max(0.0002, gainPeak), t0 + Math.min(attack, duration * 0.45));
      env.gain.exponentialRampToValueAtTime(0.0001, tEnd);

      osc.connect(env);
      env.connect(destination || this.sfxInputGain);

      osc.start(t0);
      osc.stop(tEnd + 0.01);
      return { osc, env };
    }

    /**
     * 内部工具：创建带滤波包络的瞬态噪声层
     */
    _spawnNoise({
      mode = 'white',
      filterType = 'bandpass',
      freqStart = 1200,
      freqEnd = null,
      Q = 1.2,
      startTime = null,
      attack = 0.004,
      duration = 0.2,
      gainPeak = 0.25,
      destination = null
    }) {
      const ctx = this.ctx;
      if (!ctx) return null;
      const t0 = startTime !== null ? startTime : ctx.currentTime;
      const tEnd = t0 + Math.max(0.015, duration);

      const src = ctx.createBufferSource();
      src.buffer = mode === 'brown' ? this._brownNoiseBuffer : this._whiteNoiseBuffer;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.setValueAtTime(Math.max(20, freqStart), t0);
      filter.Q.setValueAtTime(Q, t0);
      if (freqEnd !== null && Number.isFinite(freqEnd)) {
        filter.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), tEnd);
      }

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(Math.max(0.0002, gainPeak), t0 + Math.min(attack, duration * 0.4));
      env.gain.exponentialRampToValueAtTime(0.0001, tEnd);

      src.connect(filter);
      filter.connect(env);
      env.connect(destination || this.sfxInputGain);

      src.start(t0);
      src.stop(tEnd + 0.01);
      return { src, filter, env };
    }

    // =========================================================================
    // 15 项核心游戏事件合成音效
    // =========================================================================

    /**
     * 1. 入水/出水飞溅水花声
     */
    playSplash(intensity = 1.0) {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const amp = clamp(intensity, 0.25, 1.5);
      const now = ctx.currentTime;

      // 宽频飞溅水雾
      this._spawnNoise({
        mode: 'white',
        filterType: 'bandpass',
        freqStart: 1850,
        freqEnd: 340,
        Q: 0.9,
        startTime: now,
        attack: 0.008,
        duration: 0.36,
        gainPeak: 0.34 * amp
      });
      // 水体空腔下潜噗通低音
      this._spawnTone({
        type: 'sine',
        freqStart: 310,
        freqEnd: 78,
        startTime: now,
        attack: 0.005,
        duration: 0.22,
        gainPeak: 0.32 * amp
      });
      // 飞溅水珠清脆气泡尾音
      this._spawnTone({
        type: 'sine',
        freqStart: 520,
        freqEnd: 1180,
        startTime: now + 0.08,
        attack: 0.004,
        duration: 0.09,
        gainPeak: 0.14 * amp
      });
      return true;
    }

    /**
     * 2. 水下呼吸/上浮清脆气泡声
     */
    playBubble(size = 1.0) {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const s = clamp(size, 0.5, 1.8);
      const now = ctx.currentTime;
      const baseFreq = 340 / s;

      this._spawnTone({
        type: 'sine',
        freqStart: baseFreq,
        freqEnd: baseFreq * 3.1,
        startTime: now,
        attack: 0.006,
        duration: 0.095 * s,
        gainPeak: 0.22
      });
      this._spawnTone({
        type: 'sine',
        freqStart: baseFreq * 1.45,
        freqEnd: baseFreq * 4.0,
        startTime: now + 0.055,
        attack: 0.004,
        duration: 0.065,
        gainPeak: 0.13
      });
      return true;
    }

    /**
     * 3. 气压鱼叉发射打击声
     */
    playHarpoon() {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const now = ctx.currentTime;

      // 气压膛室金属击发瞬态
      this._spawnTone({
        type: 'triangle',
        freqStart: 1450,
        freqEnd: 165,
        startTime: now,
        attack: 0.002,
        duration: 0.13,
        gainPeak: 0.34
      });
      // 高压排气泡与鱼叉破水嘶鸣
      this._spawnNoise({
        mode: 'white',
        filterType: 'bandpass',
        freqStart: 3200,
        freqEnd: 680,
        Q: 2.2,
        startTime: now,
        attack: 0.002,
        duration: 0.18,
        gainPeak: 0.28
      });
      return true;
    }

    /**
     * 4. 锚绳超限 / 掠食者接近 声呐脉冲预警音
     */
    playSonarWarn() {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const now = ctx.currentTime;

      // 主声呐水晶高频 Ping + 泛音回声
      this._spawnTone({
        type: 'sine',
        freqStart: 1360,
        freqEnd: 1342,
        startTime: now,
        attack: 0.003,
        duration: 0.34,
        gainPeak: 0.28
      });
      this._spawnTone({
        type: 'sine',
        freqStart: 2720,
        freqEnd: 2680,
        startTime: now,
        attack: 0.002,
        duration: 0.18,
        gainPeak: 0.09
      });
      // 二次反射声呐回波
      this._spawnTone({
        type: 'sine',
        freqStart: 1350,
        freqEnd: 1330,
        startTime: now + 0.21,
        attack: 0.004,
        duration: 0.28,
        gainPeak: 0.13
      });
      return true;
    }

    /**
     * 5. 深潜快速上浮 减压病生理警报音（急促双搏心跳 + 眩晕高频耳鸣）
     */
    playDecompressionWarn() {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const now = ctx.currentTime;

      // 胸腔双重血管脉搏低频重击
      this._spawnTone({
        type: 'sine',
        freqStart: 92,
        freqEnd: 38,
        startTime: now,
        attack: 0.004,
        duration: 0.14,
        gainPeak: 0.38
      });
      this._spawnTone({
        type: 'sine',
        freqStart: 108,
        freqEnd: 42,
        startTime: now + 0.15,
        attack: 0.004,
        duration: 0.16,
        gainPeak: 0.32
      });
      // 氮醉耳鸣微失谐双音警报
      this._spawnTone({
        type: 'sawtooth',
        freqStart: 780,
        freqEnd: 740,
        startTime: now + 0.02,
        attack: 0.01,
        duration: 0.26,
        gainPeak: 0.12
      });
      this._spawnTone({
        type: 'sine',
        freqStart: 818,
        freqEnd: 795,
        startTime: now + 0.02,
        attack: 0.01,
        duration: 0.26,
        gainPeak: 0.11
      });
      return true;
    }

    /**
     * 6. 物理钩索蓄力甩出破空声
     */
    playHookThrow() {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const now = ctx.currentTime;

      // 绳索甩出破风扫频
      this._spawnNoise({
        mode: 'white',
        filterType: 'bandpass',
        freqStart: 420,
        freqEnd: 2400,
        Q: 2.8,
        startTime: now,
        attack: 0.015,
        duration: 0.22,
        gainPeak: 0.26
      });
      // 棘轮滑轮高速出线咔哒串
      for (let i = 0; i < 4; i++) {
        this._spawnTone({
          type: 'triangle',
          freqStart: 920 + i * 160,
          freqEnd: 480,
          startTime: now + i * 0.036,
          attack: 0.001,
          duration: 0.028,
          gainPeak: 0.14
        });
      }
      return true;
    }

    /**
     * 7. 钩爪命中漂浮箱/打捞物金属咬合声
     */
    playHookCatch() {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const now = ctx.currentTime;

      // 钝重木箱/铁桶碰撞闷响
      this._spawnTone({
        type: 'triangle',
        freqStart: 280,
        freqEnd: 82,
        startTime: now,
        attack: 0.002,
        duration: 0.14,
        gainPeak: 0.35
      });
      // 铁钩咬合清脆金属叮声
      this._spawnTone({
        type: 'sine',
        freqStart: 1680,
        freqEnd: 1120,
        startTime: now + 0.012,
        attack: 0.001,
        duration: 0.16,
        gainPeak: 0.24
      });
      this._spawnTone({
        type: 'square',
        freqStart: 840,
        freqEnd: 510,
        startTime: now + 0.005,
        attack: 0.001,
        duration: 0.055,
        gainPeak: 0.11
      });
      return true;
    }

    /**
     * 8. 钓鱼线轮 / 绞盘棘轮声（音高与紧迫感随张力比 0.0~1.0 动态攀升）
     * @param {number} tensionRatio 当前张力比 (0.0 ~ 1.0，75%~92% 为暴击高张力区)
     */
    playReelTick(tensionRatio = 0.5) {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const t = clamp(tensionRatio, 0, 1);
      const now = ctx.currentTime;

      // 棘轮齿音随张力升高
      const basePitch = 460 + t * 1120;
      this._spawnTone({
        type: 'triangle',
        freqStart: basePitch,
        freqEnd: basePitch * 0.55,
        startTime: now,
        attack: 0.001,
        duration: 0.038,
        gainPeak: 0.18 + t * 0.12
      });

      // 进入 75%+ 暴击/极限张力区叠加鱼线紧绷金属泛音提示
      if (t >= 0.75) {
        this._spawnTone({
          type: 'sine',
          freqStart: 1850 + (t - 0.75) * 2200,
          freqEnd: 1650 + (t - 0.75) * 1800,
          startTime: now,
          attack: 0.001,
          duration: 0.045,
          gainPeak: 0.11
        });
      }
      return true;
    }

    /**
     * 9. 舰炮齐射轰鸣声（低频胸腔冲击 + 爆炸火药噪声 + 炮闩余振）
     */
    playCannonFire() {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const now = ctx.currentTime;

      // 炮膛低频冲击波
      this._spawnTone({
        type: 'sine',
        freqStart: 135,
        freqEnd: 26,
        startTime: now,
        attack: 0.002,
        duration: 0.42,
        gainPeak: 0.48
      });
      // 火药爆燃宽频轰鸣
      this._spawnNoise({
        mode: 'brown',
        filterType: 'lowpass',
        freqStart: 1600,
        freqEnd: 140,
        Q: 0.8,
        startTime: now,
        attack: 0.003,
        duration: 0.52,
        gainPeak: 0.46
      });
      // 高频破片炸裂瞬态
      this._spawnNoise({
        mode: 'white',
        filterType: 'bandpass',
        freqStart: 2400,
        freqEnd: 520,
        Q: 1.1,
        startTime: now,
        attack: 0.001,
        duration: 0.14,
        gainPeak: 0.30
      });
      return true;
    }

    /**
     * 10. 船壳中弹/触礁结构撕裂破损声
     */
    playHullHit() {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const now = ctx.currentTime;

      // 船体龙骨受击重锤音
      this._spawnTone({
        type: 'sawtooth',
        freqStart: 175,
        freqEnd: 42,
        startTime: now,
        attack: 0.002,
        duration: 0.25,
        gainPeak: 0.36
      });
      // 木板碎裂与铆钉崩断
      this._spawnNoise({
        mode: 'white',
        filterType: 'bandpass',
        freqStart: 1150,
        freqEnd: 280,
        Q: 1.9,
        startTime: now,
        attack: 0.002,
        duration: 0.28,
        gainPeak: 0.35
      });
      this._spawnTone({
        type: 'square',
        freqStart: 620,
        freqEnd: 195,
        startTime: now + 0.025,
        attack: 0.002,
        duration: 0.11,
        gainPeak: 0.16
      });
      return true;
    }

    /**
     * 11. 船舱破口进水险情双音舰船蜂鸣警报
     */
    playWaterAlarm() {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const now = ctx.currentTime;

      this._spawnTone({
        type: 'sawtooth',
        freqStart: 580,
        freqEnd: 615,
        startTime: now,
        attack: 0.008,
        duration: 0.16,
        gainPeak: 0.20
      });
      this._spawnTone({
        type: 'sawtooth',
        freqStart: 860,
        freqEnd: 820,
        startTime: now + 0.17,
        attack: 0.008,
        duration: 0.18,
        gainPeak: 0.22
      });
      return true;
    }

    /**
     * 12. 排水泵站抽水活塞与水流抽吸声
     */
    playPump() {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const now = ctx.currentTime;

      // 机械活塞往复低音
      this._spawnTone({
        type: 'triangle',
        freqStart: 112,
        freqEnd: 54,
        startTime: now,
        attack: 0.005,
        duration: 0.15,
        gainPeak: 0.28
      });
      // 管道抽水嘶嘶涡流
      this._spawnNoise({
        mode: 'white',
        filterType: 'bandpass',
        freqStart: 640,
        freqEnd: 1280,
        Q: 2.4,
        startTime: now + 0.03,
        attack: 0.015,
        duration: 0.19,
        gainPeak: 0.20
      });
      return true;
    }

    /**
     * 13. 倒挂物物交易成交清脆琶音提示
     */
    playTradeSuccess() {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 - E5 - G5 - C6

      for (let i = 0; i < notes.length; i++) {
        this._spawnTone({
          type: 'triangle',
          freqStart: notes[i],
          freqEnd: notes[i] * 1.004,
          startTime: now + i * 0.065,
          attack: 0.004,
          duration: 0.22,
          gainPeak: 0.20
        });
      }
      return true;
    }

    /**
     * 14. 身体鳃裂/深海器官改造 生物湿润异变合成音
     */
    playMutate() {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const now = ctx.currentTime;

      // 有机组织蠕动共振扫频噪声
      this._spawnNoise({
        mode: 'brown',
        filterType: 'bandpass',
        freqStart: 220,
        freqEnd: 1180,
        Q: 5.5,
        startTime: now,
        attack: 0.03,
        duration: 0.48,
        gainPeak: 0.30
      });
      // 幽光神经异变微失谐双正弦上滑
      this._spawnTone({
        type: 'sine',
        freqStart: 196,
        freqEnd: 415.3,
        startTime: now,
        attack: 0.04,
        duration: 0.52,
        gainPeak: 0.22
      });
      this._spawnTone({
        type: 'triangle',
        freqStart: 293.66,
        freqEnd: 622.25,
        startTime: now + 0.05,
        attack: 0.04,
        duration: 0.48,
        gainPeak: 0.15,
        detune: 14
      });
      return true;
    }

    /**
     * 15. 海战胜利 / 发现山巅陆地 凯旋铜管钟琴号角
     */
    playVictory() {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const now = ctx.currentTime;
      const motif = [
        { freq: 261.63, t: 0.00, dur: 0.16 }, // C4
        { freq: 392.00, t: 0.14, dur: 0.16 }, // G4
        { freq: 523.25, t: 0.28, dur: 0.20 }, // C5
        { freq: 659.25, t: 0.45, dur: 0.22 }, // E5
        { freq: 783.99, t: 0.64, dur: 0.58 }  // G5
      ];

      for (let i = 0; i < motif.length; i++) {
        const n = motif[i];
        this._spawnTone({
          type: 'triangle',
          freqStart: n.freq,
          freqEnd: n.freq,
          startTime: now + n.t,
          attack: 0.012,
          duration: n.dur,
          gainPeak: 0.24
        });
        this._spawnTone({
          type: 'sawtooth',
          freqStart: n.freq * 0.5,
          freqEnd: n.freq * 0.5,
          startTime: now + n.t,
          attack: 0.018,
          duration: n.dur * 1.05,
          gainPeak: 0.11,
          detune: 6
        });
      }
      return true;
    }

    /**
     * 附加辅助：隔舱门开闭厚重钢门闩声
     */
    playBulkheadDoor(isClosed = true) {
      const ctx = this._preparePlay();
      if (!ctx) return false;
      const now = ctx.currentTime;
      this._spawnTone({
        type: 'square',
        freqStart: isClosed ? 240 : 165,
        freqEnd: isClosed ? 72 : 260,
        startTime: now,
        attack: 0.002,
        duration: 0.12,
        gainPeak: 0.22
      });
      return true;
    }
  }

  // 默认导出单例，同时挂载类引用方便多实例或注入 MockAudioContext 单元测试
  const singleton = new SoundEngineCore();
  singleton.SoundEngineCore = SoundEngineCore;
  singleton.createInstance = function (opts) {
    return new SoundEngineCore(opts);
  };

  return singleton;
});
