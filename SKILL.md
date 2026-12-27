---
name: content-video-with-character
description: "Make short/long content videos with a presenter character (mascot) explaining a topic: facts, game updates, product/update recaps for TikTok, Instagram Reels, YouTube Shorts, or YouTube landscape. Use when the user wants a character-presenter video, a mascot explaining content, or installs this skill and needs the setup choices (supporting skills, layout, content idea, voice-over, assets) walked through."
---

# Content Video With Character

A presenter character (the user's mascot/avatar, as transparent PNG poses) explains a topic over a moving background, with object popups, a side info rail, a conclusion chip, and word-by-word "Pop Kata" subtitles. Built and battle-tested on game-fact and game-update videos (Roblox/Minecraft facts, DDS and CDID update recaps).

## First-run setup: ask these choices IN ORDER

When this skill is first installed/used (or the user has no saved preferences), walk through the five choices below one at a time. Offer options, let the user pick by number, accept "custom / my own" at every step. Save the answers as the user's standing format; do not re-ask what is already saved.

### Choice 1 — Install the 5 supporting skill packs? (optional but recommended)

Ask whether to install these five open-source video skill repos, explain briefly what each unlocks, and install only with the user's yes. Verify what actually installed and report limits honestly (accounts/API keys/credits) before promising anything.

1. `adithya-s-k/manim_skill` — Manim math/concept animation (geometry, graphs, trilateration-style explainers). Needs Python; formula rendering (MathTex) needs LaTeX.
2. `iart-ai/explainer-video-skills` — explainer structure: script → storyboard → render, whiteboard, diagram animation.
3. `iart-ai/motion-skills` — motion-graphics craft: lower thirds, captions overlay, chart animation, seam/transition craft, oversized cursor.
4. `haidrrrry/claude-remotion-skill` — Remotion motion design: spring physics, staggered choreography, kinetic type, count-ups. This is the main render engine for this format.
5. `heygen-com/hyperframes` — HTML/CSS video rendering (charts/captions as web pages). Core local rendering is free; some media features need API keys.

If the user declines, continue with whatever render engine is available (Remotion preferred). Never sign the user up for hosted services or imply an account is connected.

### Choice 2 — Layout (show the 8 example images)

Show `assets/layouts/semua-layout-contact-sheet.png` (and individual images on request), then ask the user to pick:

1. **TikTok, presenter left** — 1080×1920 (9:16). `layout-1-tiktok-presenter-kiri.png`
2. **TikTok, presenter right** — 1080×1920. `layout-2-tiktok-presenter-kanan.png`
3. **Instagram Reels** — 1080×1920, keep key content clear of the right-side action buttons and bottom caption UI. `layout-3-reels-ig.png`
4. **Instagram portrait 4:5** — 1080×1350. `layout-4-ig-portrait-4x5.png`
5. **YouTube Shorts** — 1080×1920. `layout-5-yt-shorts.png`
6. **Shorts chart mode** — chart card widens across the object zone, presenter points up at it. `layout-6-yt-shorts-chart.png`
7. **YouTube landscape** — 1920×1080 (16:9), presenter bottom-right. `layout-7-youtube-landscape.png`
8. **YouTube landscape chart mode** — 1920×1080. `layout-8-youtube-landscape-chart.png`
9. **Custom layout** — user describes or sketches their own; build the zones to match and confirm with a mockup image before producing.

Default if undecided: layout 1 or 2 (alternate presenter side per segment). Design at 720×1280 and render at scale 1.5 for 1080×1920 TikTok/Reels/Shorts.

### Choice 3 — Content idea

Offer examples, or the user's own idea:

- **Game facts/theories** (e.g. Roblox facts, Minecraft facts, absurd theory framed as satire with real facts underneath)
- **Game update recap** (new items/vehicles, event, rewards, prices, redeem codes — e.g. DDS, CDID style)
- **Explainer** (how something works, chart/number story)
- **Product/update news** in the user's niche
- **User's own idea** — take their topic, angle, and any must-include points/CTA

Ask for: topic, target duration (default 45–75s vertical), language, and any ending CTA (link in bio, WhatsApp number in bio, shop link, comment question).

### Choice 4 — Voice-over

Offer three routes:

1. **Muse AI voice** — generate **10 voice variants** reading the same sample line (in the user's language), numbered, and let the user pick one. Lock the pick (voice id + speed) as the character voice. Prefer a distinctive, non-mainstream voice if the user asks for one "not commonly used".
2. **ElevenLabs** — connect the user's ElevenLabs account/API key through the secure credential flow (never ask for the key in chat). Note it may cost credits; confirm before generating long narration.
3. **User's own voice** — deliver a clean recording script (one line per segment, with timing/emphasis notes and pronunciation of names/numbers spelled out), then time captions to the returned audio. Ask for a quiet room, phone close to mouth, one file per line if possible.

Generate/record narration **per segment line**, never as one block, so caption timing and scene cuts stay exact. If TTS fails with capacity errors, wait and retry the same voice; do not silently switch voices.

### Choice 5 — Assets: upload own or sourced from the internet?

Explain what assets a video needs, then ask per category: user uploads, or agent sources from the free internet.

- **Character poses** — transparent PNG cutouts, ideally 6–9 poses: point-left, point-right, present (two hands), fact finger, thinking, shocked, thumbs-up, shrug, point-at-board. If generating poses, generate on a **pure green background (#00FF00) and chroma-key** (see Mistakes). If the user supplies a pack, use theirs.
- **Object photos/renders** — real photos or official-style renders of the subject (vehicles, items, characters, logos, avatars of named people). Real internet assets only; never hand-drawn CSS shapes or AI stand-ins for real subjects.
- **Background video** — continuous gameplay relevant to the topic (e.g. parkour for game facts) or a clip of the actual game for update recaps. Crop vertical, slight blur + darken so text stays readable. Warn about Content ID risk when using another creator's clip, and offer a safe fallback background.
- **Soundboard / meme SFX** — short reaction sounds placed at punchlines, kept quiet under narration (about 50–70% of a "normal" level; in Remotion volume ≈0.15–0.22).
- **Music bed** (optional) — low under narration, royalty-free.
- **Fonts/icons/logos** — bold display font for titles/captions; real icons where a brand/game is named.

Visually check every sourced asset on a contact sheet before use; replace wrong/ugly/low-res ones. Credit sources in the upload package.

### Final question — "Make it now?"

After the five choices, summarize the locked format in a few lines and ask: **"Buat sekarang?" / "Make it now?"** On yes, produce end-to-end and deliver the file in chat with an upload package (title, cover text, caption/description, hashtags, AI-content-label reminder). Upload/post only after the user approves that version.

## The locked format (production spec)

Canvas 720×1280 design space (scale 1.5 → 1080×1920). Zones:

- **Title zone** y45–215, centered, bold, high contrast.
- **Object zone** y250–735, shifted to the side **opposite** the presenter (presenter left → object right), max ~390px wide. The character must never cover the object.
- **Info rail**: the empty side space beside the object becomes a vertical stack of chips (year / number / price / status / small icon), appearing one by one in sync with narration.
- **Presenter** bottom corner y760–1078, ~320px wide, pose matched to the beat, pointing toward the object; alternate sides per segment. Gentle sway (bob + slight tilt) is the default idle animation — confirm with the user; some prefer completely still after slide-in. Zones (title/object/info/conclusion) animate only on enter/exit (~0.45s fade/slide/scale, rail chips stagger in) and stay still while idle.
- **Conclusion chip** bottom, opposite the presenter: the punchline number/claim.
- **Subtitle strip** y1100–1235, below the presenter: **Pop Kata** — each word in its own dark translucent box, active word enlarged + yellow, chunks of ~4 words, **maximum 2 lines**, never colliding with popups or platform UI.
- **Chart mode**: chart card spans the full object zone (y235–760) with animated bars + count-up; presenter bottom-corner in point-at-board pose; conclusion number opposite; subtitle strip unchanged.

Structure: instant hook in the first 3 seconds, fast narration, one visual beat per line, no channel intro, no greeting, no like-bait, close with punchline/loop/comment question + the user's CTA. Absurd claims about real people/games are framed as satire/joke theory with verified facts underneath; never invent numbers, prices, dates, or records. For update recaps, state clearly what is released vs leak/rumor, and whether prices are announced.

Pipeline: verify facts by web search first → write script → voice per line → source + contact-sheet-check assets → storyboard one beat per line → render stills inside every beat and inspect before full render → render → loudnorm audio to about −14 LUFS → deliver file + upload package.

Render notes (Remotion): use the `Video` component for background clips (OffthreadVideo can fail with compositor frame errors); background clip must cover the full duration or loop; use a headless-shell browser executable if the system Chromium fails; render H.264 CRF 21–23.

## Mistakes — DO NOT repeat these

Hard-won corrections. Treat each as a rule:

1. **Do NOT remove a white background from character art.** White clothing/eyes become transparent holes. Generate on pure green (#00FF00), chroma-key with despill, so whites stay solid.
2. **Do NOT use hand-drawn/CSS-shape or AI-generated stand-ins for real subjects** ("assetnya jelek"). Source real photos/renders/icons from the free internet. Drawn elements are scaffolding only (diagrams, bars, count-ups).
3. **Do NOT use full illustration as the main visual** — it feels lifeless. Mix real proof visuals + pop-in popups over a moving background.
4. **Do NOT let the presenter cover the object**, and do not leave the side space empty — object opposite presenter, side space = info rail. Check presenter side vs conclusion chip side per segment; a mismatch overlaps them.
5. **Do NOT ship without frame-checking every segment.** Cropped subjects, clipped price text, caption collisions, and boxed/floating characters have all shipped past a claimed check. Extract and inspect a frame from each beat; only claim a check you actually did.
6. **Do NOT make captions exceed 2 lines** or use big word chunks. Pop Kata, ~4-word chunks, active word yellow/enlarged.
7. **Do NOT blast the meme soundboard.** Keep SFX quiet under narration (~50–70% level). The voice is the star.
8. **Do NOT vibrate everything.** Idle zones stay still; animate enter/exit only. Character idle = gentle sway or still, per user preference — ask, don't assume; users change their mind, so apply the latest instruction.
9. **Do NOT invent facts**: prices, discounts, release dates, view counts, revenue/RPM, "gaps" in a niche, or free-reward gates. Verify first, especially the gate that can zero the value (paid pass, closed snapshot, unofficial install). Label leaks/rumors as leaks; say when prices are unannounced.
10. **Do NOT present reference photos as in-game screenshots.** Say what the photo actually is; credit sources in the upload package; warn about Content ID on third-party background clips.
11. **Do NOT use a mainstream default TTS voice** if the user asked for a distinctive one, and do not switch voices silently when TTS errors — retry the same voice.
12. **Do NOT post/upload before the user approves** that exact version, and do not build posting packaging that presumes approval. Recheck time-sensitive prices/discounts right before urging a post.
13. **Do NOT stack unanswered menus.** One choice at a time; silence/deferral is an answer — stop cleanly.
14. **Do NOT promise a tool/account works before verifying** (connection state, credits, API keys, mobile-only apps). State the limit and the workaround in the same breath.

## References

- `references/production-checklist.md` — step-by-step build + QA checklist.
- `assets/layouts/` — 8 layout example images + contact sheet.
- `templates/remotion-components.jsx` — reusable Caption/Title/PhotoCard/Rail/Conclusion/Presenter components matching this spec.
