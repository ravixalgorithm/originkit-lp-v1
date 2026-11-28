"use client";

// Manifesto B · one day, sunrise to sunset. Above the words, a line drawing of a single working day:
// a sun crosses an arc from 09:00 to 18:00 as you scroll, its trail burning in behind it, while a
// small site on the horizon builds itself block by block and goes live as the sun sets. Below,
// the paragraph arrives letter by letter out of a soft blur, and the four key phrases get a warm
// underline that draws in as the reading reaches them.
import { Fragment, useRef, type CSSProperties } from "react";
import { useScrollReveal } from "@/components/originkit/ui/scroll-reveal";

const css = `
.mb{padding:130px 0 160px}
.mb-in{max-width:980px;margin:0 auto}
.mb-sky{position:relative;width:100%;max-width:820px;margin:0 auto 56px}
.mb-sky svg{display:block;width:100%;height:auto;overflow:visible}
.mb-arc{fill:none;stroke:rgba(255,255,255,.16);stroke-width:1.2;stroke-dasharray:3 6}
.mb-trail{fill:none;stroke:url(#mbTrail);stroke-width:2;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:calc(100 - var(--p,0) * 100)}
.mb-hz{stroke:rgba(255,255,255,.22);stroke-width:1}
.mb-tick{stroke:rgba(255,255,255,.22);stroke-width:1}
.mb-lbl{font:400 11px var(--mono);letter-spacing:.12em;fill:#6d6d72}
.mb-sun{offset-path:path("M190 250A310 175 0 0 1 810 250");offset-distance:calc(var(--p,0) * 100%);offset-rotate:0deg}
.mb-rays{transform-box:fill-box;transform-origin:center;animation:mbSpin 14s linear infinite}
.mb-glow{opacity:.55;animation:mbPulse 3s ease-in-out infinite}
/* the site on the horizon builds as the day goes: each block appears in its own stretch of the day */
.mb-b{--q:clamp(0,(var(--p,0) - var(--a)) * 6,1);opacity:var(--q);transform-box:fill-box;transform-origin:left;transform:scaleX(var(--q))}
.mb-live{opacity:clamp(0,(var(--p,0) - .92) * 14,1)}
.mb-live circle{animation:mbPulse 1.4s ease-in-out infinite}

.mb-p{font:500 clamp(28px,3.6vw,46px)/1.26 var(--sans);letter-spacing:-.035em;color:var(--ink);text-align:center;text-wrap:balance}
.mb-l{--q:clamp(0,(var(--p,0) - var(--t)) * 22,1);display:inline-block;opacity:var(--q);filter:blur(calc((1 - var(--q)) * 8px));transform:translateY(calc((1 - var(--q)) * .28em));white-space:pre}
.mb-w{display:inline;white-space:nowrap}
.mb-u{display:inline;padding-bottom:.08em;background:linear-gradient(90deg,#fd5a1e,#ffad2f 60%,#ffe3b8) no-repeat 0 100%;background-size:calc(clamp(0,(var(--p,0) - var(--e)) * var(--d),1) * 100%) .07em}
.mb-u .mb-l{color:#fff3e6}
.mb-time{display:flex;justify-content:center;gap:28px;margin-top:44px;font:400 12px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--muted);opacity:clamp(0,(var(--p,0) - .9) * 10,1)}
.mb-time b{font-weight:400;color:#ffad2f}
@keyframes mbSpin{to{transform:rotate(360deg)}}
@keyframes mbPulse{0%,100%{opacity:.45}50%{opacity:.9}}
@media (max-width:760px){.mb{padding:96px 0 110px}.mb-sky{margin-bottom:36px}.mb-time{flex-direction:column;align-items:center;gap:12px}}
@media (prefers-reduced-motion:reduce){.mb-rays,.mb-glow,.mb-live circle{animation:none}}
`;

// The paragraph, with the four key phrases marked between [ and ].
const COPY = "We want to make [one‑day website delivery] the new normal. With AI and [the right system], you can spend less time building and more time [exploring ideas] and pushing [creative boundaries.]";

type Part = { text: string; u: boolean };
const PARTS: Part[] = COPY.split(/(\[[^\]]+\])/).filter(Boolean).map((s) => (s.startsWith("[") ? { text: s.slice(1, -1), u: true } : { text: s, u: false }));
const TOTAL = PARTS.reduce((n, p) => n + p.text.length, 0);
const T0 = 0.06, SPAN = 0.8; // the letters arrive between 6% and 86% of the way

// The hours along the horizon, from sunrise (left) to sunset (right).
const HOURS = ["09:00", "12:00", "15:00", "18:00"];

