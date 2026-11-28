"use client";

// Manifesto A2 · opening capsules. The goal rises in word by word out of a blur as you scroll. Where
// a word can be shown, the sentence parts and a small capsule opens in the line, its own tiny scene
// playing inside: a sun crossing one day's sky, a page building itself, a molten AI orb, light
// running through the system, a spark wandering a path of ideas, and a dot pushing through a line.
import { useRef, type CSSProperties, type ReactNode } from "react";
import { useScrollReveal } from "@/components/originkit/ui/scroll-reveal";

const css = `
.mb{padding:150px 0 160px}
.mb-in{max-width:980px;margin:0 auto}
.mb-eye{display:flex;align-items:center;gap:12px;margin-bottom:40px;font:500 12px/1 var(--mono);letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.mb-eye i{width:6px;height:6px;border-radius:50%;background:#fd5a1e;box-shadow:0 0 10px #fd5a1e}
.mb-eye b{flex:1;max-width:120px;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.2),transparent)}
.mb-p{font:500 clamp(28px,3.7vw,48px)/1.3 var(--sans);letter-spacing:-.035em;color:var(--ink)}
.mb-w{--q:clamp(0,(var(--p,0) - var(--t)) * 18,1);display:inline-block;opacity:var(--q);filter:blur(calc((1 - var(--q)) * 6px));transform:translateY(calc((1 - var(--q)) * .45em)) rotate(calc((1 - var(--q)) * 4deg));transform-origin:0 100%}
.mb-w.k{font:italic 400 1.08em/1 var(--serif);letter-spacing:-.01em;padding-right:.04em;background:linear-gradient(100deg,#ffe3b8,#ffad2f 45%,#fd5a1e);-webkit-background-clip:text;background-clip:text;color:transparent}

/* the capsule: closed (no width) until the reading reaches it, then it parts the line and opens */
.mb-c{--q:clamp(0,(var(--p,0) - var(--t)) * 10,1);--e:calc(var(--q) * var(--q) * (3 - 2 * var(--q)));position:relative;display:inline-block;height:.84em;width:calc(var(--e) * var(--w));margin-right:calc(var(--e) * .26em);vertical-align:-.1em;border-radius:999px;overflow:hidden;
  background:#0d0c0b;box-shadow:inset 0 0 0 1px rgba(255,255,255,calc(var(--e) * .14)),0 14px 30px -14px rgba(253,90,30,calc(var(--e) * .55))}
.mb-c::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),inset 0 -8px 16px -8px rgba(0,0,0,.6);pointer-events:none}
.mb-c svg{position:absolute;left:50%;top:0;height:100%;width:var(--w);transform:translateX(-50%) scale(calc(1.25 - var(--e) * .25));filter:blur(calc((1 - var(--e)) * 4px));overflow:hidden}

/* page building */
.mb-blk{transform-box:fill-box;transform-origin:left center;animation:mbBuild 4.2s cubic-bezier(.7,0,.2,1) infinite}
.mb-blk.b2{animation-delay:.15s}.mb-blk.b3{animation-delay:.3s}.mb-blk.b4{animation-delay:.45s;transform-origin:center}
@keyframes mbBuild{0%,6%{transform:scaleX(0);opacity:0}24%,82%{transform:scaleX(1);opacity:1}94%,100%{transform:scaleX(1);opacity:0}}
/* the orb */
.mb-blob{transform-origin:75px 43px;animation:mbSpin 5s linear infinite}
.mb-blob.r{animation-duration:3.4s;animation-direction:reverse}
.mb-star{transform-origin:75px 43px;animation:mbTw 2.4s ease-in-out infinite}
@keyframes mbSpin{to{transform:rotate(360deg)}}
@keyframes mbTw{0%,100%{transform:scale(.7) rotate(0);opacity:.7}50%{transform:scale(1.1) rotate(45deg);opacity:1}}
/* ideas trail */
.mb-trail{stroke-dasharray:100;animation:mbTrail 4s ease-in-out infinite}
@keyframes mbTrail{0%{stroke-dashoffset:100}70%,100%{stroke-dashoffset:0}}
.mb-sp{transform-box:fill-box;transform-origin:center;animation:mbPop 4s ease-out infinite}
@keyframes mbPop{0%,30%{transform:scale(0)}40%{transform:scale(1.3)}55%,85%{transform:scale(1)}100%{transform:scale(0)}}

.mb-foot{display:flex;flex-wrap:wrap;gap:10px;margin-top:48px;opacity:clamp(0,(var(--p,0) - .9) * 10,1);transform:translateY(calc((1 - clamp(0,(var(--p,0) - .9) * 10,1)) * 10px))}
.mb-foot span{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid var(--line-2);border-radius:999px;font:400 12px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2)}
.mb-foot span::before{content:"";width:5px;height:5px;border-radius:50%;background:#ffad2f}
@media (max-width:760px){.mb{padding:100px 0 110px}.mb-eye{margin-bottom:28px}.mb-foot{margin-top:36px}}
@media (prefers-reduced-motion:reduce){.mb-c *{animation:none!important}.mb-w{filter:none;transform:none}}
`;

