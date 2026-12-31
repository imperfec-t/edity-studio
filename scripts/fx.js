// Edity Studio Free: Frosted look. 48 effects + 3 caption styles.
// Required Notice: Copyright (c) 2027 Edity Studio. Licensed under PolyForm Noncommercial 1.0.0 (see LICENSE). Free for personal use only.
// Each FX.name(t, d, opts) builds its own layer and adds its motion to one paused GSAP timeline.
// Layers: #stage > #iris > #cam [#bg, #behind, #subjclip > #subjw, #front] > #over > #labels
const tl = gsap.timeline({paused: true});
const FACE = Object.assign({x: 540, y: 900, top: 660, chin: 1060}, window.FACE || {});  // face centre, head top and chin in px (1080x1920)
const M = window.MEDIA || [];
const $ = s => typeof s === "string" ? document.querySelector(s) : s;
const NS = "http://www.w3.org/2000/svg";
const GLOW = "drop-shadow(0 0 18px rgba(255,255,255,.22))";
function el(p, cls, html, css) {
  const e = document.createElement("div"); if (cls) e.className = cls; if (html) e.innerHTML = html;
  if (css) { if (("left" in css || "top" in css || "right" in css) && !css.position) e.style.position = "absolute"; Object.assign(e.style, css); }
  $(p).appendChild(e); return e;
}
const ft = (t, a, b, at, d, ease) => tl.fromTo(t, a, Object.assign({duration: d, ease: ease || "expo.out", immediateRender: true}, b), at);
const ft0 = (t, a, b, at, d, ease) => tl.fromTo(t, a, Object.assign({duration: d, ease: ease || "expo.out", immediateRender: false}, b), at);
const to = (t, b, at, d, ease) => tl.to(t, Object.assign({duration: d, ease: ease || "power2.inOut"}, b), at);
function win(g, t, d, fi = .2, fo = .25) {
  gsap.set(g, {autoAlpha: 0});
  tl.fromTo(g, {autoAlpha: 0}, {autoAlpha: 1, duration: fi, ease: "power1.out", immediateRender: false}, t);
  tl.to(g, {autoAlpha: 0, duration: fo, ease: "power1.in"}, t + d - fo);
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const img = i => `<img src="${M[((i % M.length) + M.length) % M.length]}">`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
function svg(p, w = 1080, h = 1920) { const s = document.createElementNS(NS, "svg"); s.setAttribute("width", w); s.setAttribute("height", h); s.setAttribute("class", "full"); s.style.position = "absolute"; s.style.left = 0; s.style.top = 0; $(p).appendChild(s); return s; }
function sv(parent, tag, attrs) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; }
function draw(path, at, d, ease) { const L = path.getTotalLength(); gsap.set(path, {strokeDasharray: L, strokeDashoffset: L}); ft(path, {strokeDashoffset: L}, {strokeDashoffset: 0}, at, d, ease || "power2.out"); }
function swap(nodes, times) { nodes.forEach((n, i) => { gsap.set(n, {autoAlpha: i ? 0 : 1}); if (i) { tl.set(nodes[i - 1], {autoAlpha: 0}, times[i]); tl.set(n, {autoAlpha: 1}, times[i]); } }); }

// ---------- icons (SVG, gradient filled, with detail) ----------
let gid = 0;
const DEFS = () => { gid++; return [`<defs><linearGradient id="ig${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#d9dce1"/><stop offset="1" stop-color="#8f959e"/></linearGradient>
<linearGradient id="id${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4f57"/><stop offset="1" stop-color="#121417"/></linearGradient></defs>`, `url(#ig${gid})`, `url(#id${gid})`]; };
const ICON = {
  get cursor() { const [d, L] = DEFS(); return `<svg class="cursor" viewBox="0 0 70 84">${d}<path d="M6 4 L6 66 L22 52 L33 78 L45 73 L34 48 L56 48 Z" fill="${L}" stroke="#15171a" stroke-width="4" stroke-linejoin="round"/></svg>`; },
  heart: c => { const [d, L] = DEFS(); return `<svg viewBox="0 0 70 64" style="width:100%">${d}<path d="M35 60 C8 40 6 12 22 8 C30 6 35 14 35 18 C35 14 40 6 48 8 C64 12 62 40 35 60Z" fill="${L}" stroke="${c || "#fff"}" stroke-width="2.5"/></svg>`; },
  get comment() { const [d, L] = DEFS(); return `<svg viewBox="0 0 70 70" style="width:100%">${d}<path d="M10 14 Q10 8 16 8 H54 Q60 8 60 14 V42 Q60 48 54 48 H30 L18 60 V48 H16 Q10 48 10 42Z" fill="${L}"/><circle cx="25" cy="28" r="3.5" fill="#15171a"/><circle cx="35" cy="28" r="3.5" fill="#15171a"/><circle cx="45" cy="28" r="3.5" fill="#15171a"/></svg>`; },
  get share() { const [d, L] = DEFS(); return `<svg viewBox="0 0 70 70" style="width:100%">${d}<path d="M8 34 L62 10 L44 62 L34 40 Z" fill="${L}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M34 40 L62 10" stroke="#15171a" stroke-width="3"/></svg>`; },
  get save() { const [d, L] = DEFS(); return `<svg viewBox="0 0 70 70" style="width:100%">${d}<path d="M18 8 H52 Q56 8 56 12 V62 L35 48 L14 62 V12 Q14 8 18 8Z" fill="${L}"/></svg>`; },
  get term() { const [d, , D] = DEFS(); return `<svg viewBox="0 0 120 120" style="width:120px">${d}<rect x="10" y="18" width="100" height="84" rx="16" fill="${D}"/><circle cx="26" cy="32" r="4.5" fill="#fff" opacity=".8"/><circle cx="40" cy="32" r="4.5" fill="#fff" opacity=".55"/><circle cx="54" cy="32" r="4.5" fill="#fff" opacity=".35"/><path d="M28 58 L44 70 L28 82" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M54 84 H86" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>`; },
  get ask() { const [d, , D] = DEFS(); return `<svg viewBox="0 0 120 120" style="width:120px">${d}<path d="M14 22 Q14 12 24 12 H96 Q106 12 106 22 V74 Q106 84 96 84 H54 L32 104 V84 H24 Q14 84 14 74Z" fill="${D}"/><path d="M48 38 Q48 26 60 26 Q72 26 72 37 Q72 45 62 49 V56" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="62" cy="68" r="5" fill="#fff"/></svg>`; },
  get ok() { const [d, , D] = DEFS(); return `<svg viewBox="0 0 120 120" style="width:120px">${d}<path d="M60 10 L100 24 V56 Q100 88 60 108 Q20 88 20 56 V24Z" fill="${D}"/><path d="M40 58 L54 72 L82 42" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>`; },
  get search() { const [d, L] = DEFS(); return `<svg viewBox="0 0 60 60" style="width:44px;flex:none">${d}<circle cx="25" cy="25" r="15" fill="none" stroke="${L}" stroke-width="6"/><path d="M36 36 L52 52" stroke="${L}" stroke-width="7" stroke-linecap="round"/></svg>`; },
  send: `<svg viewBox="0 0 60 60" style="width:34px"><path d="M30 48 V14 M16 27 L30 13 L44 27" fill="none" stroke="#15171a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  check: c => `<svg viewBox="0 0 58 58" style="position:absolute;left:0;top:0;width:100%;height:100%"><path class="ck" d="M14 30 L25 41 L45 18" fill="none" stroke="${c || "#ffffff"}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  get folder() { const [d, L] = DEFS(); return `<svg viewBox="0 0 60 50" style="width:44px;flex:none">${d}<path d="M4 10 Q4 5 9 5 H22 L27 11 H51 Q56 11 56 16 V41 Q56 46 51 46 H9 Q4 46 4 41Z" fill="${L}" stroke="#5d636b" stroke-width="1.5"/><path d="M4 19 H56" stroke="#8f959e" stroke-width="2"/></svg>`; },
};

// ---------- text motion: words or letters blur in, blur out ----------
function split(e, chars) {
  if (e._sp) return e._sp;
  const cls = e.classList.contains("gd") ? "gd" : e.classList.contains("gg") ? "gg" : e.classList.contains("gw") ? "gw" : "";
  if (cls) e.classList.remove(cls);
  const t = e.textContent, parts = chars ? t.split("") : t.split(/(\s+)/);
  e.innerHTML = parts.map(p => /^\s+$/.test(p) ? (chars ? `<span class="w ${cls}">&nbsp;</span>` : " ") : `<span class="w ${cls}">${esc(p)}</span>`).join("");
  e._sp = [...e.querySelectorAll("span")]; e._glow = !!cls && cls !== "gd"; return e._sp;
}
function textIn(e, at, o = {}) {
  const sp = split(e, o.chars), g = e._glow ? " " + GLOW : "";
  ft(sp, {y: o.y == null ? 46 : o.y, autoAlpha: 0, filter: `blur(${o.blur || 12}px)` + g, scale: o.scale || 1},
    {y: 0, autoAlpha: 1, filter: "blur(0px)" + g, scale: 1, stagger: o.st == null ? .06 : o.st}, at, o.d || .7, o.ease || "expo.out");
  return sp;
}
function textOut(e, at, o = {}) {
  const sp = split(e, o.chars), g = e._glow ? " " + GLOW : "";
  to(sp, {y: -34, autoAlpha: 0, filter: "blur(10px)" + g, stagger: o.st == null ? .03 : o.st}, at, .35, "power2.in");
}
const outs = (els, at, o = {}) => to(els, {y: o.y == null ? -40 : o.y, autoAlpha: 0, scale: o.scale || .94, stagger: o.st == null ? .04 : o.st}, at, o.d || .38, "power2.in");
function txt(p, cls, s, css) { return el(p, cls, esc(s), css); }

// ---------- camera, layouts, label ----------
gsap.set("#cam", {transformOrigin: "50% 50%", clipPath: "inset(0px 0px 0px 0px round 0px)"});
gsap.set("#iris", {clipPath: "circle(2400px at 561px 900px)"});
const HOME = {x: 0, y: 0, scale: 1, rotation: 0, clipPath: "inset(0px 0px 0px 0px round 0px)"};
const cam = (at, d, v, ease) => to("#cam", v, at, d, ease || "expo.inOut");
const zoomAt = (s, px = FACE.x, py = FACE.y) => ({scale: s, x: (1 - s) * (px - 540), y: (1 - s) * (py - 960)});
const LOW = {scale: .82, x: 0, y: 377, rotation: 0, clipPath: "inset(560px 25px 420px 25px round 60px)"};
const HIGH = {scale: .7, x: 0, y: -432, rotation: 0, clipPath: "inset(420px 25px 420px 25px round 60px)"};
const LAYS = [];
function layout(t0, t1, pose = LOW) { LAYS.push([t0, t1]); cam(t0, .65, pose); cam(t1 - .55, .55, HOME); }
// a punch-in on the beat, then a slow drift back: every plain effect gets camera life
function beat(t, d, s = 1.07, px, py) { if (LAYS.some(([a, b]) => t < b && t + d > a)) return; cam(t, .45, zoomAt(s, px, py), "expo.out"); cam(t + .45, Math.max(.3, d - .45), zoomAt(1, px, py), "sine.inOut"); }
function label(n, name, t, d) {
  const g = el("#labels", "lab glass", `<span class="num">${typeof n === "number" ? String(n).padStart(2, "0") : n}</span><span class="nm">${name}</span>`);
  gsap.set(g, {xPercent: -50}); win(g, t, d, .25, .3); ft(g, {y: -24, scale: .92}, {y: 0, scale: 1}, t, .55);
}
function title(p, small, big, y, at, out, o = {}) {
  const g = el(p, "", "", {left: 0, top: y + "px", width: "1080px", textAlign: "center"});
  const a = small ? txt(g, "med gg", small, {fontSize: (o.ss || 42) + "px", display: "block"}) : null;
  const b = txt(g, "gg tight", big, {fontSize: (o.bs || 116) + "px", display: "block"});
  if (a) { textIn(a, at); if (out) textOut(a, out); }
  textIn(b, at + (a ? .15 : 0), {chars: big.length < 14, st: .035}); if (out) textOut(b, out, {chars: big.length < 14, st: .015});
  return g;
}
function tag(p, s, x, y, at, out, cls = "pill glass") {
  const e = el(p, cls, "", {left: x === "c" ? "50%" : x + "px", top: y + "px"}); const w = txt(e, cls.includes("chip") ? "gd" : "gg", s);
  if (x === "c") gsap.set(e, {xPercent: -50});
  ft(e, {y: 30, autoAlpha: 0, scale: .85}, {y: 0, autoAlpha: 1, scale: 1}, at, .55, "back.out(1.8)"); textIn(w, at + .08, {st: .05, y: 20});
  if (out) outs(e, out); return e;
}
const FX = {};

