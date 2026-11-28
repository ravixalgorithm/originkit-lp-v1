"use client";

// Manifesto A3 · drawn marks. No boxes in the sentence: the goal rises word by word out of a blur,
// and as the reading finishes each key phrase, a warm amber mark draws itself onto it, like a pen
// annotating the line: a loop round "one-day", a swoosh under "website delivery" with a glint
// running along it, a spark over "AI", a live circuit under "the right system", a spark arcing over
// "exploring ideas", and a frame round "creative boundaries" that an arrow keeps breaking out of.
import { useRef, type CSSProperties, type ReactNode } from "react";
import { useScrollReveal } from "@/components/originkit/ui/scroll-reveal";

const css = `
.md{padding:150px 0 160px}
.md-in{max-width:980px;margin:0 auto}
.md-eye{display:flex;align-items:center;gap:12px;margin-bottom:44px;font:500 12px/1 var(--mono);letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.md-eye i{width:6px;height:6px;border-radius:50%;background:#fd5a1e;box-shadow:0 0 10px #fd5a1e}
.md-eye b{flex:1;max-width:120px;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.2),transparent)}
.md-p{font:500 clamp(28px,3.7vw,48px)/1.42 var(--sans);letter-spacing:-.035em;color:var(--ink)}
.md-w{--q:clamp(0,(var(--p,0) - var(--t)) * 18,1);display:inline-block;opacity:var(--q);filter:blur(calc((1 - var(--q)) * 6px));transform:translateY(calc((1 - var(--q)) * .45em)) rotate(calc((1 - var(--q)) * 4deg));transform-origin:0 100%}

/* a key phrase: kept on one line, its mark drawn over it once its last word has landed */
.md-k{--m:clamp(0,(var(--p,0) - var(--tm)) * 9,1);position:relative;display:inline-block;white-space:nowrap}
.md-k .md-w{transition:color .6s;color:color-mix(in srgb,#ffe7c4 calc(var(--m) * 100%),var(--ink))}
.md-mk{position:absolute;pointer-events:none;overflow:visible;filter:drop-shadow(0 0 6px rgba(253,90,30,.55))}
.md-mk .d{fill:none;stroke:#ffad2f;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.md-mk.wipe{clip-path:inset(-20% calc(104% - var(--m) * 108%) -20% -4%)}
.md-mk .d.thin{stroke-width:1.2;stroke:#fd5a1e;opacity:.8}
.md-star .d{stroke-dasharray:100;stroke-dashoffset:calc(100 - var(--m) * 100)}

/* loop round a word */
.md-loop{left:-.22em;right:-.26em;top:-.06em;bottom:-.02em;width:calc(100% + .48em);height:calc(100% + .08em)}
/* swoosh with a glint */
.md-sw{left:-.04em;bottom:-.08em;width:calc(100% + .1em);height:.32em}
.md-glint{position:absolute;left:0;right:0;bottom:-.04em;height:.2em;pointer-events:none;opacity:var(--m);overflow:hidden}
.md-glint i{position:absolute;top:0;bottom:0;left:0;width:1.2em;background:radial-gradient(50% 50% at 50% 50%,rgba(255,243,220,.95),transparent 70%);mix-blend-mode:screen;animation:mdGlint 2.8s cubic-bezier(.6,0,.4,1) infinite}
@keyframes mdGlint{0%{left:-1.2em}70%,100%{left:100%}}
/* spark over AI */
.md-star{right:-.5em;top:.02em;width:.52em;height:.52em}
.md-star .f{fill:#ffad2f;opacity:calc(var(--m) * var(--m));transform-box:fill-box;transform-origin:center;animation:mdTw 2.4s ease-in-out infinite}
.md-star .dot{fill:#fff3dc;opacity:var(--m);animation:mdBlink 2.4s ease-in-out infinite}
@keyframes mdTw{0%,100%{transform:scale(.75) rotate(0)}50%{transform:scale(1.05) rotate(30deg)}}
@keyframes mdBlink{0%,100%{opacity:.2}50%{opacity:1}}

/* a live circuit under the system */
.md-cir{position:absolute;left:0;right:.3em;bottom:-.02em;height:2px;pointer-events:none}
.md-cir i{position:absolute;inset:0;background:linear-gradient(90deg,#fd5a1e,#ffad2f);transform-origin:left;transform:scaleX(var(--m));border-radius:2px;box-shadow:0 0 8px rgba(253,90,30,.6)}
.md-cir b{position:absolute;top:50%;width:.2em;height:.2em;margin:-.1em 0 0 -.1em;border-radius:50%;background:#0b0a09;border:2px solid #ffad2f;opacity:var(--m);transform:scale(var(--m));animation:mdNode 2.4s ease-in-out infinite}
.md-cir b:nth-of-type(1){left:0}.md-cir b:nth-of-type(2){left:50%;animation-delay:.4s}.md-cir b:nth-of-type(3){left:100%;animation-delay:.8s}
@keyframes mdNode{0%,100%{box-shadow:0 0 0 0 rgba(255,173,47,0);background:#0b0a09}30%{box-shadow:0 0 0 .14em rgba(255,173,47,.25);background:#ffad2f}}
.md-cir s{position:absolute;top:50%;left:0;width:.5em;height:4px;margin-top:-2px;border-radius:4px;background:linear-gradient(90deg,transparent,#fff3dc);opacity:var(--m);animation:mdRun 2.4s cubic-bezier(.6,0,.4,1) infinite}
@keyframes mdRun{0%{left:-.2em;opacity:0}15%{opacity:1}85%{opacity:1}100%{left:calc(100% - .3em);opacity:0}}

/* a dotted arc over ideas, a spark travelling it */
.md-arc{left:.1em;top:.04em;width:calc(100% - .2em);height:.2em}
.md-arc .dots{fill:none;stroke:rgba(255,231,196,.55);stroke-width:2;stroke-linecap:round;stroke-dasharray:0 9;vector-effect:non-scaling-stroke;clip-path:inset(0 calc(100% - var(--m) * 100%) 0 0)}
.md-arcrun{position:absolute;left:.1em;right:.1em;top:.04em;height:.2em;pointer-events:none;opacity:var(--m)}
.md-arcrun span{position:absolute;left:0;top:100%;animation:mdX 3.2s cubic-bezier(.45,0,.55,1) infinite}
.md-arcrun span i{display:block;width:.16em;height:.16em;margin:-.08em 0 0 -.08em;border-radius:50%;background:#fff3dc;box-shadow:0 0 0 .08em rgba(253,90,30,.35),0 0 14px 3px rgba(253,90,30,.7);animation:mdY 1.6s cubic-bezier(.33,0,.67,1) infinite alternate}
@keyframes mdX{0%{left:0}100%{left:100%}}
@keyframes mdY{0%{transform:translateY(0)}100%{transform:translateY(-.18em)}}

/* a frame round boundaries, an arrow breaking out of its corner */
.md-box{left:-.18em;top:.16em;width:calc(100% + .32em);height:calc(100% - .12em)}
.md-esc{position:absolute;right:-.62em;top:-.14em;width:.6em;height:.6em;overflow:visible;pointer-events:none;opacity:var(--m)}
.md-esc g{animation:mdEsc 2.4s cubic-bezier(.5,0,.25,1) infinite}
.md-esc path{fill:none;stroke:#fff3dc;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
@keyframes mdEsc{0%{transform:translate(-6px,6px);opacity:0}20%{opacity:1}70%{transform:translate(4px,-4px);opacity:1}100%{transform:translate(8px,-8px);opacity:0}}

.md-foot{display:flex;flex-wrap:wrap;gap:10px;margin-top:52px;opacity:clamp(0,(var(--p,0) - .92) * 12,1);transform:translateY(calc((1 - clamp(0,(var(--p,0) - .92) * 12,1)) * 10px))}
.md-foot span{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid var(--line-2);border-radius:999px;font:400 12px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2)}
.md-foot span::before{content:"";width:5px;height:5px;border-radius:50%;background:#ffad2f}
@media (max-width:760px){.md{padding:100px 0 110px}.md-eye{margin-bottom:30px}.md-foot{margin-top:36px}}
@media (prefers-reduced-motion:reduce){.md-mk *,.md-cir *,.md-arcrun *,.md-esc *{animation:none!important}.md-w{filter:none;transform:none}}
`;

