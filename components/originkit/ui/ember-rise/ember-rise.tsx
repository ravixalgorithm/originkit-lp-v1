"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// Ember Rise: the footer's signature. A soft hill of light rises from the bottom edge, cream at its rim,
// then amber, the OriginKit orange, a deep ember, and black at its root. Its peak follows the cursor
// across the footer closely, and it grows taller as the cursor climbs: barely a glow near the bottom,
// a tall flame when the cursor is up near the top; a quick sweep flares it up for a moment. Behind it, a huge serif OriginKit wordmark is lit by it: a
// faint ghost while the glow is low, bright white once it rises, brightest under the cursor.
// With no cursor (or on a phone) the hill drifts and breathes slowly on its own.

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision highp float;
uniform vec2 uRes;uniform float uTime;uniform float uMx;uniform float uH;uniform float uBase;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);return mix(hash(vec2(i,0.)),hash(vec2(i+1.,0.)),f*f*(3.-2.*f));}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  float asp=uRes.x/uRes.y;
  float x=(uv.x-uMx)*asp;
  // the hill: a shallow base all the way across, a broad peak under the cursor, its rim breathing slowly
  float w=.42+.42*uH;
  // the rim's breathing is small while the glow rests low, so it stays a thin band along the bottom
  float wob=((n1(uv.x*2.6+uTime*.12)-.5)*.06+(n1(uv.x*6.5-uTime*.2)-.5)*.022)*(.3+.7*smoothstep(.02,.3,uH));
  float edge=uBase+uH*exp(-(x*x)/(w*w))+wob;
  float d=edge-uv.y;
  float t=clamp(d/max(edge,.06),0.,1.);
  vec3 c0=vec3(1.,.86,.70),c1=vec3(1.,.64,.26),c2=vec3(.99,.36,.12),c3=vec3(.38,.08,.025);
  vec3 col=mix(c0,c1,smoothstep(0.,.16,t));
  col=mix(col,c2,smoothstep(.1,.36,t));
  // the root stays a rich orange right down to the bottom edge, never black
  col=mix(col,vec3(.86,.29,.06),smoothstep(.4,1.,t));
  float inside=smoothstep(-.06,.1,d);
  // above the rim, a warm haze that thins out into the black
  float haze=exp(-max(-d,0.)*8.)*.3*(.35+.65*smoothstep(.05,.6,edge));
  vec3 o=mix(vec3(1.,.55,.28)*haze,col,inside);
  o+=(hash(gl_FragCoord.xy+fract(uTime*7.)*91.)-.5)*.03;
  gl_FragColor=vec4(o,1.);
}`;

const css = `
.er{--er-x:max(24px,calc((100% - var(--wide)) / 2));--er-e:0;position:relative;isolation:isolate;overflow:hidden;background:#000;min-height:min(760px,100svh)}
.er-gl{position:absolute;inset:0;z-index:0;width:100%;height:100%;display:block;pointer-events:none}
.er-fb{position:absolute;inset:0;z-index:0;pointer-events:none;background:radial-gradient(70% 60% at 50% 105%,#d24a0e 18%,#e8501a 38%,#fd5a1e 56%,#ffb36b 68%,rgba(255,200,150,.18) 78%,transparent 90%)}
.er-tx{position:absolute;inset:0;z-index:0;pointer-events:none;mix-blend-mode:screen;
  -webkit-mask-image:linear-gradient(to top,#000 0,#000 calc(var(--er-by,220px) * .45),transparent var(--er-by,220px));
  mask-image:linear-gradient(to top,#000 0,#000 calc(var(--er-by,220px) * .45),transparent var(--er-by,220px))}
.er-tx>*{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important}
.er-word{position:absolute;z-index:1;left:var(--er-x);bottom:clamp(20px,3vw,40px);margin:0;pointer-events:none;user-select:none;white-space:nowrap;
  font:400 clamp(96px,16.5vw,260px)/.78 var(--serif);letter-spacing:-.025em;color:transparent;
  background:radial-gradient(42% 160% at var(--er-wx,50%) 100%,#fff 0%,rgba(255,255,255,calc(.2 + var(--er-e) * .8)) 100%);
  -webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 0 calc(var(--er-e) * 24px) rgba(255,190,130,calc(var(--er-e) * .35)))}
.er-in{position:relative;z-index:2;min-height:inherit;padding:0 var(--er-x)}
.er-fx{position:absolute;inset:0;z-index:3;pointer-events:none}
@media (max-width:760px){.er{min-height:620px}.er-word{font-size:22vw;bottom:46px}}
`;

export default function EmberRise({
  word = "OriginKit",
  children,
  overlay,
  texture,
  className = "",
  style,
  restHeight,
}: {
  // how tall the glow rests (px) with the cursor away; the wordmark's height when not given
  restHeight?: number;
  word?: ReactNode;
  children?: ReactNode;
  overlay?: ReactNode;
  // a layer shown only along the glow's rim, where the light meets the black (screened over it)
  texture?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const root = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);
  const fb = useRef<HTMLDivElement>(null);
  const restRef = useRef<number | undefined>(restHeight);
  restRef.current = restHeight;

  useEffect(() => {
    const el = root.current, canvas = cvs.current;
    if (!el || !canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false });
    if (!gl) { if (fb.current) fb.current.style.display = "block"; return; }

    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { if (fb.current) fb.current.style.display = "block"; return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "uRes"), uTime = gl.getUniformLocation(prog, "uTime");
    const uMx = gl.getUniformLocation(prog, "uMx"), uH = gl.getUniformLocation(prog, "uH");
    const uBase = gl.getUniformLocation(prog, "uBase");

    // the cursor, over the footer or not
    const ptr = { x: 0.5, y: 0.6, in: false };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ptr.in = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      ptr.x = (e.clientX - r.left) / (r.width || 1);
      ptr.y = (e.clientY - r.top) / (r.height || 1);
    };
    const onLeave = () => { ptr.in = false; };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    let scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.75;
    let mx = 0.5, h = 0.01, base = restRef.current ? restRef.current / (el.clientHeight || 760) : 0.24, clock = 0, last = -1, raf = 0, running = false, surge = 0, px = 0.5;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = (now: number) => {
      const dt = last < 0 ? 0.016 : Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;
      // where the hill wants to be: under the cursor and taller the higher it is, or drifting on its own
      const tx = ptr.in ? ptr.x : 0.5 + 0.2 * Math.sin(clock * 0.11) + 0.06 * Math.sin(clock * 0.27);
      // the cursor's height sets the hill's: barely a glow at the bottom edge, a tall flame at the top.
      // With the cursor away it settles into a full-width band as tall as the OriginKit wordmark, breathing a little.
      const H = el.clientHeight || 1;
      const wdEl = wordRef.current;
      const wordPx = wdEl ? el.getBoundingClientRect().bottom - wdEl.getBoundingClientRect().top : 0.25 * H;
      const restPx = restRef.current ?? Math.max(80, wordPx * 0.95);
      const baseTarget = ptr.in ? 46 / H : restPx / H;
      base += (baseTarget - base) * (1 - Math.exp(-dt * (ptr.in ? 4 : 1.6)));
      const th = ptr.in ? 0.08 + 0.74 * (1 - Math.min(1, Math.max(0, ptr.y))) : (10 + 8 * Math.sin(clock * 0.35)) / H;
      // a quick sweep flares it up for a moment
      if (ptr.in) surge = Math.min(0.18, surge + Math.abs(ptr.x - px) * 1.4);
      px = ptr.x;
      surge *= Math.exp(-dt * 3);
      mx += (tx - mx) * (1 - Math.exp(-dt * (ptr.in ? 7 : 2.4)));
      h += (Math.min(0.86, th + surge) - h) * (1 - Math.exp(-dt * (ptr.in ? 5 : 1.8)));

      const w = Math.max(1, Math.round(canvas.clientWidth * scale));
      const hh = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== hh) { canvas.width = w; canvas.height = hh; }
      gl.viewport(0, 0, w, hh);
      gl.uniform2f(uRes, w, hh);
      gl.uniform1f(uTime, clock);
      gl.uniform1f(uMx, mx);
      gl.uniform1f(uH, h);
      gl.uniform1f(uBase, base);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      // the wordmark brightens as the glow rises, most under the hill's peak
      const e = Math.min(1, Math.max(0, (h + base - 0.06 - 0.18) / 0.5));
      el.style.setProperty("--er-e", e.toFixed(3));
      // where the rim is, for the texture layer's mask: an ellipse over the hill's peak
      el.style.setProperty("--er-mx", `${(mx * 100).toFixed(2)}%`);
      el.style.setProperty("--er-rx", `${Math.round((0.42 + 0.42 * h) * H * 1.45)}px`);
      el.style.setProperty("--er-ry", `${Math.round((base + h) * H)}px`);
      // the full-width band the texture always fills: the glow's rim height along the whole bottom
      el.style.setProperty("--er-by", `${Math.round((base + h) * H + 40)}px`);
      const wd = wordRef.current;
      if (wd) {
        const r = el.getBoundingClientRect(), wr = wd.getBoundingClientRect();
        const px = r.left + mx * r.width;
        wd.style.setProperty("--er-wx", `${(((px - wr.left) / (wr.width || 1)) * 100).toFixed(1)}%`);
        // marks inside the wordmark (a logo) get the same light, measured from their own box
        wd.querySelectorAll<HTMLElement>(".er-lit").forEach((m) => {
          const mr = m.getBoundingClientRect();
          m.style.setProperty("--er-lx", `${(px - mr.left).toFixed(1)}px`);
          m.style.setProperty("--er-lby", `${(wr.bottom - mr.top).toFixed(1)}px`);
          m.style.setProperty("--er-lr", `${(wr.width * 0.42).toFixed(1)}px`);
          m.style.setProperty("--er-lry", `${(wr.height * 1.6).toFixed(1)}px`);
        });
      }
      if (running && !still) raf = requestAnimationFrame(draw);
    };
    const start = () => { if (running) return; running = true; last = -1; raf = requestAnimationFrame(draw); };
    const stopLoop = () => { running = false; cancelAnimationFrame(raf); };

    let stopWatch: (() => void) | undefined;
    const motion = (window as any).originkitMotion;
    if (still) { running = false; draw(performance.now()); }
    else if (motion?.watch) {
      stopWatch = motion.watch(el, ({ active, quality }: { active: boolean; quality?: string }) => {
        scale = Math.min(window.devicePixelRatio || 1, 1.5) * (quality === "low" ? 0.45 : 0.75);
        if (active) start(); else stopLoop();
      });
    } else {
      const io = new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stopLoop()), { rootMargin: "120px 0px" });
      io.observe(el);
      stopWatch = () => io.disconnect();
    }

    return () => {
      stopLoop();
      stopWatch?.();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      gl.deleteProgram(prog);
      gl.deleteBuffer(buf);
    };
  }, []);

  return (
    <div ref={root} className={`er ${className}`} style={style}>
      <style>{css}</style>
      <canvas ref={cvs} className="er-gl" aria-hidden="true" />
      <div ref={fb} className="er-fb" aria-hidden="true" style={{ display: "none" }} />
      {texture && <div className="er-tx" aria-hidden="true">{texture}</div>}
      {word !== null && <p ref={wordRef} className="er-word" aria-hidden="true">{word}</p>}
      <div className="er-in">{children}</div>
      {overlay && <div className="er-fx" aria-hidden="true">{overlay}</div>}
    </div>
  );
}

// The footer's content, the same in every option: a line and the address up top, the links low on the
// right beside the wordmark, and the small print along the bottom. `line` replaces the top line, so an
// option can give it its own effect.
const contentCss = `
.erc{display:flex;flex-direction:column;min-height:inherit}
.erc-top{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding-top:clamp(140px,18vw,220px)}
.erc-line{margin:0;font:500 clamp(20px,2vw,26px)/1.2 var(--sans);letter-spacing:-.02em;color:var(--ink)}
.erc-url{font:400 15px/1 var(--sans);color:var(--ink);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px;transition:opacity .2s}
.erc-url:hover{opacity:.7}
.erc-side{margin-top:auto;margin-left:auto;width:min(300px,100%);padding-bottom:clamp(64px,7vw,92px)}
.erc-brand{display:flex;align-items:center;gap:10px;padding-bottom:18px;border-bottom:1px solid rgba(255,255,255,.22);font:500 16px/1 var(--sans);color:#fff}
.erc-brand img{width:22px;height:auto}
.erc-links{display:grid;grid-template-columns:1fr 1fr;gap:12px 24px;margin-top:18px;list-style:none}
.erc-links li:nth-child(even){text-align:right}
.erc-links a{font-size:14px;color:rgba(255,255,255,.86);text-decoration:underline;text-decoration-color:rgba(255,255,255,.35);text-underline-offset:4px;transition:color .2s,text-decoration-color .2s}
.erc-links a:hover{color:#fff;text-decoration-color:#fff}
.erc-small{position:absolute;left:0;right:0;bottom:16px;text-align:center;font:400 11px/1 var(--mono);letter-spacing:.06em;color:rgba(255,255,255,.55)}
@media (max-width:760px){
  .erc-top{flex-direction:column;align-items:flex-start;padding-top:96px}
  .erc-side{margin-left:0;width:100%;padding-bottom:calc(22vw + 64px)}
}
`;

export function FooterContent({ line }: { line?: ReactNode }) {
  return (
    <div className="erc">
      <style>{contentCss}</style>
      <div className="erc-top">
        {line ?? <p className="erc-line">Make something remarkable.</p>}
        <a className="erc-url" href="#inbox-hero">ORIGINKIT.APP</a>
      </div>
      <div className="erc-side">
        <div className="erc-brand"><img src="/originkit-logo.svg" alt="" width="22" height="21" />OriginKit</div>
        <ul className="erc-links">
          <li><a href="#wall-c-magnetic-letters">Showcase</a></li>
          <li><a href="https://discord.gg/kgGCR5b6gC" target="_blank" rel="noopener">Discord</a></li>
          <li><a href="#our-system-web-f-dark">Our system</a></li>
          <li><a href="mailto:hello@originkit.app">Contact</a></li>
          <li><a href="#our-goal">Our goal</a></li>
          <li><a href="#join">Join the beta</a></li>
        </ul>
      </div>
      <span className="erc-small">© 2026 OriginKit</span>
    </div>
  );
}