// 1 Orbit: portrait cards ride a wide tilted dotted ring round the head; each card turns along the ring and leans back with it,
// the rear ones pass behind you and dim, the front ones swing past in front (same motion as the full studio's orbit)
FX.orbit = (t, d, o = {}) => {
  const gb = el("#behind", "fx"), gf = el("#front", "fx"); win(gb, t, d, .01, .28); win(gf, t, d, .01, .28);
  const n = Math.max(3, Math.min(14, o.n || 12)), P = .115, TILT = -5 * Math.PI / 180;
  const cw = Math.min(204, 215 - 3 * (n - 3)) + 6, ch = Math.round((cw - 6) * 1.32);
  // card size follows the head size; the ring sits so the front cards only cross the hair, never the eyes (front edge at the hairline)
  const face = FACE.chin - FACE.top, size = Math.min(.9, Math.max(.78, face / 480)), brow = FACE.top + face * .12;
  const RY = 149 * size, floor = o.cy || Math.round(Math.max((149 + 20 + .72 * ch) * size, brow - RY / (1 - P) - 28 * size));
  const cx = Math.round(Math.min(570, Math.max(510, FACE.x))), RX = Math.min(cx, 1080 - cx) - Math.round(22 + cw * size * .18);
  const pitch = -Math.asin(Math.min(.65, Math.max(0, RY / RX))), st = {ph: 0, open: 0};
  // dotted rail: the same projection as the cards, rear half behind you, front half in front
  const pt = (an, k) => { const z = Math.cos(an), q = k / (1 - P * z), x = RX * Math.sin(an) * q; return [cx + x, floor + RY * z * q + Math.tan(TILT) * x]; };
  const rail = (g, back) => { const s = svg(g); const pts = []; for (let i = 0; i <= 48; i++) { const an = (back ? Math.PI / 2 : -Math.PI / 2) + i / 48 * Math.PI; pts.push(pt(an, 1)); }
    sv(s, "path", {d: "M" + pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" L"), class: "rail"}); gsap.set(s, {transformOrigin: `${cx}px ${floor}px`}); return s; };
  const rb = rail(gb, true), rf = rail(gf, false);
  const mk = g => { const e = el(g, "ocard", img(0), {width: cw * size + "px", height: ch * size + "px"}); el(e, "ofade"); el(e, "orim"); return e; };
  const back = [], front = [], dep = [];
  for (let i = 0; i < n; i++) { back.push(mk(gb)); front.push(mk(gf)); [back[i], front[i]].forEach(e => e.firstChild.src = M[(((i + (o.from || 0)) % M.length) + M.length) % M.length] || ""); dep.push({v: 0}); }
  const place = () => {
    gsap.set([rb, rf], {scale: st.open});
    for (let i = 0; i < n; i++) {
      const an = st.ph + (i / n + 10 / 360) * Math.PI * 2, z = Math.cos(an), sd = Math.sin(an), k = dep[i].v;
      const q = st.open * k / (1 - P * z), ox = RX * sd * q, oy = RY * z * q + Math.tan(TILT) * ox;
      const tg = z - P, yaw = Math.atan2(sd, tg), sc = k * .83 / (1 - .17 * z), fr = (1 + z) / 2;
      const tr = `translate(${cx}px,${floor}px) translate(-50%,-100%) translate(${ox}px,${oy - 8 * size * k}px) rotate(${TILT}rad) perspective(1050px) rotateX(${pitch}rad) rotateY(${yaw}rad) scale(${sc})`;
      [back[i], front[i]].forEach(e => { e.style.transform = tr; e.firstChild.style.transform = `scaleX(${tg < 0 ? -1 : 1})`; e.children[1].style.opacity = .5 * (1 - fr); e.children[2].style.opacity = .31 + .69 * fr; });
      const op = Math.min(1, k * 2.2);
      back[i].style.opacity = z < 0 ? op : 0; front[i].style.opacity = z >= 0 ? op : 0;
      back[i].style.zIndex = front[i].style.zIndex = Math.round(500 + z * 400);
    }
  };
  const ent = Math.min(.27, d * .3), ramp = Math.min(.26, d * .18), cruise = d - 2 * ramp, rate = 74 * Math.PI / 180;
  ft(st, {open: 0}, {open: 1, onUpdate: place}, t, ent, "power2.out");
  dep.forEach((p, i) => { const z = Math.cos((i / n + 10 / 360) * Math.PI * 2); ft(p, {v: 0}, {v: 1, onUpdate: place}, t + (z > .06 ? .2 + .1 * i / n : .12 * i / n), Math.min(.28, d * .5), "power2.out"); });
  ft0(st, {ph: 0}, {ph: rate * ramp / 2, onUpdate: place}, t, ramp, "power2.in");
  ft0(st, {ph: rate * ramp / 2}, {ph: rate * ramp / 2 + rate * cruise, onUpdate: place}, t + ramp, cruise, "none");
  ft0(st, {ph: rate * ramp / 2 + rate * cruise}, {ph: rate * ramp + rate * cruise, onUpdate: place}, t + d - ramp, ramp, "power2.out");
  place();
  beat(t, d, 1.04);
};

// 2 Headline Wall: editorial headline cards tile in from every side behind the speaker
FX.headlines = (t, d, o) => {
  const g = el("#behind", "fx"); win(g, t, d, .2, .3); el(g, "stagebg");
  o.cards.forEach(c => {
    const e = el(g, "hcard glass", "", {left: c.x + "px", top: c.y + "px", width: c.w + "px"});
    const k = txt(e, "kick", c.k, {display: "block", marginBottom: "10px"}), h = txt(e, "hl gg", c.h, {display: "block"}); h.style.setProperty("--fs", c.fs + "px");
    gsap.set(e, {rotation: c.r});
    const D = {l: [-1000, 0], r: [1000, 0], t: [0, -900], b: [0, 900]}[c.from];
    ft(e, {x: D[0], y: D[1], rotation: c.r * 4}, {x: 0, y: 0, rotation: c.r}, c.at, .75, "expo.out");
    textIn(h, c.at + .2, {chars: true, st: .025, y: 30});
    to(e, {y: "-=28"}, c.at + .75, Math.max(.2, t + d - c.at - 1.15), "none");
    to(e, {x: D[0] * .9, y: D[1] * .9 - 28, rotation: c.r * 3}, t + d - .4, .4, "power3.in");
  });
  beat(t, d, 1.04);
};

// 3 Digital Zoom: the crop steps in on the face under camera brackets and a live magnification read-out
FX.zoom = (t, d, o = {}) => {
  const g = el("#over", "fx"); win(g, t, d, .12, .2);
  const L = (x, y, r) => el(g, "", "", {left: x + "px", top: y + "px", width: "96px", height: "96px", border: "0 solid rgba(255,255,255,.92)",
    [`border${r[0]}Width`]: "6px", [`border${r[1]}Width`]: "6px", borderRadius: "8px", filter: "drop-shadow(0 0 10px rgba(255,255,255,.35))"});
  const br = [L(70, 190, ["Top", "Left"]), L(914, 190, ["Top", "Right"]), L(70, 1640, ["Bottom", "Left"]), L(914, 1640, ["Bottom", "Right"])];
  br.forEach((b, i) => ft(b, {x: i % 2 ? 60 : -60, y: i < 2 ? -60 : 60, autoAlpha: 0}, {x: 0, y: 0, autoAlpha: 1}, t, .45));
  const rec = el(g, "pill glass", `<span class="dot" style="background:#ff4d4d;width:20px;height:20px;box-shadow:0 0 14px #ff4d4d"></span><span class="caps" style="font-size:27px">rec</span>`, {left: "190px", top: "206px", height: "58px"});
  const blink = rec.querySelector(".dot"); for (let x = t; x < t + d; x += .5) { tl.set(blink, {opacity: .25}, x + .25); tl.set(blink, {opacity: 1}, x + .5); }
  const tc = el(g, "pill glass med", "", {left: "650px", top: "206px", fontSize: "27px", height: "58px"});
  const clock = {v: o.clock || t}; const fmt = v => { const s = Math.floor(v), f = Math.floor((v - s) * 30); return `00:00:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`; };
  tc.textContent = fmt(clock.v); ft(clock, {v: clock.v}, {v: clock.v + d, onUpdate: () => tc.textContent = fmt(clock.v)}, t, d, "none");
  const fb = el(g, "", `<i style="position:absolute;left:50%;top:-14px;width:2px;height:28px;background:#fff"></i><i style="position:absolute;left:50%;bottom:-14px;width:2px;height:28px;background:#fff"></i>
    <i style="position:absolute;top:50%;left:-14px;height:2px;width:28px;background:#fff"></i><i style="position:absolute;top:50%;right:-14px;height:2px;width:28px;background:#fff"></i>`,
    {left: (FACE.x - 170) + "px", top: (FACE.y - 205) + "px", width: "340px", height: "410px", border: "4px solid rgba(255,255,255,.95)", borderRadius: "30px", boxShadow: "0 0 24px rgba(255,255,255,.3)"});
  ft(fb, {scale: 1.4, autoAlpha: 0}, {scale: 1, autoAlpha: 1}, t + .05, .45);
  const steps = o.steps || [1.25, 1.55, 1.9], names = ["1.0x", ...steps.map(s => s.toFixed(1) + "x")];
  const mags = names.map(n => el(g, "pill chip", `<span style="font-size:34px">${n}</span>`, {left: "470px", top: "1620px", width: "140px"}));
  const times = [t, ...steps.map((_, i) => t + .18 + i * .4)]; swap(mags, times);
  steps.forEach((s, i) => { cam(times[i + 1], .2, zoomAt(s), "expo.out"); ft0(fb, {scale: 1.1}, {scale: 1}, times[i + 1], .3); ft0(mags[i + 1], {scale: 1.25}, {scale: 1}, times[i + 1], .3, "back.out(2)"); });
  cam(t + d - .22, .3, HOME, "expo.inOut");
};

// 4 Glass Type: clear glass letters with a bright rim and a moving sheen; one word behind the head, one in front
FX.glasstype = (t, d, o) => {
  o.words.forEach(w => {
    const g = el(w.behind ? "#behind" : "#front", "fx"); win(g, t, d, .01, .3);
    const e = el(g, "gt", w.text.split("").map(c => `<span>${c === " " ? "&nbsp;" : esc(c)}</span>`).join(""), {top: w.y + "px", fontSize: w.fs + "px"});
    const sh = el(g, "gt", `<div class="sheen" style="position:relative;width:1080px">${esc(w.text)}</div>`, {top: w.y + "px", fontSize: w.fs + "px"});
    const ls = [...e.querySelectorAll("span")];
    ft(ls, {y: 140, scale: 1.5, autoAlpha: 0, filter: "blur(18px) drop-shadow(0 0 22px rgba(255,255,255,.35))"},
      {y: 0, scale: 1, autoAlpha: 1, filter: "blur(0px) drop-shadow(0 0 22px rgba(255,255,255,.35))", stagger: .055}, w.at, .85, "expo.out");
    const shn = sh.querySelector(".sheen"); gsap.set(sh, {autoAlpha: 0});
    tl.set(sh, {autoAlpha: 1}, w.at + .75); ft(shn, {backgroundPosition: "120% 0"}, {backgroundPosition: "-20% 0"}, w.at + .75, 1.0, "power2.inOut");
    tl.set(sh, {autoAlpha: 0}, w.at + 1.8);
    to(ls, {y: "-=18"}, w.at + .85, Math.max(.2, t + d - w.at - 1.25), "sine.inOut");
    to(ls, {y: -90, autoAlpha: 0, filter: "blur(14px) drop-shadow(0 0 22px rgba(255,255,255,.35))", stagger: .02}, t + d - .4, .35, "power2.in");
  });
  beat(t, d, 1.05);
};

// 5 Zoom-Through Cut: rush into radial light lines and come back through a circular opening
FX.zoomthrough = (t, d) => {
  const g = el("#stage", "fx"); win(g, t, d + .1, .01, .15); el(g, "stagebg2");
  const s = svg(g); const n = 84;
  for (let i = 0; i < n; i++) { const a = i / n * 6.283, r0 = 90 + rnd() * 80, r1 = 1500;
    sv(s, "line", {x1: FACE.x + r0 * Math.cos(a), y1: FACE.y + r0 * Math.sin(a), x2: FACE.x + r1 * Math.cos(a), y2: FACE.y + r1 * Math.sin(a),
      stroke: i % 3 ? "rgba(255,255,255,.85)" : "rgba(160,166,175,.7)", "stroke-width": i % 4 ? 3 : 8, "stroke-linecap": "round"}); }
  sv(s, "circle", {cx: FACE.x, cy: FACE.y, r: 200, fill: "none", stroke: "#fff", "stroke-width": 6, opacity: .9});
  gsap.set(s, {transformOrigin: `${FACE.x}px ${FACE.y}px`}); ft(s, {rotation: 0, scale: 1.6}, {rotation: 34, scale: .9}, t, d + .1, "power2.out");
  cam(t, .3, zoomAt(2.6), "power3.in");
  tl.fromTo("#iris", {clipPath: `circle(1400px at ${FACE.x}px ${FACE.y}px)`}, {clipPath: `circle(0px at ${FACE.x}px ${FACE.y}px)`, duration: .3, ease: "power3.in", immediateRender: false}, t);
  tl.set("#cam", zoomAt(.5), t + .3);
  tl.to("#iris", {clipPath: `circle(1400px at ${FACE.x}px ${FACE.y}px)`, duration: d - .3, ease: "expo.out"}, t + .32);
  cam(t + .32, d - .32, HOME, "expo.out");
};

