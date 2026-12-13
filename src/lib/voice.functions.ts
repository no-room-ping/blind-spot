import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { VOICE_MAX_BYTES, VOICE_MIN_BYTES } from "./voice";
import { transcribeRecording } from "./voice.server";

const fields = z.object({ language: z.enum(["roman", "ur", "en"]), size: z.number().min(VOICE_MIN_BYTES).max(VOICE_MAX_BYTES), type: z.string().startsWith("audio/") });

export const transcribeVoiceNote = createServerFn({ method: "POST" })
  .inputValidator((data) => {
    if (!(data instanceof FormData)) throw new Error("Expected a recording");
    const audio = data.get("audio");
    if (!(audio instanceof Blob)) throw new Error("Expected a recording");
    const { language } = fields.parse({ language: data.get("language"), size: audio.size, type: audio.type });
    return { audio, language };
  })
  .handler(async ({ data }) => transcribeRecording(data.audio, data.language));