const MARK: Record<string, ReactNode> = {
  loop: (
    <svg className="md-mk md-loop wipe" viewBox="0 0 100 40" preserveAspectRatio="none">
      <path className="d" d="M14 9C34 1 88 2 96 16 103 30 64 39 34 37 8 35-2 24 6 14 12 7 30 4 48 4" />
    </svg>
  ),
  swoosh: (
    <>
      <svg className="md-mk md-sw wipe" viewBox="0 0 100 20" preserveAspectRatio="none">
        <path className="d" d="M2 13C26 5 64 3 98 9" />
        <path className="d thin" d="M10 18C36 12 66 11 90 14" />
      </svg>
      <span className="md-glint"><i /></span>
    </>
  ),
  star: (
    <svg className="md-mk md-star" viewBox="0 0 24 24">
      <path className="f" d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z" />
      <path className="d" pathLength={100} style={{ vectorEffect: "none", strokeWidth: 1.6 }} d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z" />
      <circle className="dot" cx="23" cy="2" r="1.6" /><circle className="dot" cx="3" cy="3" r="1.1" style={{ animationDelay: ".8s" }} />
    </svg>
  ),
  circuit: <span className="md-cir"><i /><b /><b /><b /><s /></span>,
  arc: (
    <>
      <svg className="md-mk md-arc" viewBox="0 0 100 20" preserveAspectRatio="none" style={{ filter: "none" }}>
        <path className="dots" d="M1 19Q50-17 99 19" />
      </svg>
      <span className="md-arcrun"><span><i /></span></span>
    </>
  ),
  box: (
    <>
      <svg className="md-mk md-box wipe" viewBox="0 0 100 40" preserveAspectRatio="none">
        <path className="d" d="M88 2H3.5Q2 2 2 4V37Q2 39 4 39H97Q98.5 39 98.5 37V14" />
      </svg>
      <svg className="md-esc" viewBox="0 0 24 24"><g><path d="M5 19 19 5M9 5h10v10" /></g></svg>
    </>
  ),
};