// Each scene is drawn 100 units to the em across and 84 high, so it fills its capsule exactly.
const SCENE: Record<string, { w: number; art: ReactNode }> = {
  // one day: the sun rises, crosses and sets; the sky warms as it climbs
  day: {
    w: 2.3,
    art: (
      <>
        <defs>
          <linearGradient id="mbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141022" /><stop offset="1" stopColor="#3a1a12" /></linearGradient>
          <linearGradient id="mbWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb054" stopOpacity=".1" /><stop offset="1" stopColor="#fd5a1e" stopOpacity=".85" /></linearGradient>
          <radialGradient id="mbSun"><stop offset="0" stopColor="#fff3dc" /><stop offset=".35" stopColor="#ffcf8a" /><stop offset="1" stopColor="#fd5a1e" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="230" height="84" fill="url(#mbSky)" />
        <rect width="230" height="84" fill="url(#mbWarm)"><animate attributeName="opacity" values="0;.9;.9;0" keyTimes="0;.4;.6;1" dur="5s" repeatCount="indefinite" /></rect>
        <g>
          <circle r="26" fill="url(#mbSun)" />
          <circle r="7" fill="#fff6e6" />
          <animateMotion dur="5s" repeatCount="indefinite" path="M24 74 Q115 -26 206 74" />
        </g>
        <rect y="64" width="230" height="20" fill="#0b0908" />
        <path d="M0 64.5H230" stroke="#ffad2f" strokeOpacity=".5" strokeWidth="1" />
      </>
    ),
  },
  // website: a page lays itself out, then clears and starts again
  site: {
    w: 2.1,
    art: (
      <>
        <rect width="210" height="84" fill="#161412" />
        <rect x="16" y="14" width="178" height="58" rx="7" fill="#0c0b0a" stroke="rgba(255,255,255,.14)" />
        <circle cx="26" cy="23" r="2.4" fill="#4a4744" /><circle cx="34" cy="23" r="2.4" fill="#4a4744" /><circle cx="42" cy="23" r="2.4" fill="#4a4744" />
        <rect className="mb-blk" x="28" y="34" width="82" height="9" rx="2" fill="#f7f7f7" />
        <rect className="mb-blk b2" x="28" y="48" width="60" height="5" rx="2" fill="#6d6d72" />
        <rect className="mb-blk b3" x="28" y="58" width="30" height="8" rx="2" fill="#fd5a1e" />
        <rect className="mb-blk b4" x="124" y="32" width="58" height="34" rx="4" fill="url(#mbImg)" />
        <defs><linearGradient id="mbImg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffcf8a" /><stop offset="1" stopColor="#7a2a10" /></linearGradient></defs>
      </>
    ),
  },
  // AI: a molten orb, warm blobs turning inside it around a bright spark
  orb: {
    w: 1.5,
    art: (
      <>
        <defs>
          <filter id="mbGoo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
          <radialGradient id="mbBg" cx=".5" cy=".5" r=".7"><stop offset="0" stopColor="#3a1406" /><stop offset="1" stopColor="#0d0c0b" /></radialGradient>
        </defs>
        <rect width="150" height="84" fill="url(#mbBg)" />
        <g filter="url(#mbGoo)">
          <g className="mb-blob"><circle cx="55" cy="38" r="20" fill="#fd5a1e" /><circle cx="98" cy="50" r="16" fill="#ffad2f" /></g>
          <g className="mb-blob r"><circle cx="75" cy="28" r="13" fill="#fff0d6" /><circle cx="70" cy="60" r="14" fill="#ff7a2a" /></g>
        </g>
        <path className="mb-star" fill="#fff" d="M75 31c.6 6 5.4 10.8 11.4 11.4-6 .6-10.8 5.4-11.4 11.4-.6-6-5.4-10.8-11.4-11.4 6-.6 10.8-5.4 11.4-11.4Z" />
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
          <path id="mbE1" d="M28 42 78 20 140 30 192 42" />
          <path id="mbE2" d="M28 42 78 64 140 56 192 42" />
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
        {[["#mbE1", "0s"], ["#mbE2", "1.2s"]].map(([href, begin]) => (
          <g key={href}>
            <circle r="9" fill="#fd5a1e" opacity=".35" /><circle r="3.4" fill="#fff3dc" />
            <animateMotion dur="2.4s" begin={begin} repeatCount="indefinite"><mpath href={href} /></animateMotion>
          </g>
        ))}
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
        <path id="mbIdea" className="mb-trail" pathLength={100} d="M20 58C48 12 72 78 104 40S164 18 190 46" fill="none" stroke="#ffad2f" strokeWidth="2" strokeLinecap="round" />
        {[[52, 32, 0], [104, 40, 0.8], [160, 26, 1.6]].map(([x, y, d]) => (
          <path key={x} className="mb-sp" style={{ animationDelay: `${d}s` }} fill="#fff3dc" d={`M${x} ${y - 6}c.3 3 2.7 5.4 5.7 5.7-3 .3-5.4 2.7-5.7 5.7-.3-3-2.7-5.4-5.7-5.7 3-.3 5.4-2.7 5.7-5.7Z`} />
        ))}
        <g>
          <circle r="10" fill="#fd5a1e" opacity=".4" /><circle r="4" fill="#fff" />
          <animateMotion dur="4s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.7;1" calcMode="spline" keySplines=".45 0 .55 1;0 0 1 1"><mpath href="#mbIdea" /></animateMotion>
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

type Tok = { w: string; k?: boolean } | { c: string };
const words = (s: string, k = false): Tok[] => s.split(" ").map((w) => ({ w, k }));
const TEXT: Tok[] = [
  ...words("We want to make"), ...words("one‑day", true), { c: "day" }, { w: "website" }, { c: "site" }, ...words("delivery the new"), ...words("normal.", true),
  ...words("With"), { w: "AI" }, { c: "orb" }, ...words("and the right"), { w: "system," }, { c: "system" },
  ...words("you can spend less time building and more time"), ...words("exploring ideas"), { c: "ideas" },
  ...words("and pushing"), ...words("creative boundaries.", true), { c: "out" },
];

export default function ManifestoCapsules() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, { start: 0.9, end: 0.42, autoplay: 6500 });
  const n = TEXT.length;

  return (
    <section className="ks mb">
      <style>{css}</style>
      <div className="wrap wide">
        <div className="mb-in" ref={ref}>
          <div className="mb-eye"><i />Our goal<b /></div>
          <p className="mb-p">
            {TEXT.map((tok, i) => {
              const t = (i / n) * 0.84;
              if ("w" in tok) return <span key={i}><span className={`mb-w${tok.k ? " k" : ""}`} style={{ "--t": t.toFixed(4) } as CSSProperties}>{tok.w}</span>{" "}</span>;
              const s = SCENE[tok.c];
              return (
                <span key={i} className="mb-c" aria-hidden="true" style={{ "--t": (t - 0.01).toFixed(4), "--w": `${s.w}em` } as CSSProperties}>
                  <svg viewBox={`0 0 ${s.w * 100} 84`} preserveAspectRatio="xMidYMid slice">{s.art}</svg>
                </span>
              );
            })}
          </p>
          <div className="mb-foot" aria-hidden="true"><span>Brief to live in a day</span><span>Your own AI</span><span>No code</span></div>
        </div>
      </div>
    </section>
  );
}
