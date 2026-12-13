// A short, soft thock made on the device with the browser's own sound engine: no audio file, nothing downloaded or sent.
let audio: AudioContext | null = null;

export const CLICK_SOUND_SELECTOR = 'button, [role="button"], summary, a.primary-button, a.secondary-button, a.accent-button';

// Getting the sound engine ready ahead of the first button press is what keeps the chime from arriving late.
function ready() {
  if (typeof window === 'undefined' || typeof window.AudioContext === 'undefined') return null;
  try {
    audio ??= new window.AudioContext({latencyHint: 'interactive'});
    if (audio.state === 'suspended') void audio.resume();
    return audio;
  } catch {
    return null;
  }
}

export function playClick() {
  const engine = ready();
  if (!engine) return;
  try {
    const now = engine.currentTime;
    // A soft, deep "thock" like a well-made key: a low thump that drops in pitch, with a tiny muffled tick on top.
    const thump = engine.createOscillator();
    const thumpVolume = engine.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(240, now);
    thump.frequency.exponentialRampToValueAtTime(95, now + 0.07);
    thumpVolume.gain.setValueAtTime(0.0001, now);
    thumpVolume.gain.exponentialRampToValueAtTime(0.22, now + 0.004);
    thumpVolume.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    thump.connect(thumpVolume).connect(engine.destination);
    thump.start(now);
    thump.stop(now + 0.12);
    const tick = engine.createBufferSource();
    const length = Math.floor(engine.sampleRate * 0.012);
    const grain = engine.createBuffer(1, length, engine.sampleRate);
    const samples = grain.getChannelData(0);
    for (let i = 0; i < length; i++) samples[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
    tick.buffer = grain;
    const muffle = engine.createBiquadFilter();
    muffle.type = 'lowpass';
    muffle.frequency.setValueAtTime(900, now);
    const tickVolume = engine.createGain();
    tickVolume.gain.setValueAtTime(0.09, now);
    tick.connect(muffle).connect(tickVolume).connect(engine.destination);
    tick.start(now);
  } catch {
    // Sound is a nicety; a browser that refuses it must never break a button.
  }
}

function buttonAt(event: Event) {
  const target = event.target instanceof Element ? event.target.closest(CLICK_SOUND_SELECTOR) : null;
  return target && !target.matches(':disabled, [aria-disabled="true"]') ? target : null;
}

// One set of listeners for the whole page, so every button sounds the same and new buttons need no wiring.
export function listenForButtonClicks() {
  let soundedOnPress = false;
  // With a mouse the chime plays the moment the button goes down, not when it is released.
  function onPress(event: PointerEvent) {
    soundedOnPress = false;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    ready();
    if (!buttonAt(event)) return;
    playClick();
    soundedOnPress = true;
  }
  // Touch and keyboard: the chime plays with the tap itself, so scrolling past a button stays silent.
  function onClick(event: MouseEvent) {
    if (soundedOnPress) { soundedOnPress = false; return; }
    if (buttonAt(event)) playClick();
  }
  // The first touch or key press anywhere wakes the sound engine, so the first button is not late either.
  const wake = () => { ready(); };
  document.addEventListener('pointerdown', onPress, true);
  document.addEventListener('click', onClick, true);
  document.addEventListener('pointerup', wake, true);
  document.addEventListener('keydown', wake, true);
  return () => {
    document.removeEventListener('pointerdown', onPress, true);
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('pointerup', wake, true);
    document.removeEventListener('keydown', wake, true);
  };
}