// 6 Phone Mockup: the shot pulls back into a tilted phone; hearts float up and the app icons slide in
FX.phone = (t, d, o = {}) => {
  const S = .5, R = -6, k = 1 / S;
  const st = el("#stage", "fx"); win(st, t, d, .01, .35); el(st, "stagebg");
  const body = el(st, "silver", "", {left: (540 - 298) + "px", top: (960 - 508) + "px", width: "596px", height: "1016px", borderRadius: "94px"});
  el(body, "", "", {left: "-8px", top: "250px", width: "8px", height: "90px", borderRadius: "4px", background: "linear-gradient(#fff,#8f959e)"});
  el(body, "", "", {right: "-8px", top: "300px", width: "8px", height: "140px", borderRadius: "4px", background: "linear-gradient(#fff,#8f959e)"});
  gsap.set(body, {transformOrigin: "50% 50%"});
  const ov = el("#over", "fx"); win(ov, t, d, .01, .35); gsap.set(ov, {transformOrigin: "540px 960px"});
  el(ov, "", "", {left: "462px", top: "500px", width: "156px", height: "42px", borderRadius: "22px", background: "#08090a", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.2)"});
  const side = el(ov, "", [ICON.heart(), ICON.comment, ICON.share, ICON.save].map((s, i) => `<div style="position:absolute;left:0;top:${i * 96}px;width:62px;filter:drop-shadow(0 0 10px rgba(255,255,255,.4))">${s}</div>`).join(""),
    {left: "706px", top: "1010px", width: "70px", height: "380px"});
  [...side.children].forEach((c, i) => ft(c, {x: 50, autoAlpha: 0}, {x: 0, autoAlpha: 1}, t + .75 + i * .07, .45, "back.out(2)"));
  for (let i = 0; i < 8; i++) { const h = el(ov, "", ICON.heart("#fff"), {left: (690 + (i % 3) * 20) + "px", top: "1000px", width: (50 + (i % 3) * 16) + "px", filter: "drop-shadow(0 0 12px rgba(255,255,255,.5))"});
    const a = t + 1.0 + i * .15; ft(h, {y: 40, x: 0, scale: .2, autoAlpha: 0, rotation: 0}, {y: -380 - i * 16, x: (i % 2 ? -1 : 1) * (28 + i * 7), scale: 1, autoAlpha: 1, rotation: (i % 2 ? -1 : 1) * 14}, a, 1.1, "power2.out");
    to(h, {autoAlpha: 0}, a + .8, .3, "power1.in"); }
  if (o.tag) tag(ov, o.tag, "c", 1300, o.tagAt, t + d - .55, "pill chip");
  cam(t, .85, {scale: S, x: 0, y: 0, rotation: R, clipPath: "inset(0px 0px 0px 0px round 130px)"}, "expo.inOut");
  ft(body, {scale: k, rotation: 0}, {scale: 1, rotation: R}, t, .85, "expo.inOut"); ft(ov, {scale: k, rotation: 0}, {scale: 1, rotation: R}, t, .85, "expo.inOut");
  to([body, ov], {rotation: R + 2.5, y: -16}, t + .85, d - 1.4, "sine.inOut"); cam(t + .85, d - 1.4, {rotation: R + 2.5, y: -16}, "sine.inOut");
  cam(t + d - .55, .55, HOME, "expo.inOut"); to([body, ov], {scale: k, rotation: 0, y: 0}, t + d - .55, .55, "expo.inOut");
};

// 7 Pull-Back Reveal: the camera retreats until the shot is one lit window in a night building
FX.pullback = (t, d, o = {}) => {
  const S = .16, k = 1 / S, ww = 1080 * S, wh = 1920 * S;
  const st = el("#stage", "fx"); win(st, t, d, .01, o.keep ? .4 : .2);
  const b = el(st, "", "", {left: 0, top: 0, width: "1080px", height: "1920px", background: "linear-gradient(180deg,#30343a 0%,#16181b 30%,#0a0b0c 100%)"});
  gsap.set(b, {transformOrigin: "540px 960px"});
  for (let j = -5; j <= 5; j++) for (let i = -3; i <= 3; i++) {
    if (!i && !j) continue; const lit = rnd() < .4;
    el(b, "window" + (lit ? " lit" : ""), "", {left: (540 - ww / 2 + i * (ww + 64)) + "px", top: (960 - wh / 2 + j * (wh + 70)) + "px", width: ww + "px", height: wh + "px", opacity: lit ? .55 + rnd() * .45 : 1});
  }
  el(b, "", "", {left: (540 - ww / 2 - 10) + "px", top: (960 - wh / 2 - 10) + "px", width: (ww + 20) + "px", height: (wh + 20) + "px", border: "5px solid #fff", borderRadius: "14px", boxShadow: "0 0 70px rgba(255,255,255,.8)"});
  cam(t, .9, {scale: S, x: 0, y: 0, rotation: 0, clipPath: "inset(0px 0px 0px 0px round 40px)"}, "expo.inOut");
  ft(b, {scale: k}, {scale: 1}, t, .9, "expo.inOut"); to(b, {scale: 1.08}, t + .9, d - .9, "none");
  if (!o.keep) cam(t + d - .25, .25, HOME, "power3.in");
};

// 8 Cover Story: the shot becomes a tilted magazine cover, then opens back out through a circle
FX.cover = (t, d, o) => {
  const S = .6, R = -4, k0 = (o.from || 1) / S;
  const back = el("#stage", "fx"); win(back, t, d, .01, .35); gsap.set(back, {transformOrigin: "540px 960px"}); el(back, "stagebg");
  el(back, "paper", "", {left: "168px", top: "300px", width: "744px", height: "1300px", borderRadius: "10px", boxShadow: "0 0 80px rgba(255,255,255,.18)"});
  const front = el("#over", "fx"); win(front, t, d, .01, .3); gsap.set(front, {transformOrigin: "540px 960px"});
  const mast = txt(front, "gd tight", o.mast, {left: "168px", top: "318px", width: "744px", textAlign: "center", fontSize: o.mastFs + "px"});
  txt(front, "med caps", o.issue, {left: "222px", top: "432px", fontSize: "19px", color: "#5d636b"});
  const line = el(front, "glass", "", {left: "236px", top: "1250px", padding: "8px 34px 18px", borderRadius: "28px"});
  const lb = txt(line, "gg tight", o.big, {fontSize: "140px", display: "block"}), ls = txt(line, "script gg", o.script, {fontSize: "104px", display: "block", margin: "-40px 0 0 110px"});
  const bars = el(front, "", [...Array(22)].map((_, i) => `<i style="display:inline-block;width:${i % 3 ? 3 : 6}px;height:60px;background:#15171a;margin-right:${i % 4 ? 3 : 5}px"></i>`).join(""),
    {left: "720px", top: "1470px", padding: "10px 12px", background: "#fff", borderRadius: "6px"});
  cam(t, .85, {scale: S, x: 0, y: 0, rotation: R, clipPath: "inset(0px 0px 0px 0px round 0px)"}, "expo.inOut");
  [back, front].forEach(g => ft(g, {scale: k0, rotation: 0}, {scale: 1, rotation: R}, t, .85, "expo.inOut"));
  textIn(mast, o.mastAt, {chars: true, st: .035, y: 60});
  ft(line, {x: -80, autoAlpha: 0}, {x: 0, autoAlpha: 1}, o.bigAt, .6); textIn(lb, o.bigAt + .05, {chars: true, st: .04}); textIn(ls, o.bigAt + .3, {st: .05});
  ft(bars, {autoAlpha: 0, x: 40}, {autoAlpha: 1, x: 0}, t + .85, .4);
  to([back, front], {rotation: R + 1.5}, t + .85, d - 1.4, "sine.inOut"); cam(t + .85, d - 1.4, {rotation: R + 1.5}, "sine.inOut");
  const fx = 540 + S * (FACE.x - 540), fy = 960 + S * (FACE.y - 960);
  tl.set("#iris", {clipPath: `circle(300px at ${fx}px ${fy}px)`}, t + d - .55);
  tl.to("#iris", {clipPath: `circle(1500px at ${FACE.x}px ${FACE.y}px)`, duration: .55, ease: "expo.inOut"}, t + d - .55);
  cam(t + d - .55, .55, HOME, "expo.inOut");
};

// 9 Folder Fan-Out: a pointer taps a glass folder and pictures fan out above it
FX.folder = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  title(g, o.small, o.big, 165, t + .1, t + d - .45, {bs: 104});
  const f = el(g, "", "", {left: "330px", top: "600px", width: "420px", height: "290px"}); gsap.set(f, {perspective: 900});
  el(f, "silver", "", {left: "12px", top: "0px", width: "170px", height: "64px", borderRadius: "22px 22px 0 0"});
  el(f, "silver", "", {left: "12px", top: "38px", width: "396px", height: "250px", borderRadius: "10px 28px 28px 28px"});
  [0, 1].forEach(i => el(f, "paper", "", {left: (60 + i * 30) + "px", top: (20 + i * 12) + "px", width: "260px", height: "200px", borderRadius: "10px", transform: `rotate(${i ? 4 : -5}deg)`}));
  const cards = [...Array(6)].map((_, i) => el(f, "mcard", img(i + 3), {left: "140px", top: "40px", width: "140px", height: "210px"}));
  const flap = el(f, "glass", `<div style="position:absolute;left:0;right:0;top:14px;height:3px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.8),transparent)"></div>
    <div class="pill chip" style="position:absolute;left:50%;top:80px;transform:translateX(-50%);height:54px;font-size:26px;letter-spacing:.12em">${ICON.folder}${esc(o.tag)}</div>`,
    {left: "0px", top: "84px", width: "420px", height: "206px", borderRadius: "26px", transformOrigin: "50% 100%"});
  ft(f, {y: 260, autoAlpha: 0, scale: .7, rotation: 8}, {y: 0, autoAlpha: 1, scale: 1, rotation: 0}, t, .7, "back.out(1.3)");
  const cur = el(g, "", ICON.cursor, {left: "0px", top: "0px"});
  ft(cur, {x: 960, y: 1000, autoAlpha: 0}, {x: 560, y: 760, autoAlpha: 1}, t + .25, .5, "power2.inOut");
  const tap = t + .8; ft(cur, {scale: 1}, {scale: .78, yoyo: true, repeat: 1}, tap, .08, "power1.inOut");
  ft(flap, {rotationX: 0}, {rotationX: -32}, tap, .4, "back.out(2)");
  cards.forEach((c, i) => { const a = (-70 + i * 28) * Math.PI / 180;
    ft(c, {x: 0, y: 0, rotation: 0, scale: .5}, {x: Math.sin(a) * 340, y: -Math.cos(a) * 250 - 130, rotation: a * 30, scale: 1}, tap + .1 + i * .06, .65, "back.out(1.5)"); });
  to(cur, {autoAlpha: 0, x: "+=80", y: "+=80"}, tap + .4, .3);
  outs([...cards, f], t + d - .45, {st: .02});
};

// 10 File Preview: a file list highlights row by row and the preview beside it changes
FX.files = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  const w = el(g, "glass", `<div style="display:flex;gap:10px;padding:22px 26px;align-items:center">${[.9, .6, .35].map(a => `<span class="dot" style="background:rgba(255,255,255,${a})"></span>`).join("")}
    <span class="med soft" style="margin-left:14px;font-size:26px">${esc(o.name)}</span></div>`, {left: "60px", top: "330px", width: "590px", height: "470px"});
  const hi = el(w, "chip", "", {left: "18px", top: "0px", width: "554px", height: "84px", borderRadius: "20px"});
  const rows = o.rows.map((r, i) => el(w, "row", `${ICON.folder}<span>${esc(r)}</span>`, {left: "40px", top: (100 + i * 100) + "px", height: "84px"}));
  const pv = el(g, "glass", `<div class="med caps soft" style="padding:20px 24px;font-size:22px">preview</div>`, {left: "680px", top: "280px", width: "340px", height: "580px"});
  const pics = o.rows.map((_, i) => el(pv, "mcard", img(o.media[i]), {left: "22px", top: "70px", width: "296px", height: "488px"}));
  ft(w, {x: -160, autoAlpha: 0, rotationY: 20}, {x: 0, autoAlpha: 1, rotationY: 0}, t, .7); ft(pv, {x: 160, autoAlpha: 0}, {x: 0, autoAlpha: 1}, t + .1, .7);
  rows.forEach((r, i) => ft(r, {x: -30, autoAlpha: 0}, {x: 0, autoAlpha: 1}, t + .3 + i * .08, .5));
  const cur = el(g, "", ICON.cursor); gsap.set(cur, {x: 520, y: 520});
  o.at.forEach((a, i) => {
    const y = 100 + i * 100; i ? to(hi, {y}, a - .1, .35, "expo.out") : ft(hi, {y, autoAlpha: 0, scaleX: .6}, {y, autoAlpha: 1, scaleX: 1}, a - .1, .3);
    tl.set(rows[i], {color: "#15171a"}, a - .05); if (i) tl.set(rows[i - 1], {color: "#f2f3f5"}, a - .05);
    to(cur, {x: 470, y: 330 + y + 44}, a - .3, .3, "power2.out");
    ft(pics[i], {scale: 1.12, autoAlpha: 0}, {scale: 1, autoAlpha: 1}, a, .45);
  });
  outs([w, pv], t + d - .45);
};

// 11 Envelope Tumble: a glass envelope tilts in, its sealed flap opens and cards fan out
FX.envelope = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  title(g, "", o.big, 190, t + .1, t + d - .45, {bs: 100});
  const e = el(g, "", "", {left: "310px", top: "640px", width: "460px", height: "300px"}); gsap.set(e, {perspective: 1000});
  el(e, "silver", "", {left: 0, top: 0, width: "460px", height: "300px", borderRadius: "22px"});
  const cards = [...Array(5)].map((_, i) => el(e, "mcard", img(i + 6), {left: "160px", top: "40px", width: "140px", height: "210px"}));
  el(e, "glass", `<svg width="460" height="300" style="position:absolute;left:0;top:0"><path d="M0 300 L190 150 M460 300 L270 150" stroke="rgba(255,255,255,.55)" stroke-width="2"/></svg>`,
    {left: 0, top: 0, width: "460px", height: "300px", borderRadius: "22px", clipPath: "polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)"});
  const flap = el(e, "", `<div style="position:absolute;left:200px;top:120px;width:60px;height:60px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#9aa0a8 70%);box-shadow:0 0 18px rgba(255,255,255,.5)"></div>`,
    {left: 0, top: 0, width: "460px", height: "190px", clipPath: "polygon(0 0,100% 0,50% 100%)", transformOrigin: "50% 0", background: "linear-gradient(180deg,#ffffff,#b9bec6)"});
  ft(e, {y: -560, rotation: 16, autoAlpha: 0}, {y: 0, rotation: 0, autoAlpha: 1}, t, .75, "back.out(1.3)");
  ft(flap, {rotationX: 0}, {rotationX: 180}, t + .65, .45, "power2.inOut");
  const P = [[-290, -330, -14], [-145, -430, -6], [0, -460, 0], [145, -430, 6], [290, -330, 14]];
  cards.forEach((c, i) => ft(c, {x: 0, y: 0, rotation: 0}, {x: P[i][0], y: P[i][1], rotation: P[i][2]}, t + .9 + i * .07, .65, "back.out(1.4)"));
  outs([...cards, e], t + d - .45, {st: .02});
};

// 12 UI World: editor panels float at different depths around the speaker; switches flip and a button is pressed
FX.uiworld = (t, d, o) => {
  const g = el("#behind", "fx"), f = el("#front", "fx"); win(g, t, d, .2, .3); win(f, t, d, .2, .3); el(g, "stagebg");
  const P = [];
  const layers = el(g, "glass", `<div class="med caps soft" style="font-size:22px;margin-bottom:16px">layers</div>` +
    o.layers.map((n, i) => `<div class="row" style="height:62px"><span class="dot" style="background:${["#fff", "#b9bec6", "#6b7179"][i]};box-shadow:0 0 10px rgba(255,255,255,.4)"></span>${n}</div>`).join(""),
    {left: "60px", top: "260px", width: "350px", padding: "26px 30px"}); P.push([layers, 40]);
  const ctl = el(g, "glass", `<div class="med caps soft" style="font-size:22px;margin-bottom:16px">controls</div>` +
    o.toggles.map(n => `<div class="row" style="height:70px;justify-content:space-between">${n}<span class="tg"><b></b><i></i></span></div>`).join(""),
    {left: "670px", top: "250px", width: "350px", padding: "26px 30px"}); P.push([ctl, 70]);
  const cnt = el(g, "glass", `<div class="med caps soft" style="font-size:22px">frame</div><div class="gg" style="font-size:72px">0108</div>`, {left: "60px", top: "760px", width: "300px", padding: "22px 30px"}); P.push([cnt, 30]);
  const num = cnt.querySelector(".gg"), c = {v: 108}; ft(c, {v: 108}, {v: 108 + Math.round(d * 30), onUpdate: () => num.textContent = String(Math.round(c.v)).padStart(4, "0")}, t, d, "none");
  const tlp = el(f, "glass", `<div class="med caps soft" style="font-size:22px;margin-bottom:14px">timeline</div>` +
    [70, 45, 85].map((w, i) => `<div style="height:22px;margin:10px 0;border-radius:11px;width:${w}%;margin-left:${i * 8}%;background:linear-gradient(90deg,rgba(255,255,255,.9),rgba(255,255,255,.25))"></div>`).join(""),
    {left: "60px", top: "1450px", width: "500px", padding: "24px 30px"}); P.push([tlp, 20]);
  const head = el(tlp, "", "", {left: "40px", top: "50px", width: "4px", height: "110px", background: "#fff", borderRadius: "2px", boxShadow: "0 0 12px #fff"});
  ft(head, {x: 0}, {x: 380}, t, d, "none");
  const btns = el(f, "", `<span class="pill glass" style="display:inline-flex;margin-right:16px">Preview</span><span class="pill chip" style="display:inline-flex">${o.button}</span>`, {left: "600px", top: "1560px"}); P.push([btns, 10]);
  P.forEach(([e, z], i) => { ft(e, {scale: .8, y: 80 + z, autoAlpha: 0, rotationX: 25}, {scale: 1, y: 0, autoAlpha: 1, rotationX: 0}, t + .05 + i * .07, .7); to(e, {y: -z * .8}, t + .75, d - 1.15, "sine.inOut"); });
  ctl.querySelectorAll(".tg").forEach((tg, i) => { const a = o.flips[i]; ft(tg.querySelector("i"), {x: 0}, {x: 36}, a, .25, "back.out(2)"); ft(tg.querySelector("b"), {opacity: 0}, {opacity: 1}, a, .2); });
  const cur = el(f, "", ICON.cursor); ft(cur, {x: 1000, y: 1800, autoAlpha: 0}, {x: 905, y: 1605, autoAlpha: 1}, o.press - .5, .4, "power2.out");
  const b2 = btns.querySelectorAll(".pill")[1]; ft(b2, {scale: 1}, {scale: .88, yoyo: true, repeat: 1}, o.press, .08, "power1.inOut");
  ft(cur, {scale: 1}, {scale: .8, yoyo: true, repeat: 1}, o.press, .08, "power1.inOut");
  outs(P.map(p => p[0]), t + d - .42, {st: .03});
  cam(t, d, zoomAt(1.07), "sine.inOut"); cam(t + d - .01, .01, HOME);
};

