// A short, cozy note made on the device with the browser's own sound engine: no audio file, nothing downloaded or sent.
let audio: AudioContext | null = null;

export const CLICK_SOUND_SELECTOR = 'button, [role="button"], summary, a.primary-button, a.secondary-button, a.accent-button';

export function playClick() {
  if (typeof window === 'undefined' || typeof window.AudioContext === 'undefined') return;
  try {
    audio ??= new window.AudioContext();
    if (audio.state === 'suspended') void audio.resume();
    const now = audio.currentTime;
    // A cozy note: a warm, rounded tone like a soft wooden chime, with a gentle fade instead of a sharp click.
    const volume = audio.createGain();
    const warmth = audio.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.setValueAtTime(1100, now);
    volume.gain.setValueAtTime(0.0001, now);
    volume.gain.exponentialRampToValueAtTime(0.06, now + 0.015);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    volume.connect(warmth).connect(audio.destination);
    // The note and a much quieter one an octave above it give the mellow, bell-like colour.
    for (const [pitch, level] of [[392, 1], [784, 0.22]] as const) {
      const tone = audio.createOscillator();
      const part = audio.createGain();
      tone.type = 'sine';
      tone.frequency.setValueAtTime(pitch, now);
      part.gain.setValueAtTime(level, now);
      tone.connect(part).connect(volume);
      tone.start(now);
      tone.stop(now + 0.28);
    }
  } catch {
    // Sound is a nicety; a browser that refuses it must never break a button.
  }
}

// One listener for the whole page, so every button sounds the same and new buttons need no wiring.
export function listenForButtonClicks() {
  function onClick(event: MouseEvent) {
    const target = event.target instanceof Element ? event.target.closest(CLICK_SOUND_SELECTOR) : null;
    if (!target || target.matches(':disabled, [aria-disabled="true"]')) return;
    playClick();
  }
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}
