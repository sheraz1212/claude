# TikTok rules

STATUS (28 Dec 2026): format APPROVED. He watched the first 3 videos and called them great fun, narration good.
Do not fill gaps with YouTube rules; ask him.

## The channel (final, chosen by the owner)
- Name **Inner Static**, username `innerstatic.psychology`. "Inner Static" = the noise inside your head.
- Suggested bio: "Why you feel what you feel. / Psychology in 60 seconds". Three profile pictures were made for him
  (scribble head, static-lines head, signal head); his choice is not told yet.

## A new video, step by step
1. Pick a topic in the format below that is not under "Videos made" (he lets us choose, unless he names one).
2. Script: 160-175 words, 14 lines. Then voice, scenes, contact sheet (look at every scene), render, audio.
3. Check: 60-65 s, 1080x1920, no ffmpeg errors, text never covered, nobody cut at the edges, scenes in the right order.
4. Send the mp4 in the chat. Keep mp4s out of git. Say what was not checked by ear.
5. He reviews and says what to change. Write each new decision here, commit, push.


## Depth and age restriction (owner's decision, 29 Dec 2026)
- **Keep the full depth.** Childhood, trauma, fear, loss, fights, yelling parents: these give the video its life. Do not
  soften stories into tips.
- Why: TikTok put an under-18 restriction on `sorry` (yelling adult, "fawning"). He appealed and it was APPROVED: "available
  to all audiences". The reference channel's top videos also had trauma, depression, a grave and yelling parents.
- That approval covers one video, so another can still be flagged. Then: do not delete or re-upload, appeal in the app and
  say truthfully what it is (educational cartoon, simple figures, kind message).
- Still never: gore, showing or explaining self-harm or suicide methods. Hook, caption and hashtags stay free of the heaviest
  words (death, abuse, suicide); the reference videos did not use those words on screen either.

## Decided by the owner
- We now make videos for TikTok. Every video is LONGER than 1 minute.
- New niche: the same kind of animated video as ours, but a different format. He sends one channel's details and 20 of
  its videos to break down.
- We make videos in that format with our own stories, characters, lines and art. Never a copy.

## Reference breakdown (20 most popular videos of one channel, studied Dec 2026)
Channel: StillSignal, @psychology_facts_signal, 301.5K followers, 165 videos, Jul 2025 - Feb 2026, about one a day at a
fixed time, then stopped. Median 357K views, best 12.1M (figures supplied by the owner). Only its winners were
studied, so this shows what they share, not what made other videos fail.

- **Length:** 62-69.5 s, always over 60. Script about 150-190 words, one narrator, almost no silence (about 2.7 words/s).
- **Topics:** one everyday emotional habit the viewer has. 13 of 20 titles are "Why (do) some people ...". Recurring:
  crying, anger, silence, parents / childhood, attachment, numbness.
- **Hook:** the first sentence IS the title, spoken from second 0. No intro, no greeting.
- **Script shape:** 1) name the habit (0-6 s) 2) "it's not X, it's Y" removes the shame 3) what the brain / nervous
  system does 4) where it comes from (often childhood) 5) what it looks like in daily life 6) "it isn't weakness" and a
  soft, comforting last line. No "follow me" in the spoken text.
- **Picture:** pure black, ONE bright colour per video (changes from video to video). Flat pictogram people, thin
  black gaps between limbs, tiny faces. All action sits in the middle of the frame on one thin white floor line; name
  small under the line at the left. Top and bottom stay empty.
- **Two layers:** small bright figure(s) in front = the person; big dim figure or symbol behind (same colour, dark,
  fading out at the feet) = the feeling or cause (brain, broken heart, cage, mirror, eye, shouting parents).
- **Movement:** no hard cuts or camera moves. Scenes cross-fade, roughly every 4 s; front and back often change at
  different moments. Small loops inside a scene: arm pointing, shaking, tears, scribble over the head, rings.
- **Text:** 1-3 words at a time just above the picture, white, lower case, rounded sans, the spoken word in the video's
  colour. Rarely a big hand-lettered key term ("EMOTIONAL HYPERSENSITIVITY").
- **Sound (measured, not heard):** voice in front, continuous quiet bed roughly 12-15 dB under it. Most are -13 to
  -14 LUFS. The narrator there is a MAN
  (the owner says so); ours stays a woman, see Voice. Mood of the music and sound effects: not known.