export default function ManifestoDay() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, { start: 0.9, end: 0.4, autoplay: 6500 });
  let idx = 0;

  const letters = (text: string) =>
    text.split(/(\s+)/).map((chunk, ci) => {
      if (/^\s+$/.test(chunk)) { idx += chunk.length; return <Fragment key={ci}>{" "}</Fragment>; }
      return (
        <span key={ci} className="mb-w">
          {chunk.split("").map((c, k) => {
            const t = T0 + (idx++ / TOTAL) * SPAN;
            return <span key={k} className="mb-l" style={{ "--t": t.toFixed(4) } as CSSProperties}>{c}</span>;
          })}
        </span>
      );
    });

  return (
    <section className="ks mb">
      <style>{css}</style>
      <div className="wrap wide">
        <div className="mb-in" ref={ref}>
          <div className="mb-sky" aria-hidden="true">
            <svg viewBox="0 30 1000 270">
              <defs>
                <linearGradient id="mbTrail" x1="0" x2="1"><stop offset="0" stopColor="#fd5a1e" stopOpacity=".2" /><stop offset=".6" stopColor="#fd5a1e" /><stop offset="1" stopColor="#ffe3b8" /></linearGradient>
                <radialGradient id="mbSunG"><stop offset="0" stopColor="#fd5a1e" stopOpacity=".55" /><stop offset="1" stopColor="#fd5a1e" stopOpacity="0" /></radialGradient>
                <radialGradient id="mbSunC" cx=".35" cy=".35"><stop offset="0" stopColor="#fff3dc" /><stop offset=".5" stopColor="#ffad2f" /><stop offset="1" stopColor="#fd5a1e" /></radialGradient>
              </defs>
              <path className="mb-arc" d="M190 250A310 175 0 0 1 810 250" />
              <path className="mb-trail" pathLength={100} d="M190 250A310 175 0 0 1 810 250" />
              <line className="mb-hz" x1="40" y1="250" x2="960" y2="250" />
              {HOURS.map((h, i) => {
                const x = 190 + (620 / 3) * i;
                return <g key={h}><line className="mb-tick" x1={x} y1="250" x2={x} y2="258" /><text className="mb-lbl" x={x} y="280" textAnchor="middle">{h}</text></g>;
              })}
              {/* the site on the horizon */}
              <g transform="translate(440 172)">
                <rect x="0" y="0" width="120" height="78" rx="6" fill="#0c0b0a" stroke="rgba(255,255,255,.25)" />
                <path d="M0 14h120" stroke="rgba(255,255,255,.18)" />
                <circle cx="9" cy="7" r="2" fill="#3c3d3e" /><circle cx="16" cy="7" r="2" fill="#3c3d3e" /><circle cx="23" cy="7" r="2" fill="#3c3d3e" />
                <rect className="mb-b" style={{ "--a": 0.1 } as CSSProperties} x="10" y="22" width="62" height="8" rx="2" fill="#f7f7f7" />
                <rect className="mb-b" style={{ "--a": 0.25 } as CSSProperties} x="10" y="35" width="44" height="5" rx="2" fill="#6d6d72" />
                <rect className="mb-b" style={{ "--a": 0.4 } as CSSProperties} x="10" y="46" width="24" height="8" rx="2" fill="#fd5a1e" />
                <rect className="mb-b" style={{ "--a": 0.55 } as CSSProperties} x="80" y="22" width="30" height="32" rx="3" fill="#2a2420" />
                <rect className="mb-b" style={{ "--a": 0.7 } as CSSProperties} x="10" y="60" width="100" height="10" rx="2" fill="#1d1a17" />
                <g className="mb-live"><rect x="74" y="-24" width="46" height="16" rx="8" fill="#0c0b0a" stroke="#ffad2f" strokeOpacity=".6" /><circle cx="84" cy="-16" r="2.6" fill="#ffad2f" /><text x="91" y="-12.5" className="mb-lbl" style={{ fill: "#ffad2f", fontSize: 9 }}>LIVE</text></g>
              </g>
              {/* the sun, carried along the arc by an arm that turns with the day */}
              <g className="mb-sun">
                <circle className="mb-glow" cx="0" cy="0" r="54" fill="url(#mbSunG)" />
                <g className="mb-rays">
                  {Array.from({ length: 12 }, (_, i) => {
                    const a = (i / 12) * Math.PI * 2;
                    return <line key={i} x1={Math.cos(a) * 24} y1={Math.sin(a) * 24} x2={Math.cos(a) * 31} y2={Math.sin(a) * 31} stroke="#ffad2f" strokeWidth="1.6" strokeLinecap="round" />;
                  })}
                </g>
                <circle cx="0" cy="0" r="16" fill="url(#mbSunC)" />
              </g>
            </svg>
          </div>

          <p className="mb-p">
            {PARTS.map((part, i) => {
              if (!part.u) return <Fragment key={i}>{letters(part.text)}</Fragment>;
              const before = idx;
              const content = letters(part.text);
              // the underline draws along the phrase as its letters arrive, finishing just after the last one
              const e = T0 + (before / TOTAL) * SPAN;
              const d = 1 / ((part.text.length / TOTAL) * SPAN + 0.04);
              return <span key={i} className="mb-u" style={{ "--e": e.toFixed(4), "--d": d.toFixed(3) } as CSSProperties}>{content}</span>;
            })}
          </p>
          <div className="mb-time" aria-hidden="true"><span>Started <b>09:00</b></span><span>Live <b>17:42</b></span><span>Same day</span></div>
        </div>
      </div>
    </section>
  );
}
