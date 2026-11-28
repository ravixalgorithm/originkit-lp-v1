"use client";

// Manifesto C · the spark. A line drawing opens it: an idea (a speech bubble) on the left and a live
// site on the right, two traces reaching toward each other as you scroll until they meet in an
// amber starburst. Then the paragraph rises in word by word; its key phrases turn into a warm italic
// serif, and small round pieces sit in the sentence (a day ring, the AI orb, the system's layers,
// sparks of ideas, an arrow leaving its circle). Three facts close it once the reading is done.
import { Fragment, useRef, type CSSProperties, type ReactNode } from "react";
import { useScrollReveal } from "@/components/originkit/ui/scroll-reveal";

const css = `
.mc{padding:130px 0 160px}
.mc-in{max-width:1000px;margin:0 auto}
.mc-art{max-width:760px;margin:0 auto 64px}
.mc-art svg{display:block;width:100%;height:auto;overflow:visible}
.mc-ln{fill:none;stroke:rgba(255,255,255,.55);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.mc-dim{fill:none;stroke:rgba(255,255,255,.18);stroke-width:1.2;stroke-dasharray:3 6}
.mc-tr{fill:none;stroke:url(#mcTr);stroke-width:1.8;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:calc(100 - clamp(0,var(--p,0) * 5,1) * 100)}
.mc-tr.r{stroke:url(#mcTrR)}
.mc-burst{--q:clamp(0,(var(--p,0) - .17) * 12,1);transform-box:fill-box;transform-origin:center;transform:scale(calc(var(--q) * 1)) rotate(calc(var(--q) * 90deg));opacity:var(--q)}
.mc-burst-in{transform-box:fill-box;transform-origin:center;animation:mcBreath 2.6s ease-in-out infinite}
.mc-halo{opacity:calc(clamp(0,(var(--p,0) - .17) * 12,1) * .7);animation:mcPulse 2.6s ease-in-out infinite}
.mc-cap{font:400 11px var(--mono);letter-spacing:.14em;fill:#6d6d72}
.mc-typing circle{animation:mcDot 1.2s ease-in-out infinite}
.mc-typing circle:nth-child(2){animation-delay:.15s}.mc-typing circle:nth-child(3){animation-delay:.3s}
.mc-site{--q:clamp(0,(var(--p,0) - .2) * 8,1)}
.mc-site .f{opacity:var(--q);transition:opacity .3s}

.mc-p{font:500 clamp(30px,3.8vw,50px)/1.22 var(--sans);letter-spacing:-.035em;color:var(--ink)}
.mc-w{--q:clamp(0,(var(--p,0) - var(--t)) * 18,1);display:inline-block;opacity:var(--q);filter:blur(calc((1 - var(--q)) * 6px));transform:translateY(calc((1 - var(--q)) * .45em)) rotate(calc((1 - var(--q)) * 4deg));transform-origin:0 100%}
.mc-w.k{font:italic 400 1.08em/1 var(--serif);letter-spacing:-.01em;padding-right:.04em;background:linear-gradient(100deg,#ffe3b8,#ffad2f 45%,#fd5a1e);-webkit-background-clip:text;background-clip:text;color:transparent}

.mc-o{--q:clamp(0,(var(--p,0) - var(--t)) * 14,1);position:relative;display:inline-grid;place-items:center;height:.9em;min-width:.9em;margin:0 .1em;vertical-align:-.1em;border-radius:999px;
  opacity:var(--q);transform:scale(calc(.3 + var(--q) * .7));transition:transform .5s cubic-bezier(.3,1.6,.5,1)}
.mc-o svg{width:100%;height:100%;overflow:visible}
/* the day ring: a pill reading 1 DAY, its ring running round */
.mc-o.day{padding:0 .3em 0 .14em;gap:.1em;grid-auto-flow:column;border:1px solid rgba(255,255,255,.16);background:#0d0c0b}
.mc-o.day svg{width:.62em;height:.62em}
.mc-o.day .dt{font:500 .3em/1 var(--mono);letter-spacing:.12em;color:#f7f7f7}
.mc-o.day .run{transform-origin:12px 12px;animation:mcSpin 2.4s linear infinite}
/* the AI orb */
.mc-o.orb{width:.9em;background:radial-gradient(circle at 32% 28%,#fff3dc,#ffad2f 30%,#fd5a1e 62%,#4a1400);box-shadow:0 0 22px -2px rgba(253,90,30,.65),inset -4px -6px 12px rgba(0,0,0,.35);overflow:hidden}
.mc-o.orb::after{content:"";position:absolute;inset:-30%;background:conic-gradient(from 0deg,transparent,rgba(255,255,255,.55) 20%,transparent 40%);animation:mcSpin 3s linear infinite;mix-blend-mode:overlay}
/* the system: three slabs that part and settle */
.mc-o.stack{width:1.05em;border:1px solid rgba(255,255,255,.14);background:#0d0c0b}
.mc-o.stack .sl{animation:mcLift 2.8s ease-in-out infinite}
.mc-o.stack .sl:nth-child(2){animation-delay:.18s}.mc-o.stack .sl:nth-child(3){animation-delay:.36s}
/* ideas: three sparks */
.mc-o.ideas{width:1.05em;border:1px solid rgba(255,255,255,.14);background:#0d0c0b}
.mc-o.ideas path{transform-box:fill-box;transform-origin:center;animation:mcTw 2s ease-in-out infinite}
.mc-o.ideas path:nth-child(2){animation-delay:.5s}.mc-o.ideas path:nth-child(3){animation-delay:1s}
/* boundaries: an arrow leaving its dashed circle */
.mc-o.out{width:1.05em;border:1px dashed rgba(255,255,255,.3);background:transparent}
.mc-o.out .ar{animation:mcOut 2.4s cubic-bezier(.5,0,.3,1) infinite}

.mc-facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:52px}
.mc-facts span{--q:clamp(0,(var(--p,0) - var(--t)) * 12,1);display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border-radius:12px;background:#0f0e0d;border:1px solid var(--line);font-size:14px;color:var(--ink-2);opacity:var(--q);transform:translateY(calc((1 - var(--q)) * 10px))}
.mc-facts b{font:500 12px/1 var(--mono);letter-spacing:.06em;color:#ffad2f}
@keyframes mcSpin{to{transform:rotate(360deg)}}
@keyframes mcBreath{0%,100%{transform:scale(.92) rotate(0)}50%{transform:scale(1.06) rotate(12deg)}}
@keyframes mcPulse{0%,100%{opacity:.35}50%{opacity:.75}}
@keyframes mcDot{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-2px)}}
@keyframes mcLift{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.6px)}}
@keyframes mcTw{0%,100%{transform:scale(.5);opacity:.4}50%{transform:scale(1.1);opacity:1}}
@keyframes mcOut{0%{transform:translate(-3px,3px);opacity:0}20%{opacity:1}75%{transform:translate(6px,-6px);opacity:1}100%{transform:translate(8px,-8px);opacity:0}}
@media (max-width:760px){.mc{padding:96px 0 110px}.mc-art{margin-bottom:40px}.mc-facts{margin-top:36px}}
@media (prefers-reduced-motion:reduce){.mc-o *,.mc-o::after,.mc-burst-in,.mc-halo,.mc-typing circle{animation:none!important}}
`;