// 13 Factory Line: vertical clips ride a conveyor; each gets a check as it passes the light beam
FX.factory = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  title(g, o.small, o.big, 160, t + .1, t + d - .45, {bs: 108});
  el(g, "belt", "", {left: "-20px", top: "840px", width: "1120px", height: "30px"});
  const s = svg(g); const rollers = [];
  for (let i = 0; i < 13; i++) { const r = sv(s, "g", {}); sv(r, "circle", {cx: 0, cy: 0, r: 22, fill: "rgba(255,255,255,.18)", stroke: "#fff", "stroke-width": 3}); sv(r, "line", {x1: -15, y1: 0, x2: 15, y2: 0, stroke: "#fff", "stroke-width": 4});
    gsap.set(r, {x: 20 + i * 88, y: 905}); rollers.push(r); }
  ft(rollers, {rotation: 0}, {rotation: 720}, t, d, "none");
  const beam = el(g, "", "", {left: "520px", top: "520px", width: "40px", height: "330px", background: "linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent)"});
  const dist = 1750, x0 = i => -180 - i * 240;
  [...Array(o.n || 5)].forEach((_, i) => {
    const c = el(g, "mcard", img(i + 2), {left: "0px", top: "590px", width: "150px", height: "245px"});
    const ck = el(g, "chip", `<div style="position:relative;width:40px;height:40px">${ICON.check("#15171a")}</div>`,
      {left: "110px", top: "556px", width: "64px", height: "64px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center"});
    ft0([c, ck], {x: x0(i)}, {x: x0(i) + dist}, t, d, "none"); gsap.set([c, ck], {x: x0(i)});
    const pass = t + (465 - x0(i)) / dist * d;
    gsap.set(ck, {scale: 0, autoAlpha: 0}); if (pass < t + d - .2) { ft0(ck, {scale: 0, autoAlpha: 0}, {scale: 1, autoAlpha: 1}, pass, .35, "back.out(2.4)"); ft0(beam, {opacity: 1}, {opacity: .3}, pass, .3); }
  });
};

// 14 Checklist: a glass card ticks each spoken item and counts up
FX.checklist = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .35);
  const n = o.items.length;
  const c = el(g, "glass", `<div style="display:flex;justify-content:space-between;align-items:center;height:56px;margin-bottom:26px"><span class="med caps soft" style="font-size:24px">${esc(o.head)}</span></div>
    <div class="grid" style="display:grid;grid-template-columns:1fr 1fr;gap:28px 30px"></div>`, {left: "70px", top: "170px", width: "940px", padding: "30px 36px 36px"});
  const grid = c.querySelector(".grid");
  const counts = [...Array(n + 1)].map((_, i) => el(c, "pill chip", `${i}/${n}`, {right: "36px", top: "30px", height: "52px", fontSize: "26px"}));
  swap(counts, [t, ...o.items.map(it => it.at + .15)]);
  o.items.forEach((it, i) => {
    const r = el(grid, "", `<div class="box" style="position:relative;flex:none">${ICON.check()}</div><div><div class="nm gg" style="font-size:46px;line-height:1">${esc(it.name)}</div><div class="med soft" style="font-size:26px;margin-top:6px">${esc(it.sub)}</div></div>`,
      {position: "relative", display: "flex", alignItems: "center", gap: "22px"});
    const ck = r.querySelector(".ck"); draw(ck, it.at, .35); ft(r.querySelector(".box"), {scale: .8, background: "rgba(255,255,255,.12)"}, {scale: 1, background: "rgba(255,255,255,.3)"}, it.at, .45, "back.out(3)");
    ft(r, {autoAlpha: .35, x: 0}, {autoAlpha: 1, x: 8}, it.at, .3);
    ft(r, {y: 30}, {y: 0}, t + .25 + i * .07, .6);
  });
  ft(c, {y: -280, autoAlpha: 0, rotationX: -30}, {y: 0, autoAlpha: 1, rotationX: 0}, t, .8);
  outs(c, t + d - .45);
  beat(t, d, 1.04);
};

// 15 Sculpted Stickers: glossy 3D icon tiles pop in around the speaker with a two-tier headline
FX.stickers3d = (t, d, o) => {
  const g = el("#front", "fx"); win(g, t, d, .2, .3);
  const h = el(g, "glass", "", {left: "50%", top: "170px", padding: "22px 56px 34px", textAlign: "center", borderRadius: "36px", whiteSpace: "nowrap"}); gsap.set(h, {xPercent: -50});
  const a = txt(h, "med gg", o.small, {fontSize: "40px", display: "block"}), b = txt(h, "gg tight", o.big, {fontSize: "120px", display: "block"});
  ft(h, {y: -40, autoAlpha: 0, scale: .9}, {y: 0, autoAlpha: 1, scale: 1}, t, .6); textIn(a, t + .1); textIn(b, o.bigAt, {chars: true, st: .035, scale: 1.4});
  const ics = o.icons.map(ic => {
    const e = el(g, "icon3d silver", ICON[ic.i], {left: ic.x + "px", top: ic.y + "px"});
    ft(e, {scale: 0, rotation: ic.r * 4, autoAlpha: 0, y: 60}, {scale: 1, rotation: ic.r, autoAlpha: 1, y: 0}, ic.at, .65, "back.out(2.2)");
    to(e, {y: -20, rotation: -ic.r}, ic.at + .65, 1.0, "sine.inOut"); return e;
  });
  outs([h, ...ics], t + d - .42, {st: .04});
  beat(t, d, 1.05);
};

// 16 Doodle Boil: hand-drawn arrows, sparks, a halo and a bubble draw on and wobble
FX.doodle = (t, d, o) => {
  const g = el("#front", "fx"); win(g, t, d, .01, .25);
  const base = [
    {d: `M ${FACE.x - 190} 640 C ${FACE.x - 190} 590, ${FACE.x + 190} 590, ${FACE.x + 190} 640 C ${FACE.x + 190} 690, ${FACE.x - 190} 690, ${FACE.x - 190} 640`, at: 0},
    {d: "M 110 470 C 180 560, 260 640, 370 700 M 330 640 L 372 702 L 300 712", at: .1},
    {d: "M 990 1220 C 940 1120, 880 1060, 770 1040 M 820 1000 L 768 1040 L 830 1078", at: .18},
    {d: "M 260 820 L 272 852 L 304 864 L 272 876 L 260 908 L 248 876 L 216 864 L 248 852 Z", at: .3},
    {d: "M 880 700 L 890 726 L 916 736 L 890 746 L 880 772 L 870 746 L 844 736 L 870 726 Z", at: .36},
    {d: "M 700 330 C 700 260, 960 260, 960 330 C 960 400, 760 410, 740 400 L 700 450 L 712 392 C 700 380, 700 350, 700 330", at: .5},
  ];
  const jit = (p, a) => p.replace(/-?\d+(\.\d+)?/g, v => (parseFloat(v) + (rnd() - .5) * a).toFixed(1));
  const variants = [0, 1, 2].map(k => { const s = svg(g); s.style.filter = "drop-shadow(0 0 10px rgba(255,255,255,.55))"; base.forEach(b => {
    sv(s, "path", {d: k ? jit(b.d, 7) : b.d, fill: "none", stroke: "#ffffff", "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round"}); }); return s; });
  variants[0].querySelectorAll("path").forEach((p, i) => draw(p, t + base[i].at, .35));
  for (let k = 1; k < 3; k++) gsap.set(variants[k], {autoAlpha: 0});
  for (let x = t + .9, k = 0; x < t + d - .2; x += .1, k++) variants.forEach((v, j) => tl.set(v, {autoAlpha: j === k % 3 ? 1 : 0}, x));
  const w = txt(g, "script gg", o.word, {left: "720px", top: "262px", width: "220px", textAlign: "center", fontSize: "80px"});
  textIn(w, o.wordAt, {chars: true, st: .04, y: 10});
  beat(t, d, 1.05);
};

// 17 Chart Grow: glass bars and a glowing line build in front of the speaker; an arrow carries the last rise
FX.chart = (t, d, o) => {
  const b = el("#behind", "fx"), f = el("#front", "fx"); win(b, t, d, .2, .3); win(f, t, d, .2, .3);
  el(b, "stagebg"); const s0 = svg(b); for (let y = 500; y <= 1800; y += 130) sv(s0, "line", {x1: 40, y1: y, x2: 1040, y2: y, stroke: "rgba(255,255,255,.18)", "stroke-width": 2, "stroke-dasharray": "6 10"});
  const H = [170, 240, 220, 330, 390, 480, 600], pts = [], bars = [];
  H.forEach((h, i) => { const x = 60 + i * 142, e = el(f, "bar", "", {left: x + "px", top: (1840 - h) + "px", width: "110px", height: h + "px", transformOrigin: "50% 100%"});
    ft(e, {scaleY: 0}, {scaleY: 1}, t + .1 + i * .08, .65); pts.push([x + 55, 1840 - h]); bars.push(e); });
  const s = svg(f); s.style.filter = "drop-shadow(0 0 12px rgba(255,255,255,.6))"; const dpath = "M " + pts.map(p => p.join(" ")).join(" L ");
  draw(sv(s, "path", {d: dpath, fill: "none", stroke: "#fff", "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round"}), t + .3, .9, "power1.inOut");
  pts.forEach((p, i) => { const c = sv(s, "circle", {cx: p[0], cy: p[1], r: 13, fill: "#fff"}); gsap.set(c, {transformOrigin: `${p[0]}px ${p[1]}px`}); ft(c, {scale: 0}, {scale: 1}, t + .3 + i * .13, .3, "back.out(3)"); });
  const [dd, L] = DEFS();
  const ar = el(f, "", `<svg viewBox="0 0 120 400" style="width:120px;height:400px;filter:drop-shadow(0 0 16px rgba(255,255,255,.5))">${dd}<path d="M60 0 L118 70 L80 70 L80 400 L40 400 L40 70 L2 70 Z" fill="${L}"/></svg>`, {left: (pts[6][0] - 60) + "px", top: (pts[6][1] - 330) + "px"});
  ft(ar, {y: 260, autoAlpha: 0, scaleY: .4}, {y: 0, autoAlpha: 1, scaleY: 1}, t + 1.2, .5, "expo.out");
  tag(f, o.tag, 120, 300, o.tagAt, t + d - .4);
  outs(bars, t + d - .42, {y: 60, st: .02});
  beat(t, d, 1.04);
};

// 18 Couch Wall: portrait covers flip into a wall behind the speaker; three of them lift out
FX.couchwall = (t, d, o) => {
  const g = el("#behind", "fx"); win(g, t, d, .2, .3); el(g, "stagebg"); gsap.set(g, {perspective: 1600});
  const cols = 5, rows = 6, cw = 196, ch = 300, gx = 14, gy = 20, ox = (1080 - cols * cw - (cols - 1) * gx) / 2, oy = 120, cards = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const e = el(g, "mcard", img(r * cols + c), {left: (ox + c * (cw + gx)) + "px", top: (oy + r * (ch + gy)) + "px", width: cw + "px", height: ch + "px", opacity: .9});
    const dist = Math.hypot(c - 2, r - 2.3); ft(e, {rotationY: 90, autoAlpha: 0, scale: .85}, {rotationY: 0, autoAlpha: 1, scale: 1}, t + .05 + dist * .07, .55, "power3.out"); cards.push(e);
  }
  (o.lift || [1, 3, 5]).forEach((i, k) => ft0(cards[i], {scale: 1, zIndex: 5}, {scale: 1.14, zIndex: 5, boxShadow: "0 0 0 6px #fff, 0 0 60px rgba(255,255,255,.5)"}, o.liftAt + k * .1, .4, "back.out(2)"));
  to(g, {scale: 1.06}, t, d, "none");
  beat(t, d, 1.03);
};

