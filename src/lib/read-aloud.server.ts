import { GatewayError, generateSpeech, type GatewayBinary } from "@lovable.dev/ai-gateway";
import type { ReadAloudLanguage } from "./read-aloud";

// How the voice should sound. It is a speaking style only; the words come from the card unchanged.
const CALM = "calm, gentle, warm and unhurried, like a kind nurse reading to a family";
const STYLE: Record<ReadAloudLanguage, string> = {
  en: CALM,
  ur: `${CALM}; spoken in Urdu`,
  roman: `${CALM}; this is Urdu written in Roman letters, spoken as natural Urdu`,
};

// The card's words go straight to text-to-speech and are never stored or logged here.
export async function synthesizeCard(text: string, language: ReadAloudLanguage): Promise<GatewayBinary | null> {
  try {
    return await generateSpeech({
      model: "google/gemini-3.8-flash-tts",
      contents: [{ role: "user", parts: [{ text, speechMetadata: { style: STYLE[language] } }] }],
      generationConfig: { speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Sulafat" } } } },
    });
  } catch (error) {
    if (error instanceof GatewayError) {
      console.error("Read aloud failed", error.code, error.httpStatus);
      return null;
    }
    throw error;
  }
}
