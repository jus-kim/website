import { readStorage, writeStorage } from './storage';

const VOL = .28;
const files = { move: '/sfx/cursor.mp3', select: '/sfx/select.mp3', buzz: '/sfx/error.mp3', back: '/sfx/back.mp3', battle: '/sfx/battle.mp3' };
type Sound = keyof typeof files;

function createContext(): AudioContext | undefined {
  const Constructor = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  try { return Constructor ? new Constructor() : undefined; } catch { return undefined; }
}

// iOS mutes Web Audio in Silent mode unless the page declares a playback session.
const audioSession = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
if (audioSession) audioSession.type = 'playback';

const context = createContext();
const master = context?.createGain();
if (context && master) {
  master.gain.setValueAtTime(VOL, 0);
  master.connect(context.destination);
}
const buffers: Partial<Record<Sound, AudioBuffer>> = {};
const failed = new Set<Sound>();
let enabled = readStorage('local', 'sfx') !== 'off';
let preloadStarted = false;

function preload(): void {
  if (!enabled || !context || preloadStarted) return;
  preloadStarted = true;
  for (const name of Object.keys(files) as Sound[]) {
    void fetch(files[name]).then((response) => {
      if (!response.ok) throw new Error('Sound unavailable');
      return response.arrayBuffer();
    }).then((data) => context.decodeAudioData(data)).then((buffer) => {
      buffers[name] = buffer;
    }).catch(() => failed.add(name));
  }
}

preload();

function unlock(): Promise<void> {
  return context && context.state !== 'running' ? context.resume().catch(() => undefined) : Promise.resolve();
}

function tone(type: OscillatorType, from: number, to: number, duration: number, volume: number, delay = 0): void {
  if (!context || !master) return;
  const time = context.currentTime + delay;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(from, time);
  if (to) oscillator.frequency.exponentialRampToValueAtTime(to, time + duration);
  gain.gain.setValueAtTime(volume, time);
  gain.gain.exponentialRampToValueAtTime(.0001, time + duration);
  oscillator.connect(gain).connect(master);
  oscillator.start(time);
  oscillator.stop(time + duration + .02);
}

function bell(frequency: number, duration: number, volume: number, ratio = 1.41, depth = 2.2, delay = 0): void {
  if (!context || !master) return;
  const time = context.currentTime + delay;
  const carrier = context.createOscillator();
  const modulator = context.createOscillator();
  const modulation = context.createGain();
  const gain = context.createGain();
  carrier.frequency.value = frequency;
  modulator.frequency.value = frequency * ratio;
  modulation.gain.setValueAtTime(frequency * depth, time);
  modulation.gain.exponentialRampToValueAtTime(1, time + duration * .6);
  gain.gain.setValueAtTime(.0001, time);
  gain.gain.exponentialRampToValueAtTime(volume, time + .002);
  gain.gain.exponentialRampToValueAtTime(.0001, time + duration);
  modulator.connect(modulation).connect(carrier.frequency);
  carrier.connect(gain).connect(master);
  carrier.start(time);
  modulator.start(time);
  carrier.stop(time + duration + .02);
  modulator.stop(time + duration + .02);
}

function noise(duration: number, decay = false): AudioBufferSourceNode | undefined {
  if (!context) return;
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (decay ? 1 - i / data.length : 1);
  const source = context.createBufferSource();
  source.buffer = buffer;
  return source;
}

function click(volume: number): void {
  const source = noise(.004, true);
  if (!source || !context || !master) return;
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  filter.type = 'highpass';
  filter.frequency.value = 3000;
  gain.gain.value = volume;
  source.connect(filter).connect(gain).connect(master);
  source.start();
}

function encounter(): void {
  const source = noise(.9);
  if (!source || !context || !master) return;
  const time = context.currentTime;
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  const pan = context.createStereoPanner();
  const oscillator = context.createOscillator();
  const modulation = context.createGain();
  filter.type = 'bandpass';
  filter.Q.value = 6;
  filter.frequency.setValueAtTime(250, time);
  filter.frequency.exponentialRampToValueAtTime(5200, time + .45);
  filter.frequency.exponentialRampToValueAtTime(400, time + .9);
  gain.gain.setValueAtTime(.0001, time);
  gain.gain.exponentialRampToValueAtTime(.5, time + .4);
  gain.gain.exponentialRampToValueAtTime(.0001, time + .9);
  oscillator.frequency.setValueAtTime(3, time);
  oscillator.frequency.linearRampToValueAtTime(14, time + .9);
  modulation.gain.value = .8;
  oscillator.connect(modulation).connect(pan.pan);
  source.connect(filter).connect(gain).connect(pan).connect(master);
  source.start(time);
  oscillator.start(time);
  source.stop(time + .9);
  oscillator.stop(time + .9);
  tone('sawtooth', 900, 70, .75, .05, .05);
  tone('sine', 90, 40, .35, .35, .7);
}

const fallback: Record<Sound, () => void> = {
  move: () => { click(.12); bell(2350, .045, .09, 1.5, 1.6); },
  select: () => { click(.1); bell(1760, .09, .09); bell(2640, .16, .08, 1.41, 2.2, .045); },
  back: () => { click(.1); bell(1320, .07, .08, 1.41, 1.8); bell(880, .12, .07, 1.41, 1.8, .05); },
  buzz: () => { tone('square', 110, 0, .07, .05); tone('square', 110, 0, .07, .05, .09); },
  battle: encounter,
};

