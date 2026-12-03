"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import RibbonGlow from "@/components/originkit/ui/ribbon-glow";
// Our System, option C: the OriginKit engine as a chip. Pins line its four sides, and circuit traces
// (straight runs with 45° corners) leave them: eleven run out to the eleven systems, the rest stop
// short. Lit segments run along every trace into the chip, each in its system's colour, and the chip's
// glow turns to the colour of the system feeding it now. Hovering a system holds it.

// The comet's layers, as fractions of a trace (each trace is 100 long). Lengths grow with the square of
// the step, so most layers are short: the light is dense at the head and fades smoothly down the tail.
const TAIL = 32, LAYERS = 22;
const COMET = [
  ...Array.from({ length: LAYERS }, (_, i) => ({ cls: "t", len: +(TAIL * ((i + 1) / LAYERS) ** 2).toFixed(2) })),
  { cls: "halo", len: 6 },
  { cls: "head", len: 0.6 },
];
// Each layer runs from just behind the chip's pin (offset len) until its tail has drained into the card
// (offset len - 130), so every head moves together and reaches the card at 100/130 of the run.
const COMET_KEYS = COMET.map((l, i) => `@keyframes wcK${i}{from{stroke-dashoffset:${l.len}}to{stroke-dashoffset:${(l.len - 130).toFixed(2)}}}`).join("\n");

