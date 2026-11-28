"use client";

import { useEffect, useRef } from "react";
import { FooterContent } from "@/components/originkit/ui/ember-rise/ember-rise";

// Footer D · ASCII horizon: a different light. A wide horizon of colour (deep ember, the OriginKit
// orange, amber, a cream core) flows slowly on its own across the footer, no cursor needed. Where it
// thins out and meets the black, the colour stops being a smooth gradient and breaks into ASCII
// characters, dense near the light and sparse near the dark, so the glow dissolves into type at its edges.
// The first time the footer comes into view the horizon rises from below and settles in place.

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision highp float;
uniform vec2 uRes;uniform float uTime;uniform float uCell;uniform float uRise;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+vec2(17.1,9.3);a*=.5;}return v;}
// how much light there is at a point, 0 (black) to 1 (cream core)
float field(vec2 uv){
  float asp=uRes.x/uRes.y;float t=uTime;
  vec2 p=vec2(uv.x*asp,uv.y);
  float h=mix(-.3,.46,uRise)+(fbm(vec2(p.x*.9+t*.05,t*.04))-.5)*.14;
  float dy=uv.y-h;
  float wd=mix(.105,.095,step(0.,dy));
  float I=exp(-dy*dy/(wd*wd));
  vec2 q=vec2(fbm(p*1.4+vec2(0.,t*.05)),fbm(p*1.4+vec2(5.2,1.3)-t*.04));
  I*=.62+.62*fbm(p*1.8+q*1.6+vec2(t*.03,-t*.02));
  return clamp(I*1.15,0.,1.);
}
vec3 ramp(float I){
  vec3 c=mix(vec3(0.),vec3(.36,.05,.02),smoothstep(0.,.28,I));
  c=mix(c,vec3(.99,.36,.12),smoothstep(.24,.52,I));
  c=mix(c,vec3(1.,.64,.26),smoothstep(.5,.76,I));
  c=mix(c,vec3(1.,.89,.76),smoothstep(.74,.98,I));
  return c;
}
float glyph(float n,vec2 lp){
  vec2 p=floor(lp*vec2(-4.,4.)+2.5);
  if(p.x<0.||p.x>4.||p.y<0.||p.y>4.)return 0.;
  float a=p.x+5.*p.y;
  return mod(floor(n/exp2(a)),2.);
}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  float I=field(uv);
  vec3 grad=ramp(I);
  // the ASCII: one character per cell, chosen by the light at the cell's centre
  vec2 cid=floor(gl_FragCoord.xy/uCell);
  float Ic=field((cid+.5)*uCell/uRes);
  float band=smoothstep(.035,.1,Ic)*(1.-smoothstep(.34,.5,Ic));
  float g=clamp(Ic/.46,0.,1.)+(hash(cid+floor(uTime*1.5))-.5)*.08;
  float n=4096.;
  if(g>.2)n=65600.;if(g>.32)n=163153.;if(g>.44)n=15255086.;if(g>.56)n=13121101.;
  if(g>.68)n=15252014.;if(g>.8)n=13195790.;if(g>.9)n=11512810.;
  vec2 lp=fract(gl_FragCoord.xy/uCell)*2.-1.;
  float b=glyph(n,lp)*band;
  vec3 ink=ramp(clamp(Ic*1.5+.3,0.,1.));
  float solid=smoothstep(.3,.5,I);
  vec3 o=mix(ink*b+grad*.1,grad,solid);
  o+=(hash(gl_FragCoord.xy+fract(uTime*7.)*91.)-.5)*.025*solid;
  gl_FragColor=vec4(o,1.);
}`;

const css = `
.ah{--ah-x:max(24px,calc((100% - var(--wide)) / 2));position:relative;isolation:isolate;overflow:hidden;background:#000;min-height:min(760px,100svh)}
.ah-gl{position:absolute;inset:0;z-index:0;width:100%;height:100%;display:block;pointer-events:none}
.ah-fb{position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(0deg,#000 8%,#5c0d05 22%,#fd5a1e 38%,#ffb36b 48%,#fd5a1e 58%,#3a0703 70%,#000 82%)}
.ah-word{position:absolute;z-index:1;left:var(--ah-x);bottom:clamp(20px,3vw,40px);margin:0;pointer-events:none;user-select:none;white-space:nowrap;
  font:400 clamp(96px,16.5vw,260px)/.78 var(--serif);letter-spacing:-.025em;color:#fff}
.ah-in{position:relative;z-index:2;min-height:inherit;padding:0 var(--ah-x)}
@media (max-width:760px){.ah{min-height:620px}.ah-word{font-size:22vw;bottom:46px}}
`;

function AsciiHorizon({ children }: { children?: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const fb = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current, canvas = cvs.current;
    if (!el || !canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false });
    const fallback = () => { if (fb.current) fb.current.style.display = "block"; };
    if (!gl) return fallback();

    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return fallback();
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "uRes"), uTime = gl.getUniformLocation(prog, "uTime");
    const uCell = gl.getUniformLocation(prog, "uCell"), uRise = gl.getUniformLocation(prog, "uRise");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scale = Math.min(window.devicePixelRatio || 1, 2);
    let clock = 0, last = -1, raf = 0, running = false;
    let riseT = still ? 1 : 0; // 0 → 1 once, the first time it's seen
    const cellCss = 11;

    const draw = (now: number) => {
      const dt = last < 0 ? 0.016 : Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;
      riseT = Math.min(1, riseT + dt / 2.8);
      const rise = 1 - Math.pow(1 - riseT, 3);

      const w = Math.max(1, Math.round(canvas.clientWidth * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uTime, clock);
      gl.uniform1f(uCell, Math.round(cellCss * scale));
      gl.uniform1f(uRise, rise);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (running && !still) raf = requestAnimationFrame(draw);
    };
    const start = () => { if (running) return; running = true; last = -1; raf = requestAnimationFrame(draw); };
    const stopLoop = () => { running = false; cancelAnimationFrame(raf); };

    let stopWatch: (() => void) | undefined;
    const motion = (window as any).originkitMotion;
    if (still) draw(performance.now());
    else if (motion?.watch) {
      stopWatch = motion.watch(el, ({ active, quality }: { active: boolean; quality?: string }) => {
        scale = Math.min(window.devicePixelRatio || 1, quality === "low" ? 1 : 2);
        if (active) start(); else stopLoop();
      });
    } else {
      const io = new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stopLoop()), { rootMargin: "60px 0px" });
      io.observe(el);
      stopWatch = () => io.disconnect();
    }

    return () => {
      stopLoop();
      stopWatch?.();
      gl.deleteProgram(prog);
      gl.deleteBuffer(buf);
    };
  }, []);

  return (
    <div ref={root} className="ah">
      <style>{css}</style>
      <canvas ref={cvs} className="ah-gl" aria-hidden="true" />
      <div ref={fb} className="ah-fb" aria-hidden="true" style={{ display: "none" }} />
      <p className="ah-word" aria-hidden="true">OriginKit</p>
      <div className="ah-in">{children}</div>
    </div>
  );
}

export default function FooterAsciiHorizon() {
  return (
    <footer className="ks" style={{ padding: 0 }}>
      <AsciiHorizon>
        <FooterContent />
      </AsciiHorizon>
    </footer>
  );
}
