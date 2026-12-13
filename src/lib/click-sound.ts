// A short, soft bubble pop made on the device with the browser's own sound engine: no audio file, nothing downloaded or sent.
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
    // A soft bubble pop: one round tone that slides quickly upward and is gone, like a drop of water.
    const tone = engine.createOscillator();
    const volume = engine.createGain();
    tone.type = 'sine';
    tone.frequency.setValueAtTime(330, now);
    tone.frequency.exponentialRampToValueAtTime(780, now + 0.07);
    volume.gain.setValueAtTime(0.0001, now);
    volume.gain.exponentialRampToValueAtTime(0.1, now + 0.004);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    tone.connect(volume).connect(engine.destination);
    tone.start(now);
    tone.stop(now + 0.12);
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
