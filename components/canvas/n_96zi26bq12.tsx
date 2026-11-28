"use client";

// Manifesto A · the goal as one large paragraph, each word rising out of a blur as you scroll. Its
// opening promise, "one-day website delivery the new normal", carries the wall headline's live
// ember-and-amber fluid field, flowing unbroken across its words and lines. Later, where a word can be shown, the sentence parts and a small capsule opens in the
// line with its own tiny scene: a molten AI orb, light running through the system, a page building
// itself, a spark wandering a path of ideas, and a dot pushing through a line.
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useScrollReveal } from "@/components/originkit/ui/scroll-reveal";

const PAD = 0.22; // room around each word, in em, for descenders and the glow

// The same fluid field as the "OriginKit" wall headline: background #d24a0e, base #ff7a2e, accent #ffe6c4
const FIELD = { bg: [210, 74, 14], base: [255, 122, 46], accent: [255, 230, 196], speed: 0.84, scale: 0.7, warp: 1.1, beam: 1.5, glow: 3 };
const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FRAG = `
precision highp float;
uniform vec2 uRes;uniform float uTime,uScale,uWarp,uBeam,uGlowK;uniform vec3 uBg,uBase,uAccent;
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec2 mod289(vec2 x){return x-floor(x*(1./289.))*289.;}
vec3 permute(vec3 x){return mod289(((x*34.)+1.)*x);}
float snoise(vec2 v){
  const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
  vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);
  vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);
  vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod289(i);
  vec3 p=permute(permute(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
  vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;
  vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;
  m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
  vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);
}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes.y;
  vec2 st=uv*.7*uScale;
  st+=vec2(snoise(st+uTime*.05),snoise(st-uTime*.05))*.3*uWarp;
  float hi=max(.12,.1+.7*uBeam);
  float beam=smoothstep(.1,hi,snoise(vec2(st.x+st.y*1.5-uTime*.15,uTime*.02)));
  vec3 glow=mix(uBase,uAccent,snoise(uv*1.5+uTime*.1)*.5+.5);
  gl_FragColor=vec4(uBg+glow*beam*.7*uGlowK,1.);
}`;

