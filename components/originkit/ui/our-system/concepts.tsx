"use client";

import { useEffect, useRef, useState } from "react";

// Two follow-ups under the systems grid, in the section's plain dark style.
// Behind the creation: a finished sample site with six numbered hotspots; each lights the
// part of the page and the system that made it, cycling on its own until one is clicked.
// Same AI, different system: one prompt, two results side by side, the AI alone and the
// AI inside OriginKit. The sample site is drawn in HTML, in em, so it scales with its box.

const css = `
.cx{margin-top:128px}
.cx-h{display:grid;grid-template-columns:1.6fr 1fr;gap:64px;align-items:end;margin-bottom:48px}
.cx-h span{font:400 11.5px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.cx-h h3{margin-top:16px;font:500 clamp(28px,3.4vw,44px)/1.08 var(--sans);letter-spacing:-.035em;color:var(--ink)}
.cx-h h3 em{font-style:normal;color:var(--muted)}
.cx-h p{justify-self:end;max-width:40ch;font-size:16px;line-height:1.6;color:var(--ink-2)}

/* the sample site */
.ms{background:#f4efe8;color:#1c1a17;border-radius:.8em;overflow:hidden;font-family:var(--sans);box-shadow:0 30px 60px -30px rgba(0,0,0,.9)}
.ms-bar{display:flex;align-items:center;gap:.4em;padding:.65em .9em;background:#e7dfd3;border-bottom:1px solid #d9cfc1}
.ms-bar i{width:.6em;height:.6em;border-radius:50%;background:#cfc4b5}
.ms-url{position:relative;margin:0 auto;padding:.35em 1.2em;border-radius:.4em;background:#f4efe8;font:400 .7em/1 var(--mono);color:#6b645b}
.ms-body{padding:1.4em 2em 2em}
.ms-nav{position:relative;display:flex;justify-content:space-between;align-items:center;font-size:.78em}
.ms-nav b{font-weight:600;letter-spacing:-.02em;font-size:1.15em}
.ms-nav span{display:flex;gap:1.6em;color:#6b645b}
.ms-nav em{font-style:normal}
.ms-hero{display:grid;grid-template-columns:1.1fr .9fr;gap:1.6em;align-items:center;margin-top:2em}
.ms-hl{position:relative}
.ms-hl h4{font-weight:500;font-size:2.3em;line-height:1.04;letter-spacing:-.035em}
.ms-hl p{margin-top:.8em;font-size:.82em;line-height:1.5;color:#6b645b;max-width:26ch}
.ms-btn{position:relative;display:inline-block;margin-top:1.2em;padding:.65em 1.1em;border-radius:.3em;background:#1c1a17;color:#f4efe8;font-size:.75em}
.ms-art.hs-t,.ms-art{position:relative;aspect-ratio:1/1.05;border-radius:999px 999px .5em .5em;background:radial-gradient(circle at 50% 70%,#f6c48a 0,#e08a52 38%,#b9532f 72%,#8e3a22 100%)}
.ms-art::before{content:"";position:absolute;left:50%;top:54%;width:14%;height:30%;margin-left:-7%;border-radius:.3em .3em .2em .2em;background:#f4efe8;box-shadow:0 0 0 .2em rgba(244,239,232,.25)}
.ms-art::after{content:"";position:absolute;left:50%;top:40%;width:7%;height:12%;margin-left:-3.5%;border-radius:50% 50% 45% 45%;background:#ffe2a8;box-shadow:0 0 1.6em .6em rgba(255,214,140,.65);animation:msFlick 2.6s ease-in-out infinite}
@keyframes msFlick{0%,100%{transform:scale(1)}50%{transform:scale(1.12) translateY(-4%)}}
.ms-cards{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:.8em;margin-top:2em}
.ms-cards div{padding:.6em;border-radius:.5em;background:#ebe3d7;font-size:.7em}
.ms-cards div i{display:block;aspect-ratio:4/3;border-radius:.35em;margin-bottom:.6em;background:linear-gradient(160deg,#e9b384,#b9532f)}
.ms-cards div:nth-child(2) i{background:linear-gradient(160deg,#d8cbb6,#8f7f68)}
.ms-cards div:nth-child(3) i{background:linear-gradient(160deg,#f0d7a8,#c78a3c)}
.ms-cards small{display:block;color:#6b645b;margin-top:.2em}

/* hotspots */
.hs-t{outline:1.5px dashed transparent;outline-offset:.35em;border-radius:.3em;transition:outline-color .3s}
.hs-t.on{outline-color:#c8643b}
.hs{position:absolute;top:-.7em;right:-.7em;z-index:2;display:grid;place-items:center;width:1.7em;height:1.7em;border-radius:50%;border:0;background:#1c1a17;color:#f4efe8;font:500 .7em/1 var(--mono);cursor:pointer;transition:background .3s,transform .3s}
.hs-t.on .hs{background:#c8643b;transform:scale(1.15);box-shadow:0 0 0 .35em rgba(200,100,59,.25)}
.ms-url .hs{top:50%;right:-2.2em;margin-top:-.85em;font-size:1em}

.bc{display:grid;grid-template-columns:1.55fr 1fr;gap:48px;align-items:center}
.bc .ms{font-size:clamp(9px,1.22vw,16px)}
.bl{list-style:none;display:grid;gap:6px}
.bl button{display:grid;grid-template-columns:28px 1fr;gap:4px 12px;width:100%;padding:14px 16px;border:1px solid transparent;border-radius:14px;background:none;text-align:left;cursor:pointer;transition:background .3s,border-color .3s}
.bl button:hover{background:#0a0a0b}
.bl button.on{background:#0e0e10;border-color:var(--line)}
.bl em{grid-row:span 2;font:400 11.5px/20px var(--mono);font-style:normal;color:var(--muted)}
.bl b{font:500 15px/20px var(--sans);color:var(--ink-2);transition:color .3s}
.bl span{font-size:14px;line-height:1.5;color:var(--muted)}
.bl button.on b{color:var(--ink)}
.bl button.on em{color:#e08a52}

/* same AI, different system */
.cp-prompt{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:16px;padding:14px 18px;border:1px solid var(--line);border-radius:14px;background:#0a0a0b}
.cp-prompt small{font:400 11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.cp-prompt p{font-size:15px;color:var(--ink)}
.cp{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.cp-p{display:flex;flex-direction:column;gap:20px;padding:20px;border:1px solid var(--line);border-radius:20px;background:#0a0a0b}
.cp-p.ok{border-color:var(--line-2);background:#0e0e10}
.cp-t{display:flex;justify-content:space-between;align-items:center;gap:12px}
.cp-t b{font:500 16px/1.3 var(--sans);color:var(--ink)}
.cp-t span{font:400 10.5px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:6px 9px;white-space:nowrap}
.cp-p.ok .cp-t span{color:var(--ink);border-color:var(--line-2)}
.cp-p .ms{font-size:clamp(7px,.86vw,11px);box-shadow:none}
.cp-l{list-style:none;display:grid;gap:10px;margin-top:auto}
.cp-l li{display:flex;align-items:center;gap:10px;font-size:14.5px;color:var(--muted)}
.cp-p.ok .cp-l li{color:var(--ink-2)}
.cp-l i{display:grid;place-items:center;width:18px;height:18px;border-radius:50%;flex:none;border:1px solid var(--line-2)}
.cp-l svg{width:9px;height:9px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.cp-p.ok .cp-l i{background:rgba(255,255,255,.08);border-color:transparent;color:var(--ink)}

/* the generic page an unstructured workflow tends to give */
.mg{flex:1;background:#fff;color:#222;border-radius:.8em;overflow:hidden;font-family:Arial,Helvetica,sans-serif;font-size:clamp(7px,.86vw,11px)}
.mg .ms-bar{background:#eceef1;border-color:#dfe2e6}
.mg .ms-bar i{background:#c9ced5}
.mg .ms-url{background:#fff;color:#888}
.mg-body{padding:1.4em 2em 2em;text-align:center}
.mg-nav{display:flex;justify-content:space-between;font-size:.78em;color:#555}
.mg-nav b{color:#4f46e5}
.mg h4{margin-top:2.2em;font-size:2em;font-weight:700;letter-spacing:0}
.mg p{margin:.7em auto 0;font-size:.82em;color:#777;max-width:34ch;line-height:1.5}
.mg-btn{display:inline-block;margin-top:1.2em;padding:.65em 1.5em;border-radius:999px;background:linear-gradient(90deg,#6366f1,#a855f7);color:#fff;font-size:.75em;font-weight:700}
.mg-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:.8em;margin-top:2.2em}
.mg-cards div{padding:1em .6em;border-radius:.6em;box-shadow:0 .2em .8em rgba(0,0,0,.08);font-size:.7em}
.mg-cards i{display:block;width:2.4em;height:2.4em;margin:0 auto .6em;border-radius:50%;background:#e0e7ff}
.mg-cards small{display:block;color:#999;margin-top:.2em}

@media (prefers-reduced-motion:reduce){ .ms-art::after{animation:none} }
@media (max-width:900px){
  .cx{margin-top:96px}
  .cx-h{grid-template-columns:1fr;gap:16px}
  .cx-h p{justify-self:start}
  .bc{grid-template-columns:1fr;gap:28px}
  .bc .ms{font-size:clamp(8px,2.4vw,14px)}
  .cp{grid-template-columns:1fr}
  .cp-p .ms,.mg{font-size:clamp(7px,2.2vw,12px)}
}
`;

