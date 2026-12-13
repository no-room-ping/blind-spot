// Client-safe voice typing rules shared by the microphone button and the server check.
export const VOICE_MIN_BYTES = 1024; // smaller recordings are empty or instant takes
export const VOICE_MAX_BYTES = 4 * 1024 * 1024;
export const VOICE_MAX_SECONDS = 60;
export type VoiceSizeProblem = 'short' | 'long' | null;
export function voiceSizeProblem(bytes: number): VoiceSizeProblem {
  if (bytes < VOICE_MIN_BYTES) return 'short';
  if (bytes > VOICE_MAX_BYTES) return 'long';
  return null;
}
// Dictated words are added after what the caregiver already wrote; nothing is replaced.
export function appendDictation(note: string, dictated: string): string {
  const text = dictated.trim();
  if (!text) return note;
  return note.trim() ? `${note.trimEnd()} ${text}` : text;
}