// 19 Vertigo: nested glowing frames recede into a tunnel behind the speaker while the vanishing point drifts
FX.vertigo = (t, d, o) => {
  const g = el("#behind", "fx"); win(g, t, d, .2, .3); el(g, "stagebg2");
  const n = 14, rects = [...Array(n)].map((_, i) => el(g, "", "", {left: "0px", top: "0px", width: "1080px", height: "1920px", borderRadius: "70px",
    border: "8px solid " + (i % 2 ? "rgba(255,255,255,.9)" : "rgba(150,156,165,.7)"), background: i % 2 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.12)", boxShadow: i % 2 ? "0 0 40px rgba(255,255,255,.25)" : "none", transformOrigin: "50% 50%"}));
  const st = {p: 0, vx: FACE.x, vy: 760};
  const place = () => rects.forEach((r, i) => { const k = (i + st.p) % n, sc = .06 * Math.pow(1.3, k);
    r.style.transform = `translate(${(st.vx - 540) * (1 - Math.min(sc, 1))}px,${(st.vy - 960) * (1 - Math.min(sc, 1))}px) scale(${sc})`; r.style.opacity = Math.min(1, k / 2) * (sc > 1.6 ? Math.max(0, 1 - (sc - 1.6)) : 1); r.style.zIndex = n - Math.floor(k); });
  ft(st, {p: 0}, {p: 4, onUpdate: place}, t, d, "none"); ft(st, {vx: FACE.x - 140}, {vx: FACE.x + 150, onUpdate: place}, t, d, "sine.inOut"); place();
  if (o.tag) { const f = el("#front", "fx"); win(f, t, d, .2, .3); tag(f, o.tag, "c", 230, o.tagAt, t + d - .4); }
  cam(t, d, zoomAt(1.08), "sine.inOut"); cam(t + d - .01, .01, HOME);
};

// 20 Polaroid Print: the camera flashes, a print slides out, develops and moves aside for the next
FX.polaroid = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  const cam3 = el(g, "silver", `<div style="position:absolute;left:105px;top:30px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#8a9099,#1b1d21 55%,#000);border:12px solid #e9ebee;box-shadow:0 0 0 4px #9aa0a8,inset 0 0 0 10px #2a2d32"></div>
    <div style="position:absolute;left:150px;top:62px;width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.7)"></div>
    <div style="position:absolute;left:24px;top:26px;width:52px;height:32px;border-radius:8px;background:linear-gradient(#fff,#c9ced5);border:2px solid #9aa0a8"></div>
    <div style="position:absolute;right:28px;top:28px;width:30px;height:30px;border-radius:50%;background:linear-gradient(#fff,#9aa0a8)"></div>
    <div style="position:absolute;left:30px;bottom:14px;width:290px;height:12px;border-radius:6px;background:#15171a"></div>`,
    {left: "365px", top: "190px", width: "350px", height: "220px", borderRadius: "48px", zIndex: 5});
  ft(cam3, {y: -320, autoAlpha: 0, rotation: -10}, {y: 0, autoAlpha: 1, rotation: 0}, t, .65, "back.out(1.4)");
  const flash = el(g, "", "", {left: 0, top: 0, width: "1080px", height: "1000px", background: "radial-gradient(60% 50% at 50% 30%,#fff,rgba(255,255,255,.7) 45%,rgba(255,255,255,0))", zIndex: 6});
  gsap.set(flash, {autoAlpha: 0}); const prints = [];
  o.prints.forEach((p, i) => {
    const a = t + .55 + i * 1.0, pr = el(g, "paper", `<div class="mcard" style="position:absolute;left:18px;top:18px;width:244px;height:250px;border-width:0;border-radius:4px;box-shadow:none">${img(p.media)}<i style="position:absolute;inset:0;background:linear-gradient(#e9ebee,#9aa0a8)"></i></div>
      <div class="script gd" style="position:absolute;left:0;top:258px;width:280px;text-align:center;font-size:62px">${esc(p.word)}</div>`,
      {left: "400px", top: "400px", width: "280px", height: "340px", borderRadius: "6px", boxShadow: "0 0 50px rgba(255,255,255,.2)", zIndex: 4});
    ft0(flash, {autoAlpha: 1}, {autoAlpha: 0}, a, .45, "power2.out");
    ft(pr, {y: -270, autoAlpha: 0}, {y: 0, autoAlpha: 1}, a + .05, .55, "power2.out");
    ft(pr.querySelector("i"), {opacity: 1}, {opacity: 0}, a + .3, .8, "power1.inOut");
    if (p.aside) to(pr, {x: p.aside[0], y: p.aside[1], rotation: p.aside[2]}, a + .85, .5, "expo.inOut");
    prints.push(pr);
  });
  outs([cam3, ...prints], t + d - .42, {st: .03});
};

// 21 Paper Cut: a torn paper sheet wipes across, leaving a pale paper stage, a glowing sun and a sticker edge round the speaker
FX.papercut = (t, d, o) => {
  const g = el("#behind", "fx"); win(g, t, d, .01, .3);
  const stage = el(g, "", `<div style="position:absolute;inset:0;background:radial-gradient(70% 50% at 50% 35%,#ffffff,#e4e6e9 60%,#b9bec6)"></div>
    <div style="position:absolute;left:${FACE.x - 300}px;top:${FACE.y - 520}px;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,#ffffff 0%,#eef0f3 55%,#c9ced5 100%);box-shadow:0 0 120px rgba(255,255,255,.9)"></div>`,
    {left: 0, top: 0, width: "1080px", height: "1920px"});
  const sheet = el("#front", "", `<svg viewBox="0 0 1300 1920" style="width:1300px;height:1920px"><path d="M60 0 ${[...Array(40)].map((_, i) => `L ${i % 2 ? 0 : 40 + rnd() * 50} ${i * 48 + 24}`).join(" ")} L 60 1920 L 1300 1920 L 1300 0 Z" fill="#f4f5f6" stroke="#fff" stroke-width="4"/></svg>`,
    {left: 0, top: 0, width: "1300px", height: "1920px"});
  const sweep = {x: 1100};
  const upd = () => { gsap.set(sheet, {x: sweep.x}); stage.style.clipPath = `inset(0px 0px 0px ${Math.max(0, sweep.x + 1300)}px)`; };
  gsap.set(sheet, {autoAlpha: 0}); upd();
  tl.set(sheet, {autoAlpha: 1}, t); ft0(sweep, {x: 1100}, {x: -1400, onUpdate: upd}, t, .75, "power2.inOut"); tl.set(sheet, {autoAlpha: 0}, t + .76);
  const outline = "drop-shadow(9px 0 0 #fff) drop-shadow(-9px 0 0 #fff) drop-shadow(0 9px 0 #fff) drop-shadow(0 -9px 0 #fff)";
  tl.set("#subjw", {filter: outline}, t + .35); tl.set("#subjw", {filter: "none"}, t + d);
  [[230, 430], [880, 560], [170, 1000]].forEach((p, i) => { const s = el(g, "", `<svg viewBox="0 0 60 60" style="width:70px"><path d="M30 0 L37 23 L60 30 L37 37 L30 60 L23 37 L0 30 L23 23Z" fill="#fff" stroke="#8f959e" stroke-width="3"/></svg>`, {left: p[0] + "px", top: p[1] + "px"});
    ft(s, {scale: 0, rotation: -90}, {scale: 1, rotation: 0}, t + .5 + i * .1, .5, "back.out(2)"); });
  if (o.tag) { const p = txt(g, "gd tight", o.tag, {left: "0px", top: "230px", width: "1080px", textAlign: "center", fontSize: "90px"}); textIn(p, o.tagAt, {chars: true, st: .03}); }
  beat(t, d, 1.05);
};

// 22 Sticker Tiles: small framed tiles land beside the speaker with hand-drawn accents
FX.tiles = (t, d, o) => {
  const g = el("#front", "fx"); win(g, t, d, .2, .3); const es = [];
  o.tiles.forEach(ti => {
    const e = el(g, "glass", ti.html || `<div class="mcard" style="position:absolute;inset:14px;border-width:0;border-radius:16px">${img(ti.media)}</div>`,
      {left: ti.x + "px", top: ti.y + "px", width: ti.w + "px", height: ti.h + "px", borderRadius: "26px"});
    ft(e, {scale: 0, rotation: ti.r * 4, autoAlpha: 0, y: 40}, {scale: 1, rotation: ti.r, autoAlpha: 1, y: 0}, ti.at, .6, "back.out(2)");
    to(e, {y: -14}, ti.at + .6, .9, "sine.inOut"); es.push(e);
  });
  const s = svg(g); s.style.filter = "drop-shadow(0 0 8px rgba(255,255,255,.6))";
  (o.accents || []).forEach(a => draw(sv(s, "path", {d: a.d, fill: "none", stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round"}), a.at, .4));
  outs(es, t + d - .4, {st: .03});
  beat(t, d, 1.04);
};

// 23 Green Screen: one wipe shows a key screen with tracking marks, a second wipe swaps in a moonlit landscape
FX.greenscreen = (t, d, o) => {
  const g = el("#behind", "fx"); win(g, t, d, .01, .3);
  const key = el(g, "", `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#3b4a40,#1f2a23)"></div>` +
    [...Array(12)].map((_, i) => `<div style="position:absolute;left:${120 + (i % 4) * 280}px;top:${260 + Math.floor(i / 4) * 520}px;font-size:60px;font-weight:500;color:rgba(255,255,255,.75)">+</div>`).join("") +
    `<div class="pill glass caps med" style="position:absolute;right:60px;top:180px;font-size:24px"><span class="dot" style="background:#fff;box-shadow:0 0 10px #fff"></span>chroma key</div>`, {left: 0, top: 0, width: "1080px", height: "1920px"});
  const land = el(g, "", `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#2c3036 0%,#4a4f57 45%,#15171a 100%)"></div>
    <div style="position:absolute;left:${FACE.x - 260}px;top:${FACE.y - 480}px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,#fff 25%,rgba(255,255,255,.25) 45%,rgba(255,255,255,0) 70%)"></div>
    <svg width="1080" height="1920" style="position:absolute;left:0;top:0"><path d="M0 1150 C 200 1000, 380 1080, 540 980 C 720 870, 900 1010, 1080 940 L1080 1920 L0 1920Z" fill="#6b7179"/>
    <path d="M0 1300 C 240 1200, 420 1290, 640 1190 C 820 1110, 960 1210, 1080 1170 L1080 1920 L0 1920Z" fill="#3e434a"/>
    <path d="M0 1460 C 300 1380, 560 1470, 780 1400 C 900 1360, 1000 1400, 1080 1380 L1080 1920 L0 1920Z" fill="#1d2024"/></svg>`, {left: 0, top: 0, width: "1080px", height: "1920px"});
  const edge = el("#front", "", "", {left: 0, top: 0, width: "16px", height: "1920px", background: "linear-gradient(90deg,rgba(255,255,255,0),#fff,rgba(255,255,255,0))", boxShadow: "0 0 30px #fff"}); win(edge, t, d, .01, .2);
  const w1 = {x: 0}, w2 = {x: 0};
  const u1 = () => { key.style.clipPath = `inset(0px ${1080 - w1.x}px 0px 0px)`; gsap.set(edge, {x: w1.x - 8}); };
  const u2 = () => { land.style.clipPath = `inset(0px ${1080 - w2.x}px 0px 0px)`; gsap.set(edge, {x: w2.x - 8}); };
  u1(); u2();
  ft0(w1, {x: 0}, {x: 1080, onUpdate: u1}, t, .5, "power2.inOut"); ft0(w2, {x: 0}, {x: 1080, onUpdate: u2}, o.swapAt, .55, "power2.inOut");
  if (o.tag) { const f = el("#front", "fx"); win(f, t, d, .2, .3); tag(f, o.tag, 60, 180, o.tagAt, t + d - .4); }
  beat(t, d, 1.05);
};

// 24 Clapper Reveal: a glass clapper claps shut and opens onto a clip
FX.clapper = (t, d, o) => {
  const g = el("#front", "fx"); win(g, t, d, .2, .3);
  const c = el(g, "", "", {left: "300px", top: "1150px", width: "480px", height: "430px"});
  const bd = el(c, "glass", `<div class="mcard" style="position:absolute;left:20px;top:20px;width:436px;height:236px;border-width:0;border-radius:14px">${img(o.media)}</div>
    <div style="position:absolute;left:28px;top:270px;right:28px;display:flex;justify-content:space-between;align-items:baseline"><span class="gg w" style="font-size:58px">${esc(o.word)}</span><span class="med caps soft" style="font-size:20px">take 01</span></div>`,
    {left: 0, top: "80px", width: "480px", height: "350px", borderRadius: "24px"});
  const stripes = "repeating-linear-gradient(-55deg,#15171a 0 34px,#f2f3f5 34px 68px)";
  el(c, "", "", {left: "0px", top: "40px", width: "480px", height: "52px", borderRadius: "10px", background: stripes, border: "2px solid #fff", boxShadow: "0 0 20px rgba(255,255,255,.25)"});
  const arm = el(c, "", "", {left: "0px", top: "-14px", width: "480px", height: "52px", borderRadius: "10px", background: stripes, border: "2px solid #fff", transformOrigin: "14px 46px"});
  ft(c, {y: 420, autoAlpha: 0, rotation: 8}, {y: 0, autoAlpha: 1, rotation: -3}, t, .6, "back.out(1.3)");
  ft(arm, {rotation: -28}, {rotation: 0}, o.clapAt, .16, "power3.in");
  ft0(c, {scale: 1}, {scale: 1.07, yoyo: true, repeat: 1}, o.clapAt + .16, .1, "power1.out");
  ft(bd.querySelector(".mcard"), {clipPath: "inset(0% 0% 100% 0%)"}, {clipPath: "inset(0% 0% 0% 0%)"}, o.clapAt + .2, .5, "expo.out");
  outs(c, t + d - .4, {y: 120});
  cam(o.clapAt + .16, .08, zoomAt(1.05), "power2.out"); cam(o.clapAt + .24, .5, zoomAt(1), "expo.out");
};

// 25 Frame Break: the speaker starts inside a floor-level picture frame and rises out over its top edge
FX.framebreak = (t, d, o = {}) => {
  const X0 = 150, X1 = 930, Y0 = 900, Y1 = 1800, B = 32;
  const g = el("#behind", "fx"), f = el("#front", "fx"); win(g, t, d, .15, .3); win(f, t, d, .15, .3);
  el(g, "stagebg", "", {clipPath: `path(evenodd, "M0 0 H1080 V1920 H0 Z M${X0} ${Y0} H${X1} V${Y1} H${X0} Z")`});
  el(g, "", "", {left: (X0 - 60) + "px", top: (Y1 + 40) + "px", width: (X1 - X0 + 120) + "px", height: "60px", borderRadius: "50%", background: "radial-gradient(closest-side,rgba(255,255,255,.3),rgba(255,255,255,0))"});
  el(g, "frameb", "", {left: (X0 - B) + "px", top: (Y0 - B) + "px", width: (X1 - X0 + 2 * B) + "px", height: B + "px", borderRadius: "10px 10px 0 0"});
  el(f, "frameb", "", {left: (X0 - B) + "px", top: Y0 + "px", width: B + "px", height: (Y1 - Y0 + B) + "px", borderRadius: "0 0 0 10px"});
  el(f, "frameb", "", {left: X1 + "px", top: Y0 + "px", width: B + "px", height: (Y1 - Y0 + B) + "px", borderRadius: "0 0 10px 0"});
  el(f, "frameb", "", {left: X0 + "px", top: Y1 + "px", width: (X1 - X0) + "px", height: B + "px"});
  const clip = `polygon(0px 0px,1080px 0px,1080px ${Y0}px,${X1}px ${Y0}px,${X1}px ${Y1}px,${X0}px ${Y1}px,${X0}px ${Y0}px,0px ${Y0}px)`;
  tl.set("#subjclip", {clipPath: clip}, t); tl.set("#subjclip", {clipPath: "none"}, t + d);
  tl.set("#subjw", {transformOrigin: "540px 960px"}, t);
  ft0("#subjw", {scale: .8, y: 360}, {scale: .8, y: 360}, t, .01, "none");
  to("#subjw", {scale: 1.03, y: -16}, t + .35, .95, "expo.inOut");
  to("#subjw", {scale: 1, y: 0}, t + d - .3, .3, "power2.inOut");
  ft([g, f], {y: 120}, {y: 0}, t, .7);
  cam(t + .35, d - .7, zoomAt(1.04), "sine.inOut"); cam(t + d - .3, .3, HOME);
};

// 26 Comment Type: the speaker card moves up, a pointer types the word into a comment field and sends it
FX.commenttype = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d + .3, .2, .3);
  const p = el(g, "glass", `<div class="med" style="text-align:center;font-size:30px;margin-bottom:24px">Comments</div><div class="list"></div>
    <div class="field" style="position:absolute;left:30px;right:30px;bottom:30px;height:92px;border-radius:50px;background:rgba(255,255,255,.14);border:1.5px solid rgba(255,255,255,.5);display:flex;align-items:center;padding:0 16px 0 30px">
    <span class="dot" style="width:54px;height:54px;background:linear-gradient(#fff,#8f959e);margin-right:20px"></span><span class="tx" style="font-size:40px;color:#fff"></span><span style="width:3px;height:44px;background:#fff;margin-left:4px;box-shadow:0 0 8px #fff"></span>
    <span class="send chip" style="margin-left:auto;width:66px;height:66px;border-radius:50%;display:flex;align-items:center;justify-content:center">${ICON.send}</span></div>`,
    {left: "60px", top: "960px", width: "960px", height: "720px", padding: "30px"});
  const list = p.querySelector(".list");
  const mk = strong => el(list, "", `<span class="dot" style="width:60px;height:60px;flex:none;background:linear-gradient(#fff,#8f959e)"></span>
    <div style="flex:1">${strong ? `<div class="med" style="font-size:24px;color:#4a4f57">you</div><div class="gd" style="font-size:44px">${esc(o.word)}</div>` :
      `<div style="height:18px;width:40%;border-radius:9px;background:rgba(255,255,255,.35);margin-bottom:12px"></div><div style="height:16px;width:75%;border-radius:8px;background:rgba(255,255,255,.18)"></div>`}</div>`,
    {position: "relative", display: "flex", gap: "22px", alignItems: "center", padding: "18px 22px", borderRadius: "24px", marginBottom: "10px", overflow: "hidden", background: strong ? "linear-gradient(180deg,#ffffff,#c9ced5)" : "transparent"});
  const mine = mk(true); mk(false); mk(false);
  const tx = p.querySelector(".tx"), letters = o.word.split("");
  const ty = {n: 0}, cl = {v: 0}, show = () => tx.textContent = cl.v > .5 ? "" : letters.slice(0, Math.round(ty.n)).join("");
  ft0(ty, {n: 0}, {n: letters.length, onUpdate: show}, o.typeAt, letters.length * .07, "none");
  const send = o.typeAt + letters.length * .07 + .15;
  ft0(cl, {v: 0}, {v: 1, onUpdate: show}, send + .16, .02, "none");
  ft(p.querySelector(".send"), {scale: 1}, {scale: .82, yoyo: true, repeat: 1}, send, .08);
  ft(mine, {height: 0, autoAlpha: 0, y: 30}, {height: 112, autoAlpha: 1, y: 0}, send + .16, .5, "expo.out");
  const cur = el(g, "", ICON.cursor); ft(cur, {x: 1000, y: 1900}, {x: 915, y: 1630}, t + .3, .5, "power2.out");
  ft0(cur, {scale: 1}, {scale: .8, yoyo: true, repeat: 1}, send, .08);
  ft(p, {y: 320, autoAlpha: 0}, {y: 0, autoAlpha: 1}, t + .1, .65);
  cam(t, .65, HIGH);
};

// 27 Comment End Card: a frosted panel builds round the word and a soft light burst plays
FX.commentend = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .25, .01);
  const s = svg(g); s.style.filter = "drop-shadow(0 0 10px rgba(255,255,255,.5))"; const rays = sv(s, "g", {});
  for (let i = 0; i < 36; i++) { const a = i / 36 * 6.283; sv(rays, "line", {x1: 540 + 160 * Math.cos(a), y1: 1300 + 160 * Math.sin(a), x2: 540 + 640 * Math.cos(a), y2: 1300 + 640 * Math.sin(a),
    stroke: i % 2 ? "#ffffff" : "#8f959e", "stroke-width": i % 3 ? 3 : 7, "stroke-linecap": "round"}); }
  gsap.set(rays, {transformOrigin: "540px 1300px"}); ft(rays, {scale: .3, rotation: 0, autoAlpha: 0}, {scale: 1, rotation: 24, autoAlpha: .85}, o.wordAt, 1.6, "expo.out");
  const c = el(g, "glass", `<div class="med caps soft" style="font-size:28px;letter-spacing:.26em">comment</div>
    <div class="wb chip" style="display:inline-block;margin:18px 0 10px;padding:6px 48px 16px;border-radius:70px"><span class="wd gd tight" style="font-size:150px">${esc(o.word)}</span></div>
    <div style="display:flex;align-items:baseline;justify-content:center;gap:16px"><span class="med soft" style="font-size:34px">for the</span><span class="wh script gg" style="font-size:98px">${esc(o.what)}</span></div>`,
    {left: "100px", top: "1060px", width: "880px", padding: "40px 30px 30px", textAlign: "center", borderRadius: "44px"});
  ft(c, {y: 220, autoAlpha: 0, scale: .9}, {y: 0, autoAlpha: 1, scale: 1}, t, .65);
  ft(c.querySelector(".wb"), {scale: .4, autoAlpha: 0}, {scale: 1, autoAlpha: 1}, o.wordAt, .55, "back.out(2.2)"); textIn(c.querySelector(".wd"), o.wordAt + .1, {chars: true, st: .04});
  textIn(c.querySelector(".wh"), o.whatAt || o.wordAt + .5, {chars: true, st: .04, y: 10});
  const dm = el(g, "pill chip", `<svg viewBox="0 0 40 40" style="width:34px"><path d="M4 18 L36 4 L26 36 L18 22Z" fill="#15171a"/></svg>${esc(o.dm)}`, {left: "50%", top: "1590px", fontSize: "34px"});
  gsap.set(dm, {xPercent: -50}); ft(dm, {y: 40, autoAlpha: 0}, {y: 0, autoAlpha: 1}, o.dmAt, .5, "back.out(2)");
  cam(t, .65, HIGH);
};

// ================= the effects from the first sheets, rebuilt in the Frosted look =================

// 28 Decode: a huge word decodes out of shuffling letters
FX.decode = (t, d, o) => {
  const g = el("#front", "fx"); win(g, t, d, .01, .3);
  const sm = o.small ? txt(g, "med gg", o.small, {left: 0, top: (o.y - 60) + "px", width: "1080px", textAlign: "center", fontSize: "44px"}) : null;
  const w = txt(g, "gg tight", o.word, {left: 0, top: o.y + "px", width: "1080px", textAlign: "center", fontSize: (o.fs || 180) + "px"});
  const letters = o.word.split(""), sp = split(w, true);
  const POOL = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&";
  const st = {p: 0}; const upd = () => sp.forEach((s, k) => { if (letters[k] === " ") return; const lock = .15 + k / letters.length * .65;
    s.textContent = st.p >= lock ? letters[k] : POOL[(Math.floor(st.p * 40) * 7 + k * 13) % POOL.length]; s.style.opacity = st.p >= lock ? 1 : .55; });
  ft0(st, {p: 0}, {p: 1, onUpdate: upd}, t, .9, "none"); upd();
  ft(sp, {y: 30, autoAlpha: 0, filter: "blur(8px) " + GLOW}, {y: 0, autoAlpha: 1, filter: "blur(0px) " + GLOW, stagger: .03}, t, .4);
  if (sm) { textIn(sm, t + .2); textOut(sm, t + d - .4); }
  textOut(w, t + d - .4, {chars: true, st: .015});
  beat(t, d, 1.05);
};

// 29 Destroy: "you don't need X": the app tag shatters into glass fragments with a light ring and sparks
FX.destroy = (t, d, o) => {
  const g = el("#front", "fx"); win(g, t, d, .01, .25);
  o.items.forEach(it => {
    const W = it.w || 470, Hh = 120, cols = 7, rows = 3, html = `<div class="glass" style="position:absolute;left:0;top:0;width:${W}px;height:${Hh}px;border-radius:60px;display:flex;align-items:center;gap:20px;padding:0 34px 0 18px">
      <span class="silver" style="width:84px;height:84px;border-radius:24px;display:flex;align-items:center;justify-content:center;font-size:38px;color:#15171a">${esc(it.icon)}</span>
      <span style="font-size:58px;color:#fff">${esc(it.text)}</span></div>`;
    const holder = el(g, "", "", {left: it.x + "px", top: it.y + "px", width: W + "px", height: Hh + "px"});
    const frags = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const fw = W / cols, fh = Hh / rows;
      const fr = el(holder, "frag", html, {left: "0px", top: "0px", width: W + "px", height: Hh + "px", clipPath: `inset(${r * fh}px ${W - (c + 1) * fw}px ${Hh - (r + 1) * fh}px ${c * fw}px)`});
      frags.push([fr, c - cols / 2 + .5, r - rows / 2 + .5]);
    }
    ft(holder, {scale: .4, autoAlpha: 0, y: 40}, {scale: 1, autoAlpha: 1, y: 0}, it.at, .55, "back.out(2)");
    ft0(holder, {x: 0}, {x: 10, yoyo: true, repeat: 5}, it.breakAt - .3, .05, "none");
    frags.forEach(([fr, cx, cy]) => ft0(fr, {x: 0, y: 0, rotation: 0, autoAlpha: 1, scale: 1},
      {x: cx * (90 + rnd() * 120), y: cy * (120 + rnd() * 140) + 260 + rnd() * 200, rotation: (rnd() - .5) * 220, autoAlpha: 0, scale: .6 + rnd() * .3}, it.breakAt, .9, "power2.out"));
    const ring = el(g, "", "", {left: (it.x + W / 2 - 150) + "px", top: (it.y + Hh / 2 - 150) + "px", width: "300px", height: "300px", borderRadius: "50%", border: "6px solid #fff", boxShadow: "0 0 40px #fff"});
    gsap.set(ring, {autoAlpha: 0}); ft0(ring, {scale: .2, autoAlpha: 1}, {scale: 1.8, autoAlpha: 0}, it.breakAt, .5, "power2.out");
    for (let k = 0; k < 14; k++) { const p = el(g, "", "", {left: (it.x + W / 2) + "px", top: (it.y + Hh / 2) + "px", width: "10px", height: "10px", borderRadius: "50%", background: "#fff", boxShadow: "0 0 12px #fff"});
      const a = rnd() * 6.283, r = 160 + rnd() * 220; gsap.set(p, {autoAlpha: 0}); ft0(p, {x: 0, y: 0, autoAlpha: 1, scale: 1}, {x: Math.cos(a) * r, y: Math.sin(a) * r, autoAlpha: 0, scale: .2}, it.breakAt, .6, "power2.out"); }
    cam(it.breakAt, .06, zoomAt(1.06), "power2.out"); cam(it.breakAt + .06, .45, zoomAt(1), "expo.out");
  });
};