// Plain words, and [phrase|mark] for a key phrase with its mark.
const COPY = "We want to make [one‑day|loop] [website delivery|swoosh] the new normal. With [AI|star] and [the right system,|circuit] you can spend less time building and more time [exploring ideas|arc] and pushing [creative boundaries.|box]";
type Seg = { w: string } | { k: string[]; mark: string };
const SEGS: Seg[] = [];
COPY.replace(/\[([^|\]]+)\|(\w+)\]|(\S+)/g, (_m, phrase: string, mark: string, word: string) => {
  SEGS.push(phrase ? { k: phrase.split(" "), mark } : { w: word });
  return "";
});
const N = SEGS.reduce((a, s) => a + ("w" in s ? 1 : s.k.length), 0);

export default function ManifestoMarks() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, { start: 0.9, end: 0.42, autoplay: 6500 });
  let i = 0;
  const t = () => ((i++ / N) * 0.82).toFixed(4);

  return (
    <section className="ks md">
      <style>{css}</style>
      <div className="wrap wide">
        <div className="md-in" ref={ref}>
          <div className="md-eye"><i />Our goal<b /></div>
          <p className="md-p">
            {SEGS.map((s, si) => {
              if ("w" in s) return <span key={si}><span className="md-w" style={{ "--t": t() } as CSSProperties}>{s.w}</span>{" "}</span>;
              const words = s.k.map((w, wi) => {
                const tw = t();
                return <span key={wi}><span className="md-w" style={{ "--t": tw } as CSSProperties}>{w}</span>{wi < s.k.length - 1 ? " " : ""}</span>;
              });
              const tm = ((i / N) * 0.82 + 0.02).toFixed(4);
              return (
                <span key={si}>
                  <span className="md-k" style={{ "--tm": tm } as CSSProperties}>{words}<span aria-hidden="true">{MARK[s.mark]}</span></span>{" "}
                </span>
              );
            })}
          </p>
          <div className="md-foot" aria-hidden="true"><span>Brief to live in a day</span><span>Your own AI</span><span>No code</span></div>
        </div>
      </div>
    </section>
  );
}
