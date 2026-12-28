# Engine - how videos are built (shared by TikTok and YouTube)

TikTok videos have their own newer engine in `studio/tiktok/`; how to use it is in `rules/TIKTOK.md`. The steps below are
for the older doodle engine (YouTube).

Technical only. What a video should look, sound and feel like is in the platform's own rule file.

## Setup
- Tools: see `RESTORE.txt` (the cloud environment "claude" is set to install them at session start).
- Details: `studio/HOW-IT-WORKS.md`, `studio/SOUND-RECIPE.txt`, `studio/NARRATION.md`.

## Files
- `studio/src/common/lib.js` = shared kit: character rig `person()`, `actor()`, camera, captions, head text, film look.
- `studio/src/<name>/base.js` = places + props; `short1.js` / `clipN.js` = the shots. Latest base with every place and
  prop so far: `studio/src/bracelet-shorts/base.js`.
- A folder name ending in `-shorts` makes `render.js` go vertical (1080x1920). Otherwise it is 1920x1080.
- Audio scripts in `studio/audio/`: latest are `bracelet_voices.py`, `bracelet_sfx.py`, `bracelet_music.py`.

## Steps
1. Copy the latest base.js, set the accent, check it changed: `grep -n "^const ACC" base.js`. New constants must not
   clash with old names in base.js.
2. Write the shots: `T` = cut times, one function per shot `(g, t, a, b)`, then `defineClip(0, T, [...])`.
3. Stills: `cd studio && NODE_PATH=$(npm root -g) node render.js <folder>/short1 --stills <dir> 2,5.5,9`, make a contact
   sheet and LOOK: whole heads in frame, nobody cut at the sides, no text over faces.
4. Voices, SFX, music (scripts above). Render: `node render.js <folder>/short1 out/parts/x.mp4`.
5. Mix with ffmpeg `amix=normalize=0` + `alimiter`; check with `ffmpeg -v error -i file.mp4 -f null -`.

## Voices
- ElevenLabsOfficial API (elevenlabsofficial.com, a third-party service, not elevenlabs.io), client
  `studio/audio/elevenlabsofficial.py`. The key is a network secret of the environment, never in chat, code or git;
  run scripts with `ELEVENLABSOFFICIAL_API_KEY=proxy-injected`. About 1 credit per character; `--dry-run` is free.
- Mouths move with `face.talk` (0..1); the voices script writes `talk.js`, loaded in short1.js through `window.WAIT`.

## Known pitfalls
- `caption()` and `headText()` reset the camera transform, so a translate before them has no effect.
- `captionP` (wraps long lines) and `headTextP` (bigger) are the vertical versions, in the latest base.js.
- Use python for text replacements in code, not sed.
- Accessories in `person()`: cap, glasses, longhair, scarf only.