// 30 Big Number: a huge number counts down behind the head and lands with a light ring
FX.bignumber = (t, d, o) => {
  const g = el("#behind", "fx"), f = el("#front", "fx"); win(g, t, d, .15, .3); win(f, t, d, .15, .3);
  const k = txt(f, "kick", o.kick, {left: 0, top: "200px", width: "1080px", textAlign: "center", fontSize: "30px"}); textIn(k, t + .05, {st: .1});
  const n = el(g, "gg tight", "", {left: 0, top: "260px", width: "1080px", textAlign: "center", fontSize: "400px"});
  const c = {v: o.from}; const fmt = v => o.prefix + Math.round(v).toLocaleString("en-IN");
  n.textContent = fmt(o.from); ft0(c, {v: o.from}, {v: o.to, onUpdate: () => n.textContent = fmt(c.v)}, t + .1, o.landAt - t - .1, "power3.in");
  ft(n, {scale: 1.4, autoAlpha: 0}, {scale: 1, autoAlpha: 1}, t, .5);
  ft0(n, {scale: 1.18}, {scale: 1}, o.landAt, .5, "back.out(2.5)");
  const ring = el(g, "", "", {left: "290px", top: "260px", width: "500px", height: "500px", borderRadius: "50%", border: "8px solid #fff", boxShadow: "0 0 60px rgba(255,255,255,.7)"});
  gsap.set(ring, {autoAlpha: 0}); ft0(ring, {scale: .3, autoAlpha: 1}, {scale: 1.6, autoAlpha: 0}, o.landAt, .7, "power2.out");
  to(n, {y: -60, autoAlpha: 0}, t + d - .4, .35, "power2.in"); textOut(k, t + d - .4);
  cam(o.landAt, .06, zoomAt(1.07), "power2.out"); cam(o.landAt + .06, Math.max(.3, d - (o.landAt - t) - .1), zoomAt(1), "expo.out");
};

// 31 Search: a glass search bar types the words and results slide in
FX.search = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  const bar = el(g, "glass", `${ICON.search}<span class="q" style="font-size:44px;margin-left:18px;color:#fff;white-space:pre"></span><span style="width:3px;height:48px;background:#fff;margin-left:4px;box-shadow:0 0 8px #fff"></span>
    <span class="go chip pill" style="margin-left:auto;height:70px;font-size:28px">Search</span>`, {left: "60px", top: "260px", width: "960px", height: "116px", borderRadius: "60px", display: "flex", alignItems: "center", padding: "0 22px 0 36px"});
  const q = bar.querySelector(".q"), L = o.q.split(""), ty = {n: 0};
  ft0(ty, {n: 0}, {n: L.length, onUpdate: () => q.textContent = L.slice(0, Math.round(ty.n)).join("")}, o.typeAt, L.length * .045, "none");
  const enter = o.typeAt + L.length * .045 + .15;
  ft(bar, {y: -80, autoAlpha: 0, scaleX: .6}, {y: 0, autoAlpha: 1, scaleX: 1}, t, .6);
  ft0(bar.querySelector(".go"), {scale: 1}, {scale: .88, yoyo: true, repeat: 1}, enter, .08);
  const res = el(g, "glass", (o.results || ["", "", ""]).map((r, i) => `<div style="display:flex;gap:18px;align-items:center;padding:16px 0;border-bottom:${i < 2 ? "1.5px solid rgba(255,255,255,.15)" : "0"}">
    <span class="silver" style="width:56px;height:56px;border-radius:14px;flex:none"></span><div style="flex:1">${r ? `<div style="font-size:34px;color:#fff;margin-bottom:8px">${esc(r)}</div>` : `<div style="height:20px;width:${70 - i * 15}%;border-radius:10px;background:rgba(255,255,255,.7);margin-bottom:12px"></div>`}
    <div style="height:14px;width:${90 - i * 10}%;border-radius:7px;background:rgba(255,255,255,.25)"></div></div></div>`).join(""), {left: "60px", top: "400px", width: "960px", padding: "10px 36px"});
  ft(res, {y: -30, autoAlpha: 0, clipPath: "inset(0% 0% 100% 0%)"}, {y: 0, autoAlpha: 1, clipPath: "inset(0% 0% 0% 0%)"}, enter + .1, .55);
  outs([bar, res], t + d - .42);
  beat(t, d, 1.04);
};

// 32 Pill: the key words land as a white pill and a pointer clicks it
FX.pill = (t, d, o) => {
  const g = el("#front", "fx"); win(g, t, d, .01, .3);
  const p = el(g, "pill chip", "", {left: "50%", top: o.y + "px", height: "110px", fontSize: "64px", padding: "0 54px", borderRadius: "60px"}); gsap.set(p, {xPercent: -50});
  const w = txt(p, "gd", o.text);
  ft(p, {scale: .3, autoAlpha: 0, y: 80, rotation: -6}, {scale: 1, autoAlpha: 1, y: 0, rotation: 0}, o.at, .6, "back.out(2)"); textIn(w, o.at + .1, {st: .06, y: 20});
  const cur = el(g, "", ICON.cursor); ft(cur, {x: 980, y: o.y + 300, autoAlpha: 0}, {x: 700, y: o.y + 60, autoAlpha: 1}, o.clickAt - .45, .4, "power2.out");
  ft0(cur, {scale: 1}, {scale: .8, yoyo: true, repeat: 1}, o.clickAt, .08); ft0(p, {scale: 1}, {scale: .9, yoyo: true, repeat: 1}, o.clickAt, .08);
  const ring = el(g, "", "", {left: "640px", top: (o.y - 10) + "px", width: "120px", height: "120px", borderRadius: "50%", border: "4px solid #fff", boxShadow: "0 0 20px #fff"});
  gsap.set(ring, {autoAlpha: 0}); ft0(ring, {scale: .2, autoAlpha: 1}, {scale: 2, autoAlpha: 0}, o.clickAt, .5);
  outs([p, cur], t + d - .4);
  beat(t, d, 1.05);
};

