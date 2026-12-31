"""Edity Studio Free: build a 1080x1920 reel from a plan.
Required Notice: Copyright (c) 2027 Edity Studio. PolyForm Noncommercial 1.0.0 (see LICENSE). Free for personal use only.

    python scripts/build.py examples/plan.example.json --out my-reel            # page only (open my-reel/index.html)
    python scripts/build.py examples/plan.example.json --out my-reel --stills 2,6.5   # check frames
    python scripts/build.py examples/plan.example.json --out my-reel --render   # page + MP4

Needs: Python 3.9+, ffmpeg, Node.js (npx runs HyperFrames). No pip packages.
"""
import argparse, json, re, shutil, subprocess, sys, urllib.request, wave
from pathlib import Path

ENGINE = Path(__file__).resolve().parent
ROOT = ENGINE.parent
HYPERFRAMES = "hyperframes@0.8.159"
GSAP_URL = "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"
POSES = {"LOW", "HIGH"}


def run(cmd, **kw):
    print(">", " ".join(str(c) for c in cmd)); subprocess.run([str(c) for c in cmd], check=True, **kw)


def probe_duration(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)], capture_output=True, text=True, check=True)
    return float(out.stdout.strip())


def gsap(dest):
    cache = ENGINE / "gsap.min.js"
    if not cache.is_file():
        print("downloading GSAP (once) from", GSAP_URL)
        with urllib.request.urlopen(GSAP_URL, timeout=60) as r: cache.write_bytes(r.read())
    shutil.copyfile(cache, dest)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("plan"); ap.add_argument("--out", required=True); ap.add_argument("--render", action="store_true")
    ap.add_argument("--stills", help="comma-separated seconds: save check frames to <out>/stills/ (fast, no video)")
    a = ap.parse_args()
    plan_path = Path(a.plan).resolve(); base = plan_path.parent
    plan = json.loads(plan_path.read_text(encoding="utf-8"))
    out = Path(a.out).resolve(); A = out / "assets"; (A / "fonts").mkdir(parents=True, exist_ok=True); (A / "sounds").mkdir(exist_ok=True)
    src = lambda p: (base / p).resolve()

    # speaker video: a transparent cut-out (.webm with alpha) lets effects sit behind the speaker;
    # "greenscreen": true keys a green-screen recording into one; a normal video still works (effects go on top)
    video = src(plan["video"])
    room = ""
    if plan.get("cutout"):
        # a normal video plus your own cut-out of it (.webm with alpha): the real room plays behind the effects, you stay in front
        subj = A / "subject.webm"; shutil.copyfile(src(plan["cutout"]), subj)
        shutil.copyfile(video, A / ("room" + video.suffix.lower()))
        room = f'<video id="room" src="assets/room{video.suffix.lower()}" data-start="0" data-media-start="0" data-duration="@T@" data-track-index="2" muted playsinline></video>'
    elif plan.get("greenscreen"):
        subj = A / "subject.webm"
        if not subj.is_file():
            print("keying the green screen (takes a few minutes, done once)")
            run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vf", "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,format=rgba,"
                 # green-difference key: any shade of green goes clear, dark hair and clothes stay; green spill is removed
                 "geq=r='r(X,Y)':g='min(g(X,Y),max(r(X,Y),b(X,Y))+8)':b='b(X,Y)':a='clip(255-(g(X,Y)-max(r(X,Y),b(X,Y))-14)*7,0,255)',format=yuva420p",
                 "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "6M", "-an", subj])
    else:
        subj = A / ("subject" + video.suffix.lower()); shutil.copyfile(video, subj)
    voice = A / "voice.wav"
    if plan.get("voice"): run(["ffmpeg", "-v", "error", "-y", "-i", src(plan["voice"]), "-ac", "2", "-ar", "48000", voice])
    elif not voice.is_file(): run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vn", "-ac", "2", "-ar", "48000", voice])
    T = float(plan.get("duration") or round(probe_duration(voice), 2))

    for f in (ROOT / "fonts").glob("*.*"): shutil.copyfile(f, A / "fonts" / f.name)
    gsap(A / "gsap.min.js")
    pics = []
    for i, p in enumerate(plan.get("pictures", [])):
        d = A / f"p{i + 1:02d}{src(p).suffix.lower()}"; shutil.copyfile(src(p), d); pics.append("assets/" + d.name)
    if not pics: print("note: no pictures given; Orbit, Couch Wall and other picture effects will show empty cards")

    known = {m.group(1) for m in re.finditer(r"^FX\.(\w+) = ", (ENGINE / "fx.js").read_text(encoding="utf-8"), re.M)}
    calls = []
    for lay in plan.get("layouts", []):
        t0, t1, pose = lay; assert pose in POSES, f"layout pose must be LOW or HIGH, got {pose}"
        calls.append(f"layout({float(t0)}, {float(t1)}, {pose});")
    for n, e in enumerate(plan["effects"], 1):
        assert e["fx"] in known, f"unknown effect {e['fx']!r}; see README for the list"
        if plan.get("labels") and e.get("label"):
            calls.append(f"label({json.dumps(e.get('number', n))}, {json.dumps(e['label'], ensure_ascii=False)}, {e['t']}, {e['d']});")
        calls.append(f"FX.{e['fx']}({e['t']}, {e['d']}, {json.dumps(e.get('opts', {}), ensure_ascii=False)});")

    aud = []
    for i, (t, sid, vol) in enumerate(plan.get("sounds", [])):
        w = ROOT / "sounds" / f"{sid}.wav"; assert w.is_file(), f"unknown sound {sid!r}; see the sounds folder"
        shutil.copyfile(w, A / "sounds" / w.name)
        with wave.open(str(w)) as wf: dur = min(wf.getnframes() / wf.getframerate(), T - t)
        aud.append(f'<audio id="s{i}" src="assets/sounds/{w.name}" data-start="{t:.3f}" data-duration="{dur:.3f}" data-track-index="{40 + i % 14}" data-volume="{vol}"></audio>')

    css = (ENGINE / "fx.css").read_text(encoding="utf-8"); js = (ENGINE / "fx.js").read_text(encoding="utf-8")
    page = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Edity Studio Free</title><script src="assets/gsap.min.js"></script><style>{css}</style></head><body>
