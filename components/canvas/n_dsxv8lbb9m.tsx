"use client";

// Tag E · ignition: the letters rise out of a soft blur one after another (the page's own reveal),
// "Engine" catches light last, and an ember line burns along underneath once. After that only the
// flame (flickering, with rising embers) and the warm light flowing through "Engine" keep moving.
// The headline below rises in the same way right after it.
import { useEffect, useRef, useState, type CSSProperties } from "react";

const WORDS = ["The", "Creative", "Engine"];
const STEP = 0.035; // seconds between letters

const css = `
.te{display:flex;flex-direction:column;align-items:center;text-align:center;padding:120px 24px;background:#000}
.te-tag{position:relative;display:inline-flex;align-items:center;gap:10px;margin-bottom:28px;padding:10px 4px 12px}
.te-txt{display:inline-flex;gap:.7em;font:500 12px/1 var(--mono);letter-spacing:.2em;text-transform:uppercase;color:#f7f7f7;white-space:nowrap}
.te-w{display:inline-flex}
.te-l{display:inline-block;opacity:0;filter:blur(6px);transform:translateY(8px)}
.te.go .te-l{animation:teIn .7s cubic-bezier(.2,.7,.2,1) calc(var(--i) * ${STEP}s + .15s) forwards}
.te-g{--cw:calc(1ch + .2em);--W:calc(var(--cw) * 6);background:linear-gradient(90deg,#fd5a1e,#ffad2f 25%,#fff3dc 50%,#ffad2f 75%,#fd5a1e);background-size:calc(var(--W) * 2) 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:teFlow 3.2s linear infinite}
.te-fire{position:relative;display:inline-flex;opacity:0;transform:scale(.4)}
.te.go .te-fire{animation:teFire .6s cubic-bezier(.3,1.4,.5,1) forwards}
.te-flame{width:12px;height:14px;color:#fd5a1e;filter:drop-shadow(0 0 6px rgba(253,90,30,.9));transform-origin:50% 100%;animation:teFlick .18s ease-in-out infinite alternate}
.te-ember{position:absolute;left:50%;bottom:10px;width:2px;height:2px;border-radius:50%;background:#ffad2f;box-shadow:0 0 4px #fd5a1e;opacity:0;pointer-events:none;animation:teRise 1.8s ease-out infinite}
.te-ember:nth-child(2){animation-delay:.6s;--x:-5px}
.te-ember:nth-child(3){animation-delay:1.2s;--x:4px}
.te-burn{position:absolute;left:0;right:0;bottom:0;height:1px;background:rgba(255,255,255,.08)}
.te-burn::after{content:"";position:absolute;left:0;top:-.5px;height:2px;width:0;background:linear-gradient(90deg,transparent,#fd5a1e 30%,#ffad2f 90%,#fff3dc);box-shadow:0 0 8px #fd5a1e}
.te.go .te-burn::after{animation:teBurn 1.2s cubic-bezier(.3,0,.2,1) .9s forwards}
.te-h .ln{display:block;opacity:0;filter:blur(8px);transform:translateY(14px)}
.te.go .te-h .ln{animation:teIn .9s cubic-bezier(.2,.7,.2,1) forwards}
.te.go .te-h .ln:nth-child(1){animation-delay:.7s}
.te.go .te-h .ln:nth-child(2){animation-delay:.85s}
@keyframes teIn{to{opacity:1;filter:blur(0);transform:none}}
@keyframes teFire{to{opacity:1;transform:none}}
@keyframes teFlow{from{background-position:calc(var(--k) * var(--cw) * -1) 0}to{background-position:calc(var(--k) * var(--cw) * -1 - var(--W) * 2) 0}}
@keyframes teFlick{from{transform:scaleY(.9) skewX(-3deg)}to{transform:scaleY(1.08) skewX(3deg)}}
@keyframes teRise{0%{opacity:0;transform:translate(-50%,0)}15%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--x,1px)),-16px)}}
@keyframes teBurn{0%{width:0;opacity:1}75%{width:100%;opacity:1}100%{width:100%;opacity:.45}}
@media (prefers-reduced-motion:reduce){
  .te-l,.te-fire,.te-h .ln{opacity:1;filter:none;transform:none;animation:none!important}
  .te-burn::after{width:100%;opacity:.45;animation:none!important}
  .te-g,.te-flame,.te-ember{animation:none}
}
`;

export default function Design() {
  const ref = useRef<HTMLElement>(null);
  const [go, setGo] = useState(false);

  // Plays once, when the tag first comes into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let i = 0;
  return (
    <section ref={ref} className={`te${go ? " go" : ""}`}>
      <style>{css}</style>
      <span className="te-tag" aria-label="The Creative Engine">
        <span className="te-fire" aria-hidden="true">
          <span className="te-ember" /><span className="te-ember" /><span className="te-ember" />
          <svg className="te-flame" viewBox="0 0 12 14"><path fill="currentColor" d="M6 0c.5 2.6 4.5 4.3 4.5 8.3A4.5 4.5 0 0 1 1.5 8.3C1.5 6.5 2.6 5.4 3.4 4.6c0 1.6.8 2.4 1.6 2.6C4.5 5 5.4 2.4 6 0Z" /></svg>
        </span>
        <span className="te-txt" aria-hidden="true">
          {WORDS.map((w) => (
            <span key={w} className="te-w">
              {w.split("").map((c, k) => (
                <span key={k} className="te-l" style={{ "--i": i++ } as CSSProperties}>
                  {w === "Engine" ? <span className="te-g" style={{ "--k": k } as CSSProperties}>{c}</span> : c}
                </span>
              ))}
            </span>
          ))}
        </span>
        <span className="te-burn" aria-hidden="true" />
      </span>
      <h2 className="ks-h te-h" style={{ fontSize: "clamp(32px,4.4vw,56px)", lineHeight: 1.08 }}>
        <span className="ln">We build the system.</span>
        <em className="ln">You push the boundaries.</em>
      </h2>
    </section>
  );
}
