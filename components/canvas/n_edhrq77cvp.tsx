"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Our System, as one line down the middle: eleven systems alternating either side, each
// an icon tile and its number on one side and its name and line on the other. The line
// fills as the page scrolls, and the row nearest the middle of the screen is lit.

const css = `
.zz-head{text-align:center;display:flex;flex-direction:column;align-items:center;margin-bottom:88px}
.zz-head .ks-lede{margin-top:20px}
.zz-head .ks-h em{font-style:italic;font-family:var(--serif);font-weight:400;letter-spacing:-.01em;color:var(--accent-2)}
.zz{position:relative;max-width:880px;margin:0 auto}
.zz-line{position:absolute;left:50%;top:40px;bottom:40px;width:1px;margin-left:-.5px;background:var(--line)}
.zz-fill{position:absolute;left:0;top:0;width:100%;height:var(--p);background:linear-gradient(180deg,var(--accent-2),var(--accent));box-shadow:0 0 10px rgba(253,90,30,.6)}
.zz-row{position:relative;display:grid;grid-template-columns:1fr 64px 1fr;align-items:center;padding:22px 28px;border-radius:24px;transition:background .5s var(--ease)}
.zz-row.on{background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px var(--line)}
.zz-dot{grid-column:2;justify-self:center;position:relative;z-index:1;width:13px;height:13px;border-radius:50%;background:var(--bg);border:1px solid var(--line-2);transition:all .4s}
.zz-row.past .zz-dot{background:var(--accent-2);border-color:var(--accent-2)}
.zz-row.on .zz-dot{background:#fff;border-color:#fff;box-shadow:0 0 0 5px rgba(253,90,30,.25),0 0 18px var(--accent)}
.zz-side{display:flex;align-items:center;gap:12px}
.zz-tile{display:grid;place-items:center;width:56px;height:56px;border-radius:16px;background:linear-gradient(180deg,#232325,#18181a);border:1px solid var(--line-2);box-shadow:0 12px 24px -12px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.06);color:var(--ink-2);transition:all .4s var(--ease)}
.zz-tile svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.zz-row.on .zz-tile{background:linear-gradient(180deg,#2c2c2f,#1d1d1f);color:var(--accent-2);transform:scale(1.06)}
.zz-n{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--surface-2);font:400 11px/1 var(--mono);color:var(--muted)}
.zz-row.on .zz-n{color:var(--ink)}
.zz-txt h3{font:500 19px/1.25 var(--sans);letter-spacing:-.02em;color:var(--ink-2);transition:color .4s}
.zz-row.on .zz-txt h3{color:var(--ink)}
.zz-txt p{margin-top:6px;font-size:15px;line-height:1.55;color:var(--muted);max-width:34ch}
.zz-soon{display:inline-block;margin-left:8px;padding:3px 7px;border:1px dashed rgba(255,173,47,.5);border-radius:var(--r-tile);font:400 10.5px/1 var(--mono);color:var(--accent-2);vertical-align:3px}
/* odd rows: text left (right-aligned), tile right; even rows the other way */
.zz-row .l{grid-column:1;grid-row:1;justify-self:end;text-align:right}
.zz-row .r{grid-column:3;grid-row:1;justify-self:start}
.zz-row .l.zz-side{flex-direction:row-reverse}
.zz-row .l.zz-txt p{margin-left:auto}
.zz-note{margin:56px auto 0;text-align:center;font-size:15px;color:var(--muted);max-width:52ch}
@media (max-width:760px){
  .zz-line{left:34px}
  .zz-row{grid-template-columns:44px 1fr;gap:16px;padding:18px 12px}
  .zz-dot{grid-column:1;grid-row:1/3}
  .zz-row .l,.zz-row .r{grid-column:2;justify-self:start;text-align:left}
  .zz-row .zz-side{grid-row:1;flex-direction:row!important}
  .zz-row .zz-txt{grid-row:2}
  .zz-row .l.zz-txt p{margin-left:0}
  .zz-tile{width:44px;height:44px;border-radius:12px}
}
`;

const I = (d: ReactNode) => <svg viewBox="0 0 24 24" aria-hidden="true">{d}</svg>;

type Sys = { name: string; text: string; icon: ReactNode; soon?: boolean };