<div id="root" data-composition-id="edity" data-start="0" data-duration="{T}" data-width="1080" data-height="1920">
<div id="stage"><div class="stagebg"></div></div>
<div id="iris"><div id="cam">
  <div id="bg">{room.replace("@T@", str(T)) if room else '<div class="halo"></div>'}</div>
  <div id="behind"></div>
  <div id="subjclip"><div id="subjw"><video id="subj" src="assets/{subj.name}" data-start="0" data-media-start="0" data-duration="{T}" data-track-index="1" muted playsinline></video></div></div>
  <div id="front"></div>
</div></div>
<div id="over"></div><div id="labels"></div>
<audio id="vo" src="assets/voice.wav" data-start="0" data-duration="{T}" data-track-index="30" data-volume="1"></audio>
{"".join(aud)}
</div>
<script>window.MEDIA={json.dumps(pics)}; window.FACE={json.dumps(plan.get("face", {}))};</script>
<script>{js}
{'' if room else f'background({T});'}
{chr(10).join(calls)}
tl.set({{}}, {{}}, {T});
window.__timelines = window.__timelines || {{}}; window.__timelines["edity"] = tl;</script></body></html>'''
    (out / "index.html").write_text(page, encoding="utf-8"); (out / "hyperframes.json").write_text("{}")
    print("page:", out / "index.html", f"({len(plan['effects'])} effects, {len(aud)} sounds, {T}s)")
    if a.stills:
        npx = shutil.which("npx") or sys.exit("Node.js is needed (npx not found)")
        run([npx, "-y", HYPERFRAMES, "snapshot", "--at", a.stills, "--no-end", "--describe", "false", "-o", "stills", "."], cwd=out)
        print("stills:", out / "stills")
    if a.render:
        npx = shutil.which("npx") or sys.exit("Node.js is needed to render (npx not found)")
        (out / "build").mkdir(exist_ok=True)
        run([npx, "-y", HYPERFRAMES, "render", "-q", "delivery", "-o", "build/reel.mp4"], cwd=out)
        final = out / "reel.mp4"
        run(["ffmpeg", "-v", "error", "-y", "-i", out / "build/reel.mp4", "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "192k", final])
        print("video:", final)


if __name__ == "__main__":
    main()
