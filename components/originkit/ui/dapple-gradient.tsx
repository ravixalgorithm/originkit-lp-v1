/* eslint-disable */
// Originkit — props baked into the default export.
"use client"

/**
 * DappleGradient: an ambient hero background of sunlight falling through
 * leaves. Soft, lobed light spots drift over a slate ground inside large,
 * slowly breathing canopy clusters, with airbrush grain only where light meets
 * shadow. The cursor drags a trail of light through the canopy; with no
 * cursor, the light wanders on its own.
 *
 * Departures made so it works as a component:
 * - The world is laid out on a contained unit S = min(H, W / REF_ASPECT), so a
 *   narrow frame shows more of the field instead of losing its sides.
 * - The cursor is listened for on the window and tested against this frame,
 *   so text or buttons layered over it in Framer don't block the hover.
 * - The spot ripple noise is evaluated once per layer instead of once per
 *   neighbour cell (it never depended on the cell): same pixels, ~16 fewer
 *   noise calls per pixel.
 * - The exposure probe runs on a 15 Hz clock rather than every 4th frame, so
 *   the balance settles at the same rate on any display, and it is drawn and
 *   read at the start of a frame, before that frame's main draw is queued, so
 *   the read waits only on its own 576 pixels.
 */

import { useEffect, useMemo, useRef } from "react"
import type { CSSProperties } from "react"

// Framer's editing canvas does not exist outside Framer: this build always
// renders in a real browser. Same values the live preview runs under.
const RenderTarget = {
    current: () => "preview",
    hasRestrictions: () => false,
    canvas: "canvas",
    export: "export",
    preview: "preview",
    thumbnail: "thumbnail",
}

// ─── Settings ────────────────────────────────────────────────────────────────

export interface DapplesSettings {
    /** Size of the light spots (larger = fewer, bigger spots). */
    spotSize: number
    /** Share of the spot grid that is lit, 0–1. */
    density: number
    /** Strength of the second, finer layer of spots, 0–1. */
    smallSpots: number
    /** How far the spots are drawn out along the light direction. */
    stretch: number
}

export interface LookSettings {
    /** Soft glow filling the lit canopy around the spots. */
    glow: number
    /** Overall light contrast. */
    contrast: number
    /** Edge softness of each spot, 0.05 (crisp) to 1 (soft). */
    softness: number
    /** Airbrush grain along light/shadow edges, 0–1. */
    grain: number
}

export interface PlacementSettings {
    x: number
    y: number
    angle: number
    tilt: number
}

export interface PointerSettings {
    /** Whether the cursor pulls light through the canopy. */
    cursor: boolean
    /** Brightness of the cursor light (also the idle wandering light), 0–10. */
    strength: number
    /** Size of the cursor light, 0–10. */
    reach: number
    /** Length of the light trail behind the cursor, 0–10. */
    trail: number
}

export interface AdvancedSettings {
    seedX: number
    seedY: number
    irregularity: number
    ripple: number
    cluster: number
    ambient: number
    grainSize: number
    haloMix: number
    blend: number
    balance: number
    follow: number
    pixelRatio: number
}

export interface DappleGradientProps {
    /** Colour of the brightest light. */
    light?: string
    /** Warm colour around the light, between it and the shade. */
    halo?: string
    /** The shade: the ground the light falls on. */
    background?: string
    dapples?: Partial<DapplesSettings>
    /** How big the field draws in its frame, %. */
    scale?: number
    look?: Partial<LookSettings>
    placement?: Partial<PlacementSettings>
    /** Seconds the light takes to fade in over the backdrop on load. */
    fadeIn?: number
    pointer?: Partial<PointerSettings>
    /** Drift speed of the light, 0–10. 0 holds the field still. */
    speed?: number
    advanced?: Partial<AdvancedSettings>
    style?: CSSProperties
}

const DEFAULT_LIGHT = "#E4D093"
const DEFAULT_HALO = "#D8AE7C"
const DEFAULT_BACKGROUND = "#738B9C"
const DEFAULT_SCALE = 100
const DEFAULT_FADE_IN = 0.7
const DEFAULT_SPEED = 5

const DEFAULT_DAPPLES: DapplesSettings = {
    spotSize: 6.5,
    density: 0.75,
    smallSpots: 0.5,
    stretch: 4,
}

const DEFAULT_LOOK: LookSettings = {
    glow: 1,
    contrast: 1.14,
    softness: 1,
    grain: 0.23,
}

const DEFAULT_PLACEMENT: PlacementSettings = { x: 0, y: 0, angle: 0, tilt: 0 }

const DEFAULT_POINTER: PointerSettings = {
    cursor: true,
    strength: 5,
    reach: 5,
    trail: 5,
}

const DEFAULT_ADVANCED: AdvancedSettings = {
    seedX: 6.39,
    seedY: 19.4,
    irregularity: 1,
    ripple: 0.73,
    cluster: 0.6,
    ambient: 0.31,
    grainSize: 2,
    haloMix: 1,
    blend: 0.43,
    balance: 0.52,
    follow: 8,
    pixelRatio: 0.75,
}

// ─── Fixed constants ─────────────────────────────────────────────────────────

/** Reference frame: the composition is laid out for a 2:1 hero. */
const REF_W = 1440
const REF_H = 720
const REF_ASPECT = REF_W / REF_H
/** Direction the light streaks run, degrees. Placement › Angle turns it. */
const LIGHT_ANGLE = -33
/** Cursor trail points (shader loop bound). */
const TRAIL = 12
/** Exposure probe target, buffer px. */
const PROBE_W = 32
const PROBE_H = 18
/** Exposure probe rate, per second. */
const PROBE_HZ = 15
/** Most buffer pixels ever drawn. */
const PIXEL_BUDGET = 4.5e6
/** Seconds a resting cursor keeps its light before the wander takes over. */
const CURSOR_HOLD = 4
/** Speed 5 on the panel = 0.8 clock seconds per second. */
const SPEED_UNIT = 0.16
/** Strength 5 = 0.2 hover gain. */
const STRENGTH_UNIT = 0.04
/** Reach 5 = 0.16 hover radius (in contained frame heights). */
const REACH_UNIT = 0.032
/** Field pass resolution as a share of the output (it holds no fine detail). */
const FIELD_SHARE = 0.5
/** Below this Softness the spot edges get crisp enough to draw the field 1:1. */
const CRISP_SOFTNESS = 0.35
/** Resolution steps of the quality ladder (floor 0.6). */
const LADDER = [1, 0.85, 0.72, 0.6]