// Draws the field once over the phrase's whole area; each word's canvas copies its own slice and
// cuts it to its letters. Positions are layout offsets in the paragraph, so the reveal's blur and
// lift carry each word's slice with it, and at rest the field lines up across words and lines.
function useFluidPhrase(pRef: { current: HTMLElement | null }, words: { current: (HTMLSpanElement | null)[] }, cvs: { current: (HTMLCanvasElement | null)[] }) {
  useEffect(() => {
    const p = pRef.current;
    if (!p) return;
    const glc = document.createElement("canvas");
    const gl = glc.getContext("webgl", { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: true });
    if (!gl) return;
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const c3 = (v: number[]) => v.map((x) => x / 255) as [number, number, number];
    gl.uniform1f(u("uScale"), FIELD.scale);
    gl.uniform1f(u("uWarp"), FIELD.warp);
    gl.uniform1f(u("uBeam"), FIELD.beam);
    gl.uniform1f(u("uGlowK"), FIELD.glow);
    gl.uniform3f(u("uBg"), ...c3(FIELD.bg));
    gl.uniform3f(u("uBase"), ...c3(FIELD.base));
    gl.uniform3f(u("uAccent"), ...c3(FIELD.accent));
    const uRes = u("uRes"), uTime = u("uTime");

    type Box = { x: number; y: number; w: number; h: number; text: string };
    let layout: { dpr: number; fsc: number; pad: number; font: string; ls: string; base: number; boxes: Box[] } | null = null;

    const measure = () => {
      const els = words.current.filter(Boolean) as HTMLSpanElement[];
      if (!els.length || els[0].offsetWidth < 1) return;
      const cs = getComputedStyle(els[0]);
      const fs = parseFloat(cs.fontSize) || 48;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const pad = fs * PAD;
      const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const raw = els.map((e) => ({ x: e.offsetLeft, y: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight, text: e.textContent || "" }));
      const x0 = Math.min(...raw.map((b) => b.x)), y0 = Math.min(...raw.map((b) => b.y));
      const boxes = raw.map((b) => ({ ...b, x: b.x - x0, y: b.y - y0 }));
      const W = Math.max(...boxes.map((b) => b.x + b.w)), H = Math.max(...boxes.map((b) => b.y + b.h));
      // the field is soft, so it's drawn at half resolution and stretched; the letters stay sharp
      // because each word cuts it with its own full-resolution text
      const fsc = dpr * 0.5;
      glc.width = Math.max(1, Math.round((W + pad * 2) * fsc));
      glc.height = Math.max(1, Math.round((H + pad * 2) * fsc));
      gl.viewport(0, 0, glc.width, glc.height);
      // the field's scale follows one line's height, so it reads like the wall headline's
      gl.uniform2f(uRes, glc.width, (boxes[0].h + pad * 2) * fsc * 1.6);
      const ctx = document.createElement("canvas").getContext("2d")!;
      ctx.font = font;
      const m = ctx.measureText("Hg");
      const asc = m.fontBoundingBoxAscent ?? m.actualBoundingBoxAscent;
      const desc = m.fontBoundingBoxDescent ?? m.actualBoundingBoxDescent;
      const base = (boxes[0].h - (asc + desc)) / 2 + asc;
      cvs.current.forEach((c, i) => {
        if (!c || !boxes[i]) return;
        c.width = Math.round((boxes[i].w + pad * 2) * dpr);
        c.height = Math.round((boxes[i].h + pad * 2) * dpr);
      });
      layout = { dpr, fsc, pad, font, ls: cs.letterSpacing, base, boxes };
    };

    const paint = (t: number) => {
      if (!layout) return;
      gl.uniform1f(uTime, t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      const { dpr, fsc, pad, font, ls, base, boxes } = layout;
      const k = fsc / dpr;
      cvs.current.forEach((c, i) => {
        const ctx = c?.getContext("2d");
        const b = boxes[i];
        if (!c || !ctx || !b) return;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = "copy";
        ctx.drawImage(glc, b.x * fsc, b.y * fsc, c.width * k, c.height * k, 0, 0, c.width, c.height);
        ctx.globalCompositeOperation = "destination-in";
        ctx.scale(dpr, dpr);
        ctx.font = font;
        if ("letterSpacing" in ctx) (ctx as any).letterSpacing = ls === "normal" ? "0px" : ls;
        ctx.textBaseline = "alphabetic";
        ctx.fillText(b.text, pad, pad + base);
      });
      p.classList.add("drawn");
    };

    let clock = 6, last = performance.now(), raf = 0, running = false, low = false, frame = 0, gone = false;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt * FIELD.speed;
      if (!low || frame++ % 2 === 0) paint(clock);
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(tick); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const redo = () => { if (gone) return; measure(); paint(clock); };
    document.fonts?.ready.then(redo);
    const ro = new ResizeObserver(redo);
    ro.observe(p);

    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const motion = (window as any).originkitMotion;
    let unwatch: (() => void) | undefined;
    if (!still) {
      if (motion?.watch) unwatch = motion.watch(p, ({ active, quality }: { active: boolean; quality: string }) => { low = quality === "low"; if (active) start(); else stop(); });
      else start();
    }
    return () => { gone = true; stop(); ro.disconnect(); unwatch?.(); };
  }, [pRef, words, cvs]);
}

const css = `
.ma{padding:150px 0 160px}
.ma-in{max-width:980px;margin:0 auto}
.ma-eye{display:flex;align-items:center;gap:12px;margin-bottom:40px;font:500 12px/1 var(--mono);letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.ma-eye i{width:6px;height:6px;border-radius:50%;background:#fd5a1e;box-shadow:0 0 10px #fd5a1e}
.ma-eye b{flex:1;max-width:120px;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.2),transparent)}
.ma-p{font:500 clamp(28px,3.7vw,48px)/1.3 var(--sans);letter-spacing:-.035em;color:var(--ink)}
.ma-w{--q:clamp(0,(var(--p,0) - var(--t)) * 18,1);display:inline-block;opacity:var(--q);filter:blur(calc((1 - var(--q)) * 6px));transform:translateY(calc((1 - var(--q)) * .45em)) rotate(calc((1 - var(--q)) * 4deg));transform-origin:0 100%}

/* the promise: one live ember-and-amber fluid field drawn over the whole phrase; each word shows
   its own slice of it, cut to its letters, so the flow runs on unbroken across words and lines */
.ma-p{position:relative}
.ma-w.g{position:relative;filter:blur(calc((1 - var(--q)) * 6px)) drop-shadow(0 0 26px rgba(253,90,30,.22))}
.ma-gt{color:transparent}
.ma-gc{position:absolute;left:-${PAD}em;top:-${PAD}em;width:calc(100% + ${PAD * 2}em);height:calc(100% + ${PAD * 2}em);pointer-events:none}
.ma-p:not(.drawn) .ma-gt{background:linear-gradient(100deg,#d24a0e,#ff7a2e 50%,#ffb27a);-webkit-background-clip:text;background-clip:text}
.ma-w.k{background:linear-gradient(90deg,#fff 0%,#fff 40%,#ffcf8a 70%,#fd5a1e);-webkit-background-clip:text;background-clip:text;color:transparent}

/* the capsule: closed until the reading reaches it, then it parts the line and opens */
.ma-c{--q:clamp(0,(var(--p,0) - var(--t)) * 10,1);--e:calc(var(--q) * var(--q) * (3 - 2 * var(--q)));position:relative;display:inline-block;height:.84em;width:calc(var(--e) * var(--w));margin-right:calc(var(--e) * .26em);vertical-align:-.1em;border-radius:999px;overflow:hidden;
  background:#0d0c0b;box-shadow:inset 0 0 0 1px rgba(255,255,255,calc(var(--e) * .14)),0 14px 30px -16px rgba(253,90,30,calc(var(--e) * .45))}
.ma-c::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),inset 0 -8px 16px -8px rgba(0,0,0,.6);pointer-events:none}
.ma-c svg{position:absolute;left:50%;top:0;height:100%;width:var(--w);transform:translateX(-50%) scale(calc(1.25 - var(--e) * .25));filter:blur(calc((1 - var(--e)) * 4px))}

.ma-blk{transform-box:fill-box;transform-origin:left center;animation:maBuild 4.2s cubic-bezier(.7,0,.2,1) infinite}
.ma-blk.b2{animation-delay:.15s}.ma-blk.b3{animation-delay:.3s}.ma-blk.b4{animation-delay:.45s;transform-origin:center}
@keyframes maBuild{0%,6%{transform:scaleX(0);opacity:0}24%,82%{transform:scaleX(1);opacity:1}94%,100%{transform:scaleX(1);opacity:0}}
.ma-blob{transform-origin:75px 43px;animation:maSpin 5s linear infinite}
.ma-blob.r{animation-duration:3.4s;animation-direction:reverse}
.ma-star{transform-origin:75px 43px;animation:maTw 2.4s ease-in-out infinite}
@keyframes maSpin{to{transform:rotate(360deg)}}
@keyframes maTw{0%,100%{transform:scale(.7) rotate(0);opacity:.7}50%{transform:scale(1.1) rotate(45deg);opacity:1}}
.ma-trail{stroke-dasharray:100;animation:maTrail 4s ease-in-out infinite}
@keyframes maTrail{0%{stroke-dashoffset:100}70%,100%{stroke-dashoffset:0}}
.ma-sp{transform-box:fill-box;transform-origin:center;animation:maPop 4s ease-out infinite}
@keyframes maPop{0%,30%{transform:scale(0)}40%{transform:scale(1.3)}55%,85%{transform:scale(1)}100%{transform:scale(0)}}

.ma-foot{display:flex;flex-wrap:wrap;gap:10px;margin-top:48px;opacity:clamp(0,(var(--p,0) - .9) * 10,1);transform:translateY(calc((1 - clamp(0,(var(--p,0) - .9) * 10,1)) * 10px))}
.ma-foot span{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid var(--line-2);border-radius:999px;font:400 12px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2)}
.ma-foot span::before{content:"";width:5px;height:5px;border-radius:50%;background:#ffad2f}
@media (max-width:760px){.ma{padding:100px 0 110px}.ma-eye{margin-bottom:28px}.ma-foot{margin-top:36px}}
@media (prefers-reduced-motion:reduce){.ma-c *{animation:none!important}.ma-w{filter:none;transform:none}}
`;

// Each scene is drawn 100 units to the em across and 84 high, so it fills its capsule exactly.
const SCENE: Record<string, { w: number; art: ReactNode }> = {
  // AI: a molten orb, warm blobs turning inside it around a bright spark
  orb: {
    w: 1.5,
    art: (
      <>
        <defs>
          <filter id="maGoo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
          <radialGradient id="maBg" cx=".5" cy=".5" r=".7"><stop offset="0" stopColor="#3a1406" /><stop offset="1" stopColor="#0d0c0b" /></radialGradient>
        </defs>
        <rect width="150" height="84" fill="url(#maBg)" />
        <g filter="url(#maGoo)">
          <g className="ma-blob"><circle cx="55" cy="38" r="20" fill="#fd5a1e" /><circle cx="98" cy="50" r="16" fill="#ffad2f" /></g>
          <g className="ma-blob r"><circle cx="75" cy="28" r="13" fill="#fff0d6" /><circle cx="70" cy="60" r="14" fill="#ff7a2a" /></g>
        </g>
        <path className="ma-star" fill="#fff" d="M75 31c.6 6 5.4 10.8 11.4 11.4-6 .6-10.8 5.4-11.4 11.4-.6-6-5.4-10.8-11.4-11.4 6-.6 10.8-5.4 11.4-11.4Z" />
      </>
    ),
  },
  // the system: a small network, pulses of light running through it
  system: {
    w: 2.2,
    art: (
      <>
        <rect width="220" height="84" fill="#100f0e" />
        <g stroke="rgba(255,255,255,.16)" strokeWidth="1.2" fill="none">
          <path id="maE1" d="M28 42 78 20 140 30 192 42" />
          <path id="maE2" d="M28 42 78 64 140 56 192 42" />
          <path d="M78 20 78 64M140 30 140 56M78 20 140 56" />
        </g>
        {[[28, 42], [78, 20], [78, 64], [140, 30], [140, 56], [192, 42]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="5.5" fill="#1c1a18" stroke="rgba(255,255,255,.25)" />
            <circle cx={x} cy={y} r="2.4" fill="#ffad2f">
              <animate attributeName="opacity" values=".25;1;.25" dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
        {[["#maE1", "0s"], ["#maE2", "1.2s"]].map(([href, begin]) => (
          <g key={href}>
            <circle r="9" fill="#fd5a1e" opacity=".35" /><circle r="3.4" fill="#fff3dc" />
            <animateMotion dur="2.4s" begin={begin} repeatCount="indefinite"><mpath href={href} /></animateMotion>
          </g>
        ))}
      </>
    ),
  },
  // building: a page lays itself out, then clears and starts again
  site: {
    w: 2.1,
    art: (
      <>
        <defs><linearGradient id="maImg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffcf8a" /><stop offset="1" stopColor="#7a2a10" /></linearGradient></defs>
        <rect width="210" height="84" fill="#161412" />
        <rect x="16" y="14" width="178" height="58" rx="7" fill="#0c0b0a" stroke="rgba(255,255,255,.14)" />
        <circle cx="26" cy="23" r="2.4" fill="#4a4744" /><circle cx="34" cy="23" r="2.4" fill="#4a4744" /><circle cx="42" cy="23" r="2.4" fill="#4a4744" />
        <rect className="ma-blk" x="28" y="34" width="82" height="9" rx="2" fill="#f7f7f7" />
        <rect className="ma-blk b2" x="28" y="48" width="60" height="5" rx="2" fill="#6d6d72" />
        <rect className="ma-blk b3" x="28" y="58" width="30" height="8" rx="2" fill="#fd5a1e" />
        <rect className="ma-blk b4" x="124" y="32" width="58" height="34" rx="4" fill="url(#maImg)" />
      </>
    ),
  },
  // ideas: a spark wanders a dotted path, leaving a warm trail and small sparks behind
  ideas: {
    w: 2.1,
    art: (
      <>
        <rect width="210" height="84" fill="#100f0e" />
        <path d="M20 58C48 12 72 78 104 40S164 18 190 46" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="1.6" strokeDasharray="0 7" strokeLinecap="round" />
        <path id="maIdea" className="ma-trail" pathLength={100} d="M20 58C48 12 72 78 104 40S164 18 190 46" fill="none" stroke="#ffad2f" strokeWidth="2" strokeLinecap="round" />
        {[[52, 32, 0], [104, 40, 0.8], [160, 26, 1.6]].map(([x, y, d]) => (
          <path key={x} className="ma-sp" style={{ animationDelay: `${d}s` }} fill="#fff3dc" d={`M${x} ${y - 6}c.3 3 2.7 5.4 5.7 5.7-3 .3-5.4 2.7-5.7 5.7-.3-3-2.7-5.4-5.7-5.7 3-.3 5.4-2.7 5.7-5.7Z`} />
        ))}
        <g>
          <circle r="10" fill="#fd5a1e" opacity=".4" /><circle r="4" fill="#fff" />
          <animateMotion dur="4s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.7;1" calcMode="spline" keySplines=".45 0 .55 1;0 0 1 1"><mpath href="#maIdea" /></animateMotion>
        </g>
      </>
    ),
  },
  // boundaries: a dot presses on a line, bends it, and breaks through in a flash
  out: {
    w: 2.1,
    art: (
      <>
        <rect width="210" height="84" fill="#100f0e" />
        <path fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="3 4">
          <animate attributeName="d" dur="3.2s" repeatCount="indefinite" keyTimes="0;.35;.5;.56;.7;1"
            values="M120 8Q120 42 120 76;M120 8Q120 42 120 76;M120 8Q152 42 120 76;M120 8Q104 42 120 76;M120 8Q120 42 120 76;M120 8Q120 42 120 76" />
        </path>
        <circle cx="128" cy="42" r="4" fill="none" stroke="#ffad2f" strokeWidth="2">
          <animate attributeName="r" dur="3.2s" repeatCount="indefinite" keyTimes="0;.52;.8;1" values="2;2;30;30" />
          <animate attributeName="opacity" dur="3.2s" repeatCount="indefinite" keyTimes="0;.51;.53;.8;1" values="0;0;1;0;0" />
        </circle>
        <g>
          <circle r="11" fill="#fd5a1e" opacity=".4" /><circle r="5" fill="#fff3dc" />
          <animateTransform attributeName="transform" type="translate" dur="3.2s" repeatCount="indefinite" keyTimes="0;.35;.5;.75;1" calcMode="spline"
            keySplines=".4 0 .6 1;.6 0 .9 .6;.1 .6 .3 1;0 0 1 1" values="30 42;112 42;140 42;196 42;196 42" />
          <animate attributeName="opacity" dur="3.2s" repeatCount="indefinite" keyTimes="0;.06;.8;.9;1" values="0;1;1;0;0" />
        </g>
      </>
    ),
  },
};

// Words; g: in the flowing orange gradient, k: ends on a warm light; c: a capsule scene.
type Tok = { w: string; g?: number; k?: boolean } | { c: string };
const words = (s: string): Tok[] => s.split(" ").map((w) => ({ w }));
const TEXT: Tok[] = [
  ...words("We want to make"),
  ..."one‑day website delivery the new normal.".split(" ").map((w, g) => ({ w, g })),
  ...words("With"), { w: "AI" }, { c: "orb" }, ...words("and the right"), { w: "system," }, { c: "system" },
  ...words("you can spend less time"), { w: "building" }, { c: "site" },
  ...words("and more time exploring"), { w: "ideas" }, { c: "ideas" },
  ...words("and"), ..."pushing creative boundaries.".split(" ").map((w, i) => ({ w, g: 6 + i })),
];

export default function ManifestoTiles() {
  const ref = useRef<HTMLDivElement>(null);
  const pRef = useRef<HTMLParagraphElement>(null);
  const gWords = useRef<(HTMLSpanElement | null)[]>([]);
  const gCvs = useRef<(HTMLCanvasElement | null)[]>([]);
  useScrollReveal(ref, { start: 0.9, end: 0.42, autoplay: 6500 });
  useFluidPhrase(pRef, gWords, gCvs);
  const n = TEXT.length;

  return (
    <section className="ks ma">
      <style>{css}</style>
      <div className="wrap wide">
        <div className="ma-in" ref={ref}>
          <div className="ma-eye"><i />Our goal<b /></div>
          <p className="ma-p" ref={pRef}>
            {TEXT.map((tok, i) => {
              const t = (i / n) * 0.84;
              if ("w" in tok && tok.g !== undefined) {
                const g = tok.g;
                return (
                  <span key={i}>
                    <span className="ma-w g" ref={(e) => { gWords.current[g] = e; }} style={{ "--t": t.toFixed(4) } as CSSProperties}>
                      <span className="ma-gt">{tok.w}</span>
                      <canvas className="ma-gc" aria-hidden="true" ref={(e) => { gCvs.current[g] = e; }} />
                    </span>{" "}
                  </span>
                );
              }
              if ("w" in tok) {
                return <span key={i}><span className={`ma-w${tok.k ? " k" : ""}`} style={{ "--t": t.toFixed(4) } as CSSProperties}>{tok.w}</span>{" "}</span>;
              }
              const s = SCENE[tok.c];
              return (
                <span key={i} className="ma-c" aria-hidden="true" style={{ "--t": (t - 0.01).toFixed(4), "--w": `${s.w}em` } as CSSProperties}>
                  <svg viewBox={`0 0 ${s.w * 100} 84`} preserveAspectRatio="xMidYMid slice">{s.art}</svg>
                </span>
              );
            })}
          </p>
          <div className="ma-foot" aria-hidden="true"><span>Brief to live in a day</span><span>Your own AI</span><span>No code</span></div>
        </div>
      </div>
    </section>
  );
}