const PIECE: Record<string, ReactNode> = {
  day: <><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="2.4" /><path className="run" d="M12 4a8 8 0 0 1 8 8" fill="none" stroke="#ffad2f" strokeWidth="2.4" strokeLinecap="round" /></svg><span className="dt">1 DAY</span></>,
  orb: null,
  stack: <svg viewBox="0 0 24 24"><path className="sl" d="M12 15.5 5 12.3l7-3.2 7 3.2Z" fill="#3a2a20" stroke="#7a4a2a" strokeWidth=".8" /><path className="sl" d="M12 12.6 5 9.4l7-3.2 7 3.2Z" fill="#7a3a16" stroke="#fd5a1e" strokeWidth=".8" /><path className="sl" d="M12 9.7 5 6.5l7-3.2 7 3.2Z" fill="#ffad2f" /></svg>,
  ideas: <svg viewBox="0 0 24 24"><path fill="#ffad2f" d="M9 5c.3 2.2 1.8 3.7 4 4-2.2.3-3.7 1.8-4 4-.3-2.2-1.8-3.7-4-4 2.2-.3 3.7-1.8 4-4Z" /><path fill="#fff3dc" d="M16.5 11c.2 1.4 1.1 2.3 2.5 2.5-1.4.2-2.3 1.1-2.5 2.5-.2-1.4-1.1-2.3-2.5-2.5 1.4-.2 2.3-1.1 2.5-2.5Z" /><path fill="#fd5a1e" d="M10 15.5c.15 1 .8 1.65 1.8 1.8-1 .15-1.65.8-1.8 1.8-.15-1-.8-1.65-1.8-1.8 1-.15 1.65-.8 1.8-1.8Z" /></svg>,
  out: <svg viewBox="0 0 24 24"><g className="ar"><path d="M9 15 15.5 8.5M10.5 8.5h5v5" fill="none" stroke="#ffad2f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></g></svg>,
};

// Words; [..] marks a key phrase in the serif, {name} a round piece in the line.
const COPY = "We want to make [one‑day website delivery] {day} the new normal. With [AI] {orb} and [the right system,] {stack} you can spend less time building and more time [exploring ideas] {ideas} and pushing [creative boundaries.] {out}";
type Tok = { w: string; k: boolean } | { o: string };
const TOKS: Tok[] = [];
COPY.replace(/\[([^\]]+)\]|\{(\w+)\}|(\S+)/g, (_m, key: string, piece: string, word: string) => {
  if (key) key.split(" ").forEach((w) => TOKS.push({ w, k: true }));
  else if (piece) TOKS.push({ o: piece });
  else TOKS.push({ w: word, k: false });
  return "";
});