const css = `
@property --h{syntax:"<number>";inherits:true;initial-value:330}
.wc{--h:330;transition:--h .28s ease-out;background:var(--bg)}

/* a signal: a bright head with a soft glow, leaving the card and speeding up into the chip */
/* outbound lightning: a streak whose layers share one leading edge, so it tapers from a white-hot head
   through a bright core into a long fading tail, wrapped in a soft glow. The path is 100 long; each layer
   of length L travels from just behind the chip's pin (offset L) until its tail has drained into the card
   (offset L-130), so its head reaches the card at 100/130 of the run. */
/* travelling light: a comet. Many thin, faint layers of one width share a leading edge, most of them
   short, so their light piles up into a bright head and thins away evenly into a long, faint tail. The
   whole comet is softened as one, so no layer's end ever shows. */
.wc-comet{filter:blur(.45px) drop-shadow(0 0 2.5px hsl(var(--c) 100% 70% / .9))}
.wc-sg{fill:none;animation-duration:var(--d);animation-timing-function:linear;animation-fill-mode:forwards}
.wc-sg.t{stroke:hsl(var(--c) 100% 78%);stroke-width:1.9;stroke-linecap:butt;opacity:.15}
.wc-sg.halo{stroke:hsl(var(--c) 100% 66%);stroke-width:9;stroke-linecap:round;opacity:.28;filter:blur(3.5px)}
.wc-sg.head{stroke:#fff;stroke-width:2.4;stroke-linecap:round}
${COMET_KEYS}
/* the pin a signal lands on flashes in its colour */
.wc-pf{fill:hsl(var(--c) 95% 78%);animation:wcPf .7s ease-out forwards}
@keyframes wcPf{from{opacity:1}to{opacity:0}}
/* each hit flashes the chip outward; hits close together overlap, so a run of them reads as a run */
.wc-flash{position:absolute;inset:0;z-index:-1;border-radius:24%;pointer-events:none;box-shadow:0 0 30px hsl(var(--c) 95% 62% / .45);animation:wcFlash .6s ease-out forwards}
@keyframes wcFlash{from{opacity:1}to{opacity:0}}
.wc-rim.wc-pop{animation:wcPop .4s cubic-bezier(.2,.7,.3,1)}
@keyframes wcPop{0%{transform:scale(1)}30%{transform:scale(1.012);filter:brightness(1.15)}100%{transform:scale(1);filter:none}}
/* a card about to send: lit, with a ring going out from it */
/* the sound switch */
.wc-snd{position:absolute;right:20px;top:16px;z-index:3;display:inline-flex;align-items:center;gap:7px;height:28px;padding:0 11px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.03);font:400 11px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);cursor:pointer;transition:color .3s,border-color .3s}
.wc-snd svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.wc-snd:hover,.wc-snd.on{color:var(--ink-2);border-color:var(--line-2)}
.wc .s4-top{display:flex;justify-content:center;text-align:center;margin-bottom:64px}
.wc .s4-top .ks-h{font-size:clamp(32px,4.4vw,56px);line-height:1.08;letter-spacing:-.025em;margin:0 auto;text-wrap:balance}

.wc-stage{position:relative;isolation:isolate;border:1px solid var(--line);border-radius:28px;padding:48px 32px 0;overflow:hidden;background:#080706}
/* slow folding ribbons of amber light behind the board, darkened at the centre so the chip stays the brightest thing */
.wc-bg{position:absolute;inset:0;z-index:0;pointer-events:none;opacity:.72}
.wc-bg::after{content:"";position:absolute;inset:0;background:radial-gradient(38% 42% at 50% 46%,rgba(8,7,6,.55),transparent 70%),linear-gradient(180deg,rgba(8,7,6,.25),transparent 30%,transparent 75%,rgba(8,7,6,.5))}
.wc-map,.wc-foot{z-index:1}
.wc-foot{position:relative;background:rgba(8,7,6,.72);backdrop-filter:blur(12px)}
.wc-now{position:absolute;left:32px;top:28px;z-index:3;display:flex;flex-direction:column;gap:8px;max-width:230px}
.wc-now span{display:flex;align-items:center;gap:8px;font:400 11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.wc-now span i{width:6px;height:6px;border-radius:50%;background:hsl(var(--h) 90% 72%);box-shadow:0 0 8px hsl(var(--h) 90% 62%)}
.wc-now span b{font-weight:400;color:var(--ink-2)}
.wc-now p{font-size:14px;line-height:1.45;color:var(--ink-2);animation:wcIn .5s var(--ease)}
.wc-key{position:absolute;right:32px;top:28px;z-index:3;font:400 11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}

.wc-map{position:relative;width:100%;max-width:1040px;margin:0 auto;aspect-ratio:1000/660}
.wc-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.wc-svg path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.wc-tr{stroke:rgba(255,255,255,.12);stroke-width:1.2;transition:stroke 1.2s cubic-bezier(.22,.61,.36,1)}
.wc-tr.on{stroke:hsl(var(--c) 40% 82% / .3)}
.wc-dd{stroke:rgba(255,255,255,.08);stroke-width:1.2}
.wc-end{fill:rgba(255,255,255,.14)}
/* the lit segment running along a trace, toward the chip */
.wc-pl{stroke:hsl(var(--c) 90% 72%);stroke-width:2.6;stroke-dasharray:7 120;stroke-dashoffset:-100;animation:wcRun var(--d,2.8s) linear infinite;opacity:.75}
.wc-pl.on{stroke-width:3;opacity:1;stroke:hsl(var(--c) 95% 80%)}
.wc-pl.dim{stroke:rgba(255,214,180,.55);stroke-width:2.2;opacity:.6}
@keyframes wcRun{from{stroke-dashoffset:-100}to{stroke-dashoffset:8}}
.wc-pin{fill:rgba(255,255,255,.16);transition:fill .6s}
.wc-pin.on{fill:hsl(var(--c) 90% 78%)}

/* the chip */
.wc-core{position:absolute;left:50%;top:50%;z-index:2;width:18%;aspect-ratio:1;transform:translate(-50%,-50%);padding:5.5%;padding:0;border-radius:24%}
.wc-core::before{content:"";position:absolute;z-index:-1;left:50%;top:50%;width:260%;height:260%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,transparent 30%,hsl(var(--h) 90% 58% / .2) 42%,hsl(var(--h) 90% 55% / .05) 65%,transparent);pointer-events:none}
.wc-rim{position:absolute;inset:0;border-radius:24%;padding:6%;background:linear-gradient(160deg,hsl(var(--h) 40% 88% / .75),rgba(255,255,255,.12) 30%,rgba(255,255,255,.04) 60%,hsl(var(--h) 60% 70% / .4));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 0 34px hsl(var(--h) 90% 60% / .35),0 40px 70px -24px #000}
.wc-well{position:relative;display:grid;place-items:center;width:100%;height:100%;border-radius:20%;overflow:hidden;background:radial-gradient(110% 80% at 50% 0%,#2a2428 0%,#121014 45%,#0a0a0b 100%),#0a0a0b;box-shadow:inset 0 3px 12px rgba(0,0,0,.85),inset 0 0 0 1px rgba(255,255,255,.06)}
/* the watermark is too big for the small tile on phones only */
.wc-wm{white-space:nowrap}
@media (max-width:900px){.wc-wm{font-size:8px!important;letter-spacing:.08em!important;bottom:9%!important}}
@media (max-width:600px){.wc-wm{display:none}}
.wc-well > svg{grid-area:1/1;width:44%;height:44%;overflow:visible}
.wc-lg-a{stop-color:hsl(calc(var(--h) + 22) 100% 74%)}
.wc-lg-b{stop-color:hsl(var(--h) 95% 58%)}
.wc-well .c{filter:drop-shadow(0 2px 6px rgba(0,0,0,.6)) drop-shadow(0 0 10px hsl(var(--h) 90% 60% / .35))}
/* the simple engine (orange version): no pins, no dead-end traces; one clean tile whose edge meets the lines */
.wc-simple .wc-core{width:20.8%;border-radius:22%}
.wc-simple .wc-core::before{width:230%;height:230%;background:radial-gradient(closest-side,hsl(var(--h) 90% 58% / .16) 40%,hsl(var(--h) 90% 55% / .04) 70%,transparent)}
.wc-simple .wc-rim{padding:1px;border-radius:22%;background:linear-gradient(165deg,hsl(var(--h) 70% 80% / .55),rgba(255,255,255,.08) 40%,rgba(255,255,255,.04) 70%,hsl(var(--h) 80% 60% / .3));box-shadow:0 0 40px hsl(var(--h) 90% 55% / .18),0 30px 60px -28px #000}
.wc-simple .wc-well{border-radius:calc(22% - 1px);background:radial-gradient(120% 90% at 50% 0%,#1c1714 0%,#0e0c0b 60%,#0a0909 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}
.wc-simple .wc-well > svg{width:38%;height:38%}
.wc-hit .wc-rim{animation:wcHit .9s var(--ease)}
@keyframes wcHit{40%{filter:brightness(1.3)}}

/* the systems: a pill each, where its trace ends */
/* Each card is a small sibling of the chip: a brushed-silver bevel (light along the top edge, dim at the
   sides, a soft return at the bottom) around a dark glassy face, with a silver icon tile inside. */
/* a blink: the light snaps on in a tenth of a second and fades out softly (a new state takes its own timing) */
.wc-n{--t:.55s;--e:cubic-bezier(.33,0,.2,1);position:absolute;z-index:2;isolation:isolate;display:flex;align-items:center;gap:11px;width:max-content;white-space:nowrap;min-height:48px;padding:6px 18px 6px 6px;transform:translate(-50%,-50%);border:1px solid transparent;border-radius:16px;
  background:radial-gradient(130% 120% at 50% -10%,#1f1d21 0%,#121114 48%,#0b0b0c 100%) padding-box,
    linear-gradient(170deg,rgba(255,255,255,.42),rgba(255,255,255,.08) 34%,rgba(255,255,255,.03) 64%,rgba(255,255,255,.2)) border-box;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 18px 36px -18px #000,0 0 0 0 transparent;cursor:pointer;text-align:left;transition:box-shadow var(--t) var(--e)}
.wc-n.a-r{transform:translate(-100%,-50%)}
.wc-n.a-l{transform:translate(0,-50%)}
/* the lit state fades in over the resting card as one layer, so it rises and settles smoothly */
.wc-n::after{content:"";position:absolute;inset:-1px;z-index:-1;border-radius:16px;padding:1.5px;pointer-events:none;opacity:0;transition:opacity var(--t) var(--e);
  background:linear-gradient(170deg,hsl(var(--c) 90% 88%),hsl(var(--c) 90% 66% / .9) 30%,hsl(var(--c) 80% 55% / .45) 62%,hsl(var(--c) 90% 70% / .9));
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
.wc-n::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:15px;pointer-events:none;opacity:0;transition:opacity var(--t) var(--e);background:radial-gradient(90% 140% at 15% 50%,hsl(var(--c) 80% 58% / .38),hsl(var(--c) 70% 45% / .14) 60%,hsl(var(--c) 60% 40% / .06))}
.wc-g{position:relative;flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:11px;border:1px solid transparent;
  background:radial-gradient(110% 90% at 50% 0%,#252328 0%,#141316 55%,#0c0c0d 100%) padding-box,
    linear-gradient(165deg,rgba(255,255,255,.4),rgba(255,255,255,.06) 40%,rgba(255,255,255,.03) 62%,rgba(255,255,255,.18)) border-box;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 6px 14px -6px #000}
.wc-g::after{content:"";position:absolute;inset:0;border-radius:10px;pointer-events:none;opacity:0;transition:opacity var(--t) var(--e);background:radial-gradient(100% 90% at 50% 110%,hsl(var(--c) 85% 60% / .85),hsl(var(--c) 80% 45% / .25) 70%,transparent)}
.wc-i{position:relative;z-index:1;width:16px;height:16px;fill:none;stroke:rgba(236,236,240,.62);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:stroke var(--t) var(--e),filter var(--t) var(--e)}
.wc-nm{min-width:0;font:450 13px/1.25 var(--sans);letter-spacing:-.005em;color:rgba(222,222,228,.72);transition:color var(--t) var(--e)}
.wc-ds{display:none}
.wc-nm small{margin-left:6px;font:400 9px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;border:1px dashed var(--line-2);border-radius:999px;padding:2px 5px;vertical-align:1px}
.wc-n:hover .wc-nm{color:var(--ink)}
.wc-n.on{--t:.1s;--e:cubic-bezier(.2,.8,.3,1);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 18px 36px -18px #000,0 0 34px -4px hsl(var(--c) 85% 60% / .6)}
.wc-n.on::after,.wc-n.on::before,.wc-n.on .wc-g::after{opacity:1}
.wc-n.on .wc-i{stroke:#fff;filter:drop-shadow(0 0 5px hsl(var(--c) 95% 70%))}
.wc-n.on .wc-nm{color:hsl(var(--c) 60% 94%)}

.wc-foot{display:flex;align-items:center;justify-content:center;gap:24px;margin:24px -32px 0;padding:22px 32px;border-top:1px solid var(--line);text-align:center}
.wc-foot p{max-width:64ch;margin:0 auto;font-size:16px;line-height:1.55;color:rgba(241,238,233,.82)}
.wc-foot span{font:400 12px/1.5 var(--mono);color:var(--muted);white-space:nowrap}

@keyframes wcIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.wc:not(.vis) *{animation-play-state:paused}

.wc .te-tag{position:relative;display:inline-flex;align-items:center;gap:10px;margin-bottom:28px;padding:10px 4px 12px}
.wc .te-txt{display:inline-flex;gap:.7em;font:500 12px/1 var(--mono);letter-spacing:.2em;text-transform:uppercase;color:#f7f7f7;white-space:nowrap}
.wc .te-w{display:inline-flex}
.wc .te-l{display:inline-block;opacity:0;filter:blur(6px);transform:translateY(8px)}
.wc.go .te-l{animation:teIn .7s cubic-bezier(.2,.7,.2,1) calc(var(--i) * .035s + .15s) forwards}
.wc .te-g{--cw:calc(1ch + .2em);--W:calc(var(--cw) * 6);background:linear-gradient(90deg,#fd5a1e,#ffad2f 25%,#fff3dc 50%,#ffad2f 75%,#fd5a1e);background-size:calc(var(--W) * 2) 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:teFlow 3.2s linear infinite}
.wc .te-fire{position:relative;display:inline-flex;opacity:0;transform:scale(.4)}
.wc.go .te-fire{animation:teFire .6s cubic-bezier(.3,1.4,.5,1) forwards}
.wc .te-flame{width:12px;height:14px;color:#fd5a1e;filter:drop-shadow(0 0 6px rgba(253,90,30,.9));transform-origin:50% 100%;animation:teFlick .18s ease-in-out infinite alternate}
.wc .te-ember{position:absolute;left:50%;bottom:10px;width:2px;height:2px;border-radius:50%;background:#ffad2f;box-shadow:0 0 4px #fd5a1e;opacity:0;pointer-events:none;animation:teRise 1.8s ease-out infinite}
.wc .te-ember:nth-child(2){animation-delay:.6s;--x:-5px}
.wc .te-ember:nth-child(3){animation-delay:1.2s;--x:4px}
.wc .te-burn{position:absolute;left:0;right:0;bottom:0;height:1px;background:rgba(255,255,255,.08)}
.wc .te-burn::after{content:"";position:absolute;left:0;top:-.5px;height:2px;width:0;background:linear-gradient(90deg,transparent,#fd5a1e 30%,#ffad2f 90%,#fff3dc);box-shadow:0 0 8px #fd5a1e}
.wc.go .te-burn::after{animation:teBurn 1.2s cubic-bezier(.3,0,.2,1) .9s forwards}
.wc .te-h .ln{display:block;opacity:0;filter:blur(8px);transform:translateY(14px)}
.wc.go .te-h .ln{animation:teIn .9s cubic-bezier(.2,.7,.2,1) forwards}
.wc.go .te-h .ln:nth-child(1){animation-delay:.7s}
.wc.go .te-h .ln:nth-child(2){animation-delay:.85s}
.wc.go .te-l,.wc.go .te-fire,.wc.go .te-h .ln,.wc.go .te-burn::after{animation-play-state:running}
@keyframes teIn{to{opacity:1;filter:blur(0);transform:none}}
@keyframes teFire{to{opacity:1;transform:none}}
@keyframes teFlow{from{background-position:calc(var(--k) * var(--cw) * -1) 0}to{background-position:calc(var(--k) * var(--cw) * -1 - var(--W) * 2) 0}}
@keyframes teFlick{from{transform:scaleY(.9) skewX(-3deg)}to{transform:scaleY(1.08) skewX(3deg)}}
@keyframes teRise{0%{opacity:0;transform:translate(-50%,0)}15%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--x,1px)),-16px)}}
@keyframes teBurn{0%{width:0;opacity:1}75%{width:100%;opacity:1}100%{width:100%;opacity:.45}}
@media (prefers-reduced-motion:reduce){
  .wc .te-l,.wc .te-fire,.wc .te-h .ln{opacity:1;filter:none;transform:none;animation:none!important}
  .wc .te-burn::after{width:100%;opacity:.45;animation:none!important}
  .wc .te-g,.wc .te-flame,.wc .te-ember{animation:none}
}

@media (max-width:1024px){
  .wc .s4-top{margin-bottom:44px}
  .wc-now,.wc-key{position:static;max-width:none;margin-bottom:16px}
  .wc-n{gap:8px;padding-right:10px;min-height:38px}
  .wc-g{width:26px;height:26px}
  .wc-nm{font-size:11.5px}
}
@media (max-width:760px){
  .wc-stage{padding:28px 18px 0;border-radius:20px}
  .wc-map{aspect-ratio:auto;display:flex;flex-direction:column;align-items:center;gap:36px}
  .wc-svg{display:none}
  .wc-core{position:relative;left:auto;top:auto;width:150px;transform:none;margin-top:16px}
  .wc-nodes{display:grid;grid-template-columns:1fr;gap:10px;width:100%}
  .wc-n,.wc-n.a-r,.wc-n.a-l{position:relative;left:auto!important;top:auto!important;width:auto;transform:none}
  /* phones: one calm, still list in a single glass panel, a hairline between rows */
  .wc-nodes{gap:0;border:1px solid rgba(255,255,255,.1);border-radius:18px;overflow:hidden;background:rgba(10,9,8,.78);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
  .wc-n,.wc-n.on{align-items:flex-start;gap:14px;min-height:0;padding:16px 18px;white-space:normal;border:0;border-radius:0;background:none;box-shadow:none;cursor:default}
  .wc-n + .wc-n{border-top:1px solid rgba(255,255,255,.07)}
  .wc-n::before,.wc-n::after,.wc-g::after{display:none}
  .wc-g{width:38px;height:38px;border-radius:11px;border:1px solid rgba(255,154,92,.24);background:rgba(255,128,64,.09);box-shadow:none}
  .wc-i,.wc-n.on .wc-i{width:19px;height:19px;stroke:#ffb685;stroke-width:1.5;filter:none}
  .wc-nm,.wc-n.on .wc-nm,.wc-n:hover .wc-nm{display:flex;flex-direction:column;gap:4px;padding-top:1px;font:500 16px/1.3 var(--sans);letter-spacing:-.01em;color:#f4f0ea}
  .wc-n,.wc-n.on{align-items:center;padding:14px 18px}
  .wc-nm,.wc-n.on .wc-nm,.wc-n:hover .wc-nm{padding-top:0}
  .wc-foot{flex-direction:column;align-items:center;gap:10px;margin:32px -18px 0;padding:20px 18px}
}
@media (prefers-reduced-motion:reduce){.wc-pl{display:none}.wc-hit .wc-rim,.wc-now p{animation:none}}
`;