const systems: Sys[] = [
  { name: "Design knowledge & skills", text: "Years of design judgement, written down so the AI makes better calls at every step.", icon: I(<><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h11" /></>) },
  { name: "Component library", text: "Hundreds of crafted components and interactions, restyled into a site like no other.", icon: I(<><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>) },
  { name: "Design DNA engine", text: "Reads a reference's type, colour and motion to guide something new, never a copy.", icon: I(<><path d="M7 3c0 6 10 6 10 9s-10 3-10 9" /><path d="M17 3c0 6-10 6-10 9s10 3 10 9" /><path d="M8.5 7h7M8.5 17h7" /></>) },
  { name: "Design critique engine", text: "Looks at the page like a design lead: what to improve, why, and how.", icon: I(<><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>) },
  { name: "Creative tools", text: "Images, mockups, gradients and patterns, made inside the app.", icon: I(<><path d="M4 20 14 10" /><path d="m15 3 1.4 3.1L19.5 7.5l-3.1 1.4L15 12l-1.4-3.1-3.1-1.4 3.1-1.4z" /></>) },
  { name: "Creative canvas", text: "Directions side by side, compared on every device before one reaches the page.", icon: I(<><rect x="3" y="4" width="8" height="7" rx="1.5" /><rect x="13" y="4" width="8" height="16" rx="1.5" /><rect x="3" y="13" width="8" height="7" rx="1.5" /></>) },
  { name: "Component builder", text: "Turns a reference, a video or an interaction into a working component.", icon: I(<><path d="m8 6-5 6 5 6" /><path d="m16 6 5 6-5 6" /><path d="m13.5 4-3 16" /></>) },
  { name: "Multi-agent system", text: "Several agents at once, each on its own task, so a page comes together in parallel.", icon: I(<><circle cx="12" cy="6" r="2.6" /><circle cx="5.5" cy="17.5" r="2.6" /><circle cx="18.5" cy="17.5" r="2.6" /><path d="M10.6 8.2 7 15.2M13.4 8.2l3.6 7M8.1 17.5h7.8" /></>), soon: true },
  { name: "Animation performance engine", text: "Rich motion stays smooth: heavy effects run only on screen and ease off on slower machines.", icon: I(<path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 3.5-4 5-4" />) },
  { name: "Website optimization engine", text: "Checks speed, images and code before you publish, and tidies what slows it down.", icon: I(<><path d="M4 18a8 8 0 1 1 16 0" /><path d="m12 18 4-6" /></>), soon: true },
  { name: "Publishing infrastructure", text: "One click to managed hosting, and your own domain when you're ready.", icon: I(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>) },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function OurSystem() {
  const [active, setActive] = useState(0);
  const [p, setP] = useState(0);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      const r = el.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, (mid - r.top) / r.height)));
      const rows = Array.from(el.querySelectorAll<HTMLElement>(".zz-row"));
      let best = 0, d = Infinity;
      rows.forEach((row, i) => {
        const b = row.getBoundingClientRect();
        const dd = Math.abs(b.top + b.height / 2 - mid);
        if (dd < d) { d = dd; best = i; }
      });
      setActive(best);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);

  return (
    <section className="ks alt">
      <style>{css}</style>
      <div className="wrap wide">
        <div className="zz-head">
          <span className="ks-tag">Our system</span>
          <h2 className="ks-h">We build the system.<br /><em>You build extraordinary things.</em></h2>
          <p className="ks-lede">Eleven systems behind your AI, kept running and improving by us, so you can spend your time creating.</p>
        </div>

        <div ref={list} className="zz" style={{ ["--p" as string]: `${(p * 100).toFixed(1)}%` }}>
          <div className="zz-line" aria-hidden="true"><div className="zz-fill" /></div>
          {systems.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <div key={s.name} className={`zz-row${i === active ? " on" : ""}${i < active ? " past" : ""}`} onPointerEnter={() => setActive(i)}>
                <div className={`zz-side ${flip ? "r" : "l"}`}>
                  <span className="zz-tile">{s.icon}</span>
                  <span className="zz-n">{pad(i + 1)}</span>
                </div>
                <span className="zz-dot" aria-hidden="true" />
                <div className={`zz-txt ${flip ? "l" : "r"}`}>
                  <h3>{s.name}{s.soon && <span className="zz-soon">Soon</span>}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="zz-note">Every system feeds the same engine. We improve it every week, and your next site gets the benefit.</p>
      </div>
    </section>
  );
}
