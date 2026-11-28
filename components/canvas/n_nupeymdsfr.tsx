"use client";

import { useEffect, useRef, useState } from "react";

// Our System, as four stages of one session: a line runs left to right through four
// numbered nodes, filling as it moves on by itself (or to the stage a visitor picks).
// Under each node, the stage's name, a line on it, and the systems at work as tags.

const css = `
.s4-top{display:grid;grid-template-columns:1.6fr 1fr;gap:64px;align-items:end;margin-bottom:88px}
.s4-top .ks-lede{justify-self:end}
.s4-top .ks-h em{font-style:italic;font-family:var(--serif);font-weight:400;letter-spacing:-.01em;color:var(--accent-2)}
.s4{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:32px}
.s4-line{position:absolute;left:0;right:0;top:19px;height:2px;background:var(--line)}
.s4-line::after{content:"";position:absolute;right:0;top:-5px;width:1px;height:12px;background:var(--line-2)}
.s4-fill{position:absolute;left:0;top:0;height:100%;width:var(--p);background:linear-gradient(90deg,var(--accent),var(--accent-2));box-shadow:0 0 12px rgba(253,90,30,.55);transition:width .9s var(--ease)}
.s4-st{position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;align-self:start;text-align:left;background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer}
.s4-node{position:relative;z-index:1;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#18181a;border:1px solid var(--line-2);font:500 12px/1 var(--mono);color:var(--muted);transition:background .4s,color .4s,border-color .4s,box-shadow .4s}
.s4-st.done .s4-node{background:linear-gradient(135deg,var(--accent-2),var(--accent));border-color:transparent;color:#111112}
.s4-st.on .s4-node{box-shadow:0 0 0 6px rgba(253,90,30,.16),0 0 24px rgba(253,90,30,.6)}
.s4-k{display:block;margin-top:28px;font:400 11px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.s4-st h3{margin-top:14px;font:500 clamp(24px,2.3vw,30px)/1.1 var(--sans);letter-spacing:-.03em;color:var(--muted);transition:color .4s}
.s4-st.done h3{color:var(--ink)}
.s4-st h3 em{font-style:italic;font-family:var(--serif);font-weight:400;letter-spacing:-.01em}
.s4-st.on h3 em{color:var(--accent-2)}
.s4-st p{margin-top:12px;font-size:15.5px;line-height:1.6;color:var(--ink-2);max-width:30ch;opacity:.6;transition:opacity .4s}
.s4-st.done p{opacity:1}
.s4-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:20px}
.s4-tags span{padding:6px 9px;border:1px solid var(--line-2);border-radius:var(--r-tile);font:400 11.5px/1 var(--mono);color:var(--ink-2);background:rgba(255,255,255,.02);transition:border-color .4s,color .4s}
.s4-st.on .s4-tags span{border-color:rgba(255,173,47,.4);color:var(--ink)}
.s4-tags span.soon{border-style:dashed;color:var(--muted)}
.s4-tags span.soon::after{content:" · soon";color:var(--accent-2)}
.s4-note{margin-top:72px;padding-top:24px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:24px;font-size:15px;color:var(--muted)}
.s4-note b{font:400 12px/1.6 var(--mono);color:var(--ink-2);white-space:nowrap}
@media (max-width:900px){
  .s4-top{grid-template-columns:1fr;gap:20px;margin-bottom:56px}
  .s4-top .ks-lede{justify-self:start}
  .s4{grid-template-columns:1fr;gap:44px;padding-left:64px}
  .s4-line{left:19px;right:auto;top:0;bottom:0;width:2px;height:auto}
  .s4-line::after{display:none}
  .s4-fill{width:100%;height:var(--p);transition:height .9s var(--ease)}
  .s4-node{position:absolute;left:-64px;top:0}
  .s4-k{margin-top:12px}
  .s4-note{flex-direction:column;margin-top:56px}
}
`;

type Stage = { k: string; name: string; em: string; text: string; tags: { t: string; soon?: boolean }[] };

const stages: Stage[] = [
  { k: "Stage 01 · Describe", name: "Say it in", em: "a sentence.", text: "Your words and any reference you love become a clear direction before a single line is written.", tags: [{ t: "Design knowledge" }, { t: "Design DNA" }] },
  { k: "Stage 02 · Design", name: "See it", em: "side by side.", text: "Directions laid out on a canvas, made with real assets, and judged the way a design lead would.", tags: [{ t: "Creative canvas" }, { t: "Creative tools" }, { t: "Critique engine" }] },
  { k: "Stage 03 · Build", name: "Made", em: "for real.", text: "Crafted components and motion, restyled to your brand and kept smooth on every machine.", tags: [{ t: "Component library" }, { t: "Component builder" }, { t: "Animation engine" }, { t: "Multi-agent", soon: true }] },
  { k: "Stage 04 · Publish", name: "Live at", em: "your address.", text: "Checked for speed, then published to managed hosting in one click, on your own domain.", tags: [{ t: "Optimization", soon: true }, { t: "Publishing" }] },
];

const DUR = 3800;

export default function OurSystem() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [live, setLive] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (held || !live || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % stages.length), DUR);
    return () => clearTimeout(t);
  }, [active, held, live]);

  // The line reaches the active node's centre (the last fills it to the end).
  const p = active === stages.length - 1 ? 100 : ((active + 0.15) / (stages.length - 0.5)) * 100;

  return (
    <section ref={ref} className="ks alt">
      <style>{css}</style>
      <div className="wrap wide">
        <div className="s4-top">
          <div>
            <span className="ks-tag">Our system</span>
            <h2 className="ks-h">Eleven systems.<br /><em>One quiet session.</em></h2>
          </div>
          <p className="ks-lede">No wiring up agents, hunting for tools or rewriting instructions. Every stage of the build has its own systems behind it, and we keep them all running and improving.</p>
        </div>

        <div className="s4" style={{ ["--p" as string]: `${p}%` }}>
          <div className="s4-line" aria-hidden="true"><div className="s4-fill" /></div>
          {stages.map((s, i) => (
            <button key={s.k} className={`s4-st${i <= active ? " done" : ""}${i === active ? " on" : ""}`} onClick={() => { setActive(i); setHeld(true); }} aria-pressed={i === active}>
              <span className="s4-node">{String(i + 1).padStart(2, "0")}</span>
              <span className="s4-k">{s.k}</span>
              <h3>{s.name} <em>{s.em}</em></h3>
              <p>{s.text}</p>
              <span className="s4-tags">{s.tags.map((t) => <span key={t.t} className={t.soon ? "soon" : undefined}>{t.t}</span>)}</span>
            </button>
          ))}
        </div>

        <div className="s4-note">
          <span>Every system feeds the same engine. We improve it every week, and your next site gets the benefit.</span>
          <b>11 systems · 2 coming soon</b>
        </div>
      </div>
    </section>
  );
}