const parts = [
  { name: "Design knowledge & skills", line: "Type scale, layout and the words." },
  { name: "Design DNA engine", line: "Colours and corners from a reference, never a copy." },
  { name: "Creative tools", line: "The artwork, made inside the app." },
  { name: "Animation engine", line: "A flame that moves, smooth on any Mac." },
  { name: "Component library", line: "Product cards, restyled to the brand." },
  { name: "Publishing infrastructure", line: "Live at its own address, in one click." },
];

const tick = <svg viewBox="0 0 12 12"><path d="M2.5 6.2l2.3 2.3 4.7-5" /></svg>;
const cross = <svg viewBox="0 0 12 12"><path d="M3 3l6 6M9 3l-6 6" /></svg>;

// The finished sample site. With hot, its parts carry numbered hotspots (1-based, as in parts).
function Site({ active = -1, pick }: { active?: number; pick?: (i: number) => void }) {
  const t = (i: number) => `hs-t${active === i ? " on" : ""}`;
  const H = ({ i }: { i: number }) =>
    pick ? <button type="button" className="hs" onClick={() => pick(i)} aria-label={parts[i].name}>{i + 1}</button> : null;
  return (
    <div className="ms" aria-hidden={pick ? undefined : true}>
      <div className="ms-bar"><i /><i /><i /><span className={`ms-url ${t(5)}`}>lumen.studio<H i={5} /></span></div>
      <div className="ms-body">
        <div className="ms-nav"><b>Lumen</b><span><em>Candles</em><em>Studio</em><em>Visit</em></span></div>
        <div className="ms-hero">
          <div className={`ms-hl ${t(0)}`}>
            <H i={0} />
            <h4>Light, made slowly by hand.</h4>
            <p>Beeswax candles poured in small batches in Lisbon.</p>
            <span className={`ms-btn ${t(1)}`}>Shop the candles<H i={1} /></span>
          </div>
          <div className={`ms-art ${t(2)} ${active === 3 ? "on hs-t" : ""}`}>
            <H i={2} />
            {pick && <button type="button" className="hs" style={{ top: "auto", bottom: "-.7em" }} onClick={() => pick(3)} aria-label={parts[3].name}>4</button>}
          </div>
        </div>
        <div className={`ms-cards ${t(4)}`}>
          <H i={4} />
          <div><i />Beeswax no. 1<small>€24</small></div>
          <div><i />Smoke &amp; fig<small>€28</small></div>
          <div><i />Amber hour<small>€26</small></div>
        </div>
      </div>
    </div>
  );
}

