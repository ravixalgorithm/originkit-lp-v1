"use client";

import { useEffect, useRef, useState } from "react";

// Our System, as big numbers: eleven oversized numerals cut off at a hairline, each over
// its system's name and line. One at a time rises whole and turns to the flame's
// colours, moving on by itself until a visitor points at one. The twelfth cell is the
// promise that the list keeps growing.

const css = `
.bn-top{display:grid;grid-template-columns:1.6fr 1fr;gap:64px;align-items:end;margin-bottom:88px}
.bn-top .ks-lede{justify-self:end}
.bn-top .ks-h em{font-style:italic;font-family:var(--serif);font-weight:400;letter-spacing:-.01em;color:var(--accent-2)}
.bn{display:grid;grid-template-columns:repeat(4,1fr);gap:64px 40px}
.bn-c{position:relative;cursor:default}
.bn-num{position:relative;height:.62em;overflow:hidden;font:600 clamp(84px,9vw,128px)/1 var(--sans);letter-spacing:-.06em;border-bottom:1px solid var(--line)}
.bn-num b{display:block;font-weight:inherit;transform:translateY(.06em);color:var(--g);transition:transform .7s var(--ease),color .5s}
.bn-c.on .bn-num b{transform:translateY(-.14em);color:transparent;background:linear-gradient(180deg,var(--accent-2),var(--accent) 75%);-webkit-background-clip:text;background-clip:text}
.bn-num::after{content:"";position:absolute;left:0;bottom:-1px;height:1px;width:0;background:linear-gradient(90deg,var(--accent),var(--accent-2));transition:width .7s var(--ease)}
.bn-c.on .bn-num::after{width:100%}
.bn-c h3{margin-top:22px;font:500 18px/1.3 var(--sans);letter-spacing:-.02em;color:var(--ink-2);transition:color .4s}
.bn-c.on h3{color:var(--ink)}
.bn-c p{margin-top:8px;font-size:15px;line-height:1.55;color:var(--muted);max-width:30ch}
.bn-soon{margin-left:8px;padding:3px 7px;border:1px dashed rgba(255,173,47,.5);border-radius:var(--r-tile);font:400 10.5px/1 var(--mono);color:var(--accent-2);vertical-align:2px}
.bn-more .bn-num b{color:#232326;font-weight:300}
@media (max-width:900px){
  .bn-top{grid-template-columns:1fr;gap:20px;margin-bottom:56px}
  .bn-top .ks-lede{justify-self:start}
  .bn{grid-template-columns:1fr 1fr;gap:48px 24px}
}
@media (max-width:480px){.bn-num{font-size:76px}.bn-c h3{font-size:16.5px}.bn-c p{font-size:14.5px}}
`;

type Sys = { name: string; text: string; soon?: boolean };

const systems: Sys[] = [
  { name: "Design knowledge", text: "Years of design judgement, written down so the AI makes better calls." },
  { name: "Component library", text: "Hundreds of crafted pieces, restyled into a site like no other." },
  { name: "Design DNA engine", text: "Reads a reference's look to guide something new, never a copy." },
  { name: "Critique engine", text: "Looks at the page like a design lead, and says how to fix it." },
  { name: "Creative tools", text: "Images, mockups, gradients and patterns, made inside the app." },
  { name: "Creative canvas", text: "Directions side by side, on every device, before one goes live." },
  { name: "Component builder", text: "Turns a reference or a video into a working component." },
  { name: "Multi-agent system", text: "Several agents at once, so a page comes together in parallel.", soon: true },
  { name: "Animation engine", text: "Rich motion that stays smooth, even on slower machines." },
  { name: "Optimization engine", text: "Checks speed, images and code, and tidies what slows it down.", soon: true },
  { name: "Publishing", text: "One click to managed hosting, on your own domain." },
];

// Resting numerals step through the page's greys, so the row reads as one gradient.
const greys = ["#2e2e31", "#3a3a3e", "#2a2a2d", "#46464a"];
const pad = (n: number) => String(n).padStart(2, "0");
const DUR = 2600;

export default function OurSystem() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [live, setLive] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (held || !live || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % systems.length), DUR);
    return () => clearTimeout(t);
  }, [active, held, live]);

  return (
    <section ref={ref} className="ks alt">
      <style>{css}</style>
      <div className="wrap wide">
        <div className="bn-top">
          <div>
            <span className="ks-tag">Our system</span>
            <h2 className="ks-h">Eleven systems,<br /><em>one engine.</em></h2>
          </div>
          <p className="ks-lede">No wiring up agents, hunting for tools or rewriting instructions. We keep the whole system behind your AI running and improving, so you can spend your time creating.</p>
        </div>

        <div className="bn" onPointerLeave={() => setHeld(false)}>
          {systems.map((s, i) => (
            <div key={s.name} className={`bn-c${i === active ? " on" : ""}`} style={{ ["--g" as string]: greys[i % greys.length] }} onPointerEnter={() => { setActive(i); setHeld(true); }}>
              <div className="bn-num" aria-hidden="true"><b>{pad(i + 1)}</b></div>
              <h3>{s.name}{s.soon && <span className="bn-soon">Soon</span>}</h3>
              <p>{s.text}</p>
            </div>
          ))}
          <div className="bn-c bn-more">
            <div className="bn-num" aria-hidden="true"><b>+</b></div>
            <h3>And the next one</h3>
            <p>We improve the engine every week, and your next site gets the benefit.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
