// A short, soft tick made on the device with the browser's own sound engine: no audio file, nothing downloaded or sent.
let audio: AudioContext | null = null;

export const CLICK_SOUND_SELECTOR = 'button, [role="button"], summary, a.primary-button, a.secondary-button, a.accent-button';

export function playClick() {
  if (typeof window === 'undefined' || typeof window.AudioContext === 'undefined') return;
  try {
    audio ??= new window.AudioContext();
    if (audio.state === 'suspended') void audio.resume();
    const now = audio.currentTime;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.type = 'sine';
    tone.frequency.setValueAtTime(720, now);
    tone.frequency.exponentialRampToValueAtTime(420, now + 0.07);
    volume.gain.setValueAtTime(0.0001, now);
    volume.gain.exponentialRampToValueAtTime(0.09, now + 0.008);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    tone.connect(volume).connect(audio.destination);
    tone.start(now);
    tone.stop(now + 0.1);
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
