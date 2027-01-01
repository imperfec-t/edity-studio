# 48 Free Frosted-Glass Video Effects for Claude: Edity Studio Free

Free motion effects and caption styles for Instagram Reels, TikTok and YouTube Shorts, made inside Claude Code. Drop your video into Claude, type `/edity` and the name of an effect. That's the whole edit.

Every effect uses one premium look: dark smoked glass, white-to-grey glowing type, soft camera moves and calm sounds.

Made by [@touquir.builds](https://www.instagram.com/touquir.builds/) 🤍

> **Want the full studio?** These are the free versions from **Edity Studio**, my full AI video editor that plans and edits the whole reel for you: many more looks, effects, caption styles and sound design, with every element editable. **Coming soon.** Follow [@touquir.builds](https://www.instagram.com/touquir.builds/) to get it first.

![Effects 1 to 27](assets/effects-1-27.jpg)
![Effects 28 to 48 and the 3 caption styles](assets/effects-28-48-captions.jpg)

## What you need

- **Claude Code** (the desktop app or the terminal).
- **ffmpeg**, **Python 3.9+** and **Node.js 18+**. You don't have to install them yourself: the first time you use `/edity`, Claude checks for them and installs whatever is missing.
- A vertical (9:16) video of you talking. A green-screen video, or a normal video plus a cut-out of it, lets effects sit behind you.

No accounts, no API keys, nothing to pay for.

## Install (one line)

Open the Terminal app (or the terminal inside Claude Code) and paste:

```bash
git clone https://github.com/imperfec-t/edity-studio ~/.claude/skills/edity
```

On Windows (PowerShell), use `$HOME\.claude\skills\edity` instead of `~/.claude/skills/edity`.

Then restart Claude Code. That's it. Type `/edity` in a new chat to check it's there.

**Update later:** `git -C ~/.claude/skills/edity pull`
**Remove:** delete the `~/.claude/skills/edity` folder.

> Not sure how? Open Claude Code and paste: **"Install the skill from github.com/imperfec-t/edity-studio into ~/.claude/skills/edity"**. Claude will do it for you.

## Use it

1. Open Claude Code (the app or the terminal).
2. Drag your video into the chat.
3. Type the effect you want:

```
/edity orbit from 0 to 2 seconds
/edity destroy when I say "you don't need CapCut"
/edity steps for the four tools I list, then a stamp on "free"
/edity caption script "comment editor" at the end
```

The first time, Claude checks that it has `ffmpeg`, Python and Node.js, and installs whatever is missing.

Claude checks a few frames first, fixes anything that covers your face, then renders your reel next to your original. Your voice stays as it was, with soft sound effects added under it.

More examples, including the background, text-behind and split-screen effects:

```
/edity blinds behind me for the first 3 seconds
/edity marquee with "create edit post repeat" behind me
/edity divider showing my screenshot when I say "the result"
/edity countup to 4 when I say "four free tools"
```

You can stack effects in one go: *"Add orbit for the first 2 seconds, glass type on 'Google tool', then a checklist for the tools."*

## The 48 effects

| # | Type this | What happens |
|---|---|---|
| 1 | `orbit` | Portrait cards ride a wide tilted dotted ring round your head, turning with it and passing behind and in front of you |
| 2 | `headlines` | Glass headline cards fly in from every side behind you |
| 3 | `zoom` | Camera brackets, REC and a timecode while the shot steps in on your face |
| 4 | `glasstype` | Huge clear glass letters with a moving sheen, one word behind you, one in front |
| 5 | `zoomthrough` | Rush into light lines and come back out through a circle |
| 6 | `phone` | The shot shrinks into a tilted phone with floating hearts and app icons |
| 7 | `pullback` | The camera pulls back until you're one lit window in a night building |
| 8 | `cover` | You become a magazine cover with a glass headline |
| 9 | `folder` | A pointer taps a glass folder and pictures fan out |
| 10 | `files` | A file list highlights row by row with a live preview |
| 11 | `envelope` | A sealed envelope opens and cards fan out |
| 12 | `uiworld` | Editor panels float at different depths around you; switches flip |
| 13 | `factory` | Clips ride a conveyor and get checked under a light beam |
| 14 | `checklist` | A glass card ticks each item as you say it and counts up |
| 15 | `stickers3d` | Glossy 3D icon tiles pop in around you with a two-line headline |
| 16 | `doodle` | Hand-drawn arrows, sparks and a halo draw on and wobble |
| 17 | `chart` | Glass bars and a glowing line rise; an arrow carries the last jump |
| 18 | `couchwall` | A wall of covers flips in behind you and three lift out |
| 19 | `vertigo` | Glowing frames tunnel away behind you |
| 20 | `polaroid` | A camera flashes and prints slide out and develop |
| 21 | `papercut` | A torn sheet wipes to a paper stage and gives you a sticker outline |
| 22 | `tiles` | Small framed tiles land beside you with drawn accents |
| 23 | `greenscreen` | Wipes to a key screen, then to a moonlit landscape |
| 24 | `clapper` | A clapper claps shut and opens onto a clip |
| 25 | `framebreak` | You rise out of a picture frame on the floor |
| 26 | `commenttype` | A word types itself into a comment box and sends |
| 27 | `commentend` | An end card with your keyword, a light burst and "in your DM" |
| 28 | `decode` | A big word decodes out of shuffling letters |
| 29 | `destroy` | "You don't need X": the app tag shatters into glass pieces |
| 30 | `bignumber` | A huge number counts down and lands with a light ring |
| 31 | `search` | A glass search bar types and results slide in |
| 32 | `pill` | Your key words land as a pill and a pointer clicks it |
| 33 | `progress` | A glass progress bar fills to 100% and says Ready |
| 34 | `byline` | A name tag slides in beside you |
| 35 | `stamp` | A silver stamp slams onto a word and the camera kicks |
| 36 | `pile` | Folder cards drop in and pile up one by one |
| 37 | `prompt` | A prompt box types your line and sends it |
| 38 | `countup` | A big number counts up beside you with its label |
| 39 | `steps` | A ring fills as each step lands as a glass chip |
| 40 | `allow` | An "app wants to" card: switches flip on and Approve is clicked |
| 41 | `prints` | Photo prints drop and settle on a board |
| 42 | `terminal` | A glass terminal types a command and prints results line by line |
| 43 | `headline` | A search types itself, then the answer lands as a big headline |
| 44 | `versus` | Two cards face off; the loser drops and the winner glows |
| 45 | `follow` | A profile card's button flips from Send to Sent |
| 46 | `blinds` | **Background:** frosted glass slats swing shut behind you, a light sheen runs across, then they swing open |
| 47 | `marquee` | **Text behind you:** rows of huge words slide across behind you in opposite directions, solid and outline rows |
| 48 | `divider` | **Split screen:** a glowing glass bar draws down the middle, you slide into one half and a picture with a headline fills the other |

**3 caption styles** (keywords only, each on its own glass plate):

| Type this | Look |
|---|---|
| `caption bold` | Your keywords pop in one by one, bold and glowing |
| `caption duo` | A small lead line over one big keyword |
| `caption script` | A handwritten script lead over a bold keyword |

Effects that sit **behind you** (orbit, glasstype, headlines, couchwall, vertigo, papercut, greenscreen, framebreak, blinds, marquee) need you cut out from your background. Two ways:
- **Green-screen video:** Claude keys it for you.
- **Normal video + your own cut-out:** give Claude a transparent `.webm` cut-out of the same clip (any background-removal tool that exports video with alpha). Your real room stays as the background and the effects slot in between the room and you. That's how many of the previews above were made.

On a normal video without a cut-out they still play, but your own background hides the part behind you.

**Tips**
- Vertical phone videos with you in frame work best.
- Say the timing in plain words ("when I say 'free'"). Claude finds the exact second.
- Want your own pictures in `orbit`, `couchwall`, `files` or `prints`? Give Claude a folder of screenshots.
- Use real numbers for `countup`, `bignumber` and `chart`.

## Use it without Claude (optional)

Everything runs from one script, so you can also make a reel by hand:

1. Copy `examples/plan.example.json` next to your video and set `video`, the `face` position (in pixels on a 1080×1920 frame) and the effect times.
2. Check a few frames (fast, no video): `python scripts/build.py my_plan.json --out my-reel --stills 2.5,7`
3. Render: `python scripts/build.py my_plan.json --out my-reel --render`. Your reel is `my-reel/reel.mp4`.

The settings for every effect are in the example plans:

| File | What's in it |
|---|---|
| `examples/plan.example.json` | A 15-second starter with a few effects |
| `examples/demo-1-editorial-effects.json` | Effects 1–27 with all their settings |
| `examples/demo-2-ui-effects-and-captions.json` | Effects 28–45 and the 3 caption styles |
| `examples/demo-3-background-text-split.json` | Effects 46–48: blinds, marquee, divider |

Plan keys: `video` (your clip), `greenscreen` (true for a green-screen clip) or `cutout` (a transparent .webm of your clip), `face`, `pictures` (your screenshots), `layouts` (`[start, end, "LOW"]` moves you into a card while a panel shows), `effects` (`fx`, start `t`, length `d`, `opts`) and `sounds` (`[time, name, volume]`, names from the `sounds/` folder).

## Honest notes
- These are **free versions**. Edity Studio's full editor also plans the whole reel, picks effects for each line and tunes the sound.
- It drafts, you approve. Watch the result before you post.
- Effects follow the face position you give (or that Claude reads from a frame). They don't track a moving face.

## If something goes wrong
Just tell Claude what you see ("the word covers my face", "it's too fast"). It fixes the plan and renders again.

## Licence
**Free for personal use.** Not for client work, resale or sharing as your own. Edity Studio's code and designs are under the [PolyForm Noncommercial License 1.0.0](LICENSE). For commercial use, contact Edity Studio for a paid licence.

## Edity Studio: the full editor (coming soon)

**Edity Studio** is the full AI video editor behind these free effects. Give it your raw video and it plans the edit line by line, picks the effects, places the text around you and adds the sound, in many premium looks. It's launching soon.

New free effects, behind-the-scenes and the launch news on Instagram: [@touquir.builds](https://www.instagram.com/touquir.builds/)

## Credits
Fonts: Creato Display and Pinyon Script (SIL Open Font License). Sounds: 37 effects from [SFX Kit by Wyzowl](https://github.com/wyzowl/sfx-kit) (CC0). Animation: [GSAP](https://gsap.com), downloaded on first use. Rendering: [HyperFrames](https://www.npmjs.com/package/hyperframes), run through `npx`. Details: [THIRD_PARTY.md](THIRD_PARTY.md).

Required Notice: Copyright (c) 2027 Edity Studio