const I = (d: ReactNode) => <svg className="wc-i" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>;

type Sys = { name: string; ic: ReactNode; soon?: boolean; made: string };
const systems: Sys[] = [
  { name: "Design knowledge & skills", made: "Sets the type, the spacing and the words.", ic: <><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h11" /></> },
  { name: "Design DNA engine", made: "Takes a brand's look from a reference.", ic: <><path d="M7 3c0 6 10 6 10 9s-10 3-10 9" /><path d="M17 3c0 6-10 6-10 9s10 3 10 9" /><path d="M8.5 7h7M8.5 17h7" /></> },
  { name: "Component library", made: "Hundreds of parts, restyled to the brand.", ic: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></> },
  { name: "Creative tools", made: "Logos and artwork, made on the spot.", ic: <><path d="M4 20 14 10" /><path d="m15 3 1.4 3.1L19.5 7.5l-3.1 1.4L15 12l-1.4-3.1-3.1-1.4 3.1-1.4z" /></> },
  { name: "Component builder", made: "Builds the piece nobody has made yet.", ic: <><path d="m8 6-5 6 5 6" /><path d="m16 6 5 6-5 6" /><path d="m13.5 4-3 16" /></> },
  { name: "Animation engine", made: "Motion that feels considered, not busy.", ic: <path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 3.5-4 5-4" /> },
  { name: "Design critique engine", made: "Looks at the page and fixes what's off.", ic: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></> },
  { name: "Creative canvas", made: "Versions side by side, to compare.", ic: <><rect x="3" y="4" width="8" height="7" rx="1.5" /><rect x="13" y="4" width="8" height="16" rx="1.5" /><rect x="3" y="13" width="8" height="7" rx="1.5" /></> },
  { name: "Multi-agent system", made: "Several hands on one page, at once.", ic: <><circle cx="12" cy="6" r="2.6" /><circle cx="5.5" cy="17.5" r="2.6" /><circle cx="18.5" cy="17.5" r="2.6" /><path d="M10.6 8.2 7 15.2M13.4 8.2l3.6 7M8.1 17.5h7.8" /></> },
  { name: "Optimization engine", made: "Tunes the page as visitors use it.", ic: <><path d="M4 18a8 8 0 1 1 16 0" /><path d="m12 18 4-6" /></> },
  { name: "Publishing infrastructure", made: "A live address, in one click.", ic: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></> },
];
const N = systems.length;
const HUES = [330, 25, 205, 270, 160, 45, 300, 190, 225, 120, 285];

// The board, 1000×660. The chip is 180 square at the centre (sides at x 410/590, y 240/420), with
// five pins a side at -60…60 from the middle; traces start at the pins' outer ends (14 out).
const W = 1000, H = 660, CX = 500, CY = 330, HALF = 90, PIN = 14;
const OFF = [-60, -30, 0, 30, 60];
type Side = "T" | "R" | "B" | "L";
const pinEnd = (s: Side, o: number): [number, number] =>
  s === "T" ? [CX + o, CY - HALF - PIN] : s === "B" ? [CX + o, CY + HALF + PIN] : s === "L" ? [CX - HALF - PIN, CY + o] : [CX + HALF + PIN, CY + o];

// A right-angled route with each corner cut at 45°, as on a circuit board.
type P = [number, number];
function route(pts: P[], c = 18) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i - 1], [px, py] = pts[i], [bx, by] = pts[i + 1];
    const la = Math.hypot(px - ax, py - ay) || 1, lb = Math.hypot(bx - px, by - py) || 1;
    const k1 = Math.min(c, la / 2), k2 = Math.min(c, lb / 2);
    d += `L${px - ((px - ax) / la) * k1} ${py - ((py - ay) / la) * k1}L${px + ((bx - px) / lb) * k2} ${py + ((by - py) / lb) * k2}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  return d + `L${lx} ${ly}`;
}

// The eleven systems clockwise from the top: two above the chip, four down each side, one below, so the
// board mirrors itself left to right. a is how the pill hangs on (x, y): "c" centred on it, "r" its right
// edge on it (left column), "l" its left edge on it (right column). Each pill sizes to its name, one line.
// On each side, the trace going furthest turns nearest the chip, so no two traces cross.
type A = "c" | "l" | "r";
const SLOTS: { x: number; y: number; a: A; side: Side; o: number; via: P[] }[] = [
  { x: 360, y: 54, a: "c", side: "T", o: -30, via: [[470, 150], [360, 150]] },
  { x: 640, y: 54, a: "c", side: "T", o: 30, via: [[530, 150], [640, 150]] },
  { x: 702, y: 132, a: "l", side: "R", o: -60, via: [[650, 270], [650, 132]] },
  { x: 702, y: 262, a: "l", side: "R", o: -30, via: [[678, 300], [678, 262]] },
  { x: 702, y: 398, a: "l", side: "R", o: 30, via: [[678, 360], [678, 398]] },
  { x: 702, y: 528, a: "l", side: "R", o: 60, via: [[650, 390], [650, 528]] },
  { x: 500, y: 606, a: "c", side: "B", o: 0, via: [] },
  { x: 298, y: 528, a: "r", side: "L", o: 60, via: [[350, 390], [350, 528]] },
  { x: 298, y: 398, a: "r", side: "L", o: 30, via: [[322, 360], [322, 398]] },
  { x: 298, y: 262, a: "r", side: "L", o: -30, via: [[322, 300], [322, 262]] },
  { x: 298, y: 132, a: "r", side: "L", o: -60, via: [[350, 270], [350, 132]] },
];
const LINKS = SLOTS.map((s) => {
  const start = pinEnd(s.side, s.o);
  // the trace runs a little way under its pill, so it always meets it, whatever the name's length
  const end: P = s.a === "r" ? [s.x - 14, s.y] : s.a === "l" ? [s.x + 14, s.y] : [s.x, s.y];
  return route([start, ...s.via, end]);
});
// The same routes with each corner rounded into a soft curve instead of a 45° cut.
function curve(pts: P[], r = 44) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i - 1], [px, py] = pts[i], [bx, by] = pts[i + 1];
    const la = Math.hypot(px - ax, py - ay) || 1, lb = Math.hypot(bx - px, by - py) || 1;
    const k1 = Math.min(r, la / 2), k2 = Math.min(r, lb / 2);
    d += `L${px - ((px - ax) / la) * k1} ${py - ((py - ay) / la) * k1}Q${px} ${py} ${px + ((bx - px) / lb) * k2} ${py + ((by - py) / lb) * k2}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  return d + `L${lx} ${ly}`;
}
const LINKS_SMOOTH = SLOTS.map((s) => {
  const start = pinEnd(s.side, s.o);
  const end: P = s.a === "r" ? [s.x - 14, s.y] : s.a === "l" ? [s.x + 14, s.y] : [s.x, s.y];
  return curve([start, ...s.via, end]);
});
const USED = new Set(SLOTS.map((s) => `${s.side}${s.o}`));
// How long each signal takes to reach the chip: the same speed on every trace, so longer ones take longer.
const SPEED = 140; // board units a second: slow and steady
const DUR = SLOTS.map((s) => {
  const pts: P[] = [pinEnd(s.side, s.o), ...s.via, [s.x, s.y]];
  let len = 0;
  for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return Math.max(1.8, len / SPEED);
});
const CHARGE = 120; // ms a card glows before its signal leaves

