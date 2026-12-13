// A short, playful two-note chime made on the device with the browser's own sound engine: no audio file, nothing downloaded or sent.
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
    const warmth = engine.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.setValueAtTime(2400, now);
    warmth.connect(engine.destination);
    // Two quick rising notes, like a tap on a small wooden xylophone. Each starts at once and fades fast.
    for (const [pitch, delay, loudness] of [[587.33, 0, 0.07], [880, 0.055, 0.055]] as const) {
      const start = now + delay;
      const volume = engine.createGain();
      volume.gain.setValueAtTime(0.0001, start);
      volume.gain.exponentialRampToValueAtTime(loudness, start + 0.004);
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.2);
      volume.connect(warmth);
      // The note plus a quieter one two octaves up gives the bright, woody colour.
      for (const [multiple, level] of [[1, 1], [4, 0.18]] as const) {
        const tone = engine.createOscillator();
        const part = engine.createGain();
        tone.type = 'sine';
        tone.frequency.setValueAtTime(pitch * multiple, start);
        part.gain.setValueAtTime(level, start);
        tone.connect(part).connect(volume);
        tone.start(start);
        tone.stop(start + 0.22);
      }
    }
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
