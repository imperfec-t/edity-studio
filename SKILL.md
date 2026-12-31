---
name: edity
description: Add any of 48 frosted-glass video effects or 3 caption styles to a vertical talking-head video (orbit, glass type, headline wall, phone mockup, cover story, checklist, destroy, search, prompt, terminal, steps, versus, stamp, comment box and more). Includes background (blinds), text-behind (marquee) and split-screen (divider) effects. Effects can sit behind the speaker on green-screen videos or with a cut-out. Use when the user types /edity, names one of the effects, or asks to add an effect, caption or motion graphic to a reel. By Edity Studio.
---

# Edity Studio Free: 48 frosted-glass video effects

Required Notice: Copyright (c) 2027 Edity Studio. PolyForm Noncommercial 1.0.0, free for personal use only.

The user is usually not technical. Keep replies short and friendly, do the work for them, and never ask them to run commands themselves. All paths below are relative to this skill's folder (the folder this SKILL.md is in). Use its absolute path in commands.

## 1. First run: check the tools (once)
- `ffmpeg -version`. If it's missing, install it: Mac `brew install ffmpeg`, Windows `winget install ffmpeg`.
- `python --version` (3.9+). If it's missing: Mac `brew install python@3.12`, Windows `winget install Python.Python.3.12`.
- `node --version` (18+). If it's missing: Mac `brew install node`, Windows `winget install OpenJS.NodeJS.LTS`.
- No pip packages are needed. GSAP downloads itself on the first build, and HyperFrames runs through `npx`.

## 2. Get the video and the effect
- **Video:** the user drags the file into the chat or gives a path. A vertical 9:16 video works best.
- **Green screen?** Look at one frame (`ffmpeg -ss 2 -i <video> -frames:v 1 frame.png`, then view it). If the background is green, set `"greenscreen": true` so effects can sit behind the speaker. If the user also has a transparent `.webm` cut-out of a normal video, set `"cutout": "<cut-out.webm>"` instead: the original video becomes the room behind the effects and the cut-out stays in front.
- **Effect:** from `/edity <name>` or from what they describe. Match their words to the table in `README.md`. Unsure? Show them the list.

## 3. Find the timing and the face
- If they say "on the word X" and Whisper is installed (`whisper` or `faster-whisper`), transcribe the video for word times. Otherwise ask for the second, in one short question.
- Short windows look best: 1.5 to 4 seconds per effect.
- **Face:** from the frame, estimate in px on a 1080×1920 frame the face centre (`x`, `y`), the top of the head (`top`) and the chin (`chin`).

## 4. Write the plan
Save `<video-name>_edity.json` next to their video:

```json
{
  "video": "my-video.mp4",
  "greenscreen": false,
  "face": {"x": 540, "y": 900, "top": 660, "chin": 1060},
  "pictures": [],
  "labels": false,
  "layouts": [[6.0, 10.0, "LOW"]],
  "effects": [
    {"fx": "orbit", "t": 0.1, "d": 1.6, "opts": {}},
    {"fx": "stamp", "t": 10.2, "d": 1.3, "opts": {"word": "FREE", "at": 10.3, "y": 1240}}
  ],
  "sounds": [[10.3, "impact-medium-soft", 0.3]]
}
```

- `t` is the effect's start time and `d` its length, in seconds. `at`-style options are the moments words are spoken.
- **Options for every effect:** copy them from `examples/demo-1-editorial-effects.json` (effects 1–27) and `examples/demo-2-ui-effects-and-captions.json` (28–45 and captions) and `examples/demo-3-background-text-split.json` (46 blinds, 47 marquee, 48 divider), then change the words and times. `examples/plan.example.json` is a 15-second starter.
- `layouts`: for UI panels at the top of the frame (search, prompt, terminal, steps, allow, files, pile, versus, follow), add `[start, end, "LOW"]` over the same time so the speaker moves into a card at the bottom. `"HIGH"` moves them to the top, for bottom panels such as `commenttype` and `commentend`, which already do this themselves.
- New effects: `blinds` and `marquee` sit behind the speaker, so they need `greenscreen` or `cutout`. On a light room give `marquee` `"ink": "dark"`. `divider` moves the speaker into one half by itself (no layout needed); `"side": "right"` puts the speaker on the right. `orbit` uses 12 cards by default (`"n"` 3–14).
- `pictures`: the user's screenshots, used by orbit, divider, couchwall, files, prints, polaroid, folder, envelope, factory, tiles and clapper.
- `sounds`: one soft sound per visible action, volume 0.2–0.35, names from the `sounds/` folder (without `.wav`). Add no music unless asked.

**Taste rules**
- Put keywords on screen only (names, numbers, strong nouns and verbs). Never filler words. Show each keyword once.
- Never cover the face. Leave quiet beats, and never stack two effects at the same moment.
- Use effects that act out the meaning: `destroy` when the speaker says something isn't needed, `countup` and `bignumber` for numbers, `steps` and `checklist` for lists, `search` and `prompt` for typing, `versus` for comparisons.
- Don't add any dark shadow or colour filter over the speaker.

## 5. Check, then render
1. Check frames (fast): `python scripts/build.py <plan.json> --out <folder> --stills 2.5,7.1`, using the middle of each effect. Look at the PNGs in `<folder>/stills/` yourself. Fix the words, timing, positions (`y`, `x`) or layouts if anything covers the face, runs off the edge or is unreadable.
2. Render: `python scripts/build.py <plan.json> --out <folder> --render`. The result is `<folder>/reel.mp4`, 1080×1920, with their voice kept and loudness levelled.
3. Tell them where the file is. Remind them in one line to watch it before posting: it drafts, they approve.

## If something goes wrong
- `unknown effect`: use a name from the README table.
- Text covers the face: move it (`y`), shorten the words, or add a `LOW` layout.
- Green still visible: the key is tuned for normal green screens; if needed, set `"greenscreen": false` and use effects that sit in front.

Licence: personal, non-commercial use only (PolyForm Noncommercial 1.0.0). Don't use these effects for client work or resale.