function fire(name: Sound): void {
  if (!enabled || !context || !master) return;
  if (buffers[name]) {
    const source = context.createBufferSource();
    source.buffer = buffers[name];
    source.connect(master);
    source.start();
  } else if (failed.has(name)) fallback[name]();
}

export function play(name: Sound): void {
  if (!enabled || !context) return;
  if (context.state === 'running') fire(name);
  else if (navigator.userActivation?.isActive) void unlock().then(() => {
    if (context.state === 'running') fire(name);
  });
}

export function soundEnabled(): boolean { return enabled; }

function setSound(value: boolean): void {
  enabled = value;
  writeStorage('local', 'sfx', value ? 'on' : 'off');
  preload();
  paintSound();
}

function syncSound(): void {
  enabled = readStorage('local', 'sfx') !== 'off';
  preload();
  paintSound();
}

function paintSound(): void {
  if (context && master) master.gain.setValueAtTime(enabled ? VOL : 0, context.currentTime);
  document.querySelectorAll<HTMLButtonElement>('[data-sound-toggle]').forEach((button) => {
    button.hidden = false;
    button.setAttribute('aria-pressed', String(enabled));
    button.textContent = enabled ? '♪ sound on' : '♪ sound off';
  });
}

function fanfare(audio: AudioContext, destination: AudioNode): void {
  const time = audio.currentTime + .05;
  const output = audio.createGain();
  output.gain.setValueAtTime(.55, time);
  output.gain.setValueAtTime(.55, time + 2.6);
  output.gain.linearRampToValueAtTime(.0001, time + 4);
  output.connect(destination);
  const bus = (frequency: number) => {
    const filter = audio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = frequency;
    filter.connect(output);
    return filter;
  };
  const lead = bus(3200);
  const pad = bus(1400);
  const note = (target: AudioNode, type: OscillatorType, pitch: number, start: number, duration: number, volume: number, vibrato = 0, detune = 0) => {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const begins = time + start;
    const ends = begins + duration;
    oscillator.type = type;
    oscillator.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
    oscillator.detune.value = detune;
    if (vibrato) {
      const modulation = audio.createOscillator();
      const depth = audio.createGain();
      modulation.frequency.value = 5.5;
      depth.gain.value = vibrato;
      modulation.connect(depth).connect(oscillator.detune);
      modulation.start(begins + .2);
      modulation.stop(ends);
    }
    gain.gain.setValueAtTime(.0001, begins);
    gain.gain.exponentialRampToValueAtTime(volume, begins + .015);
    gain.gain.setValueAtTime(volume, Math.max(begins + .02, ends - .06));
    gain.gain.exponentialRampToValueAtTime(.0001, ends);
    oscillator.connect(gain).connect(target);
    oscillator.start(begins);
    oscillator.stop(ends + .02);
  };
  [72, 76, 79, 84, 88].forEach((pitch, i) => note(lead, 'square', pitch, i * .09, .16, .07));
  [[81, .55, .26], [84, .83, .12], [89, .95, .52], [88, 1.5, .17], [86, 1.68, .17], [88, 1.86, .19], [91, 2.06, .64]]
    .forEach(([pitch, start, duration]) => note(lead, 'square', pitch, start, duration, .08, duration > .4 ? 12 : 0));
  const chords: [number[], number][] = [[[65, 69, 72], .95], [[67, 71, 74], 1.5]];
  chords.forEach(([pitches, start]) => pitches.forEach((pitch) => note(pad, 'triangle', pitch, start, .5, .05)));
  [[48, 0, .5], [53, .95, .5], [55, 1.5, .5], [48, 2.06, 1.94]].forEach(([pitch, start, duration]) => note(output, 'triangle', pitch, start, duration, .12));
  [60, 64, 67, 72, 76].forEach((pitch) => {
    note(pad, 'sawtooth', pitch, 2.06, 1.94, .035, 0, -6);
    note(pad, 'sawtooth', pitch, 2.06, 1.94, .035, 0, 6);
  });
  note(lead, 'triangle', 96, 2.06, .6, .05);
}

function arrivalFanfare(): void {
  if (document.documentElement.dataset.page !== 'about') return;
  const requested = readStorage('session', 'fanfare') === '1';
  writeStorage('session', 'fanfare', null);
  if (!requested || !enabled || !context || !master) return;
  let done = false;
  const deadline = performance.now() + 10000;
  const controller = new AbortController();
  const go = () => {
    if (!done && enabled && context.state === 'running' && performance.now() < deadline) {
      done = true;
      controller.abort();
      fanfare(context, master);
    }
  };
  void unlock().then(go);
  window.setTimeout(go, 300);
  window.setTimeout(() => { done = true; controller.abort(); }, 10000);
  for (const event of ['pointerdown', 'keydown', 'touchend']) {
    window.addEventListener(event, () => { void unlock().then(go); }, { capture: true, passive: true, signal: controller.signal });
  }
}

export function initSound(): void {
  for (const event of ['pointerdown', 'keydown', 'touchend']) window.addEventListener(event, () => { void unlock(); }, { capture: true, passive: true });
  window.addEventListener('pageshow', (event) => { if (event.persisted) syncSound(); });
  window.addEventListener('storage', (event) => { if (event.key === 'sfx' || event.key === null) syncSound(); });
  paintSound();
  document.querySelectorAll('[data-sound-toggle]').forEach((button) => button.addEventListener('click', () => { setSound(!enabled); play('select'); }));
  arrivalFanfare();
}
