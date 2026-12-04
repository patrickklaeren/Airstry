(function (global) {
  'use strict';

  const startupTimeout = 4000;
  const pendingCallLimit = 10;
  const priorityCallKinds = new Set(['emergency', 'collision', 'incursion']);
  const clipCacheLimit = 20;
  const kokoroPlaybackRate = 1.06;
  const kokoroTowerVoice = 'bf_emma';
  const kokoroPilotVoices = ['bm_george', 'af_heart', 'am_michael'];
  const alphabet = [
    'Alfa', 'Bravo', 'Charlie', 'Delta', 'Echo', 'Foxtrot', 'Golf', 'Hotel', 'India',
    'Juliet', 'Kilo', 'Lima', 'Mike', 'November', 'Oscar', 'Papa', 'Quebec', 'Romeo',
    'Sierra', 'Tango', 'Uniform', 'Victor', 'Whiskey', 'X-ray', 'Yankee', 'Zulu'
  ];
  const digits = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  const runwaySides = { L: 'left', C: 'center', R: 'right' };

  function spellCallsign(callsign) {
    const characters = callsign.toUpperCase().match(/[A-Z0-9]/g) || [];
    return characters.map(character => alphabet[character.charCodeAt(0) - 65] || digits[Number(character)]).join(' ');
  }

  function speakDigits(number) {
    return [...number].map(digit => digits[Number(digit)]).join(' ');
  }

  function airlineCallsign(callsign, telephony) {
    const match = /^[A-Z]{3}(\d+)([A-Z]*)$/i.exec(callsign);
    if (!match) return '';
    const name = telephony || global.AirstrySimulation?.telephonyForCallsign?.(callsign);
    if (!name) return '';
    const [, number, suffix] = match;
    const identifier = `${name} ${speakDigits(number)}`;
    return suffix ? `${identifier} ${spellCallsign(suffix)}` : identifier;
  }

  function sayRunway(designator) {
    const [, number, side] = /^(\d{1,2})([LCR])?$/i.exec(designator);
    return side ? `${speakDigits(number)} ${runwaySides[side.toUpperCase()]}` : speakDigits(number);
  }

  function radioText(entry) {
    let message = entry.message
      .replace(/\b(runways?) (\d{1,2}[LCR]?)\b(?:\s*\/\s*(\d{1,2}[LCR]?)\b)?/gi,
        (_, label, first, second) => `${label} ${sayRunway(first)}${second ? ` and ${sayRunway(second)}` : ''}`)
      .replace(/\b\d{1,2}[LCR]\b/g, sayRunway)
      .replace(/\bkt\b/g, 'knots');
    if (entry.kind === 'warning' || entry.kind === 'collision' || entry.kind === 'incursion') {
      message = message.replace(/\b[A-Z]{3}\d+[A-Z]*\b/g, callsign => airlineCallsign(callsign) || callsign);
    }
    if (!entry.callsign || entry.callsign === 'TOWER') return message;
    const identifier = airlineCallsign(entry.callsign, entry.telephony) || spellCallsign(entry.callsign);
    return identifier ? `${identifier}. ${message}` : message;
  }

  function callsignHash(callsign) {
    let hash = 2166136261;
    for (const character of callsign) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
    return hash >>> 0;
  }

  function isPilot(entry) {
    return entry.speaker ? entry.speaker === 'pilot' : entry.kind === 'request';
  }

  class AirstryRadioSpeech {
    constructor(kokoro) {
      this.synthesis = global.speechSynthesis;
      this.browserSupported = typeof global.SpeechSynthesisUtterance === 'function'
        && typeof this.synthesis?.speak === 'function'
        && typeof this.synthesis?.cancel === 'function'
        && typeof this.synthesis?.getVoices === 'function';
      this.kokoro = kokoro;
      this.kokoroSupported = typeof kokoro?.generate === 'function' && typeof global.Audio === 'function'
        && typeof global.URL?.createObjectURL === 'function' && typeof global.URL?.revokeObjectURL === 'function';
      this.supported = this.browserSupported || this.kokoroSupported;
      this.enabled = false;
      this.voiceMode = 'device';
      this.volume = 0.85;
      this.radioEffects = true;
      this.audioContext = null;
      this.radioInput = null;
      this.radioGain = null;
      this.queue = [];
      this.kokoroClips = new Map();
      this.current = null;
      this.latestEntry = undefined;
      this.playbackTimer = undefined;
    }

    setEnabled(enabled) {
      const active = this.supported && Boolean(enabled);
      if (active === this.enabled) return;
      this.enabled = active;
      if (active && this.browserSupported) this.synthesis.getVoices();
      if (active) this.warmKokoro();
      else {
        this.stop();
        this.releaseKokoro();
      }
    }

    setVoiceMode(mode) {
      const nextMode = mode === 'natural' || mode === 'kokoro' ? mode : 'device';
      if (nextMode === this.voiceMode) return;
      this.voiceMode = nextMode;
      if (nextMode === 'kokoro') this.warmKokoro();
      else this.releaseKokoro();
    }

    setRadioEffects(enabled) {
      this.radioEffects = Boolean(enabled);
      if (!this.radioEffects && !this.current?.usingRadioEffects) this.closeAudioContext();
    }

    setVolume(value) {
      if (!Number.isFinite(value)) return;
      this.volume = Math.max(0, Math.min(1, value));
      if (this.radioGain) this.radioGain.gain.value = this.volume;
      if (this.volume === 0) this.stop();
      else this.current?.setVolume(this.volume);
    }

    async unlockAudio({ forDownload = false } = {}) {
      const AudioContext = global.AudioContext || global.webkitAudioContext;
      if (!this.enabled || !this.radioEffects || !this.kokoroSupported || !AudioContext) return false;
      if (this.voiceMode !== 'kokoro' && !forDownload) return false;
      try {
        const context = this.audioContext ||= new AudioContext();
        if (!this.radioInput) {
          const highPass = context.createBiquadFilter();
          highPass.type = 'highpass';
          highPass.frequency.value = 270;
          highPass.Q.value = Math.SQRT1_2;
          const lowPass = context.createBiquadFilter();
          lowPass.type = 'lowpass';
          lowPass.frequency.value = 3300;
          lowPass.Q.value = Math.SQRT1_2;
          const compressor = context.createDynamicsCompressor();
          compressor.threshold.value = -20;
          compressor.knee.value = 14;
          compressor.ratio.value = 3;
          compressor.attack.value = 0.004;
          compressor.release.value = 0.12;
          const gain = context.createGain();
          gain.gain.value = this.volume;
          highPass.connect(lowPass);
          lowPass.connect(compressor);
          compressor.connect(gain);
          gain.connect(context.destination);
          this.radioInput = highPass;
          this.radioGain = gain;
        }
        if (context.state !== 'running') await context.resume();
        return context.state === 'running';
      } catch {
        return false;
      }
    }

    warmKokoro() {
      if (this.enabled && this.voiceMode === 'kokoro' && this.kokoro?.status === 'ready') {
        this.kokoro.prepare?.().catch(() => {});
      }
    }

    releaseKokoro() {
      this.kokoroClips.clear();
      this.kokoro?.release?.();
      this.closeAudioContext();
    }

    closeAudioContext() {
      const context = this.audioContext;
      this.audioContext = null;
      this.radioInput = null;
      this.radioGain = null;
      if (context && context.state !== 'closed') context.close().catch(() => {});
    }

    reset(entriesNewestFirst = []) {
      this.latestEntry = entriesNewestFirst[0];
      this.stop();
    }

    suspend(entriesNewestFirst, keepNewCalls = false) {
      if (keepNewCalls) this.queueNewCalls(entriesNewestFirst);
      else this.latestEntry = entriesNewestFirst[0];
      const interrupted = this.interrupt();
      if (interrupted) {
        this.queue.unshift(interrupted.entry);
        this.trimPendingCalls(interrupted.entry);
      }
    }

    queueNewCalls(entriesNewestFirst) {
      const newest = entriesNewestFirst[0];
      if (newest === this.latestEntry) return;
      const previousIndex = entriesNewestFirst.indexOf(this.latestEntry);
      this.latestEntry = newest;
      if (!this.enabled || this.volume === 0) return;

      const newCount = previousIndex === -1 ? entriesNewestFirst.length : previousIndex;
      this.queue.push(...entriesNewestFirst.slice(0, newCount).reverse());
      this.trimPendingCalls();
    }

    trimPendingCalls(interrupted) {
      // Drop older routine calls first while preserving the order of the remaining calls.
      while (this.queue.length > pendingCallLimit) {
        const oldestRoutine = this.queue.findIndex(entry => entry !== interrupted && !priorityCallKinds.has(entry.kind));
        const oldestPriority = priorityCallKinds.has(interrupted?.kind) ? 1 : 0;
        this.queue.splice(oldestRoutine === -1 ? oldestPriority : oldestRoutine, 1);
      }
    }

    sync(entriesNewestFirst) {
      this.queueNewCalls(entriesNewestFirst);
      this.speakNext();
      this.prefetchKokoro();
    }

    stop() {
      this.queue.length = 0;
      this.interrupt();
    }

    interrupt() {
      this.clearPlaybackTimer();
      const active = this.current;
      this.current = null;
      active?.stop();
      if (!this.radioEffects) this.closeAudioContext();
      return active;
    }

    clearPlaybackTimer() {
      global.clearTimeout(this.playbackTimer);
      this.playbackTimer = undefined;
    }

    watchPlayback(duration, onTimeout) {
      this.clearPlaybackTimer();
      this.playbackTimer = global.setTimeout(onTimeout, duration);
    }

    voiceFor(pilot, hash, fallback) {
      const english = this.synthesis.getVoices().filter(voice => /^en(?:-|$)/i.test(voice.lang));
      const installed = english.filter(voice => voice.localService);
      let choices = installed.length || fallback ? installed : english;
      if (this.voiceMode === 'natural' && !fallback) {
        const natural = english.filter(voice => /\b(?:natural|neural|enhanced|premium)\b/i.test(voice.name));
        if (natural.length) choices = natural;
      }
      choices.sort((a, b) => Number(b.default) - Number(a.default)
        || a.lang.localeCompare(b.lang) || a.name.localeCompare(b.name) || a.voiceURI.localeCompare(b.voiceURI));
      const index = pilot && choices.length > 1 ? 1 + hash % (choices.length - 1) : 0;
      return choices[index];
    }

    speakNext() {
      if (!this.enabled || this.current || !this.queue.length) return;
      const entry = this.queue.shift();
      if (this.voiceMode === 'kokoro') {
        if (this.kokoroSupported && this.kokoro.status === 'ready') this.playKokoroEntry(entry);
        else this.speakEntry(entry, true);
      } else {
        this.speakEntry(entry);
      }
    }

    kokoroClip(entry) {
      const hash = callsignHash(entry.callsign || '');
      const voice = isPilot(entry) ? kokoroPilotVoices[hash % kokoroPilotVoices.length] : kokoroTowerVoice;
      const text = radioText(entry);
      const key = `${voice}\n${text}`;
      let clip = this.kokoroClips.get(key);
      if (clip) this.kokoroClips.delete(key);
      else {
        clip = Promise.resolve().then(() => this.kokoro.generate(text, voice));
        clip.catch(() => {
          if (this.kokoroClips.get(key) === clip) this.kokoroClips.delete(key);
        });
      }
      this.kokoroClips.set(key, clip);
      if (this.kokoroClips.size > clipCacheLimit) this.kokoroClips.delete(this.kokoroClips.keys().next().value);
      return clip;
    }

    prefetchKokoro() {
      const playback = this.current;
      const next = this.queue[0];
      if (!playback?.playingKokoro || !next || playback.prefetched || this.kokoro.status !== 'ready') return;
      playback.prefetched = true;
      this.kokoroClip(next);
    }

    async playKokoroEntry(entry) {
      let audio;
      let source;
      let url;
      const playback = {
        entry,
        setVolume(volume) {
          if (audio && !source) audio.volume = volume;
        },
        stop() {
          if (audio) {
            audio.onplaying = null;
            audio.onended = null;
            audio.onerror = null;
            audio.pause();
            audio.removeAttribute('src');
          }
          source?.disconnect();
          if (url) global.URL.revokeObjectURL(url);
        }
      };
      const finish = failed => {
        if (this.current !== playback) return;
        this.interrupt();
        if (failed && !playback.playingKokoro) this.speakEntry(entry, true);
        else this.speakNext();
      };
      this.current = playback;

      try {
        const voiceAudio = await this.kokoroClip(entry);
        if (this.current !== playback) return;
        url = global.URL.createObjectURL(voiceAudio);
        audio = new global.Audio(url);
        if (this.radioEffects && this.radioInput && this.audioContext?.state === 'running') {
          try {
            source = this.audioContext.createMediaElementSource(audio);
            source.connect(this.radioInput);
            playback.usingRadioEffects = true;
          } catch {
            source?.disconnect();
            source = null;
            // An audio element can be routed only once. Use a fresh one for clean playback.
            audio.removeAttribute('src');
            audio = new global.Audio(url);
          }
        }
        playback.setVolume(this.volume);
        audio.preservesPitch = true;
        audio.playbackRate = kokoroPlaybackRate;
        audio.onplaying = () => {
          if (this.current !== playback) return;
          playback.playingKokoro = true;
          const duration = Number.isFinite(audio.duration) ? audio.duration * 1000 / audio.playbackRate : 30000;
          this.watchPlayback(duration + startupTimeout, () => finish(true));
          this.prefetchKokoro();
        };
        audio.onended = () => finish(false);
        audio.onerror = () => finish(true);
        this.watchPlayback(startupTimeout, () => finish(true));
        await audio.play();
      } catch {
        finish(true);
      }
    }

    speakEntry(entry, fallback = false) {
      if (!this.browserSupported) {
        this.speakNext();
        return;
      }
      const pilot = isPilot(entry);
      const hash = callsignHash(entry.callsign || '');
      const voice = this.voiceFor(pilot, hash, fallback);
      if (this.voiceMode === 'kokoro' && !voice) {
        this.speakNext();
        return;
      }
      const utterance = new global.SpeechSynthesisUtterance(radioText(entry));
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || 'en';
      utterance.pitch = pilot ? 0.96 + (hash % 5) * 0.07 : 0.85;
      utterance.rate = pilot ? 1.08 + (hash % 4) * 0.03 : 1.12;
      utterance.volume = this.volume;
      const playback = {
        entry,
        setVolume: volume => { utterance.volume = volume; },
        stop: () => this.synthesis.cancel()
      };
      this.current = playback;

      let started = false;
      const canRetry = this.voiceMode === 'natural' && !fallback && voice && !voice.localService;
      const finish = (failed, cancel = false) => {
        if (this.current !== playback) return;
        this.clearPlaybackTimer();
        this.current = null;
        if (cancel) playback.stop();
        if (failed && canRetry && !started) this.speakEntry(entry, true);
        else this.speakNext();
      };
      utterance.onstart = () => {
        if (this.current !== playback) return;
        started = true;
        const duration = 10000 + utterance.text.split(/\s+/).length * 1000;
        this.watchPlayback(duration, () => finish(true, true));
      };
      utterance.onend = () => finish(false);
      utterance.onerror = ({ error } = {}) => finish(error !== 'canceled' && error !== 'interrupted');
      this.watchPlayback(startupTimeout, () => finish(true, true));
      try {
        this.synthesis.speak(utterance);
      } catch {
        finish(true);
      }
    }
  }

  global.AirstryRadioSpeech = AirstryRadioSpeech;
})(globalThis);
