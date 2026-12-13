<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Blind Spot architecture
- Keep typed caregiver observations in a root React context only; never persist or transmit them, to protect private notes.
- Voice typing is the one exception: the recording goes through a server function to speech-to-text and is never stored or logged; the owner chose no blocking warning step, so the privacy line beside the note must keep saying recordings leave the device.
- Keep translations, topic examples and deterministic keyword matching in client-safe TypeScript modules; AI is used only for speech-to-text and the read-aloud voice, never for matching or clinical inference.
- Use separate home, observation, prep and clinics routes within one shared safety/navigation shell so all screens retain language and observation state; shell menu links need `activeOptions={{exact: true}}` because `/` otherwise matches every page.
- Keep emergency call links in the shared urgent alert using client-safe contact data and tel links; never transmit notes or imply verified service coverage.
- Use one client-safe prep-summary formatter for clipboard, text download and the QR (compact mode) so all preserve exact observations and safety notices; WhatsApp links and QR codes must never contain a URL with notes.
- Generate the QR on the device from text only and refuse over-long notes rather than truncating, so the caregiver's words are never cut or sent online.
- Register the offline worker only in src/lib/pwa-register.ts (never in dev or previews) and cache only app files, so stale previews and stored notes are both avoided.
- Keep clinic entries in src/lib/clinics.ts, each with the source page it was copied from and one shared copied-on date shown on the page; never label them verified or pick one for the caregiver, because nobody has contacted the places.
- Store each clinic's matched Google Maps place ID and coordinates with its official source, and use only the public browser key for embedded maps, so campus links stay exact without browser Places calls or server credentials.
- Keep the look in the tokens at the end of src/styles.css (page width via `.wrap`, not Tailwind's `container`), so pages stay consistent and the theme changes in one place.
- Keep the privacy policy in its own `/privacy` route and link it from the shared footer so information handling is accessible on every page.
- Store app pictures as `.asset.json` pointers in src/assets and keep `/__l5e/assets-v1/` in the offline worker's cache rule, so pages keep their pictures offline.
- Keep follow-up questions, ambiguous-phrase detection and the out-of-scope rule as fixed lists in src/lib/blind-spot.ts, and store each answer as answered, unknown or skipped, so the card never contains a value the caregiver did not give.
- Remove ambiguous phrases from text before keyword matching, so a topic is never guessed from a phrase with several meanings.
- Put every background figure next to a link to the page it was read from, so no statistic appears unsourced.
- Keep the Blind Spot context object on `globalThis` so a live edit to the shell reuses it; a re-created context blanks every page with "provider missing".
- Show the shared UrgentStop panel in place of the remaining steps and the card whenever the note has urgent words and the shell's acknowledgement flag is unset, so no path reaches the card past the warning.
- Decide out-of-scope from the words in the note only, never from the chosen area, so picking an area cannot force a topic onto a short common illness.
- Offer spelling corrections and recognise condition names from fixed lists in src/lib/blind-spot.ts; change the note only when the caregiver accepts, and label a condition name as the caregiver's own words, so the app never names or confirms a condition itself.
- Keep family roles and the visit checklist as fixed lists in src/lib/visit-kit.ts and build the handoff card, doctor view and QR from src/lib/prep-summary.ts; the handoff read-aloud is the second owner-approved exception to on-device only: its lines go through `/api/read-aloud` (src/lib/read-aloud.server.ts) to text-to-speech on the caregiver's button press, are never stored or logged, the clip lives only in component memory or a file the caregiver saves, and the line beside the button must keep saying the words leave the device; the on-device voice stays as the nothing-sent choice.
- Build the doctor's question list only with `createDoctorQuestions` in src/lib/prep-summary.ts, so the card, text export, QR and doctor view always show the same questions.
- Keep the caregiver's after-visit notes in the root context like the observation, under the fixed `visitNotesLabel` with the pending-review badge, in the full text export only (never the QR or doctor view), and run no matching on them, so they stay private reminders and never read as a clinical record.
- Deal the home fact cards only via `useDealDeck` (class added after load), so they stay readable without scripts.
- Play the button sound only from src/lib/click-sound.ts with a device-made tone on mouse press (tap/keyboard on click), so it works offline and is never late.
