let ctx: AudioContext | null = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(
  frequency: number,
  duration: number,
  type: OscillatorType,
  gainValue: number,
  delay = 0,
) {
  const audio = getAudioContext();
  if (!audio) return;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, audio.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(gainValue, audio.currentTime + delay + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + delay + duration);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(audio.currentTime + delay);
  osc.stop(audio.currentTime + delay + duration + 0.05);
}

export function playOpenChime() {
  try {
    tone(523.25, 0.35, "sine", 0.08);
    tone(659.25, 0.4, "sine", 0.07, 0.12);
    tone(783.99, 0.55, "triangle", 0.06, 0.24);
  } catch {
    // Audio can fail before a user gesture or in restricted browsers.
  }
}

export function playBlow() {
  try {
    playBlowUnsafe();
  } catch {
    // Ignore audio failures so the birthday flow still continues.
  }
}

function playBlowUnsafe() {
  const audio = getAudioContext();
  if (!audio) return;
  const buffer = audio.createBuffer(1, audio.sampleRate * 0.45, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  }
  const noise = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const gain = audio.createGain();
  noise.buffer = buffer;
  filter.type = "lowpass";
  filter.frequency.value = 900;
  gain.gain.value = 0.12;
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);
  noise.start();
}

export function playBirthdaySparkle() {
  try {
    const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    notes.forEach((note, i) => tone(note, 0.28, "sine", 0.05, i * 0.09));
  } catch {
    // Ignore audio failures so the birthday flow still continues.
  }
}