export default function Concepts() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (held || !onScreen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % parts.length), 3000);
    return () => clearInterval(id);
  }, [held, onScreen]);

  const pick = (i: number) => { setActive(i); setHeld(true); };

  return (
    <>
      <style>{css}</style>

      <div className="cx" ref={box}>
        <div className="cx-h">
          <div>
            <span>Behind the creation</span>
            <h3>One finished site.<br /><em>Six systems behind it.</em></h3>
          </div>
          <p>Every part of a page comes from somewhere. Pick a number to see which system made it.</p>
        </div>
        <div className="bc">
          <Site active={active} pick={pick} />
          <ul className="bl">
            {parts.map((p, i) => (
              <li key={p.name}>
                <button type="button" className={active === i ? "on" : undefined} onClick={() => pick(i)} aria-pressed={active === i}>
                  <em>0{i + 1}</em><b>{p.name}</b><span>{p.line}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="cx">
        <div className="cx-h">
          <div>
            <span>Same AI, different system</span>
            <h3>Same AI, same prompt.<br /><em>A different result.</em></h3>
          </div>
          <p>Your AI is capable. What it&apos;s missing is the system around it: the knowledge, the pieces and the checks.</p>
        </div>
        <div className="cp-prompt"><small>The prompt</small><p>&ldquo;A landing page for Lumen, a candle studio in Lisbon.&rdquo;</p></div>
        <div className="cp">
          <div className="cp-p">
            <div className="cp-t"><b>Your AI on its own</b><span>Unstructured</span></div>
            <div className="mg" aria-hidden="true">
              <div className="ms-bar"><i /><i /><i /><span className="ms-url">localhost:3000</span></div>
              <div className="mg-body">
                <div className="mg-nav"><b>Lumen</b><span>Home · About · Contact</span></div>
                <h4>Welcome to Lumen</h4>
                <p>We make the best candles. High quality products for everyone.</p>
                <span className="mg-btn">Get Started</span>
                <div className="mg-cards">
                  <div><i />Quality<small>Lorem ipsum</small></div>
                  <div><i />Handmade<small>Lorem ipsum</small></div>
                  <div><i />Fast shipping<small>Lorem ipsum</small></div>
                </div>
              </div>
            </div>
            <ul className="cp-l">
              <li><i>{cross}</i>A template layout and default fonts</li>
              <li><i>{cross}</i>Filler copy, nothing checked</li>
              <li><i>{cross}</i>Still on your machine</li>
            </ul>
          </div>
          <div className="cp-p ok">
            <div className="cp-t"><b>Your AI inside OriginKit</b><span>Eleven systems</span></div>
            <Site />
            <ul className="cp-l">
              <li><i>{tick}</i>Layout and type from design knowledge</li>
              <li><i>{tick}</i>Critiqued like a design lead would</li>
              <li><i>{tick}</i>Live at its own address</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
