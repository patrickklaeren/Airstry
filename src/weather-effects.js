(function (global) {
  'use strict';

  const radians = Math.PI / 180;
  const clamp = (value, minimum, maximum) => Math.min(Math.max(value, minimum), maximum);
  const strength = value => clamp(Number(value) || 0, 0, 100) / 100;
  const wrap = (value, size) => ((value % size) + size) % size;

  function randomSampler(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function scatterParticles(count, seed) {
    const sample = randomSampler(seed);
    return Array.from({ length: count }, () => ({
      x: sample(),
      y: sample(),
      speed: sample(),
      size: sample(),
      drift: sample() * 2 * Math.PI
    }));
  }

  function makeFogTexture(document, dark) {
    const texture = document.createElement('canvas');
    texture.width = 256;
    texture.height = 128;
    const context = texture.getContext('2d');
    context.scale(2, 1);
    const color = dark ? '156, 174, 193' : '226, 234, 239';
    const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, `rgba(${color}, 1)`);
    gradient.addColorStop(0.45, `rgba(${color}, 0.68)`);
    gradient.addColorStop(0.75, `rgba(${color}, 0.23)`);
    gradient.addColorStop(1, `rgba(${color}, 0)`);
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
    return texture;
  }

  function makeThunderBuffer(context) {
    const duration = 3.4;
    const { sampleRate } = context;
    const buffer = context.createBuffer(1, Math.ceil(duration * sampleRate), sampleRate);
    const samples = buffer.getChannelData(0);
    const noise = randomSampler(20405);
    const lowCut = 1 - Math.exp(-2 * Math.PI * 125 / sampleRate);
    const midCut = 1 - Math.exp(-2 * Math.PI * 660 / sampleRate);
    let low = 0;
    let mid = 0;
    let peak = 0;
    for (let index = 0; index < samples.length; index++) {
      const time = index / sampleRate;
      const impulse = noise() * 2 - 1;
      low += (impulse - low) * lowCut;
      mid += (impulse - mid) * midCut;
      const roll = 0.6 + 0.4 * Math.sin(time * 9 + Math.sin(time * 4)) ** 2;
      const envelope = Math.min(1, time / 0.065, (duration - time) / 0.35) * Math.exp(-time * 0.95);
      const crack = Math.exp(-time * 5.2);
      samples[index] = (low * roll + (mid - low) * (0.14 + crack * 0.38)) * envelope;
      peak = Math.max(peak, Math.abs(samples[index]));
    }
    if (peak > 0) {
      for (let index = 0; index < samples.length; index++) samples[index] *= 0.8 / peak;
    }
    return buffer;
  }

  class AirstryWeatherEffects {
    constructor(canvas) {
      this.canvas = canvas;
      this.context = canvas.getContext('2d');
      this.motionPreference = global.matchMedia?.('(prefers-reduced-motion: reduce)');
      this.rain = scatterParticles(156, 42);
      this.snow = scatterParticles(190, 73);
      this.fog = scatterParticles(10, 1959);
      this.thunderRandom = randomSampler(Date.now());
      this.reset();
    }

    reset() {
      this.silenceThunder();
      this.thunderAt = null;
      this.state = null;
      this.previousElapsed = 0;
      this.clock = 0;
      this.snowCover = 0;
      this.weatherKey = null;
      this.clear();
    }

    async unlockAudio() {
      const AudioContext = global.AudioContext || global.webkitAudioContext;
      if (!AudioContext) return false;
      try {
        this.audioContext ||= new AudioContext();
        if (this.audioContext.state !== 'running') await this.audioContext.resume();
        return this.audioContext.state === 'running';
      } catch {
        return false;
      }
    }

    silenceThunder() {
      const active = this.thunder;
      if (!active) return;
      this.thunder = null;
      const now = this.audioContext.currentTime;
      active.volume.gain.setTargetAtTime(0, now, 0.025);
      active.source.stop(now + 0.1);
    }

    playThunder() {
      const context = this.audioContext;
      if (!context || context.state !== 'running' || this.thunder) return;
      this.thunderBuffer ||= makeThunderBuffer(context);
      const source = context.createBufferSource();
      const volume = context.createGain();
      source.buffer = this.thunderBuffer;
      source.playbackRate.value = 0.87 + this.thunderRandom() * 0.22;
      volume.gain.value = 0.29;
      source.connect(volume);
      volume.connect(context.destination);
      this.thunder = { source, volume };
      source.onended = () => {
        if (this.thunder?.source === source) this.thunder = null;
        source.disconnect();
        volume.disconnect();
      };
      source.start();
    }

    updateThunder(state, elapsed, suspended) {
      if (state.weather.preset !== 'chaos') {
        this.thunderAt = null;
        this.silenceThunder();
        return;
      }
      if (state.paused || suspended) {
        this.silenceThunder();
        return;
      }
      this.thunderAt ??= state.elapsed + 7 + this.thunderRandom() * 13;
      if (elapsed <= 0 || state.elapsed < this.thunderAt) return;
      this.thunderAt = state.elapsed + 22 + this.thunderRandom() * 33;
      this.playThunder();
    }

    clear() {
      if (!this.painted) return;
      this.context.clearRect(0, 0, this.width, this.height);
      this.painted = false;
    }

    releaseBuffers() {
      this.canvas.width = this.canvas.height = 0;
      this.pixelRatio = undefined;
      this.painted = false;
    }

    resize() {
      const bounds = this.canvas.getBoundingClientRect();
      const width = Math.round(bounds.width);
      const height = Math.round(bounds.height);
      if (!width || !height) return false;
      const pixelRatio = Math.min(global.devicePixelRatio || 1, 2);
      const changed = width !== this.width || height !== this.height || pixelRatio !== this.pixelRatio;
      if (!changed) return false;

      this.width = width;
      this.height = height;
      this.pixelRatio = pixelRatio;
      this.canvas.width = Math.round(width * pixelRatio);
      this.canvas.height = Math.round(height * pixelRatio);
      this.context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      return true;
    }

    updateSnowCover(snow, rain, temperature, elapsed) {
      // Falling snow leaves a light dusting immediately. Colder ground retains more of it.
      const retention = clamp((4 - temperature) / 8, 0, 1);
      const accumulation = snow * (0.003 + retention * 0.017);
      const melt = 0.001 + clamp(temperature + 1, 0, 25) * 0.0008 + rain * 0.012;
      const dusting = Math.sqrt(snow) * (0.11 + 0.16 * retention);
      this.snowCover = clamp(this.snowCover + (accumulation - melt) * elapsed, dusting, 1);
    }

    render(state, deltaSeconds = 0, {
      reducedMotion = this.motionPreference?.matches,
      theme = 'light',
      suspended = false
    } = {}) {
      if (!state?.weather) {
        this.reset();
        return 0;
      }
      if (this.state !== state) {
        this.reset();
        this.state = state;
        this.previousElapsed = state.elapsed;
      }
      const { weather } = state;
      const rain = strength(weather.rain);
      const snow = strength(weather.snow);
      const visibility = Number.isFinite(weather.visibility) ? weather.visibility : 10;
      const fog = Math.max(weather.mist ? 0.17 : 0, clamp((3.5 - visibility) / 3.5, 0, 1));
      const temperature = Number.isFinite(weather.temperature) ? weather.temperature : 0;
      const elapsed = state.paused || suspended ? 0 : Math.max(0, state.elapsed - this.previousElapsed);
      this.previousElapsed = state.elapsed;
      this.updateSnowCover(snow, rain, temperature, elapsed);
      this.updateThunder(state, elapsed, suspended);
      if (!this.context || (!rain && !snow && !fog)) {
        this.clear();
        this.weatherKey = null;
        return this.snowCover;
      }

      const resized = this.resize();
      if (!this.width || !this.height) return this.snowCover;
      const advance = elapsed > 0 && !reducedMotion ? clamp(deltaSeconds || 0, 0, 0.15) : 0;
      this.clock += advance;
      const weatherKey = [rain, snow, fog, weather.direction, weather.speed, reducedMotion, theme].join('/');
      if (!advance && !resized && weatherKey === this.weatherKey) return this.snowCover;

      this.weatherKey = weatherKey;
      this.clear();
      const dark = theme === 'dark';
      const direction = (Number(weather.direction) || 0) * radians;
      const speed = clamp(Number(weather.speed) || 0, 0, 90);
      const wind = -Math.sin(direction) * speed;
      if (fog) this.paintFog(fog, wind, Math.cos(direction) * speed, dark);
      if (rain) this.paintRain(rain, wind, reducedMotion, dark);
      if (snow) this.paintSnow(snow, wind, reducedMotion, dark);
      this.painted = true;
      return this.snowCover;
    }

    paintFog(density, windX, windY, dark) {
      const { context, width, height, clock } = this;
      if (!this.fogTexture || this.fogTextureDark !== dark) {
        this.fogTexture = makeFogTexture(this.canvas.ownerDocument, dark);
        this.fogTextureDark = dark;
      }
      context.fillStyle = dark ? `rgba(131, 151, 174, ${density * 0.18})` : `rgba(223, 233, 241, ${density * 0.23})`;
      context.fillRect(0, 0, width, height);
      for (const patch of this.fog) {
        const patchWidth = width * (0.62 + patch.size * 0.57);
        const patchHeight = height * (0.46 + patch.size * 0.38);
        const drift = 0.36 + patch.speed * 0.44;
        const x = wrap(patch.x * width + clock * (3 + windX * drift) + patchWidth / 2, width + patchWidth) - patchWidth;
        const y = wrap(patch.y * height + clock * windY * drift + patchHeight / 2, height + patchHeight) - patchHeight;
        context.globalAlpha = density * (0.26 + patch.speed * 0.12);
        context.drawImage(this.fogTexture, x, y, patchWidth, patchHeight);
      }
      context.globalAlpha = 1;
    }

    paintRain(intensity, wind, reducedMotion, dark) {
      const { context, width, height, clock } = this;
      const density = clamp(width * height / 7000, 38, this.rain.length);
      const count = Math.ceil(density * Math.sqrt(intensity) * (reducedMotion ? 0.32 : 1));
      const drift = wind * 1.35;
      context.beginPath();
      context.lineCap = 'round';
      for (let index = 0; index < count; index++) {
        const particle = this.rain[index];
        const speed = 380 + particle.speed * 240;
        const length = (11 + particle.size * 20) * (0.65 + intensity * 0.35);
        const x = wrap(particle.x * width + clock * drift, width + 24) - 12;
        const y = wrap(particle.y * height + clock * speed, height + 44) - 22;
        context.moveTo(x, y);
        context.lineTo(x - length * drift / speed, y - length);
      }
      context.strokeStyle = dark ? `rgba(160, 201, 239, ${0.14 + intensity * 0.23})`
        : `rgba(253, 254, 255, ${0.27 + intensity * 0.28})`;
      context.lineWidth = 2.65;
      context.stroke();
      context.strokeStyle = dark ? `rgba(218, 237, 254, ${0.32 + intensity * 0.29})`
        : `rgba(46, 91, 131, ${0.26 + intensity * 0.26})`;
      context.lineWidth = 1.35;
      context.stroke();
    }

    paintSnow(intensity, wind, reducedMotion, dark) {
      const { context, width, height, clock } = this;
      const density = clamp(width * height / 6200, 45, this.snow.length);
      const count = Math.ceil(density * Math.sqrt(intensity) * (reducedMotion ? 0.34 : 1));
      context.beginPath();
      for (let index = 0; index < count; index++) {
        const particle = this.snow[index];
        const radius = (1.5 + particle.size * 1.65) * (0.78 + intensity * 0.22);
        const sway = Math.sin(clock * (0.85 + particle.speed) + particle.drift) * (5 + particle.size * 15);
        const x = wrap(particle.x * width + clock * wind * 0.5 + sway, width + 36) - 18;
        const y = wrap(particle.y * height + clock * (25 + particle.speed * 43), height + 14) - 7;
        context.moveTo(x + radius, y);
        context.arc(x, y, radius, 0, Math.PI * 2);
      }
      context.lineWidth = 1.25;
      context.strokeStyle = dark ? `rgba(123, 170, 215, ${0.28 + intensity * 0.22})`
        : `rgba(90, 122, 151, ${0.29 + intensity * 0.2})`;
      context.stroke();
      context.fillStyle = `rgba(250, 254, 255, ${0.69 + intensity * 0.27})`;
      context.fill();
    }
  }

  global.AirstryWeatherEffects = AirstryWeatherEffects;
  if (typeof module !== 'undefined') module.exports = AirstryWeatherEffects;
})(typeof window === 'undefined' ? globalThis : window);
