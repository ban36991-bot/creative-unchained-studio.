# Project memory

## Product intent & audience

- Chat app (Vite + React) with a TTS reading feature ("Voz e leitura") offering two audio sources: Google cloud voice (with quota limits, HTTP 429 fallback) and device voice.
- Audience appears to be Brazilian Portuguese users (pt-BR voice filtering, all UI copy in Portuguese).
- Users care about long reading sessions, including low-light usage (e.g., "quarto escuro"), so accessibility/comfort features are first-class.

## Brand personality & voice

- UI copy in friendly, plain Brazilian Portuguese (e.g., "Não foi possível retomar o áudio").
- Error toasts are conversational, not technical ("A voz do aparelho falhou nessa frase.").
- Technical internals (key rotation/cascade) are kept invisible to users; no technical panels exposed.

## Visual design & UX direction

- Base aesthetic: classic Y2K retro (themes include Y2K/Fotos categories); themes grouped as Retrô, Afetivos, Sombrios, Sazonais.
- Appearance system driven by `src/lib/appearance.ts` (`Appearance` type: theme, mode light/dark, comfortMode, comfortIntensity, midnightMode, automatic, font, bubbles, textSize) and CSS variables in `src/styles.css` via `data-*` attributes on the document (`data-mode`, `data-comfort`, `data-midnight`, `data-bubbles`).
- Modes: Original Lumen (neutral palette + translucent violet user bubble), Claro/Escuro, Conforto Ocular (warm candle-like amber tint, visible, intensity slider; background/text only), Madrugada / "Ultra-escuro" (true-black `#070709`-style background, translucent dark-gray bubbles, muted text `#d1d5db`, no glows) — works on top of any theme.
- Themes have personality via per-theme typography (Scrapbook = handwritten, Editorial = typographic, Terminal/Cyberpunk = monospace, Vaporwave = futuristic, classic serif themes), distinct bubble styles/glows, and per-theme background scenes (e.g., retro room, rainy café, gothic castle).
- Themed background wallpapers are applied at the app base level (not per-screen) so they show on the home page, characters page, and inside chats; chat surfaces are translucent to reveal them. Duplicate per-chat wallpaper layers were removed in favor of the app-level background.
- Dark mode renders background scenes as night versions; Madrugada and Conforto Ocular suppress wallpapers in favor of flat backgrounds (comfort/readability over decoration).
- CSS specificity: mode overrides (Madrugada, comfort) must out-rank theme blocks — theme rules previously won and suppressed Madrugada.
- Bubble styles: auto/original/rounded/pixel/minimal; pixel variant uses square corners, 2px borders, hard offset shadow, `image-rendering: pixelated`.
- Controls: quick palette button in chat header opens a drawer/popover (theme selector, light/dark, comfort, midnight, restore-original); full gallery + sliders in Settings; "Restaurar original" resets in one tap. All toggles reversible and persisted.
- Avoid: heavy full-screen yellow filters (kill contrast); per-screen wallpaper duplication.

## Decisions, constraints & rationale

- Device-voice pause/resume: never `synth.pause()` (Android bug freezes queue, `onend` never fires). Split text into sentences (`splitSentences` on `.!?…\n`), speak per-utterance, track `currentSentenceIndex`; pause = `synth.cancel()` + save index; resume = new utterance from saved sentence. Resume path re-derives its continuation explicitly (fixed out-of-scope-function bug).
- Device-voice robustness: wait for `voiceschanged` before speaking; only `cancel()` when queue non-empty; ignore false "canceled" errors; auto-retry on browser speech failures — fixes "A voz do aparelho não conseguiu reproduzir" on Chrome/Android.
- Sentence playback uses a "ticket" ref to guard against stale `onend`/`onerror` callbacks after stop/switch.
- Google voice: single `Audio` instance; pause/resume via `audio.pause()`/`audio.play()` on same element. On HTTP 429/quota failure, fall back to device voice from current position.
- Emotion: Google TTS reads the full message internally to infer scene emotion but speaks only the quoted portion.
- Voice picker uses tabs (Femininas/Masculinas/Favoritas) with timbre descriptions; favorites starred.
- Prefetch/queue pattern: next chunk generated while one plays; on prefetch failure the player retries generation immediately (rotating keys) before falling back to device voice.
- Madrugada as its own boolean key (`midnightMode`) that also forces dark mode; CSS token overrides under `[data-midnight="true"]` above theme blocks.
- Test suite: 125 tests, all passing; build verified after TTS, wallpaper, and theme/mode fixes.

## Open questions & assumptions

- Block-based playback promise handling may still deserve a cancellation guard if users switch controls mid-playback.
- Voices are assumed filtered to pt-BR (`isBrazilianVoice`); other locales untested.
- Whether automatic day/night rotation should also toggle midnightMode is undecided.
- Comfort filter intensity slider mapping may need user tuning feedback.
- Whether the immediate-retry on prefetch failure handles repeated quota exhaustion gracefully (rapid fallback loops) is untested in long sessions.
- Some themed background scenes may be too dark; awaiting user feedback on which themes need overlay intensity adjustments.