const FACTS = [["01", "Brief to live in one day"], ["02", "Built with your own AI"], ["03", "No code, no hand-off"]];

export default function ManifestoSpark() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, { start: 0.9, end: 0.42, autoplay: 6000 });
  const n = TOKS.length;
  const T0 = 0.24, SPAN = 0.6; // the words arrive after the spark, between 24% and 84%

  return (
    <section className="ks mc">
      <style>{css}</style>
      <div className="wrap wide">
        <div className="mc-in" ref={ref}>
          <div className="mc-art" aria-hidden="true">
            <svg viewBox="0 0 760 170">
              <defs>
                <linearGradient id="mcTr" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".2" /><stop offset="1" stopColor="#ffad2f" /></linearGradient>
                <linearGradient id="mcTrR" x1="1" x2="0"><stop offset="0" stopColor="#fff" stopOpacity=".2" /><stop offset="1" stopColor="#ffad2f" /></linearGradient>
                <radialGradient id="mcHalo"><stop offset="0" stopColor="#fd5a1e" stopOpacity=".6" /><stop offset="1" stopColor="#fd5a1e" stopOpacity="0" /></radialGradient>
                <linearGradient id="mcBurst" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe3b8" /><stop offset=".45" stopColor="#ffad2f" /><stop offset="1" stopColor="#fd5a1e" /></linearGradient>
              </defs>
              {/* the idea */}
              <path className="mc-ln" d="M40 52a16 16 0 0 1 16-16h96a16 16 0 0 1 16 16v38a16 16 0 0 1-16 16H86l-22 18v-18h-8a16 16 0 0 1-16-16Z" />
              <g className="mc-typing"><circle cx="86" cy="71" r="4" fill="#f7f7f7" /><circle cx="103" cy="71" r="4" fill="#f7f7f7" /><circle cx="120" cy="71" r="4" fill="#f7f7f7" /></g>
              <text className="mc-cap" x="103" y="156" textAnchor="middle">YOUR IDEA</text>
              {/* the site */}
              <g className="mc-site">
                <rect className="mc-ln" x="584" y="30" width="140" height="96" rx="10" />
                <path className="mc-ln" d="M584 48h140" />
                <circle cx="597" cy="39" r="2.6" fill="#6d6d72" /><circle cx="606" cy="39" r="2.6" fill="#6d6d72" /><circle cx="615" cy="39" r="2.6" fill="#6d6d72" />
                <rect className="f" x="598" y="60" width="70" height="9" rx="2" fill="#f7f7f7" />
                <rect className="f" x="598" y="75" width="50" height="5" rx="2" fill="#6d6d72" />
                <rect className="f" x="598" y="88" width="30" height="10" rx="3" fill="#fd5a1e" />
                <rect className="f" x="676" y="60" width="36" height="52" rx="4" fill="#2a2420" />
              </g>
              <text className="mc-cap" x="654" y="156" textAnchor="middle">LIVE TODAY</text>
              {/* the two traces and the spark where they meet */}
              <path className="mc-dim" d="M176 78H584" />
              <path className="mc-tr" pathLength={100} d="M176 78h70l18-18h86" />
              <path className="mc-tr r" pathLength={100} d="M584 78h-70l-18 18h-86" />
              <circle className="mc-halo" cx="380" cy="78" r="60" fill="url(#mcHalo)" />
              <g className="mc-burst">
                <g className="mc-burst-in">
                  <polygon fill="url(#mcBurst)" points={Array.from({ length: 20 }, (_, i) => {
                    const a = (i / 20) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 13 : 32;
                    return `${(380 + Math.cos(a) * r).toFixed(1)},${(78 + Math.sin(a) * r).toFixed(1)}`;
                  }).join(" ")} />
                </g>
              </g>
            </svg>
          </div>

          <p className="mc-p">
            {TOKS.map((tok, i) => {
              const style = { "--t": (T0 + (i / n) * SPAN).toFixed(4) } as CSSProperties;
              if ("o" in tok) return <Fragment key={i}><span className={`mc-o ${tok.o}`} style={style} aria-hidden="true">{PIECE[tok.o]}</span>{" "}</Fragment>;
              return <Fragment key={i}><span className={`mc-w${tok.k ? " k" : ""}`} style={style}>{tok.w}</span>{" "}</Fragment>;
            })}
          </p>
          <div className="mc-facts" aria-hidden="true">
            {FACTS.map(([k, v], i) => <span key={k} style={{ "--t": (0.86 + i * 0.03).toFixed(3) } as CSSProperties}><b>{k}</b>{v}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
