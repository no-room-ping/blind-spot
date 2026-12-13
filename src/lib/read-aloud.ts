// Client-safe rules for the read-aloud voice, shared by the card and the server check.
export const READ_ALOUD_MAX_CHARS = 2500;
export const readAloudLanguages = ['roman', 'ur', 'en'] as const;
export type ReadAloudLanguage = (typeof readAloudLanguages)[number];
// The voice reads the card's own lines and nothing else; over-long text is refused, never cut.
export function readAloudText(lines: readonly string[]): string | null {
  const text = lines.map(line => line.trim()).filter(Boolean).join('\n');
  return text && text.length <= READ_ALOUD_MAX_CHARS ? text : null;
}
