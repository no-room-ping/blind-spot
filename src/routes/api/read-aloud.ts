import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { READ_ALOUD_MAX_CHARS, readAloudLanguages } from "@/lib/read-aloud";

const body = z.object({ language: z.enum(readAloudLanguages), text: z.string().trim().min(1).max(READ_ALOUD_MAX_CHARS) });

// Turns the handoff card's lines into audio for the card's own Read aloud button. Nothing is stored.
export const Route = createFileRoute("/api/read-aloud")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let input: z.infer<typeof body>;
        try { input = body.parse(await request.json()); } catch { return Response.json({ error: "invalid" }, { status: 400 }); }
        const { synthesizeCard } = await import("@/lib/read-aloud.server");
        const audio = await synthesizeCard(input.text, input.language);
        if (!audio) return Response.json({ error: "unavailable" }, { status: 503 });
        return new Response(audio.body, { headers: { "Content-Type": audio.contentType, "Cache-Control": "no-store" } });
      },
    },
  },
});