// The pins no system takes: a short trace each, out, a 45° jog, a little further, then a pad.
const OUT: Record<Side, P> = { T: [0, -1], B: [0, 1], L: [-1, 0], R: [1, 0] };
const STUBS = (["T", "R", "B", "L"] as Side[]).flatMap((side, si) =>
  OFF.filter((o) => !USED.has(`${side}${o}`)).map((o, j) => {
    const [sx, sy] = pinEnd(side, o), [dx, dy] = OUT[side];
    const px = -dy, py = dx, flip = (si + j) % 2 ? 1 : -1;
    const a = 22 + ((si * 3 + j * 5) % 3) * 10, b = 18 + ((si + j) % 2) * 14;
    const p1: P = [sx + dx * a, sy + dy * a];
    const p2: P = [p1[0] + dx * 16 + px * 16 * flip, p1[1] + dy * 16 + py * 16 * flip];
    const p3: P = [p2[0] + dx * b, p2[1] + dy * b];
    return { d: `M${sx} ${sy}L${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}L${p3[0]} ${p3[1]}`, end: p3 };
  })
);
// The pins themselves, on all four sides of the chip.
const PINS = (["T", "R", "B", "L"] as Side[]).flatMap((side) =>
  OFF.map((o) => {
    const [ex, ey] = pinEnd(side, o);
    const v = side === "T" || side === "B";
    const x = v ? ex - 3.5 : side === "L" ? ex : ex - PIN;
    const y = v ? (side === "T" ? ey : ey - PIN) : ey - 3.5;
    return { key: `${side}${o}`, x, y, w: v ? 7 : PIN, h: v ? PIN : 7 };
  })
);
const PIN_OF = SLOTS.map((s) => `${s.side}${s.o}`);

