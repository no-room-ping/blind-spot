import { describe, expect, it } from 'vitest';
import { appendDictation, voiceSizeProblem, VOICE_MAX_BYTES } from '@/lib/voice';
import { isOfflineAllowed } from '@/lib/pwa-register';

describe('Voice typing', () => {
  it('rejects empty or oversized recordings before anything is sent', () => {
    expect(voiceSizeProblem(500)).toBe('short');
    expect(voiceSizeProblem(VOICE_MAX_BYTES + 1)).toBe('long');
    expect(voiceSizeProblem(50_000)).toBeNull();
  });
  it('adds dictated words after the existing note without replacing it', () => {
    expect(appendDictation('My child sits with help.', ' He tires quickly. ')).toBe('My child sits with help. He tires quickly.');
    expect(appendDictation('', 'بیٹھنے میں مشکل')).toBe('بیٹھنے میں مشکل');
    expect(appendDictation('Kept as is', '   ')).toBe('Kept as is');
  });
});
describe('Offline support', () => {
  it('stays off in previews, embedded views, dev and when switched off', () => {
    expect(isOfflineAllowed('id-preview--19e67807-bdee-4c7d-9dcc-409811446e1b.lovable.app', '', false, true)).toBe(false);
    expect(isOfflineAllowed('preview-2--blind-spot.lovable.app', '', false, true)).toBe(false);
    expect(isOfflineAllowed('abc.lovableproject.com', '', false, true)).toBe(false);
    expect(isOfflineAllowed('blind-spot.lovable.app', '', true, true)).toBe(false);
    expect(isOfflineAllowed('blind-spot.lovable.app', '', false, false)).toBe(false);
    expect(isOfflineAllowed('blind-spot.lovable.app', '?sw=off', false, true)).toBe(false);
  });
  it('turns on for the published site and custom domains', () => {
    expect(isOfflineAllowed('blind-spot.lovable.app', '', false, true)).toBe(true);
    expect(isOfflineAllowed('preview-v2--shop.example.com', '', false, true)).toBe(true);
  });
});
import { readAloudText, READ_ALOUD_MAX_CHARS } from '@/lib/read-aloud';
describe('Read-aloud voice', () => {
  it('sends the card lines exactly as written and nothing else', () => {
    expect(readAloudText(['Observed by: Mother', '“My child cannot sit without support.”'])).toBe('Observed by: Mother\n“My child cannot sit without support.”');
  });
  it('refuses an empty or over-long card instead of cutting it', () => {
    expect(readAloudText([])).toBeNull();
    expect(readAloudText(['a'.repeat(READ_ALOUD_MAX_CHARS + 1)])).toBeNull();
    expect(readAloudText(['a'.repeat(READ_ALOUD_MAX_CHARS)])).not.toBeNull();
  });
});