- **Ending:** last comforting line, figures fade to black. The first frame is also nearly black, so it loops softly.

## Our TikTok format (owner's orders, Dec 2026)
- **Characters:** slim one-colour pictogram people like the reference look. NOT our old doodle (too fat, does not suit).
- **Size:** 9:16, 1080x1920. Keep the action between y 560 and 1400 and away from the right edge, where TikTok puts
  its buttons and caption.
- **Channel name on the video:** "Inner Static", small, under the floor line at the left (set in `kit.js`). He likes
  this place and size; keep it in every video.
- **Length:** minimum 60 s; 62-65 s is right. Stop when the idea is finished.
- **Never lazy.** Retention falls in the first 5-10 s: action and words from frame 0, a new picture about every 2-3 s,
  every line carries meaning, exact and punchy sentences, no filler. The last line must hit.
- **Look:** black, one bright colour per video, a different one each time; bright people in front, dim giant or symbol
  behind; 1-3 words at a time with the spoken word coloured; about 25 or more scenes per video.
- **Script:** first line = the hook question ("Why do some people ..."), first action in the first second, then habit ->
  not weakness -> brain -> where it comes from -> daily life -> a last line that hits. One real fact or term helps
  (fawning, a 1960s experiment, spotlight effect).
- **Sound:** woman's voice in front, own soft minor-key music about 13 dB under it, small effects on the action.
- Topics: everyday feelings people do not understand about themselves. He lets us choose; he reviews, then changes.
- Our own drawings, scripts, scenes and music. Check every psychology claim. Say "often / can / some people"; never
  diagnose the viewer or call a normal habit an illness for a stronger hook.

## How it is built (folder `studio/tiktok/`, separate from the YouTube engine)
- `scripts/<name>.txt` one line = one breath -> `voice.py <name>` (voice + time of every word in `data/<name>.js`).
- `kit.js` people, poses, faces, symbols, words; `videos/<name>.js` the scenes, tied to spoken phrases:
  `F(phrase, draw)` front, `B(phrase, draw)` dim back layer (`null` clears it), `TOP`, `X(phrase, sound, volume)`.
  A phrase is matched at its FIRST place in the script: use enough words to be unique.
- `sheet.sh <name> <dir>` = contact sheet of every scene: always look at it. `render.js <name> out.mp4`, then
  `audio.py <name> in.mp4 out.mp4` (music + effects + voice, about -14 LUFS).
- **Voice:** the woman's voice, Kokoro `af_heart` (the owner chose it over the male one, Dec 2026; keep it in every
  video; speed about 0.85-0.88 gave 62-63 s). Open source and free. Model files (kokoro-v1.0.onnx, voices-v1.0.bin) come from the GitHub
  release `model-files-v1.0` of thewh1teagle/kokoro-onnx into /root/kokoro as kokoro.onnx and voices.bin;
  `pip install kokoro-onnx pocketsphinx`. The ElevenLabsOfficial API answers only on its paid plans (it was Free then).
- Fonts in `studio/tiktok/fonts`: Outfit, Caveat Brush (SIL Open Font License).

## Videos made (he liked all three; name on them: Inner Static, about 62-63 s each)
- `sorry` (amber) why some people say sorry when you bump into them
- `laugh` (cyan) why some people laugh at the worst moment
- `night` (coral) why the brain replays embarrassing moments at bedtime

## Videos made
`sorry`, `laugh`, `night` (Dec 28), then `plate` (displaced anger, green), `push` (pushing love away, pink), `good` (scared when
life is good, violet), then Dec 31: `ex` (missing the one who hurt you, yellow), `rest` (guilt when resting, blue), `strong` (never
asks for help, orange), `cancel` (relief when plans are cancelled, lime). Do not repeat these topics.
- Check one frame per second of the finished video, not only the scene sheet: that is where empty scenes, things over the words
  and people under the floor show up.
- A background stays until the next `B(...)`: add `B('phrase', null)` where it has to go, and `B(0, null)` when scene 1 has none.
- A scene is drawn a little before its phrase starts (cross-fade), so `T-at(...)` can be negative: use `Math.max(0, ...)` for indexes.
- He also has a Facebook page named Inner Static (Dec 2026).
