# Blocky 3D Story Video — Locked Rules

Always read `references/catalogue.md`, `references/story-format.md`, `references/script-rules.md`, and `references/extending.md` before writing scripts, `cast.json`, or `story.json`.

## Core Constraints
- **Avatar proportions (fixed):** Legs 1x2x1, torso 2x2x1, arms 1x2x1 at torso top corners, head rounded cylinder r=0.6 h=1.2, no neck. Total height 5.16–5.2 studs. Hard box edges, matte flat colors, no hands/elbows/knees.
- **Animation:** Poses snap in 2–4 frames and hold. Zero idle breathing, swaying, or bobbing.
- **Determinism:** Every frame must be a pure function of its frame number. No `Math.random`, `Date`, or `performance.now`. Use seeded `rng(seed)` / `hash01(n, seed)`.
- **Camera:** Slow creep-in on every hold (8–15% medium, max 5–8% close-up). Whip pans for fast reveals, shake only on impacts.
- **Framing & Safe Zones:** Captions centered at 71% height. Keep faces in upper 30–45% of frame. Default FOV 47 (40 for calm interiors).
- **Faces:** Swap expressions on key words; never hold one expression longer than ~1 second.
- **Scripts:** World story 370–435 words, ~188 wpm, deadpan kid voice, present-past-present tense, 11/12-part structure, callback joke coda.

## Auto-Render on Completion
Whenever you finish creating or updating a video clip, scene, or story file:
1. Run `git add -A`
2. Run `git commit -m "<short summary of what changed>"`
3. Run `git push`
Do not ask for permission first—always push automatically when finished so GitHub Actions starts the 4x parallel render immediately.
