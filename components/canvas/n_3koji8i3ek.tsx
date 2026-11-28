"use client";

import { useState } from "react";

// Our Goal: a short manifesto. A plain heading over two cards that tell the same story,
// "the usual way" turning into "with OriginKit": six weeks collapse into a single day, and
// the barriers between an idea and a live site (code, design, budget, hosting) fall away.
// A switch above the cards shows which way is playing; it alternates on its own until clicked.

const css = `
.ks.gl{padding:120px 0 150px}
.gl-hd{display:flex;align-items:flex-end;justify-content:space-between;gap:48px;margin-bottom:56px}
.gl-hd h2{max-width:13em;font:500 clamp(34px,4vw,50px)/1.1 var(--sans);letter-spacing:-.04em;color:var(--ink)}
.gl-hd p{max-width:34ch;font-size:15px;line-height:1.45;color:var(--muted)}
.gl-card{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}
/* side by side, the two pictures and the two captions share rows, so they line up */
@media (min-width:1001px){
  .gl-card{grid-template-rows:auto 1fr auto}
  .gl-card>.gl-p{display:grid;grid-row:span 2;grid-template-rows:subgrid;row-gap:0}
}

/* the switch row above the two cards */
.gl-bar{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:0 4px}
.gl-bar>span{font:400 11px/1 var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.gl-sw{position:relative;display:grid;grid-template-columns:1fr 1fr;padding:4px;border:1px solid var(--line-2);border-radius:999px;background:#0a0a0b}
.gl-sw::before{content:"";position:absolute;top:4px;bottom:4px;left:4px;width:calc(50% - 4px);border-radius:999px;background:linear-gradient(165deg,rgba(255,255,255,.22),rgba(255,255,255,.06));box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 6px 16px -6px #000;transition:transform .7s cubic-bezier(.65,0,.35,1)}
.gl.on .gl-sw::before{transform:translateX(100%)}
.gl-sw button{position:relative;z-index:1;padding:9px 18px;border:0;background:none;font:500 13px/1 var(--sans);color:var(--muted);cursor:pointer;white-space:nowrap;transition:color .5s}
.gl:not(.on) .gl-sw button:first-child,.gl.on .gl-sw button:last-child{color:var(--ink)}

.gl-p{display:flex;flex-direction:column;min-width:0;border:1px solid #1f1f1f;border-radius:20px;overflow:hidden;background:linear-gradient(180deg,#0c0c0c,#070707)}
.gl-vis{position:relative;display:flex;flex-direction:column;flex:1;min-height:380px;padding:36px 40px 36px;isolation:isolate;overflow:hidden;background:#0b0b0c}
.gl-cap{min-height:124px;padding:24px 40px 40px;font-size:17px;line-height:1.4;letter-spacing:-.01em;color:var(--muted)}
.gl-cap b{display:block;font-weight:400;color:var(--ink)}
.gl-lbl{display:flex;justify-content:space-between;gap:12px;font:400 11px/1 var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}

/* two states in one spot: the usual one, then OriginKit's, crossfading with a soft blur */
.x2{display:inline-grid}
.x2>*{grid-area:1/1;transition:opacity .7s var(--ease),transform .9s var(--ease),filter .7s var(--ease)}
.x2>:last-child{opacity:0;transform:translateY(8px);filter:blur(4px)}
.gl.on .x2>:first-child{opacity:0;transform:translateY(-8px);filter:blur(4px)}
.gl.on .x2>:last-child{opacity:1;transform:none;filter:none;transition-delay:.35s}
.gl-lbl .x2{justify-items:end;color:var(--ink)}

/* OriginKit's Dapple Gradient, as in the hero, held still: warm light falling through leaves onto a dark ground */
.g-bg{position:absolute;inset:0;z-index:-1;pointer-events:none}
/* a soft shade at the lower left so the number and what's under it always read */
.g-bg::after{content:"";position:absolute;inset:0;background:radial-gradient(90% 70% at 0% 100%,rgba(8,8,9,.7),transparent 70%)}
.dy{margin-top:auto;padding-top:30px;font:500 76px/1 var(--sans);letter-spacing:-.05em;color:var(--ink)}
.dy small{margin-left:8px;font:400 14px/1 var(--mono);letter-spacing:.02em;color:var(--muted)}
/* frosted dark glass, shared by card 1's pill and card 2's nodes and barriers */
.fg{border:1px solid rgba(255,255,255,.16);background:rgba(16,15,15,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}
.g-t{display:grid;grid-template-columns:repeat(4,1fr);margin-top:12px;font:400 10.5px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.g-t .x2{justify-items:center}

/* 01: a frosted pill whose white thumb walks brief → live */
/* both cards' bottom rows are 52px tall, so the numbers above and the labels below line up */
.gp1{position:relative;display:grid;grid-template-columns:repeat(4,1fr);height:52px;margin-top:30px;padding:5px;border-radius:999px}
.gp1::before{content:"";position:absolute;top:5px;bottom:5px;left:5px;width:calc((100% - 10px) / 4);border-radius:999px;background:#fff;box-shadow:0 4px 14px -4px rgba(0,0,0,.5);transform:translateX(calc(var(--s) * 100%));transition:transform .6s cubic-bezier(.65,0,.35,1)}
.gp1 span{position:relative;z-index:1;display:grid;place-items:center;font:500 14px/1 var(--sans);letter-spacing:-.01em;color:rgba(255,255,255,.62);transition:color .4s}
.gp1 span.on{color:#111}

/* 02: your idea, a live site, and four barriers on the line between them that fall away */
.nl{display:flex;align-items:center;height:52px;margin-top:30px;padding:0 6px}
.nl-n{flex:none;position:relative;z-index:1;display:flex;align-items:center;height:40px;padding:0 20px;border-radius:999px;font:500 14px/1 var(--sans);letter-spacing:-.01em;color:rgba(255,255,255,.62);transition:background .6s,color .6s,box-shadow .6s}
.nl-n.a{background:#fff;color:#111;border-color:#fff}
.gl.on .nl-n.b{background:#fff;color:#111;border-color:#fff;transition-delay:1.3s}
/* a thin line from idea to site, broken by the four words; with OriginKit they fade and the line runs through */
.nl-tr{position:relative;flex:1;display:flex;align-items:center;min-width:0;height:100%}
.nl-sg{flex:1;min-width:8px;margin:0 10px;border-top:1px solid rgba(255,255,255,.22);transition:opacity .5s}
.nl-ln{position:absolute;left:0;right:0;top:50%;height:1px;margin-top:-.5px;background:rgba(255,255,255,.85);transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ease)}
.gl.on .nl-ln{transform:none;transition:transform 1s var(--ease) .6s}
.gl.on .nl-sg{opacity:0;transition-delay:.6s}
.nl-g{flex:none;font:400 10.5px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.7);white-space:nowrap;transition:opacity .5s;transition-delay:calc((3 - var(--k)) * 60ms)}
.gl.on .nl-g{opacity:0;transition-delay:calc(var(--k) * 90ms)}
.nl-t{display:flex;justify-content:space-between;margin-top:12px;padding:0 6px;font:400 10.5px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.nl-t .x2{justify-items:end}

@media (prefers-reduced-motion:reduce){
  .gl *{transition-duration:0s!important;transition-delay:0s!important}
}
@media (max-width:1000px){
  .ks.gl{padding:96px 0 112px}
  .gl-hd{flex-direction:column;align-items:flex-start;gap:16px;margin-bottom:40px}
  .gl-card{grid-template-columns:1fr}
  .gl-card{gap:16px}
  .gl-bar{flex-direction:column;align-items:stretch;gap:14px;padding:0}
  .gl-bar>span{text-align:center}
  .gl-vis{min-height:0;padding:28px 22px 28px}
  .gl-cap{min-height:0;padding:20px 22px 28px;font-size:16px}
}
@media (max-width:420px){
  .gl-sw button{padding:9px 10px;font-size:12.5px}
  .dy{font-size:64px}
  .gp1 span{font-size:13px}
  .nl-n{padding:0 12px;font-size:13px}
  .nl-g{font-size:9px;letter-spacing:.04em}
  .nl-sg{margin:0 5px;min-width:4px}
}
`;

