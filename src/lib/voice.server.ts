import { GatewayError, transcribeAudio } from "@lovable.dev/ai-gateway";

// Context only helps the service hear everyday words correctly; it adds nothing to the note.
const URDU_CONTEXT = "ایک والدین اپنے بچے کے بارے میں روزمرہ مشاہدہ بیان کر رہے ہیں: بیٹھنا، چلنا، بولنا، کھانا، نگلنا، دیکھنا، سننا، یاد رکھنا، کپڑے پہننا۔";

// The recording is passed straight to speech-to-text and never stored or logged here.
export async function transcribeRecording(audio: Blob, language: "roman" | "ur" | "en"): Promise<{ text: string; error: null } | { text: ""; error: "unavailable" }> {
  const extension = audio.type.includes("mp4") ? "mp4" : audio.type.includes("ogg") ? "ogg" : audio.type.includes("wav") ? "wav" : "webm";
  const file = new File([audio], `note.${extension}`, { type: audio.type || "audio/webm" });
  try {
    // Urdu and Roman Urdu speakers often mix in English words, so both languages are allowed there.
    const result = await transcribeAudio({ model: "openai/gpt-transcribe", file, ...(language === "en" ? { language: "en" } : { languages: ["ur", "en"], prompt: URDU_CONTEXT }) });
    const text = typeof result === "string" ? result : result.text;
    return { text: text.trim(), error: null };
  } catch (error) {
    if (error instanceof GatewayError) {
      console.error("Voice typing failed", error.code, error.httpStatus);
      return { text: "", error: "unavailable" };
    }
    throw error;
  }
}