// 33 Progress: a glass progress bar fills to 100% and turns to ready
FX.progress = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .15, .25);
  const c = el(g, "glass", `<div style="display:flex;justify-content:space-between;align-items:baseline;height:70px;margin-bottom:22px;position:relative"><span class="lb med" style="font-size:34px;position:relative;width:500px;height:50px"></span><span class="pc gg" style="font-size:56px">0%</span></div>
    <div style="height:26px;border-radius:13px;background:rgba(255,255,255,.14);overflow:hidden;position:relative"><div class="fill" style="position:absolute;left:0;top:0;bottom:0;width:100%;border-radius:13px;background:linear-gradient(90deg,#8f959e,#fff);box-shadow:0 0 20px #fff;transform-origin:0 50%"></div></div>`,
    {left: "90px", top: "250px", width: "900px", padding: "30px 40px 40px"});
  const lb = c.querySelector(".lb"), pc = c.querySelector(".pc"), fill = c.querySelector(".fill"), v = {p: 0};
  const L = [el(lb, "", esc(o.label) + "…", {left: 0, top: 0}), el(lb, "", "Ready ✓", {left: 0, top: 0})]; swap(L, [t, t + d - .45]);
  ft(c, {y: -60, autoAlpha: 0, scale: .9}, {y: 0, autoAlpha: 1, scale: 1}, t, .4);
  gsap.set(fill, {scaleX: 0});
  ft0(v, {p: 0}, {p: 100, onUpdate: () => { pc.textContent = Math.round(v.p) + "%"; gsap.set(fill, {scaleX: v.p / 100}); }}, t + .15, d - .65, "power2.inOut");
  ft0(c, {scale: 1.04}, {scale: 1}, t + d - .45, .3, "back.out(2)");
  beat(t, d, 1.04);
};

// 34 Byline: a name tag slides in beside the speaker with a glowing line
FX.byline = (t, d, o) => {
  const g = el("#front", "fx"); win(g, t, d, .01, .3);
  const line = el(g, "", "", {left: "60px", top: "1340px", width: "8px", height: "190px", borderRadius: "4px", background: "linear-gradient(#fff,#8f959e)", boxShadow: "0 0 18px #fff", transformOrigin: "50% 0"});
  const n = el(g, "pill chip", "", {left: "92px", top: "1340px", height: "100px", fontSize: "54px", borderRadius: "22px"}); const nw = txt(n, "gd", o.name);
  const s = el(g, "pill glass", "", {left: "92px", top: "1456px", height: "70px", fontSize: "32px", borderRadius: "18px"}); const sw = txt(s, "gg", o.sub);
  ft(line, {scaleY: 0}, {scaleY: 1}, o.at, .4);
  ft(n, {clipPath: "inset(0% 100% 0% 0%)", x: -30}, {clipPath: "inset(0% 0% 0% 0%)", x: 0}, o.at + .1, .6); textIn(nw, o.at + .2, {st: .05, y: 20});
  ft(s, {clipPath: "inset(0% 100% 0% 0%)", x: -30}, {clipPath: "inset(0% 0% 0% 0%)", x: 0}, o.subAt, .6); textIn(sw, o.subAt + .1, {st: .05, y: 16});
  to([n, s], {x: -60, autoAlpha: 0, stagger: .05}, t + d - .4, .35, "power2.in"); to(line, {scaleY: 0}, t + d - .4, .3, "power2.in");
  beat(t, d, 1.04);
};

// 35 Stamp: a silver stamp slams onto the key word; the camera kicks and dust bursts
FX.stamp = (t, d, o) => {
  const g = el("#front", "fx"); win(g, t, d, .01, .25);
  const s = el(g, "silver", "", {left: "50%", top: o.y + "px", padding: "10px 60px 18px", borderRadius: "28px", border: "8px solid #fff", fontSize: "170px", whiteSpace: "nowrap"}); gsap.set(s, {xPercent: -50});
  txt(s, "gd tight", o.word);
  ft(s, {scale: 2.6, rotation: -16, autoAlpha: 0}, {scale: 1, rotation: -6, autoAlpha: 1}, o.at, .22, "power4.in");
  ft0(s, {scale: 1}, {scale: 1.06, yoyo: true, repeat: 1}, o.at + .22, .07);
  for (let k = 0; k < 18; k++) { const p = el(g, "", "", {left: "540px", top: (o.y + 110) + "px", width: (6 + rnd() * 10) + "px", height: (6 + rnd() * 10) + "px", borderRadius: "50%", background: "rgba(255,255,255,.9)", boxShadow: "0 0 10px #fff"});
    const a = rnd() * 6.283, r = 240 + rnd() * 200; gsap.set(p, {autoAlpha: 0}); ft0(p, {x: 0, y: 0, autoAlpha: 1}, {x: Math.cos(a) * r, y: Math.sin(a) * r * .6, autoAlpha: 0}, o.at + .22, .7, "power2.out"); }
  cam(o.at + .22, .05, {x: 14, y: -10, scale: 1.04}, "none"); cam(o.at + .27, .06, {x: -10, y: 8}, "none"); cam(o.at + .33, .4, HOME, "expo.out");
  outs(s, t + d - .35, {y: 30, scale: .9});
};

// 36 Pile: folder cards drop in and pile up one by one
FX.pile = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  if (o.kick) { const kw = txt(g, "gg tight", o.kick, {left: 0, top: "170px", width: "1080px", textAlign: "center", fontSize: "96px"}); textIn(kw, o.kickAt, {chars: true, st: .03}); textOut(kw, t + d - .42, {chars: true, st: .01}); }
  const cards = o.items.map((it, i) => {
    const c = el(g, "glass", `<span class="chip" style="width:76px;height:76px;border-radius:20px;display:flex;align-items:center;justify-content:center">${ICON.folder}</span><span style="font-size:52px;color:#fff">${esc(it.name)}</span>`,
      {left: "200px", top: (300 + i * 150) + "px", width: "680px", height: "130px", display: "flex", alignItems: "center", gap: "26px", padding: "0 30px", borderRadius: "30px", zIndex: 10 + i});
    ft(c, {y: -700, rotation: (i % 2 ? 1 : -1) * 18, autoAlpha: 0}, {y: 0, rotation: (i % 2 ? 1 : -1) * 3, autoAlpha: 1}, it.at, .55, "back.out(1.2)");
    return c;
  });
  outs(cards, t + d - .45, {st: .03});
  beat(t, d, 1.04);
};

// 37 Prompt: a prompt box types itself and sends; the text flies up as a sent bubble
FX.prompt = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  const b = el(g, "glass", `<div class="ph med soft" style="font-size:36px;position:absolute;left:36px;top:34px">Ask anything</div><div class="tx" style="font-size:46px;line-height:1.25;min-height:120px;color:#fff"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px"><div style="display:flex;gap:12px">${["+", "◎"].map(s => `<span class="glass" style="width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:30px">${s}</span>`).join("")}</div>
    <span class="send chip" style="width:76px;height:76px;border-radius:50%;display:flex;align-items:center;justify-content:center">${ICON.send}</span></div>`,
    {left: "70px", top: "240px", width: "940px", padding: "34px 36px 30px", borderRadius: "40px"});
  const tx = b.querySelector(".tx"), ph = b.querySelector(".ph"), L = o.text.split(""), ty = {n: 0}, cl = {v: 0};
  const show = () => { tx.textContent = cl.v > .5 ? "" : L.slice(0, Math.round(ty.n)).join(""); ph.style.opacity = ty.n > .5 && cl.v < .5 ? 0 : 1; };
  ft0(ty, {n: 0}, {n: L.length, onUpdate: show}, o.typeAt, L.length * .055, "none");
  const send = o.typeAt + L.length * .055 + .2;
  ft(b, {y: -60, autoAlpha: 0, scale: .92}, {y: 0, autoAlpha: 1, scale: 1}, t, .6);
  ft0(b.querySelector(".send"), {scale: 1}, {scale: .82, yoyo: true, repeat: 1}, send, .08);
  const bub = el(g, "chip", "", {right: "80px", top: "620px", padding: "22px 34px", borderRadius: "34px 34px 8px 34px", fontSize: "40px", maxWidth: "800px"});
  txt(bub, "gd", o.text); gsap.set(bub, {autoAlpha: 0});
  ft0(cl, {v: 0}, {v: 1, onUpdate: show}, send + .1, .02, "none");
  ft0(bub, {y: 60, autoAlpha: 0, scale: .7}, {y: 0, autoAlpha: 1, scale: 1}, send + .1, .6, "expo.out");
  show();
  outs([b, bub], t + d - .42);
  beat(t, d, 1.04);
};

// 38 Count-Up: a big number counts up beside the speaker with its label
FX.countup = (t, d, o) => {
  const g = el("#front", "fx"); win(g, t, d, .01, .3);
  const n = el(g, "gg tight", String(o.from || 0), {left: "50px", top: "430px", width: "360px", textAlign: "center", fontSize: "320px"});
  const lb = txt(g, "gg tight", o.label, {left: "50px", top: "760px", width: "360px", textAlign: "center", fontSize: "62px"});
  const c = {v: o.from || 0}; let last = -1;
  ft(n, {scale: .5, autoAlpha: 0}, {scale: 1, autoAlpha: 1}, t, .5, "back.out(1.6)");
  ft0(c, {v: o.from || 0}, {v: o.to, onUpdate: () => { const r = Math.round(c.v); if (r !== last) { n.textContent = r; last = r; } }}, o.countAt, o.countD || .9, "power1.inOut");
  for (let k = 1; k <= o.to; k++) ft0(n, {scale: 1.15}, {scale: 1}, o.countAt + (k - .5) / o.to * (o.countD || .9), .2, "power2.out");
  textIn(lb, o.labelAt, {st: .06});
  outs([n, lb], t + d - .4);
  beat(t, d, 1.05);
};

// 39 Steps: the step number sits in a filling ring and each tool lands as a glass chip
FX.steps = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .35); const n = o.items.length;
  const ring = el(g, "glass", `<svg width="220" height="220" style="position:absolute;left:0;top:0;filter:drop-shadow(0 0 10px rgba(255,255,255,.6))"><circle cx="110" cy="110" r="88" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="12"/>
    <circle class="pr" cx="110" cy="110" r="88" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" transform="rotate(-90 110 110)"/></svg>`,
    {left: "60px", top: "200px", width: "220px", height: "220px", borderRadius: "50%"});
  const pr = ring.querySelector(".pr"), C = 2 * Math.PI * 88; gsap.set(pr, {strokeDasharray: C, strokeDashoffset: C});
  const nums = o.items.map((_, i) => el(ring, "gg", String(i + 1), {left: 0, top: "42px", width: "220px", textAlign: "center", fontSize: "120px"}));
  nums.forEach(x => gsap.set(x, {autoAlpha: 0}));
  ft(ring, {scale: 0, rotation: -90, autoAlpha: 0}, {scale: 1, rotation: 0, autoAlpha: 1}, t, .6, "back.out(1.6)");
  const chips = [];
  o.items.forEach((it, i) => {
    to(pr, {strokeDashoffset: C * (1 - (i + 1) / n)}, it.at, .5, "expo.out");
    ft0(nums[i], {scale: 1.4, autoAlpha: 0}, {scale: 1, autoAlpha: 1}, it.at, .35, "back.out(2)");
    if (i) tl.set(nums[i - 1], {autoAlpha: 0}, it.at);
    const chip = el(g, "glass", `<span style="font-size:44px;color:#fff">${esc(it.name)}</span><span class="med soft" style="font-size:24px;margin-left:14px">${esc(it.sub)}</span>`,
      {left: "310px", top: (196 + i * 104) + "px", height: "88px", display: "flex", alignItems: "center", padding: "0 30px", borderRadius: "26px"});
    ft(chip, {x: -60, autoAlpha: 0, scale: .85}, {x: 0, autoAlpha: 1, scale: 1}, it.at, .5, "back.out(1.8)");
    chips.push(chip);
  });
  outs([ring, ...chips], t + d - .45, {st: .03});
  beat(t, d, 1.04);
};

// 40 Allow: an "app wants to" card: switches flip on and Approve is clicked
FX.allow = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  const c = el(g, "glass", `<div style="display:flex;align-items:center;gap:20px;margin-bottom:26px"><span class="silver" style="width:80px;height:80px;border-radius:22px;display:flex;align-items:center;justify-content:center;font-size:44px;color:#15171a">${esc(o.app[0])}</span>
    <div><div style="font-size:44px;color:#fff">${esc(o.app)}</div><div class="med soft" style="font-size:28px">wants to</div></div></div>` +
    o.rows.map(r => `<div class="row" style="height:84px;justify-content:space-between;border-top:1.5px solid rgba(255,255,255,.14)">${esc(r)}<span class="tg"><b></b><i></i></span></div>`).join("") +
    `<div class="ap chip pill" style="margin-top:24px;height:88px;font-size:36px;border-radius:24px">Approve</div>`, {left: "110px", top: "200px", width: "860px", padding: "34px 40px 38px"});
  ft(c, {y: -80, autoAlpha: 0, scale: .88, rotationX: -25}, {y: 0, autoAlpha: 1, scale: 1, rotationX: 0}, t, .7);
  c.querySelectorAll(".tg").forEach((tg, i) => { ft(tg.querySelector("i"), {x: 0}, {x: 36}, o.flips[i], .25, "back.out(2)"); ft(tg.querySelector("b"), {opacity: 0}, {opacity: 1}, o.flips[i], .2); });
  const cur = el(g, "", ICON.cursor); ft(cur, {x: 980, y: 1000, autoAlpha: 0}, {x: 600, y: 410 + o.rows.length * 84, autoAlpha: 1}, o.approveAt - .5, .45, "power2.out");
  const ap = c.querySelector(".ap"); ft0(ap, {scale: 1}, {scale: .92, yoyo: true, repeat: 1}, o.approveAt, .08); ft0(cur, {scale: 1}, {scale: .8, yoyo: true, repeat: 1}, o.approveAt, .08);
  tl.set(ap, {textContent: "Approved ✓"}, o.approveAt + .1);
  outs([c, cur], t + d - .42);
  beat(t, d, 1.04);
};

// 41 Prints: photo prints drop and settle on the board above the speaker
FX.prints = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  if (o.kick) { const k = txt(g, "gg tight", o.kick, {left: 0, top: "170px", width: "1080px", textAlign: "center", fontSize: "88px"}); textIn(k, o.kickAt, {chars: true, st: .03}); textOut(k, t + d - .42, {chars: true, st: .01}); }
  const P = [[130, 400, -8], [410, 370, 3], [690, 410, 9]];
  const ps = o.at.map((a, i) => { const p = el(g, "paper", `<div class="mcard" style="position:absolute;left:14px;top:14px;width:232px;height:300px;border-width:0;border-radius:3px;box-shadow:none">${img(o.media[i])}</div>`,
      {left: P[i][0] + "px", top: P[i][1] + "px", width: "260px", height: "360px", borderRadius: "6px", boxShadow: "0 0 40px rgba(255,255,255,.2)"});
    el(p, "", "", {left: "100px", top: "-16px", width: "60px", height: "34px", background: "rgba(255,255,255,.55)", transform: "rotate(-4deg)"});
    ft(p, {y: -600, rotation: P[i][2] * 4, autoAlpha: 0, scale: 1.3}, {y: 0, rotation: P[i][2], autoAlpha: 1, scale: 1}, a, .6, "back.out(1.4)"); return p; });
  outs(ps, t + d - .42, {st: .04});
  beat(t, d, 1.04);
};