// The OriginKit mark, drawn here (not as a picture) so its gradient follows the colour of the system
// feeding the engine: light at the top (the hue warmed a little), deep at the bottom (the hue itself).
const MARK = "M187.309 30.6269C187.35 30.6205 187.392 30.6194 187.433 30.6237L187.465 30.6271C187.655 30.6473 187.809 30.7919 187.841 30.9809C187.865 31.1247 187.816 31.2674 187.711 31.3676C185.092 33.8441 178.626 42.395 177.32 44.2959C169.414 55.8033 163.136 68.0433 159.562 81.5202C158.405 85.887 157.767 90.7782 157.141 95.5519C156.596 99.7138 159.475 103.678 163.641 104.194C210.338 109.98 255.291 83.4909 278.033 43.3006C280.083 39.6791 281.573 35.8707 283.922 32.2891C284.063 32.0728 284.295 31.9328 284.552 31.9033C284.721 31.8839 284.894 31.9103 285.037 32.0026C287.313 33.4739 290.629 40.4931 291.965 43.053C294.738 48.6046 298.453 54.4026 300.89 60.0857C314.997 92.9855 321.809 127.081 311.72 162.166C301.318 198.338 280.104 231.153 250.711 254.847C243.523 260.642 236.959 265.933 228.945 270.557C224.528 273.877 218.436 276.852 213.459 279.37C193.07 289.688 169.745 296.869 146.774 297.36C135.906 297.593 124.642 297.455 113.95 295.554C111.781 295.078 109.627 294.453 107.468 293.954C90.958 290.136 73.235 281.884 60.3516 270.831C43.4966 256.406 31.3493 237.263 25.4766 215.869C13.9287 173.177 32.4597 127.322 59.9279 94.6836C85.3111 64.5513 119.834 43.5252 158.254 34.7974C163.63 33.5657 169.068 32.6192 174.544 31.9621C178.807 31.4827 183.086 31.2945 187.309 30.6269ZM99.8371 230.35C101.005 231.284 107.626 235.65 108.839 236.15C118.802 241.501 132.525 243.615 143.336 240.396C156.064 236.667 166.744 227.949 172.948 216.225C177.49 207.77 176.403 196.131 174.418 187.149L173.997 186.68L173.351 186.66L119.576 218.439C112.55 222.667 106.751 225.04 100.008 230.217L99.8371 230.35ZM80.0254 233.866C81.8287 232.751 83.5954 230.832 84.9804 229.231L47.8168 196.119C42.925 209.005 49.139 231.392 63.1078 236.552C67.2972 238.14 71.9472 237.987 76.023 236.127C77.4472 235.463 78.7465 234.49 80.0254 233.866Z";
function Logo({ className, label }: { className: string; label?: string }) {
  const id = `wc-lg-${className}`;
  return (
    <svg className={className} viewBox="0 0 340 329" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <linearGradient id={id} x1="169" y1="30" x2="169" y2="297" gradientUnits="userSpaceOnUse">
          <stop offset="0" className="wc-lg-a" />
          <stop offset=".94" className="wc-lg-b" />
        </linearGradient>
      </defs>
      <path d={MARK} fill={`url(#${id})`} />
      {label && <path d="M35.95 199.945C35.17 158.051 60.654 67.27 168.826 39.301C152.398 55.507 79.896 121.899 35.95 199.945Z" fill="#fff" fillOpacity=".22" style={{ filter: "blur(8px)" }} />}
    </svg>
  );
}

