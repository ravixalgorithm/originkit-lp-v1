// A small fire: a 2D fluid solver (velocity, pressure, temperature) on ping-ponged half-float
// textures. Heat is fed along the word's baseline, hot gas rises, curls and cools on its way up,
// and the picture is coloured by temperature alone.
// Lengths are in picture heights (y runs 0 to 1, x runs 0 to the aspect ratio), time in seconds.

export const LETTERS = 9;

const VEL_ROWS = 96; // velocity and pressure grid
const HEAT_ROWS = 288; // temperature grid, finer, so the tongues stay crisp
const STEP = 1 / 60;
const PRESSURE_PASSES = 16;
const PRE_RUN = 170; // steps burnt before the first picture

const VERT = `#version 300 es
out vec2 uv;
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;

const HEAD = `#version 300 es
precision highp float;precision highp sampler2D;
in vec2 uv;out vec4 o;
uniform sampler2D uVel,uHeat,uCurl,uDiv,uPre;
uniform vec2 uPx;uniform float uAsp,uBase,uTop,uTime,uDt;
`;

const NOISE = `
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
}`;

// the cursor's stroke, and the letter that was clicked
const TOUCH = `
uniform vec4 uSeg;uniform vec2 uPush;uniform float uStir;
uniform vec2 uLet[${LETTERS}];uniform float uFlare[${LETTERS}];
float stroke(vec2 p){
  vec2 a=uSeg.xy,d=uSeg.zw-a;
  float k=clamp(dot(p-a,d)/max(dot(d,d),1e-6),0.,1.);
  vec2 r=p-a-d*k;return exp(-dot(r,r)/.012);
}
float flare(float x){
  float f=0.;
  for(int i=0;i<${LETTERS};i++)f+=uFlare[i]*smoothstep(uLet[i].x-.012,uLet[i].x+.012,x)*(1.-smoothstep(uLet[i].y-.012,uLet[i].y+.012,x));
  return f;
}`;

const CURL = `${HEAD}
void main(){
  float l=texture(uVel,uv-vec2(uPx.x,0.)).y,r=texture(uVel,uv+vec2(uPx.x,0.)).y;
  float b=texture(uVel,uv-vec2(0.,uPx.y)).x,t=texture(uVel,uv+vec2(0.,uPx.y)).x;
  o=vec4(.5*(r-l-t+b),0.,0.,1.);
}`;

// carry the velocity along itself, then add lift from heat, curl, gusts and the cursor
const FORCE = `${HEAD}${NOISE}${TOUCH}
void main(){
  vec2 p=uv*vec2(uAsp,1.);
  vec2 v=texture(uVel,uv-uDt*texture(uVel,uv).xy/vec2(uAsp,1.)).xy*exp(-2.*uDt);
  float l=abs(texture(uCurl,uv-vec2(uPx.x,0.)).x),r=abs(texture(uCurl,uv+vec2(uPx.x,0.)).x);
  float b=abs(texture(uCurl,uv-vec2(0.,uPx.y)).x),t=abs(texture(uCurl,uv+vec2(0.,uPx.y)).x);
  vec2 n=vec2(t-b,l-r);n/=length(n)+1e-4;
  v+=uDt*14.*n*texture(uCurl,uv).x;
  v.y+=uDt*1.9*texture(uHeat,uv).x;
  vec2 q=p-vec2(0.,uTime*.4);
  v+=uDt*2.3*vec2(snoise(q*3.6),.5*snoise(q*3.6+41.));
  v+=uDt*1.5*vec2(snoise(q*8.+17.),.6*snoise(q*8.+73.));
  v.y+=uDt*3.2*flare(p.x);
  v=mix(v,uPush,stroke(p)*uStir*.55);
  o=vec4(clamp(v,-3.,3.),0.,1.);
}`;

const DIVERGE = `${HEAD}
void main(){
  float l=texture(uVel,uv-vec2(uPx.x,0.)).x,r=texture(uVel,uv+vec2(uPx.x,0.)).x;
  float b=texture(uVel,uv-vec2(0.,uPx.y)).y,t=texture(uVel,uv+vec2(0.,uPx.y)).y;
  o=vec4(.5*(r-l+t-b),0.,0.,1.);
}`;

const PRESSURE = `${HEAD}
void main(){
  float l=texture(uPre,uv-vec2(uPx.x,0.)).x,r=texture(uPre,uv+vec2(uPx.x,0.)).x;
  float b=texture(uPre,uv-vec2(0.,uPx.y)).x,t=uv.y+uPx.y>1.?0.:texture(uPre,uv+vec2(0.,uPx.y)).x;
  o=vec4((l+r+b+t-texture(uDiv,uv).x)*.25,0.,0.,1.);
}`;

const PROJECT = `${HEAD}
void main(){
  float l=texture(uPre,uv-vec2(uPx.x,0.)).x,r=texture(uPre,uv+vec2(uPx.x,0.)).x;
  float b=texture(uPre,uv-vec2(0.,uPx.y)).x,t=uv.y+uPx.y>1.?0.:texture(uPre,uv+vec2(0.,uPx.y)).x;
  o=vec4(texture(uVel,uv).xy-.5*vec2(r-l,t-b),0.,1.);
}`;

// carry the heat, cool it unevenly as it climbs, and keep the bed along the baseline burning
const HEAT = `${HEAD}${NOISE}${TOUCH}
void main(){
  vec2 p=uv*vec2(uAsp,1.);
  float h=clamp((p.y-uBase)/(uTop-uBase),0.,1.);
  vec2 v=texture(uVel,uv).xy+vec2(0.,.24);
  float T=texture(uHeat,uv-uDt*v/vec2(uAsp,1.)).x;
  float f=flare(p.x);
  float c=.95+.35*h+.8*snoise(p*vec2(6.,2.6)-vec2(0.,uTime*1.3))+.42*snoise(p*vec2(14.,6.)-vec2(0.,uTime*3.));
  T-=uDt*max(c,.08)*(1.-.7*min(f,1.));
  float bed=.94+.16*snoise(vec2(p.x*6.5,p.y*3.-uTime*1.2))+.08*snoise(vec2(p.x*15.,p.y*6.-uTime*2.2));
  T=mix(T,max(T,bed),(1.-smoothstep(uBase-.01,uBase+.045,p.y))*.5);
  T+=stroke(p)*uStir*.2+uDt*f*4.2*(1.-.5*h);
  o=vec4(clamp(T,0.,1.25),0.,0.,1.);
}`;

// colour by temperature; the coldest it gets is a lit ember red, so the letters always read
const SHOW = `${HEAD}
void main(){
  float T=texture(uHeat,uv).x;
  vec2 d=uPx*1.6;
  float s=.25*(texture(uHeat,uv+vec2(d.x,0.)).x+texture(uHeat,uv-vec2(d.x,0.)).x+texture(uHeat,uv+vec2(0.,d.y)).x+texture(uHeat,uv-vec2(0.,d.y)).x);
  float h=clamp((uv.y-uBase)/(uTop-uBase),0.,1.);
  float k=clamp((T+(T-s)*1.5)*.82+.17*(1.-h),0.,1.2);
  vec3 c=mix(vec3(.77,.17,.045),vec3(.93,.27,.05),smoothstep(.04,.3,k));
  c=mix(c,vec3(1.,.47,.09),smoothstep(.26,.52,k));
  c=mix(c,vec3(1.,.71,.22),smoothstep(.48,.74,k));
  c=mix(c,vec3(1.,.93,.7),smoothstep(.7,.96,k));
  c=mix(c,vec3(1.,.985,.91),smoothstep(.95,1.18,k));
  o=vec4(c,1.);
}`;

type Target = { tex: WebGLTexture; fbo: WebGLFramebuffer; w: number; h: number };
type Pair = { a: Target; b: Target };
type Program = { p: WebGLProgram; u: Map<string, WebGLUniformLocation | null> };

export type Shape = { aspect: number; base: number; top: number; letters: [number, number][] };

export type Fire = {
  canvas: HTMLCanvasElement;
  /** fit the fire to the word; it keeps burning through a plain resize */
  shape: (w: number, h: number, s: Shape) => void;
  /** run it on by dt seconds; false when there was nothing new to draw */
  advance: (dt: number) => boolean;
  draw: () => void;
  stir: (x: number, y: number) => void;
  rest: () => void;
  flare: (i: number) => void;
  lost: () => boolean;
  dispose: () => void;
};

/** null when the browser can't run it: the letters then keep their flat gradient */
export function createFire(): Fire | null {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: true });
  if (!ctx) return null;
  const gl: WebGL2RenderingContext = ctx;
  const quit = () => { gl.getExtension("WEBGL_lose_context")?.loseContext(); return null; };
  if (!gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float")) return quit();

  const build = (frag: string): Program | null => {
    const p = gl.createProgram();
    if (!p) return null;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]] as [number, string][]) {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? { p, u: new Map() } : null;
  };
  const curlP = build(CURL), forceP = build(FORCE), divP = build(DIVERGE), preP = build(PRESSURE);
  const projP = build(PROJECT), heatP = build(HEAT), showP = build(SHOW);
  if (!curlP || !forceP || !divP || !preP || !projP || !heatP || !showP) return quit();

  const target = (w: number, h: number): Target => {
    const tex = gl.createTexture()!, fbo = gl.createFramebuffer()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    return { tex, fbo, w, h };
  };
  const free = (t: Target) => { gl.deleteTexture(t.tex); gl.deleteFramebuffer(t.fbo); };

  const probe = target(4, 4);
  const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  free(probe);
  if (!ok) return quit();

  let grid: { vel: Pair; pre: Pair; heat: Pair; curl: Target; div: Target } | null = null;
  let form: Shape = { aspect: 3, base: 0.26, top: 0.74, letters: [] };
  let time = 6, owed = 0, since = 0;
  const flares = new Float32Array(LETTERS), ranges = new Float32Array(LETTERS * 2);
  let at: [number, number] | null = null, from: [number, number] | null = null;
  let seg = [0, 0, 0, 0], push = [0, 0], stirred = 0;

  const loc = (g: Program, n: string) => {
    if (!g.u.has(n)) g.u.set(n, gl.getUniformLocation(g.p, n));
    return g.u.get(n) ?? null;
  };

  const pass = (g: Program, out: Target | null, px: Target, tex: Record<string, Target>) => {
    gl.useProgram(g.p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, out ? out.fbo : null);
    gl.viewport(0, 0, out ? out.w : canvas.width, out ? out.h : canvas.height);
    Object.entries(tex).forEach(([name, t], i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t.tex);
      gl.uniform1i(loc(g, name), i);
    });
    gl.uniform2f(loc(g, "uPx"), 1 / px.w, 1 / px.h);
    gl.uniform1f(loc(g, "uAsp"), form.aspect);
    gl.uniform1f(loc(g, "uBase"), form.base);
    gl.uniform1f(loc(g, "uTop"), form.top);
    gl.uniform1f(loc(g, "uTime"), time);
    gl.uniform1f(loc(g, "uDt"), STEP);
    if (g === forceP || g === heatP) {
      gl.uniform4f(loc(g, "uSeg"), seg[0], seg[1], seg[2], seg[3]);
      gl.uniform2f(loc(g, "uPush"), push[0], push[1]);
      gl.uniform1f(loc(g, "uStir"), stirred);
      gl.uniform2fv(loc(g, "uLet[0]"), ranges);
      gl.uniform1fv(loc(g, "uFlare[0]"), flares);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const swap = (p: Pair) => { const t = p.a; p.a = p.b; p.b = t; };

  const step = () => {
    if (!grid) return;
    const { vel, pre, heat, curl, div } = grid;
    time += STEP;
    pass(curlP, curl, curl, { uVel: vel.a });
    pass(forceP, vel.b, vel.a, { uVel: vel.a, uCurl: curl, uHeat: heat.a });
    swap(vel);
    pass(divP, div, div, { uVel: vel.a });
    for (let i = 0; i < PRESSURE_PASSES; i++) {
      pass(preP, pre.b, pre.a, { uPre: pre.a, uDiv: div });
      swap(pre);
    }
    pass(projP, vel.b, vel.a, { uVel: vel.a, uPre: pre.a });
    swap(vel);
    pass(heatP, heat.b, heat.a, { uVel: vel.a, uHeat: heat.a });
    swap(heat);
    stirred = 0;
    for (let i = 0; i < LETTERS; i++) flares[i] = flares[i] < 0.01 ? 0 : flares[i] * Math.exp(-2.2 * STEP);
  };

  const clear = () => {
    if (!grid) return;
    const { vel, pre, heat, curl, div } = grid;
    [vel.a, vel.b, pre.a, pre.b, heat.a, heat.b, curl, div].forEach(free);
    grid = null;
  };

  return {
    canvas,
    shape(w, h, s) {
      canvas.width = w;
      canvas.height = h;
      // everything is set in em, so only a change of font really changes the fire's room
      const same = grid && Math.abs(s.aspect - form.aspect) < 0.04 && Math.abs(s.base - form.base) < 0.02;
      s.letters.slice(0, LETTERS).forEach(([a, b], i) => { ranges[i * 2] = a; ranges[i * 2 + 1] = b; });
      form = s;
      if (same) return;
      clear();
      const pair = (rows: number): Pair => {
        const cols = Math.max(8, Math.round(rows * s.aspect));
        return { a: target(cols, rows), b: target(cols, rows) };
      };
      const cols = Math.max(8, Math.round(VEL_ROWS * s.aspect));
      grid = { vel: pair(VEL_ROWS), pre: pair(VEL_ROWS), heat: pair(HEAT_ROWS), curl: target(cols, VEL_ROWS), div: target(cols, VEL_ROWS) };
      for (let i = 0; i < PRE_RUN; i++) step();
    },
    advance(dt) {
      owed = Math.min(owed + dt, STEP * 2.5);
      since += dt;
      if (owed < STEP * 0.98) return false;
      if (at && from) {
        const dx = at[0] - from[0], dy = at[1] - from[1];
        const speed = Math.hypot(dx, dy) / Math.max(since, 0.004);
        if (speed > 0.02) {
          const k = Math.min(speed, 2.6) / Math.hypot(dx, dy);
          seg = [from[0], from[1], at[0], at[1]];
          push = [dx * k, dy * k];
          stirred = Math.min(1, speed / 0.9);
        }
      }
      from = at;
      since = 0;
      while (owed >= STEP * 0.98) { step(); owed = Math.max(0, owed - STEP); }
      return true;
    },
    draw() {
      if (grid) pass(showP, null, grid.heat.a, { uHeat: grid.heat.a });
    },
    stir(x, y) { at = [x, y]; },
    rest() { at = from = null; },
    flare(i) { if (i >= 0 && i < LETTERS) flares[i] = 1.15; },
    lost: () => gl.isContextLost(),
    dispose() { clear(); quit(); },
  };
}