// Card 1's pill: the four steps, and how long each takes the usual way and with OriginKit.
const STEPS = ["Brief", "Design", "Build", "Live"];
const SPANS: [string, string][] = [["1 wk", "5 min"], ["2 wks", "1 h"], ["2.5 wks", "2 h"], ["0.5 wk", "1 click"]];
// Card 2: what usually stands between an idea and a live site.
const BARRIERS = ["Code", "Design", "Budget", "Hosting"];

// The warm light as a still picture: Dapple Gradient's own backdrop frame (its colours
// #060606 / #fd5a1e / #ffcf8a), drawn in CSS so it never moves or changes.
const BG = "#060606", HALO = "#fd5a1e", LIGHT = "#ffcf8a";
const still =
  `radial-gradient(56% 46% at 50% 50%, ${BG} 52%, transparent 100%), ` +
  `linear-gradient(33deg, ${LIGHT} 0%, ${HALO} 12%, ${BG} 27%, ${BG} 73%, ${HALO} 88%, ${LIGHT} 100%)`;
const Light = () => <div className="g-bg" aria-hidden="true" style={{ background: still }} />;

export default function OurGoal() {
  // Held on one frame: the usual way, card 1's thumb on Brief. It changes only when the switch is clicked.
  const [on, setOn] = useState(false);
  const step = 0;
  const pick = (v: boolean) => setOn(v);

  return (
    <section className={`ks gl${on ? " on" : ""}`}>
      <style>{css}</style>
      <div className="wrap wide">
        <div className="gl-hd">
          <div>
            <span className="ks-tag">Our goal</span>
            <h2>Websites at the speed of ideas.</h2>
          </div>
          <p>We want every idea to have a site worthy of it, made the same day you think of it.</p>
        </div>

        <div className="gl-card">
          <div className="gl-bar">
            <span>Same idea, two ways</span>
            <div className="gl-sw" role="group" aria-label="Show the usual way or with OriginKit">
              <button type="button" aria-pressed={!on} onClick={() => pick(false)}>The usual way</button>
              <button type="button" aria-pressed={on} onClick={() => pick(true)}>With OriginKit</button>
            </div>
          </div>

          <div className="gl-p">
            <div className="gl-vis" aria-label="Six weeks of work collapsing into a single day">
              <Light />
              <div className="gl-lbl"><span>01 · One day</span><span className="x2"><span>Week 6</span><span>Day 1 · live</span></span></div>
              <div className="dy"><span className="x2"><span>6<small>weeks</small></span><span>1<small>day</small></span></span></div>
              <div className="gp1 fg" style={{ ["--s" as string]: step }} aria-hidden="true">
                {STEPS.map((s, k) => <span key={s} className={k === step ? "on" : undefined}>{s}</span>)}
              </div>
              <div className="g-t" aria-hidden="true">
                {SPANS.map(([a, b]) => <span key={a + b} className="x2"><span>{a}</span><span>{b}</span></span>)}
              </div>
            </div>
            <p className="gl-cap"><b>Make one&#8209;day website delivery the new normal.</b> Exceptional websites shouldn&apos;t require weeks of execution.</p>
          </div>

          <div className="gl-p">
            <div className="gl-vis" aria-label="Four barriers between an idea and a live site, falling away">
              <Light />
              <div className="gl-lbl"><span>02 · No limits</span><span className="x2"><span>In the way</span><span>Nothing between</span></span></div>
              <div className="dy"><span className="x2"><span>4<small>barriers</small></span><span>0<small>barriers</small></span></span></div>
              <div className="nl" aria-hidden="true">
                <span className="nl-n a fg">Idea</span>
                <div className="nl-tr">
                  <i className="nl-ln" />
                  {BARRIERS.map((b, k) => (
                    <span key={b} style={{ display: "contents" }}>
                      <i className="nl-sg" />
                      <span className="nl-g" style={{ ["--k" as string]: k }}>{b}</span>
                    </span>
                  ))}
                  <i className="nl-sg" />
                </div>
                <span className="nl-n b fg">Site</span>
              </div>
              <div className="nl-t" aria-hidden="true">
                <span>Your idea</span>
                <span className="x2"><span>Still waiting</span><span>Live today</span></span>
              </div>
            </div>
            <p className="gl-cap"><b>From imagination to reality, without limitations.</b> Remove the barriers between what people imagine and what they can create.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