type Signal = { id: number; k: number };
type Hit = { id: number; k: number };

// "The Creative Engine" tag: a flickering flame with rising embers, the letters rising out of a soft
// blur one after another, "Engine" lit by a warm flowing light, and an ember line that burns once.
const TAG_WORDS = ["The", "Creative", "Engine"];
function EngineTag() {
  let i = 0;
  return (
    <span className="te-tag">
      <span className="sr-only">The Creative Engine</span>
      <span className="te-fire" aria-hidden="true">
        <span className="te-ember" /><span className="te-ember" /><span className="te-ember" />
        <svg className="te-flame" viewBox="0 0 12 14"><path fill="currentColor" d="M6 0c.5 2.6 4.5 4.3 4.5 8.3A4.5 4.5 0 0 1 1.5 8.3C1.5 6.5 2.6 5.4 3.4 4.6c0 1.6.8 2.4 1.6 2.6C4.5 5 5.4 2.4 6 0Z" /></svg>
      </span>
      <span className="te-txt" aria-hidden="true">
        {TAG_WORDS.map((w) => (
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
  );
}

// mono: every card, line and signal lights in the OriginKit orange instead of its own colour
// smooth: the lines bend in soft curves instead of sharp 45° corners
export default function OurSystemWebC({ mono = false, smooth = false, bg, logoSrc }: { mono?: boolean; smooth?: boolean; bg?: ReactNode; logoSrc?: string } = {}) {
  const hues = mono ? HUES.map(() => 18) : HUES;
  const links = smooth ? LINKS_SMOOTH : LINKS;
  const [live, setLive] = useState(false);
  const [still, setStill] = useState(false);
  const [small, setSmall] = useState(false);
  // The tag and headline rise in once, the first time the section shows, and never replay.
  const [shown, setShown] = useState(false);
  useEffect(() => { if (live) setShown(true); }, [live]);
  // Systems receiving a signal right now (a count each, in case one sends twice close together).
  const [sending, setSending] = useState<Record<number, number>>({});
  const [signals, setSignals] = useState<Signal[]>([]);
  const [hits, setHits] = useState<Hit[]>([]);
  const ref = useRef<HTMLElement>(null);
  const seq = useRef(0);
  const timers = useRef<number[]>([]);
  const arriveRef = useRef<(id: number, k: number) => void>(() => {});

  const later = useCallback((fn: () => void, ms: number) => {
    const t = window.setTimeout(fn, ms);
    timers.current.push(t);
  }, []);

  // The engine sends to a system: its pin on the chip flashes and the signal leaves along the trace.
  const fire = useCallback((k: number) => {
    const id = ++seq.current;
    setHits((h) => [...h.slice(-10), { id, k }]);
    // on a phone the traces are hidden, so the signal lands after its time instead of being drawn
    if (!window.matchMedia("(max-width:760px)").matches) setSignals((a) => [...a, { id, k }]);
    // the head reaches the card after DUR; the tail drains in after it
    later(() => arriveRef.current(id, k), DUR[k] * 1000);
  }, [later]);

  // The comet's head reaches its card: the card blinks on, holds a beat, then fades.
  const arrive = useCallback((_id: number, k: number) => {
    setSending((s) => ({ ...s, [k]: (s[k] || 0) + 1 }));
    later(() => setSending((s) => {
      const n = { ...s };
      n[k] = (n[k] || 1) - 1;
      if (n[k] <= 0) delete n[k];
      return n;
    }), 280);
  }, [later]);
  const done = useCallback((id: number) => setSignals((a) => a.filter((x) => x.id !== id)), []);
  arriveRef.current = arrive;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // on screen and allowed by the page's motion gate (a hidden tab, a slow device)
    let inView = false, active = true;
    const sync = () => setLive(inView && active);
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: 0.05 });
    io.observe(el);
    const unwatch = (window as any).originkitMotion?.watch(el, ({ active: a }: { active: boolean }) => { active = a; sync(); });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStill(true);
    // on phones the list stays still: no cards lighting up in turn
    const phone = window.matchMedia("(max-width:760px)");
    const onPhone = () => setSmall(phone.matches);
    onPhone();
    phone.addEventListener("change", onPhone);
    const ts = timers.current;
    return () => {
      phone.removeEventListener("change", onPhone);
      io.disconnect();
      unwatch?.();
      ts.forEach(clearTimeout);
    };
  }, []);

  // The traffic: single signals at uneven gaps, and now and then a burst of two to four from different
  // systems, timed so they land on the chip one right after another.
  useEffect(() => {
    if (!live || still || small) return;
    let stop = false;
    let t = 0;
    const pick = (not: Set<number>) => {
      let k = Math.floor(Math.random() * N);
      while (not.has(k)) k = Math.floor(Math.random() * N);
      return k;
    };
    // A steady stream: a signal leaves every fraction of a second, often two at once from
    // different systems, so several are always on their way to the chip.
    const tick = () => {
      if (stop) return;
      const used = new Set<number>();
      const n = Math.random() < 0.25 ? 2 : 1;
      for (let i = 0; i < n; i++) {
        const k = pick(used);
        used.add(k);
        later(() => !stop && fire(k), i * (150 + Math.random() * 200));
      }
      t = window.setTimeout(tick, 420 + Math.random() * 380);
    };
    // start with a few already in flight
    [0, 1, 2, 3].forEach((i) => later(() => !stop && fire(pick(new Set())), i * 300));
    t = window.setTimeout(tick, 400);
    return () => { stop = true; clearTimeout(t); };
    // sending is read only to avoid a busy card; the loop needn't restart when it changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, still, small, fire, later]);

  const inFlight = new Set(signals.map((s) => s.k));
  return (
    <section ref={ref} className={`ks wc${mono ? " wc-simple" : ""}${live ? " vis" : ""}${shown ? " go" : ""}`} style={{ "--h": 25 } as CSSProperties}>
      <style>{css}</style>
      <div className="wrap wide">
        <div className="s4-top">
          <div>
            <EngineTag />
            <h2 className="ks-h te-h">
              <span className="ln">We build the system.</span>
              <em className="ln">You push the boundaries.</em>
            </h2>
          </div>
        </div>

        <div className="wc-stage">
          <div className="wc-bg" aria-hidden="true" style={bg ? { opacity: 0.85 } : undefined}>
            {bg ?? (live && !still && (
              <RibbonGlow
                background="#080706"
                color1="#FF9A4D"
                color2="#B8401A"
                speed={22}
                size={130}
                angle={-160}
                hover={0}
                style={{ minWidth: 0, minHeight: 0 }}
              />
            ))}
          </div>
          <div className="wc-map">
            <svg className="wc-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
              {!mono && STUBS.map((s) => <path key={s.d} className="wc-dd" d={s.d} />)}
              {!mono && STUBS.map((s) => <circle key={`e${s.d}`} className="wc-end" cx={s.end[0]} cy={s.end[1]} r="2.5" />)}
              {links.map((d, k) => (
                <path key={d} className={`wc-tr${inFlight.has(k) ? " on" : ""}`} d={d} style={{ "--c": hues[k] } as CSSProperties} />
              ))}
              {signals.map((s) => (
                <g key={s.id} className="wc-comet" style={{ "--c": hues[s.k], "--d": `${DUR[s.k] * 1.3}s` } as CSSProperties}>
                  {COMET.map((l, i) => (
                    <path
                      key={i}
                      className={`wc-sg ${l.cls}`}
                      d={links[s.k]}
                      pathLength={100}
                      style={{ strokeDasharray: `${l.len} 400`, strokeDashoffset: l.len, animationName: `wcK${i}` }}
                      onAnimationEnd={i === COMET.length - 1 ? (e) => e.animationName.startsWith("wcK") && done(s.id) : undefined}
                    />
                  ))}
                </g>
              ))}
              {!mono && PINS.map((p) => (
                <rect key={p.key} className="wc-pin" x={p.x} y={p.y} width={p.w} height={p.h} rx="2" />
              ))}
              {!mono && hits.map((h) => {
                const p = PINS.find((q) => q.key === PIN_OF[h.k])!;
                return <rect key={h.id} className="wc-pf" x={p.x} y={p.y} width={p.w} height={p.h} rx="2" style={{ "--c": hues[h.k] } as CSSProperties} />;
              })}
            </svg>

            <div className="wc-core">
              <div className="wc-rim">
                <div className="wc-well">
                  {logoSrc ? (
                    <img className="c" src={logoSrc} alt="OriginKit engine" width="26" height="25" style={{ gridArea: "1/1", width: "44%", height: "auto" }} />
                  ) : (
                    <Logo className="c" label="OriginKit engine" />
                  )}
                  <span className="wc-wm" aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: "16%", textAlign: "center", font: "500 11px/1 var(--mono)", letterSpacing: ".14em", textTransform: "uppercase", color: "rgba(255,255,255,.22)", pointerEvents: "none" }}>
                    OriginKit Systems
                  </span>
                </div>
              </div>
            </div>

            <div className="wc-nodes">
              {systems.map((s, k) => (
                <button
                  key={s.name}
                  type="button"
                  className={`wc-n a-${SLOTS[k].a}${sending[k] ? " on" : ""}`}
                  style={{ left: `${(SLOTS[k].x / W) * 100}%`, top: `${(SLOTS[k].y / H) * 100}%`, "--c": hues[k] } as CSSProperties}
                  onClick={() => !still && !small && fire(k)}
                  title="Send a signal"
                >
                  <span className="wc-g">{I(s.ic)}</span>
                  <span className="wc-nm">{s.name}<span className="wc-ds">{s.made}</span></span>
                </button>
              ))}
            </div>
          </div>

          <div className="wc-foot">
            <p>We keep evolving the system behind your AI, giving you more freedom to explore, experiment and create.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