// 42 Terminal: a glass terminal types a command and prints its results line by line
FX.terminal = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  const c = el(g, "glass", `<div style="display:flex;gap:10px;align-items:center;margin-bottom:22px">${[.9, .6, .35].map(a => `<span class="dot" style="background:rgba(255,255,255,${a})"></span>`).join("")}<span class="med soft" style="margin-left:14px;font-size:24px">terminal</span></div><div class="lines"></div>`,
    {left: "70px", top: "220px", width: "940px", minHeight: "430px", padding: "26px 40px 34px", borderRadius: "30px"});
  const box = c.querySelector(".lines");
  ft(c, {y: -60, autoAlpha: 0, scale: .9}, {y: 0, autoAlpha: 1, scale: 1}, t, .6);
  o.lines.forEach(l => {
    const r = el(box, "term", "", {display: "flex", gap: "16px"});
    if (l.cmd) { r.innerHTML = `<span class="soft">$</span><span class="tx"></span>`; const tx = r.querySelector(".tx"), L = l.text.split(""), ty = {n: 0};
      ft0(ty, {n: 0}, {n: L.length, onUpdate: () => tx.textContent = L.slice(0, Math.round(ty.n)).join("")}, l.at, L.length * .045, "none"); gsap.set(r, {autoAlpha: 0}); tl.set(r, {autoAlpha: 1}, l.at); }
    else { r.innerHTML = `<span style="color:#fff;text-shadow:0 0 10px #fff">✓</span><span style="color:#fff">${esc(l.text)}</span>`; ft(r, {x: -30, autoAlpha: 0}, {x: 0, autoAlpha: 1}, l.at, .4); }
  });
  outs(c, t + d - .42);
  beat(t, d, 1.03);
};

// 43 Headline: a search types itself, then the answer lands as a big two-tier headline
FX.headline = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  const bar = el(g, "glass", `${ICON.search}<span class="q" style="font-size:40px;margin-left:16px;color:#fff;white-space:pre"></span>`, {left: "110px", top: "220px", width: "860px", height: "100px", borderRadius: "50px", display: "flex", alignItems: "center", padding: "0 34px"});
  const q = bar.querySelector(".q"), L = o.q.split(""), ty = {n: 0};
  ft(bar, {y: -60, autoAlpha: 0}, {y: 0, autoAlpha: 1}, t, .5); ft0(ty, {n: 0}, {n: L.length, onUpdate: () => q.textContent = L.slice(0, Math.round(ty.n)).join("")}, o.typeAt, L.length * .05, "none");
  const h = el(g, "", "", {left: 0, top: "360px", width: "1080px", height: "320px", textAlign: "center"});
  const a = txt(h, "med gg", o.small, {fontSize: "54px", display: "block"}), b = txt(h, "gg tight", o.big, {fontSize: "170px", display: "block"});
  textIn(a, o.smallAt, {st: .06}); textIn(b, o.bigAt, {chars: true, st: .04, scale: 1.4});
  const ul = el(h, "", "", {left: "290px", top: "300px", width: "500px", height: "8px", borderRadius: "4px", background: "linear-gradient(90deg,transparent,#fff,transparent)", boxShadow: "0 0 16px #fff", transformOrigin: "50% 50%"});
  ft(ul, {scaleX: 0}, {scaleX: 1}, o.bigAt + .3, .5);
  outs(bar, t + d - .42); textOut(a, t + d - .42); textOut(b, t + d - .42, {chars: true, st: .015}); to(ul, {scaleX: 0}, t + d - .42, .3);
  beat(t, d, 1.04);
};

// 44 Versus: two cards face off; the loser drops away and the winner glows
FX.versus = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  const mk = (x, s, sub) => { const c = el(g, "glass", `<div class="med caps soft" style="font-size:22px;margin-bottom:10px">${esc(sub)}</div>`, {left: x + "px", top: "250px", width: "400px", height: "300px", padding: "30px", textAlign: "center", borderRadius: "34px"});
    const w = txt(c, "gg tight", s, {fontSize: "96px", display: "block", marginTop: "40px"}); return [c, w]; };
  const [L, lw] = mk(70, o.left, o.leftSub), [R, rw] = mk(610, o.right, o.rightSub);
  const vs = el(g, "chip", "VS", {left: "490px", top: "350px", width: "100px", height: "100px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "36px"});
  ft(L, {x: -500, autoAlpha: 0, rotation: -10}, {x: 0, autoAlpha: 1, rotation: -3}, o.leftAt, .6, "back.out(1.3)"); textIn(lw, o.leftAt + .15, {chars: true, st: .03});
  ft(R, {x: 500, autoAlpha: 0, rotation: 10}, {x: 0, autoAlpha: 1, rotation: 3}, o.rightAt, .6, "back.out(1.3)"); textIn(rw, o.rightAt + .15, {chars: true, st: .03});
  ft(vs, {scale: 0, rotation: -180}, {scale: 1, rotation: 0}, t + .2, .5, "back.out(2)");
  to(L, {y: 700, rotation: -24, autoAlpha: 0}, o.winAt, .45, "power3.in");
  ft0(R, {scale: 1, rotation: 3, x: 0}, {scale: 1.12, rotation: 0, x: -270, boxShadow: "0 0 80px rgba(255,255,255,.45)"}, o.winAt + .3, .6, "back.out(1.8)");
  to(vs, {scale: 0, autoAlpha: 0}, o.winAt, .25, "power2.in");
  outs(R, t + d - .4);
  beat(t, d, 1.04);
};

// 45 Follow: a profile card's button flips from one state to the next under a pointer
FX.follow = (t, d, o) => {
  const g = el("#over", "fx"); win(g, t, d, .2, .3);
  const c = el(g, "glass", `<div style="display:flex;align-items:center;gap:26px"><div class="mcard" style="width:130px;height:130px;border-radius:50%;flex:none">${img(o.media)}</div>
    <div style="flex:1"><div style="font-size:50px;color:#fff">${esc(o.name)}</div><div class="med soft" style="font-size:28px;margin-top:6px">${esc(o.sub)}</div></div>
    <div class="bt" style="position:relative;width:200px;height:84px"></div></div>`, {left: "70px", top: "240px", width: "940px", padding: "34px 40px", borderRadius: "36px"});
  const bt = c.querySelector(".bt");
  const b1 = el(bt, "pill chip", esc(o.from), {position: "absolute", left: 0, top: 0, width: "200px", height: "84px", fontSize: "32px", borderRadius: "24px"});
  const b2 = el(bt, "pill glass", `${esc(o.to)} ✓`, {position: "absolute", left: 0, top: 0, width: "200px", height: "84px", fontSize: "32px", borderRadius: "24px"});
  ft(c, {y: -80, autoAlpha: 0, scale: .9}, {y: 0, autoAlpha: 1, scale: 1}, t, .6);
  gsap.set(b2, {autoAlpha: 0, rotationX: -90}); ft0(b1, {rotationX: 0, autoAlpha: 1}, {rotationX: 90, autoAlpha: 0}, o.flipAt, .2, "power2.in"); ft0(b2, {rotationX: -90, autoAlpha: 0}, {rotationX: 0, autoAlpha: 1}, o.flipAt + .2, .3, "back.out(2)");
  const cur = el(g, "", ICON.cursor); ft(cur, {x: 1000, y: 700, autoAlpha: 0}, {x: 880, y: 370, autoAlpha: 1}, o.flipAt - .5, .45, "power2.out"); ft0(cur, {scale: 1}, {scale: .8, yoyo: true, repeat: 1}, o.flipAt, .08);
  outs([c, cur], t + d - .42);
  beat(t, d, 1.04);
};

// ================= 3 caption styles (keywords only; each carries its own glass plate) =================
FX.caption = (t, d, o) => {
  const g = el("#front", "fx"); win(g, t, d, .01, .25);
  const plate = el(g, "glass", "", {left: "50%", top: (o.y || 1290) + "px", padding: o.style === "bold" ? "16px 40px 22px" : "18px 46px 26px", borderRadius: "34px", textAlign: "center", whiteSpace: "nowrap"});
  gsap.set(plate, {xPercent: -50}); ft(plate, {scale: .85, autoAlpha: 0, y: 30}, {scale: 1, autoAlpha: 1, y: 0}, t, .45, "back.out(1.6)");
  if (o.style === "bold") {
    o.words.forEach((w, i) => { const s = txt(plate, "w", (i ? " " : "") + w.w, {fontSize: "96px", letterSpacing: "-.03em", color: "#fff", textShadow: "0 0 24px rgba(255,255,255,.35)"});
      ft(s, {y: 40, scale: 1.3, autoAlpha: 0, filter: "blur(10px)"}, {y: 0, scale: 1, autoAlpha: 1, filter: "blur(0px)"}, w.at, .45, "back.out(2)"); });
  } else {
    const lead = txt(plate, o.style === "script" ? "script gg" : "med gg", o.lead, {fontSize: o.style === "script" ? "92px" : "46px", display: "block", lineHeight: "1.1"});
    const key = txt(plate, "gg tight", o.key, {fontSize: "128px", display: "block", marginTop: o.style === "script" ? "-30px" : "4px"});
    textIn(lead, t + .05, {st: .07, y: 20}); textIn(key, o.keyAt, {chars: true, st: .04, scale: 1.4});
  }
  outs(plate, t + d - .3, {y: -20, d: .3});
};
// 46 Glass Blinds (background): frosted glass slats swing shut behind the speaker, a light sheen runs across, then they swing open again
FX.blinds = (t, d, o = {}) => {
  const g = el("#behind", "fx"); win(g, t, d, .01, .3); gsap.set(g, {perspective: 1400});
  const n = o.slats || 8, w = 1080 / n, cx = FACE.x, slats = [];
  for (let i = 0; i < n; i++) {
    const s = el(g, "slat", "", {left: (i * w) + "px", top: "0px", width: (w + 1) + "px", height: "1920px"});
    el(s, "slatsheen"); slats.push(s);
    const dist = Math.abs(i * w + w / 2 - cx) / 540;
    ft(s, {rotationY: i * w + w / 2 < cx ? -88 : 88, autoAlpha: 0}, {rotationY: 0, autoAlpha: 1}, t + .04 + dist * .32, .7, "expo.out");
  }
  ft(slats.map(s => s.firstChild), {xPercent: -120}, {xPercent: 120, stagger: .05}, t + .55, Math.max(.6, d - 1.3), "sine.inOut");
  slats.forEach((s, i) => to(s, {rotationY: i * w + w / 2 < cx ? 88 : -88, autoAlpha: 0}, t + d - .5 + Math.abs(i - n / 2) * .025, .4, "power3.in"));
  beat(t, d, 1.04);
};

// 47 Marquee Wall (text behind the speaker): rows of huge words slide across behind you in opposite directions, solid and outline rows alternating
FX.marquee = (t, d, o) => {
  const g = el("#behind", "fx"); win(g, t, d, .2, .3);
  el(g, "frost");
  const rows = o.rows, top0 = o.y || 330, gap = o.gap || 250, dark = o.ink === "dark";
  rows.forEach((s, r) => {
    const line = (s + "  \u2022  ").repeat(4);
    const e = el(g, "mq " + (r % 2 ? (dark ? "mqo dk" : "mqo") : (dark ? "gd" : "gg")), esc(line), {left: "0px", top: (top0 + r * gap) + "px", fontSize: (o.fs || 230) + "px"});
    const dir = r % 2 ? 1 : -1, x0 = dir < 0 ? -80 : -1500, x1 = x0 + dir * (o.travel || 520);
    ft(e, {x: x0 - dir * 500, autoAlpha: 0, filter: "blur(16px)"}, {x: x0, autoAlpha: 1, filter: "blur(0px)"}, t + r * .09, .8, "expo.out");
    to(e, {x: x1}, t + .8 + r * .09, Math.max(.3, d - 1.2), "none");
    to(e, {autoAlpha: 0, filter: "blur(14px)", y: -30}, t + d - .4 + r * .03, .35, "power2.in");
  });
  beat(t, d, 1.05);
};

// 48 Glass Divider (split screen): a glowing glass bar draws down the middle, you slide into the left half and a picture panel with a headline fills the right
FX.divider = (t, d, o = {}) => {
  LAYS.push([t, t + d]);
  const side = o.side === "right" ? 1 : -1, px = side < 0 ? 540 : 0;
  cam(t + .15, .7, {x: side * 270, y: 0, scale: 1, rotation: 0, clipPath: "inset(0px 270px 0px 270px round 0px)"});
  cam(t + d - .6, .6, HOME);
  const g = el("#over", "fx"); win(g, t, d, .01, .3);
  const pan = el(g, "stagebg2", "", {left: px + "px", top: "0px", width: "540px", height: "1920px"});
  ft(pan, {xPercent: side < 0 ? 100 : -100}, {xPercent: 0}, t + .15, .7, "expo.inOut");
  to(pan, {xPercent: side < 0 ? 100 : -100}, t + d - .6, .6, "expo.inOut");
  const card = el(g, "mcard", img(o.pic || 0), {left: (px + 60) + "px", top: (o.y || 560) + "px", width: "420px", height: "600px"});
  ft(card, {y: 160, rotation: side * -8, scale: .8, autoAlpha: 0}, {y: 0, rotation: side * -3, scale: 1, autoAlpha: 1}, t + .55, .8, "expo.out");
  to(card, {y: "-=24", rotation: side * -1}, t + 1.35, Math.max(.2, d - 2), "sine.inOut");
  outs(card, t + d - .7, {y: 60, d: .3});
  const head = el(g, "", "", {left: px + "px", top: ((o.y || 560) + 640) + "px", width: "540px", textAlign: "center"});
  const k = o.kicker ? txt(head, "script gg", o.kicker, {fontSize: "78px", display: "block", lineHeight: "1"}) : null;
  const h = txt(head, "gg tight", o.text || "", {fontSize: (o.fs || 96) + "px", display: "block"});
  if (k) { textIn(k, t + .8, {st: .06, y: 20}); textOut(k, t + d - .75); }
  textIn(h, t + .95, {chars: (o.text || "").length < 12, st: .035}); textOut(h, t + d - .75, {st: .015});
  const bar = el(g, "gbar", "", {left: "531px", top: "0px", width: "18px", height: "1920px"});
  ft(bar, {scaleY: 0, autoAlpha: 0}, {scaleY: 1, autoAlpha: 1}, t, .6, "expo.inOut");
  to(bar, {scaleY: 0, autoAlpha: 0}, t + d - .45, .4, "power3.in");
};

window.FX = FX; window.label = label; window.layout = layout; window.tl = tl;

// moving dark background: soft light wisps drift for the whole video (deterministic)
function background(T) {
  const b = $("#bg"); if (!b || b.querySelector(".wisp")) return;
  [[-200, 200, 900, .10, 260, 180], [500, 900, 800, .08, -240, -160], [100, 1300, 700, .06, 200, -220]].forEach(([x, y, r, a, dx, dy]) => {
    const w = el(b, "wisp", "", {left: x + "px", top: y + "px", width: r + "px", height: r + "px", borderRadius: "50%",
      background: `radial-gradient(closest-side, rgba(255,255,255,${a}), rgba(255,255,255,0))`});
    tl.fromTo(w, {x: 0, y: 0}, {x: dx, y: dy, duration: T, ease: "sine.inOut", immediateRender: false}, 0);
  });
}
window.background = background;