// ─── Shaders ─────────────────────────────────────────────────────────────────

const VERT = `attribute vec2 position; void main() { gl_Position = vec4(position, 0.0, 1.0); }`

const HEADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

float hash1(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 hash2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
vec2 gradient(vec2 p) { return -1.0 + 2.0 * hash2(p); }

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(dot(gradient(i), f), dot(gradient(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
    mix(dot(gradient(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)), dot(gradient(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
    u.y
  );
}
`

/**
 * Field pass: the light level (0-1) of the canopy, spots and cursor trail.
 * Everything in it is soft (tens of px at the least), so it is drawn at a
 * share of the output resolution and filtered up. The exposure probe uses it
 * too.
 */
const FIELD_FRAG = HEADER + `
// frame -> world map
uniform vec2 uPx;       // CSS px per buffer px
uniform vec2 uFrame;    // frame size, CSS px
uniform float uS;       // contained unit, CSS px
uniform float uScale;   // Scale (1 = reference)
uniform vec2 uOffset;   // placement offset, CSS px, y up
uniform vec2 uRoll;     // cos, sin of placement angle
uniform vec3 uLean;     // tan(tilt), 1/cos(tilt), lens distance in S
uniform vec2 uCenter;   // world point at the frame centre

uniform float uTime;
uniform vec3 uTrail[${TRAIL}];
uniform float uHover;
uniform float uExposure;

uniform vec2 uSeed;
uniform float uSpotSize;
uniform float uStretch;
uniform float uDensity;
uniform float uSoftness;
uniform float uSmallSpots;
uniform float uIrregularity;
uniform float uRipple;
uniform float uAmbient;
uniform float uCluster;
uniform float uGlow;
uniform float uContrast;
uniform float uHoverRadius;

const float ANGLE = ${LIGHT_ANGLE.toFixed(1)};

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int octave = 0; octave < 3; octave++) {
    value += amplitude * noise(p);
    p = p * 2.03 + 17.1;
    amplitude *= 0.5;
  }
  return value;
}

// Soft, irregular spots on a jittered grid; stretched space turns them into
// sunlight through leaves.
float spots(vec2 s, float t, float seed) {
  vec2 i = floor(s);
  vec2 f = fract(s);
  // Same for every neighbour cell, so evaluated once.
  float ripple = noise(s * 3.2 + seed + vec2(t * 0.15, -t * 0.1));
  float rippleReach = uRipple * 0.09 * ripple;
  float edgeShare = clamp(uSoftness, 0.05, 1.0);
  float value = 0.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 cell = vec2(float(x), float(y));
      vec2 id = i + cell + seed;
      vec2 jitter = hash2(id);
      float size = hash1(id + 19.7);
      float threshold = hash1(id + 41.3);
      vec2 d = cell + jitter - f;
      float rotation = 6.283 * hash1(id + 3.3);
      float c = cos(rotation);
      float r = sin(rotation);
      d = mat2(c, -r, r, c) * d;
      d.x /= 1.0 + uIrregularity * 0.45 * hash1(id + 5.9);
      float angle = atan(d.y, d.x + 1e-7);
      float phase = 6.283 * hash1(id + 7.1);
      float lobe = 0.55 * sin(2.0 * angle + phase + t * 0.35)
        + 0.30 * sin(3.0 * angle + phase * 2.3 - t * 0.27)
        + 0.15 * sin(5.0 * angle + phase * 3.7 + t * 0.2);
      float reach = length(d) + rippleReach;
      float radius = mix(0.22, 0.42, size) * (1.0 + uIrregularity * 0.3 * lobe);
      float edge = radius * edgeShare;
      float spot = 1.0 - smoothstep(radius - edge, radius + edge * 0.35, reach);
      spot *= smoothstep(threshold - 0.08, threshold + 0.08, uDensity);
      value = max(value, spot) + value * spot * 0.25;
    }
  }
  return value;
}

// The one frame -> world map: offset, then lean (tilt), then roll (angle),
// then zoom about the world centre.
vec2 toWorld(vec2 frag) {
  vec2 q = (frag * uPx - 0.5 * uFrame - uOffset) / uS;
  float k = uLean.z / max(uLean.z - q.y * uLean.x, 1e-3);
  q = vec2(q.x * k, q.y * k * uLean.y);
  q = vec2(uRoll.x * q.x - uRoll.y * q.y, uRoll.y * q.x + uRoll.x * q.y);
  return uCenter + q / uScale;
}

void main() {
  vec2 p = toWorld(gl_FragCoord.xy);
  float t = uTime;

  float a = radians(ANGLE);
  mat2 rotation = mat2(cos(a), -sin(a), sin(a), cos(a));
  vec2 r = rotation * p;
  vec2 s = vec2(r.x / uStretch, r.y);

  // Large, slow canopy clusters decide where light gets through.
  vec2 canopyPoint = s * 1.6 + vec2(t * 0.03, -t * 0.02) + uSeed;
  float canopy = fbm(canopyPoint) + fbm(canopyPoint * 0.5 + 3.1) * 0.6;
  float low = mix(0.6, 0.05, uAmbient);
  float mask = smoothstep(low - 0.35 + 0.3 * uCluster, low + 0.05, canopy + 0.3);
  mask = mix(uAmbient, mask, uCluster);

  float hover = 0.0;
  if (uHover > 0.0) {
    float stretchHalf = mix(1.0, uStretch, 0.5);
    for (int index = 0; index < ${TRAIL}; index++) {
      vec3 point = uTrail[index];
      // Measured in contained frame heights, so the light keeps its size on
      // screen at any Scale.
      vec2 offset = rotation * (p - point.xy) * uScale;
      offset.x /= stretchHalf;
      float radius = uHoverRadius * (1.0 + 0.4 * float(index) / ${TRAIL.toFixed(1)});
      hover += exp(-dot(offset, offset) / (radius * radius)) * point.z;
    }
  }
  hover = (1.0 - exp(-hover * 1.6)) * uHover;
  mask = clamp(mask + hover, 0.0, 1.2);

  float frequency = 8.5 / uSpotSize;
  float big = spots(s * frequency + uSeed * 2.3, t, 0.0);
  float little = 0.0;
  if (uSmallSpots > 0.0) little = spots(s * frequency * 1.9 + vec2(3.7, 1.3), t * 1.2, 11.0) * uSmallSpots;
  float dapples = 1.0 - (1.0 - big) * (1.0 - little * 0.85);

  float light = dapples * mask + mask * uGlow * 0.6;
  light = clamp(light * uContrast + uExposure, 0.0, 1.0);
  gl_FragColor = vec4(light, 0.0, 0.0, 1.0);
}
`

/** Composite pass: grain where light meets shade, the colour ramp, vignette. */
const COMP_FRAG = HEADER + `
uniform sampler2D uField;
uniform vec2 uBuf;      // output buffer size, px
uniform float uGrain;   // buffer px per grain cell
uniform float uTime;
uniform vec3 uGround;
uniform vec3 uMid;
uniform vec3 uLight;
uniform float uHalo;
uniform float uBlend;
uniform float uEdgeTexture;

void main() {
  vec2 uv = gl_FragCoord.xy / uBuf;
  float t = uTime;
  float light = texture2D(uField, uv).r;

  // Airbrush-like speckle only where light meets shadow.
  vec2 texel = gl_FragCoord.xy / uGrain;
  float speckle = hash1(floor(texel) + fract(t * 3.1) * 91.0) - 0.5;
  float drift = noise(texel * 0.33 + vec2(t * 1.3, -t * 0.9));
  float boundary = pow(max(4.0 * light * (1.0 - light), 0.0), 2.5);
  light = clamp(light + uEdgeTexture * 0.32 * boundary * (speckle + drift * 0.35), 0.0, 1.0);

  vec3 color = mix(uGround, uMid, smoothstep(0.04, 0.04 + 0.82 * uBlend, light) * uHalo);
  color = mix(color, uLight, smoothstep(0.35, 0.35 + uBlend, light));
  color *= 1.0 - 0.035 * length(uv - 0.5);
  gl_FragColor = vec4(color, 1.0);
}
`

const UNIFORMS = [
    "uPx", "uFrame", "uS", "uScale", "uOffset", "uRoll", "uLean", "uCenter", "uGrain",
    "uTime", "uTrail", "uHover", "uExposure", "uField", "uBuf",
    "uGround", "uMid", "uLight", "uSeed",
    "uSpotSize", "uStretch", "uDensity", "uSoftness", "uSmallSpots", "uIrregularity",
    "uRipple", "uAmbient", "uCluster", "uGlow", "uHalo", "uBlend", "uContrast",
    "uEdgeTexture", "uHoverRadius",
] as const
type UniformName = (typeof UNIFORMS)[number]

// ─── Helpers ─────────────────────────────────────────────────────────────────

type RGB = [number, number, number]
const colorCache = new Map<string, RGB>()
let colorCtx: CanvasRenderingContext2D | null = null

/** Parse any CSS colour Framer sends (hex, rgb[a], hsl, var(--x, fallback)) to 0–1 sRGB. */
function parseColor(input: string | undefined, fallback: string): RGB {
    let s = (input ?? "").trim() || fallback
    const hit = colorCache.get(s)
    if (hit) return hit
    const key = s
    // var(--token, <fallback>) → use the fallback
    for (let i = 0; i < 4 && s.startsWith("var("); i++) {
        const comma = s.indexOf(",")
        s = comma < 0 ? fallback : s.slice(comma + 1, s.lastIndexOf(")")).trim()
    }
    let out: RGB | null = null
    const hex = /^#([0-9a-f]{3,8})$/i.exec(s)
    if (hex) {
        let h = hex[1]
        if (h.length === 3 || h.length === 4) h = h.split("").map((c) => c + c).join("")
        if (h.length >= 6) {
            out = [
                parseInt(h.slice(0, 2), 16) / 255,
                parseInt(h.slice(2, 4), 16) / 255,
                parseInt(h.slice(4, 6), 16) / 255,
            ]
        }
    }
    if (!out) {
        const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(s)
        if (rgb) out = [+rgb[1] / 255, +rgb[2] / 255, +rgb[3] / 255]
    }
    if (!out && typeof document !== "undefined") {
        // hsl(), named colours etc.: let the browser normalise it.
        colorCtx = colorCtx ?? document.createElement("canvas").getContext("2d")
        if (colorCtx) {
            colorCtx.fillStyle = "#000"
            colorCtx.fillStyle = s
            const norm = String(colorCtx.fillStyle)
            if (norm !== s) return parseColor(norm, fallback)
        }
    }
    if (!out) return parseColor(fallback, DEFAULT_BACKGROUND)
    colorCache.set(key, out)
    return out
}

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v)
const num = (v: unknown, d: number) => (typeof v === "number" && Number.isFinite(v) ? v : d)

interface Settings {
    ground: RGB
    mid: RGB
    light: RGB
    dapples: DapplesSettings
    look: LookSettings
    placement: PlacementSettings
    pointer: PointerSettings
    advanced: AdvancedSettings
    scale: number
    speed: number
}

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 * @framerIntrinsicWidth 1440
 * @framerIntrinsicHeight 720
 */
function __OriginkitBase_DappleGradient({
    light = "#E4D093",
    halo = "#D8AE7C",
    background = "#738B9C",
    dapples = {"density":0.75,"stretch":4,"spotSize":6.5,"smallSpots":0.5},
    scale = 100,
    look = {"glow":1,"grain":0.23,"contrast":1.14,"softness":1},
    placement = {"x":0,"y":0,"tilt":0,"angle":0},
    fadeIn = 0.7,
    pointer = {"reach":5,"trail":5,"cursor":true,"strength":5},
    speed = 5,
    advanced = {"blend":0.43,"seedX":6.39,"seedY":19.4,"follow":8,"ripple":0.73,"ambient":0.31,"balance":0.52,"cluster":0.6,"haloMix":1,"grainSize":2,"pixelRatio":0.75,"irregularity":1},
    style,
}: DappleGradientProps) {
    const rootRef = useRef<HTMLDivElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)

    // Merge at render, never in the loop.
    const settings = useMemo<Settings>(
        () => ({
            ground: parseColor(background, DEFAULT_BACKGROUND),
            mid: parseColor(halo, DEFAULT_HALO),
            light: parseColor(light, DEFAULT_LIGHT),
            dapples: { ...DEFAULT_DAPPLES, ...dapples },
            look: { ...DEFAULT_LOOK, ...look },
            placement: { ...DEFAULT_PLACEMENT, ...placement },
            pointer: { ...DEFAULT_POINTER, ...pointer },
            advanced: { ...DEFAULT_ADVANCED, ...advanced },
            scale: num(scale, DEFAULT_SCALE),
            speed: num(speed, DEFAULT_SPEED),
        }),
        [background, halo, light, dapples, look, placement, pointer, advanced, scale, speed]
    )
    const settingsRef = useRef(settings)
    settingsRef.current = settings
    const wakeRef = useRef<() => void>(() => {})
    // The context is given back a moment after unmount, so a remount of the same canvas
    // (React's dev double-run) can cancel it and keep a live context.
    const releaseRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
    // Shallow value key: Framer's no-op re-renders draw nothing.
    const settingsKey = useMemo(() => JSON.stringify(settings), [settings])

    const onCanvas = RenderTarget.current() === RenderTarget.canvas
    const fade = onCanvas ? 0 : Math.max(0, num(fadeIn, DEFAULT_FADE_IN))
    const fadeRef = useRef(fade)
    fadeRef.current = fade

    useEffect(() => {
        wakeRef.current()
    }, [settingsKey])

    useEffect(() => {
        const root = rootRef.current
        const canvas = canvasRef.current
        if (!root || !canvas) return
        clearTimeout(releaseRef.current)

        // ── GL state ────────────────────────────────────────────────────────
        let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null
        let gl2: WebGL2RenderingContext | null = null
        interface Prog {
            p: WebGLProgram
            loc: Record<UniformName, WebGLUniformLocation | null>
            cache: Float64Array
        }
        let program: Prog | null = null // field pass (also the "ready" flag)
        let comp: Prog | null = null // composite pass
        let cur: Prog | null = null
        const idx = {} as Record<UniformName, number>
        UNIFORMS.forEach((n, i) => (idx[n] = i * 4))
        let fieldTex: WebGLTexture | null = null
        let fieldFbo: WebGLFramebuffer | null = null
        let fieldType = 0 // UNSIGNED_BYTE or HALF_FLOAT
        let fieldInternal = 0
        let fieldW = 0
        let fieldH = 0
        let probeFbo: WebGLFramebuffer | null = null
        let probeTex: WebGLTexture | null = null
        const probePixels = new Uint8Array(PROBE_W * PROBE_H * 4)
        let timerExt: { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number } | null = null
        const queries: WebGLQuery[] = []
        const queryFree: WebGLQuery[] = []
        const queryLevel = new Map<WebGLQuery, number>()

        const f1 = (n: UniformName, a: number) => {
            const c = cur!.cache
            const i = idx[n]
            if (c[i] === a) return
            c[i] = a
            gl!.uniform1f(cur!.loc[n], a)
        }
        const f2 = (n: UniformName, a: number, b: number) => {
            const c = cur!.cache
            const i = idx[n]
            if (c[i] === a && c[i + 1] === b) return
            c[i] = a
            c[i + 1] = b
            gl!.uniform2f(cur!.loc[n], a, b)
        }
        const f3 = (n: UniformName, a: number, b: number, c: number) => {
            const k = cur!.cache
            const i = idx[n]
            if (k[i] === a && k[i + 1] === b && k[i + 2] === c) return
            k[i] = a
            k[i + 1] = b
            k[i + 2] = c
            gl!.uniform3f(cur!.loc[n], a, b, c)
        }
        const use = (pr: Prog) => {
            if (cur === pr) return
            cur = pr
            gl!.useProgram(pr.p)
        }

        function build(g: WebGLRenderingContext, frag: string): Prog | null {
            const prog = g.createProgram()
            if (!prog) return null
            for (const [type, src] of [
                [g.VERTEX_SHADER, VERT],
                [g.FRAGMENT_SHADER, frag],
            ] as const) {
                const sh = g.createShader(type)
                if (!sh) return null
                g.shaderSource(sh, src)
                g.compileShader(sh)
                if (!g.getShaderParameter(sh, g.COMPILE_STATUS)) {
                    if (!g.isContextLost()) console.warn("DappleGradient: shader failed", g.getShaderInfoLog(sh))
                    return null
                }
                g.attachShader(prog, sh)
                g.deleteShader(sh)
            }
            g.bindAttribLocation(prog, 0, "position")
            g.linkProgram(prog)
            if (!g.getProgramParameter(prog, g.LINK_STATUS)) return null
            const l = {} as Record<UniformName, WebGLUniformLocation | null>
            for (const n of UNIFORMS) l[n] = g.getUniformLocation(prog, n)
            return { p: prog, loc: l, cache: new Float64Array(UNIFORMS.length * 4).fill(NaN) }
        }

        function initGL(): boolean {
            const attrs: WebGLContextAttributes = {
                alpha: false,
                antialias: false,
                depth: false,
                stencil: false,
                premultipliedAlpha: false,
                preserveDrawingBuffer: false,
                powerPreference: "low-power",
            }
            gl2 = canvas!.getContext("webgl2", attrs) as WebGL2RenderingContext | null
            gl = gl2 ?? (canvas!.getContext("webgl", attrs) as WebGLRenderingContext | null)
            if (!gl) return false
            const g = gl
            const fieldProg = build(g, FIELD_FRAG)
            const compProg = build(g, COMP_FRAG)
            if (!fieldProg || !compProg) return false
            g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer())
            g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), g.STATIC_DRAW)
            g.enableVertexAttribArray(0)
            g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0)
            cur = null

            // Field target: half float where it can be rendered to (smooth
            // ramps, no banding), else 8-bit.
            fieldType = g.UNSIGNED_BYTE
            fieldInternal = g.RGBA
            if (gl2 && gl2.getExtension("EXT_color_buffer_float")) {
                fieldType = gl2.HALF_FLOAT
                fieldInternal = gl2.RGBA16F
            }
            fieldTex = g.createTexture()
            fieldFbo = g.createFramebuffer()
            fieldW = fieldH = 0

            probeTex = g.createTexture()
            g.bindTexture(g.TEXTURE_2D, probeTex)
            g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, PROBE_W, PROBE_H, 0, g.RGBA, g.UNSIGNED_BYTE, null)
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST)
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST)
            probeFbo = g.createFramebuffer()
            g.bindFramebuffer(g.FRAMEBUFFER, probeFbo)
            g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, probeTex, 0)
            g.bindFramebuffer(g.FRAMEBUFFER, null)
            if (gl2) {
                timerExt = gl2.getExtension("EXT_disjoint_timer_query_webgl2") as typeof timerExt
            }
            queries.length = 0
            queryFree.length = 0
            queryLevel.clear()
            program = fieldProg
            comp = compProg
            return true
        }

        // ── Size ────────────────────────────────────────────────────────────
        let W = 0
        let H = 0
        let shown = 1
        let bufW = 0
        let bufH = 0
        let level = 0

        // A phone's screen (touch, 3x) renders the soft light at 1x: the same look for a ninth of the pixels.
        const maxDpr = window.matchMedia?.("(pointer: coarse)").matches ? 1 : 2
        function bufferScale(): number {
            const dpr = Math.min(window.devicePixelRatio || 1, maxDpr)
            const pr = clamp(settingsRef.current.advanced.pixelRatio, 0.25, 1)
            const want = dpr * pr * shown
            return Math.min(want, Math.sqrt(PIXEL_BUDGET / Math.max(1, W * H))) * LADDER[level]
        }

        /** Apply the wanted buffer size. Returns true if the buffer was wiped. */
        function applySize(): boolean {
            if (!gl || !W || !H) return false
            const k = bufferScale()
            const w = Math.max(1, Math.round(W * k))
            const h = Math.max(1, Math.round(H * k))
            const share = settingsRef.current.look.softness < CRISP_SOFTNESS ? 1 : FIELD_SHARE
            const fw = Math.max(1, Math.round(w * share))
            const fh = Math.max(1, Math.round(h * share))
            if (fw !== fieldW || fh !== fieldH) allocField(fw, fh)
            if (w === bufW && h === bufH) return false
            bufW = w
            bufH = h
            canvas!.width = w
            canvas!.height = h
            return true
        }

        function allocField(w: number, h: number) {
            const g = gl!
            fieldW = w
            fieldH = h
            g.bindTexture(g.TEXTURE_2D, fieldTex)
            g.texImage2D(g.TEXTURE_2D, 0, fieldInternal, w, h, 0, g.RGBA, fieldType, null)
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR)
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR)
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE)
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE)
            g.bindFramebuffer(g.FRAMEBUFFER, fieldFbo)
            g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, fieldTex, 0)
            if (fieldType !== g.UNSIGNED_BYTE && g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) {
                fieldType = g.UNSIGNED_BYTE
                fieldInternal = g.RGBA
                g.bindFramebuffer(g.FRAMEBUFFER, null)
                allocField(w, h)
                return
            }
            g.bindFramebuffer(g.FRAMEBUFFER, null)
        }

        function measureShown(rect: DOMRectReadOnly | DOMRect) {
            if (!W) return
            const s = clamp(rect.width / W, 1, 2)
            if (Math.abs(s - shown) / shown > 0.05) shown = s
        }

        // ── Simulation ──────────────────────────────────────────────────────
        let clock = 0
        let presence = 0
        let energy = 0
        let exposure = 0
        let fastMean = -1
        let slowMean = -1
        let probeAcc = 0
        const ptr = { x: 0.5, y: 0.45, inside: false, time: -1e9 }
        const trail = new Float64Array(TRAIL * 2)
        for (let i = 0; i < TRAIL; i++) {
            trail[i * 2] = 0.5
            trail[i * 2 + 1] = 0.45
        }
        let prevX = 0.5
        let prevY = 0.45
        const trailData = new Float32Array(TRAIL * 3)
        let motion = 0 // how much the last step changed, for settling

        function step(dt: number, now: number) {
            const st = settingsRef.current
            const adv = st.advanced
            clock += dt * Math.max(0, st.speed) * SPEED_UNIT * (reduced ? 0 : 1)
            const t = clock
            const active = st.pointer.cursor && ptr.inside && now - ptr.time < CURSOR_HOLD * 1000
            const p0 = presence
            const want = active ? 1 : 0
            presence += (want - presence) * (1 - Math.exp(-dt * 2.5))
            // Snap the last invisible sliver so a still scene stops drawing.
            if (Math.abs(want - presence) < 1e-3) presence = want
            const wx = 0.5 + 0.2 * Math.sin(t * 0.13) + 0.07 * Math.sin(t * 0.31)
            const wy = 0.5 + 0.16 * Math.cos(t * 0.11)
            const tx = wx + (ptr.x - wx) * presence
            const ty = wy + (ptr.y - wy) * presence
            // Fixed substeps keep the chain identical at any refresh rate.
            const n = Math.max(1, Math.ceil(dt * 120 - 1e-6))
            const h = dt / n
            const follow = 1 - Math.exp(-h * Math.max(0, adv.follow))
            const chain = 1 - Math.exp(-h * (40 - clamp(st.pointer.trail / 10, 0, 1) * 36))
            let moved = Math.abs(presence - p0)
            for (let k = 0; k < n; k++) {
                const ox = trail[0]
                const oy = trail[1]
                trail[0] += (tx - trail[0]) * follow
                trail[1] += (ty - trail[1]) * follow
                moved = Math.max(moved, Math.abs(trail[0] - ox), Math.abs(trail[1] - oy))
                for (let e = 1; e < TRAIL; e++) {
                    const dx = (trail[(e - 1) * 2] - trail[e * 2]) * chain
                    const dy = (trail[(e - 1) * 2 + 1] - trail[e * 2 + 1]) * chain
                    trail[e * 2] += dx
                    trail[e * 2 + 1] += dy
                    moved = Math.max(moved, Math.abs(dx), Math.abs(dy))
                }
            }
            if (dt > 0) {
                const u = Math.hypot(trail[0] - prevX, trail[1] - prevY) / Math.max(dt, 0.001)
                prevX = trail[0]
                prevY = trail[1]
                const e0 = energy
                const target = Math.min(u * 0.9, 1.4)
                energy += (target - energy) * (1 - Math.exp(-dt * (u > energy ? 6 : 1.2)))
                if (target < 1e-4 && energy < 3e-3) energy = 0
                moved = Math.max(moved, Math.abs(energy - e0))
            }
            motion = moved
        }

        // Trail points mapped through the same frame → world map as the shader.
        let mapS = 1
        let mapScale = 1
        let mapOx = 0
        let mapOy = 0
        let mapC = 1
        let mapSn = 0
        let leanTan = 0
        let leanSec = 1
        let leanD = 1

        function updateMap() {
            const st = settingsRef.current
            const pl = st.placement
            mapS = Math.min(H, W / REF_ASPECT)
            mapScale = clamp(st.scale, 10, 400) / 100
            mapOx = (clamp(pl.x, -50, 50) / 100) * W
            mapOy = (-clamp(pl.y, -50, 50) / 100) * H
            const ang = (clamp(pl.angle, -180, 180) * Math.PI) / 180
            mapC = Math.cos(ang)
            mapSn = Math.sin(ang)
            const tilt = (clamp(pl.tilt, -60, 60) * Math.PI) / 180
            leanTan = Math.tan(tilt)
            leanSec = 1 / Math.cos(tilt)
            leanD = (1.2 * Math.max(W, H)) / Math.max(1, mapS)
        }

        function packTrail() {
            const d = 0.25 + 0.4 * presence
            for (let e = 0; e < TRAIL; e++) {
                const fx = trail[e * 2] * W
                const fy = trail[e * 2 + 1] * H
                let qx = (fx - 0.5 * W - mapOx) / mapS
                let qy = (fy - 0.5 * H - mapOy) / mapS
                const k = leanD / Math.max(leanD - qy * leanTan, 1e-3)
                qx *= k
                qy *= k * leanSec
                const rx = mapC * qx - mapSn * qy
                const ry = mapSn * qx + mapC * qy
                const tt = 1 - e / TRAIL
                trailData[e * 3] = REF_ASPECT / 2 + rx / mapScale
                trailData[e * 3 + 1] = 0.5 + ry / mapScale
                trailData[e * 3 + 2] = ((d * (e === 0 ? 1.4 : 0.55) + energy * 0.45) * tt * tt) / TRAIL * 4
            }
        }

        /** Field-pass uniforms (the field program must be in use). */
        function setStatic() {
            const st = settingsRef.current
            const dp = st.dapples
            const lk = st.look
            const adv = st.advanced
            f2("uFrame", W, H)
            f1("uS", mapS)
            f1("uScale", mapScale)
            f2("uOffset", mapOx, mapOy)
            f2("uRoll", mapC, mapSn)
            f3("uLean", leanTan, leanSec, leanD)
            f2("uCenter", REF_ASPECT / 2, 0.5)
            f1("uTime", clock)
            f2("uSeed", adv.seedX, adv.seedY)
            f1("uSpotSize", clamp(dp.spotSize, 0.5, 40))
            f1("uStretch", clamp(dp.stretch, 0.25, 16))
            f1("uDensity", clamp(dp.density, 0, 1.2))
            f1("uSoftness", clamp(lk.softness, 0.05, 1))
            f1("uSmallSpots", clamp(dp.smallSpots, 0, 1))
            f1("uIrregularity", clamp(adv.irregularity, 0, 2))
            f1("uRipple", clamp(adv.ripple, 0, 2))
            f1("uAmbient", clamp(adv.ambient, 0, 1))
            f1("uCluster", clamp(adv.cluster, 0, 1))
            f1("uGlow", clamp(lk.glow, 0, 3))
            f1("uContrast", clamp(lk.contrast, 0, 3))
            f1("uHoverRadius", Math.max(0.005, clamp(st.pointer.reach, 0, 10) * REACH_UNIT))
        }

        /** Composite-pass uniforms (the composite program must be in use). */
        function setComposite() {
            const st = settingsRef.current
            const adv = st.advanced
            const dpr = Math.min(window.devicePixelRatio || 1, 2)
            f2("uBuf", bufW, bufH)
            f1("uGrain", Math.max(0.25, (clamp(adv.grainSize, 0.5, 8) / dpr) * (bufW / W)))
            f1("uTime", clock)
            f3("uGround", st.ground[0], st.ground[1], st.ground[2])
            f3("uMid", st.mid[0], st.mid[1], st.mid[2])
            f3("uLight", st.light[0], st.light[1], st.light[2])
            f1("uHalo", clamp(adv.haloMix, 0, 1))
            f1("uBlend", clamp(adv.blend, 0.02, 1))
            f1("uEdgeTexture", clamp(st.look.grain, 0, 2))
        }

        // ── Exposure probe ──────────────────────────────────────────────────
        function consumeProbe() {
            let sum = 0
            for (let i = 0; i < probePixels.length; i += 4) sum += probePixels[i]
            const r = sum / (PROBE_W * PROBE_H * 255)
            if (fastMean < 0) fastMean = slowMean = r
            fastMean += (r - fastMean) * 0.35
            slowMean += (r - slowMean) * 0.004
        }

        function runProbe() {
            const g = gl!
            use(program!)
            setStatic()
            g.bindFramebuffer(g.FRAMEBUFFER, probeFbo)
            g.viewport(0, 0, PROBE_W, PROBE_H)
            f2("uPx", W / PROBE_W, H / PROBE_H)
            f1("uHover", 0)
            f1("uExposure", 0)
            g.drawArrays(g.TRIANGLES, 0, 6)
            g.readPixels(0, 0, PROBE_W, PROBE_H, g.RGBA, g.UNSIGNED_BYTE, probePixels)
            g.bindFramebuffer(g.FRAMEBUFFER, null)
            consumeProbe()
        }

        // ── Quality ladder ──────────────────────────────────────────────────
        let gpuEma = -1
        let drawnCount = 0
        let slowFor = 0
        let goodFor = 0
        const banUntil = [0, 0, 0, 0]
        const banLen = [30000, 30000, 30000, 30000]

        function pollTimers() {
            if (!gl2 || !timerExt) return
            while (queries.length) {
                const q = queries[0]
                if (!gl2.getQueryParameter(q, gl2.QUERY_RESULT_AVAILABLE)) break
                queries.shift()
                const disjoint = gl2.getParameter(timerExt.GPU_DISJOINT_EXT)
                const ns = gl2.getQueryParameter(q, gl2.QUERY_RESULT) as number
                const lv = queryLevel.get(q)
                queryFree.push(q)
                if (disjoint || lv !== level) continue
                const ms = ns / 1e6
                gpuEma = gpuEma < 0 ? ms : gpuEma + (ms - gpuEma) * 0.15
            }
        }

        function ladder(dtMs: number, now: number, targetMs: number, lateness: number) {
            if (drawnCount < 30) return
            const useGpu = gpuEma >= 0
            const slow = useGpu ? gpuEma > 0.9 * targetMs : lateness > 1.3
            const good = useGpu ? gpuEma < 0.5 * targetMs : lateness < 1.05
            slowFor = slow ? slowFor + dtMs : 0
            goodFor = good ? goodFor + dtMs : 0
            if (slowFor > 600 && level < LADDER.length - 1) {
                // Keep away from the level that just failed; longer each time.
                banUntil[level] = now + banLen[level]
                banLen[level] *= 2
                level++
                slowFor = goodFor = 0
                gpuEma = -1
                requestDraw()
            } else if (goodFor > 4000 && level > 0 && now > banUntil[level - 1]) {
                level--
                goodFor = slowFor = 0
                gpuEma = -1
                requestDraw()
            }
        }

        // ── Draw ────────────────────────────────────────────────────────────
        let ready = false

        function paint() {
            const g = gl
            if (!g || !program || !comp || g.isContextLost() || !W || !H) return
            applySize()
            updateMap()
            packTrail()
            const st = settingsRef.current
            const hoverGain = clamp(st.pointer.strength, 0, 10) * STRENGTH_UNIT
            let q: WebGLQuery | null = null
            if (gl2 && timerExt && queries.length < 4) {
                q = queryFree.pop() ?? gl2.createQuery()
                if (q) {
                    gl2.beginQuery(timerExt.TIME_ELAPSED_EXT, q)
                    queryLevel.set(q, level)
                }
            }
            // 1) light field at its own resolution
            use(program)
            setStatic()
            g.uniform3fv(program.loc.uTrail, trailData)
            g.bindFramebuffer(g.FRAMEBUFFER, fieldFbo)
            g.viewport(0, 0, fieldW, fieldH)
            f2("uPx", W / fieldW, H / fieldH)
            f1("uHover", hoverGain)
            f1("uExposure", exposure)
            g.drawArrays(g.TRIANGLES, 0, 6)
            // 2) grain + colour at full resolution
            g.bindFramebuffer(g.FRAMEBUFFER, null)
            use(comp)
            setComposite()
            g.activeTexture(g.TEXTURE0)
            g.bindTexture(g.TEXTURE_2D, fieldTex)
            if (comp.cache[idx.uField] !== 0) {
                comp.cache[idx.uField] = 0
                g.uniform1i(comp.loc.uField, 0)
            }
            g.viewport(0, 0, bufW, bufH)
            g.drawArrays(g.TRIANGLES, 0, 6)
            if (q && gl2 && timerExt) {
                gl2.endQuery(timerExt.TIME_ELAPSED_EXT)
                queries.push(q)
            }
            if (!ready) {
                ready = true
                const f = fadeRef.current
                canvas!.style.transition = f > 0 ? `opacity ${f}s ease-out` : "none"
                canvas!.style.opacity = "1"
            }
        }

        // ── Loop & pacing ───────────────────────────────────────────────────
        let raf = 0
        let visible = true
        let reduced = false
        let lastTick = 0
        let lastDrawn = 0
        let period = 1000 / 60
        let every = 1
        const gaps = new Float64Array(9)
        let gapN = 0
        const drawnGaps = new Float64Array(9)
        let drawnN = 0
        let pointerPending = false
        let scrollPending = false
        let lastClientX = NaN
        let lastClientY = NaN
        let lastMoveAt = -1e9
        let drawPending = true

        const sorted = new Float64Array(9)
        const median = (a: Float64Array, n: number) => {
            const m = Math.min(n, a.length)
            if (!m) return 0
            for (let i = 0; i < m; i++) {
                const v = a[i]
                let j = i - 1
                while (j >= 0 && sorted[j] > v) {
                    sorted[j + 1] = sorted[j]
                    j--
                }
                sorted[j + 1] = v
            }
            return sorted[m >> 1]
        }

        function busy(): boolean {
            const st = settingsRef.current
            if (!reduced && st.speed > 0) return true
            // 2e-5 of the frame is well under a pixel.
            return drawPending || pointerPending || scrollPending || motion > 2e-5
        }

        function schedule() {
            if (raf || !visible || document.hidden || !program) return
            raf = requestAnimationFrame(frame)
        }

        function requestDraw() {
            drawPending = true
            schedule()
        }

        function readPointer() {
            if (!pointerPending && !scrollPending) return
            const moved = pointerPending
            pointerPending = scrollPending = false
            if (!Number.isFinite(lastClientX)) return
            const r = root!.getBoundingClientRect()
            measureShown(r)
            if (!r.width || !r.height) return
            const u = (lastClientX - r.left) / r.width
            const v = (lastClientY - r.top) / r.height
            const inside = u >= 0 && u < 1 && v >= 0 && v < 1
            if (!inside) {
                ptr.inside = false
                return
            }
            ptr.x = u
            ptr.y = 1 - v
            ptr.inside = true
            if (moved) ptr.time = lastMoveAt
        }

        function frame(now: number) {
            raf = 0
            if (!program || !visible || document.hidden) return
            const gap = lastTick ? now - lastTick : 0
            lastTick = now
            if (gap > 0 && gap < 100) {
                gaps[gapN++ % gaps.length] = gap
                const med = median(gaps, gapN)
                if (med < period) period = med
                else period += (med - period) * 0.02
                const x = 16.7 / period
                if (x < every - 0.1 || x >= every + 1.1) every = Math.max(1, Math.floor(x + 0.1))
            }
            const sinceDrawn = now - lastDrawn
            if (lastDrawn && !drawPending && sinceDrawn < (every - 0.5) * period) {
                raf = requestAnimationFrame(frame)
                return
            }
            const dtMs = lastDrawn ? Math.min(sinceDrawn, 50) : 0
            if (lastDrawn && sinceDrawn < 100) drawnGaps[drawnN++ % drawnGaps.length] = sinceDrawn
            lastDrawn = now
            drawPending = false
            const dt = dtMs / 1000

            readPointer()
            step(dt, performance.now())

            // Exposure balance (only while the field itself moves).
            const st = settingsRef.current
            const balance = clamp(st.advanced.balance, 0, 1)
            if (dt > 0 && balance > 0 && clock > 0 && !reduced && st.speed > 0) {
                probeAcc += dt
                if (probeAcc >= 1 / PROBE_HZ) {
                    probeAcc = Math.min(probeAcc - 1 / PROBE_HZ, 1 / PROBE_HZ)
                    updateMap()
                    runProbe()
                }
                const target = (slowMean - fastMean) * balance * 1.4
                exposure += (target - exposure) * (1 - Math.exp(-dt * 3))
            } else if (balance === 0 || reduced) {
                exposure = 0
            }

            pollTimers()
            paint()
            drawnCount++
            if (drawnCount % 30 === 0 && W) measureShown(root!.getBoundingClientRect())
            const targetMs = Math.max(every * period, 16)
            ladder(dtMs, now, Math.min(targetMs, 33.4), median(drawnGaps, drawnN) / Math.max(targetMs, 1))

            if (busy()) raf = requestAnimationFrame(frame)
        }

        wakeRef.current = () => {
            requestDraw()
        }

        // ── Events ──────────────────────────────────────────────────────────
        const onMove = (e: PointerEvent) => {
            if (!settingsRef.current.pointer.cursor || reduced) return
            if (e.clientX === lastClientX && e.clientY === lastClientY) return // Chrome re-sends after layout
            lastClientX = e.clientX
            lastClientY = e.clientY
            lastMoveAt = performance.now()
            pointerPending = true
            schedule()
        }
        const onLeave = () => {
            if (!ptr.inside) return
            ptr.inside = false
            schedule()
        }
        const onUp = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") onLeave() // lifting a finger ends the hover
        }
        const onOut = (e: PointerEvent) => {
            if (!e.relatedTarget) onLeave()
        }
        const onScroll = () => {
            if (!ptr.inside && !Number.isFinite(lastClientX)) return
            scrollPending = true
            schedule()
        }
        const onVisibility = () => {
            if (document.hidden) {
                cancelAnimationFrame(raf)
                raf = 0
            } else {
                lastTick = 0
                lastDrawn = 0
                requestDraw()
            }
        }
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        reduced = mq.matches
        const onMotionPref = () => {
            reduced = mq.matches
            if (reduced) ptr.inside = false
            requestDraw()
        }
        const onLost = (e: Event) => {
            e.preventDefault()
            cancelAnimationFrame(raf)
            raf = 0
            program = null
        }
        const onRestored = () => {
            bufW = bufH = 0
            cur = null
            if (initGL()) {
                applySize()
                paint()
                requestDraw()
            }
        }

        // ── Boot ────────────────────────────────────────────────────────────
        if (!initGL()) return // backdrop gradient stays as the fallback

        canvas.addEventListener("webglcontextlost", onLost)
        canvas.addEventListener("webglcontextrestored", onRestored)
        window.addEventListener("pointermove", onMove, { passive: true })
        window.addEventListener("pointerdown", onMove, { passive: true })
        window.addEventListener("pointerup", onUp, { passive: true })
        window.addEventListener("pointercancel", onUp, { passive: true })
        window.addEventListener("pointerout", onOut, { passive: true })
        window.addEventListener("blur", onLeave)
        window.addEventListener("scroll", onScroll, { passive: true, capture: true })
        document.addEventListener("visibilitychange", onVisibility)
        mq.addEventListener?.("change", onMotionPref)

        step(0, performance.now())

        const ro = new ResizeObserver((entries) => {
            const r = entries[entries.length - 1].contentRect
            if (r.width === W && r.height === H) return
            W = r.width
            H = r.height
            measureShown(root.getBoundingClientRect())
            // Resize and repaint in the same task so a wiped buffer never shows.
            if (W && H) paint()
            requestDraw()
        })
        ro.observe(root)

        const io = new IntersectionObserver((entries) => {
            const e = entries[entries.length - 1]
            visible = e.isIntersecting
            if (visible) {
                measureShown(e.boundingClientRect)
                lastTick = 0
                lastDrawn = 0
                requestDraw()
            } else {
                cancelAnimationFrame(raf)
                raf = 0
            }
        })
        io.observe(root)

        return () => {
            cancelAnimationFrame(raf)
            raf = 0
            ro.disconnect()
            io.disconnect()
            canvas.removeEventListener("webglcontextlost", onLost)
            canvas.removeEventListener("webglcontextrestored", onRestored)
            window.removeEventListener("pointermove", onMove)
            window.removeEventListener("pointerdown", onMove)
            window.removeEventListener("pointerup", onUp)
            window.removeEventListener("pointercancel", onUp)
            window.removeEventListener("pointerout", onOut)
            window.removeEventListener("blur", onLeave)
            window.removeEventListener("scroll", onScroll, { capture: true })
            document.removeEventListener("visibilitychange", onVisibility)
            mq.removeEventListener?.("change", onMotionPref)
            wakeRef.current = () => {}
            const g = gl
            releaseRef.current = setTimeout(() => {
                if (g && !g.isContextLost()) g.getExtension("WEBGL_lose_context")?.loseContext()
            }, 0)
            gl = gl2 = null
            program = null
        }
    }, [])

    // Backdrop: shows before the light fades in, and stays if WebGL is unavailable.
    const backdrop =
        `radial-gradient(56% 46% at 50% 50%, ${background} 52%, transparent 100%), ` +
        `linear-gradient(33deg, ${light} 0%, ${halo} 12%, ${background} 27%, ${background} 73%, ${halo} 88%, ${light} 100%)`

    return (
        <div
            ref={rootRef}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                aspectRatio: `${REF_W} / ${REF_H}`,
                overflow: "hidden",
                background,
                touchAction: "pan-y",
                ...style,
            }}
        >
            <div
                aria-hidden
                style={{ position: "absolute", inset: 0, background: backdrop, pointerEvents: "none" }}
            />
            <canvas
                ref={canvasRef}
                aria-hidden
                style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    display: "block",
                    opacity: 0,
                    pointerEvents: "none",
                }}
            />
        </div>
    )
}

// ─── Property controls ───────────────────────────────────────────────────────

// Control order arranged in the builder.

const __originkitPresetProps = {
  "halo": "#D8AE7C",
  "look": {
    "glow": 1,
    "grain": 0.23,
    "contrast": 1.14,
    "softness": 1
  },
  "light": "#E4D093",
  "scale": 100,
  "speed": 5,
  "fadeIn": 0.7,
  "dapples": {
    "density": 0.75,
    "stretch": 4,
    "spotSize": 6.5,
    "smallSpots": 0.5
  },
  "pointer": {
    "reach": 5,
    "trail": 5,
    "cursor": true,
    "strength": 5
  },
  "advanced": {
    "blend": 0.43,
    "seedX": 7.45,
    "seedY": 19.4,
    "follow": 8,
    "ripple": 0.73,
    "ambient": 0.31,
    "balance": 0.52,
    "cluster": 0.6,
    "haloMix": 1,
    "grainSize": 2,
    "pixelRatio": 0.75,
    "irregularity": 1
  },
  "placement": {
    "x": 0,
    "y": 0,
    "tilt": 0,
    "angle": 0
  },
  "background": "#738B9C"
};

export default function DappleGradient(props: Record<string, unknown>) {
  return <__OriginkitBase_DappleGradient {...(__originkitPresetProps as Record<string, unknown>)} {...props} />;
}
