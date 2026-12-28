# Start here - which rules to read

This project makes animated videos for TWO platforms. Their rules are kept in separate files so they never mix.
Only this short file loads by itself. Open the ONE file that fits the job:

| The owner asks for | Read | Do NOT read |
|---|---|---|
| TikTok (the ACTIVE work since Dec 2026) | `rules/TIKTOK.md` | `rules/YOUTUBE.md` |
| YouTube film or YouTube Short (paused) | `rules/YOUTUBE.md` | `rules/TIKTOK.md` |
| Building / rendering, either platform | also `rules/ENGINE.md` | |

- If he does not name a platform, it is TikTok.
- Never apply a rule from one platform to the other. If a YouTube rule looks useful for TikTok, ask him, and once he
  agrees write it into `rules/TIKTOK.md`.
- New decisions go into that platform's file only. Keep this file short: no video rules here.
- Never write an `@` import of the rule files here: that would load everything in every session.

## Working with the owner (both platforms)
- He writes in Roman Urdu or Urdu. Answer in short, clear Roman Urdu. On-screen text and spoken lines are English
  unless he says otherwise.
- Story or idea first, then a compact outline, then wait for his OK, then build. Never silently change his idea.
- He wants the finished thing, not tips ("tips na do, bnao").
- Learn other channels' patterns only. Never copy their stories, characters, lines, art or music.
- Title / description / hashtags go in the chat, never as a file.

## Git
- The repo `sheraz1212/claude` is PUBLIC. Commit code and rules only: never API keys, finished videos, reference
  videos he uploads, music wavs, thumbnails or node_modules.
- After building or changing rules: commit as `sheraz1212` with the session trailers, push to `main`, and copy this
  file to `/home/user/CLAUDE.md`.
