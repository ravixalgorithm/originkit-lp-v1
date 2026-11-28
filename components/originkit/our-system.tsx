"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
// Our System: the three ideas on one stage, left to right on wide screens (top to bottom on
// narrower ones). Your AI (Claude or ChatGPT), with a
// few lines saying what changes inside OriginKit (same AI, different system); the eleven
// systems light one after another into the engine (the OriginKit engine), and each lit system
// outlines the part of the finished Relay site it made (behind the creation). Hovering a
// system holds it.

const css = `
.ks.alt.sy{background:var(--bg)}
.s4-top{display:grid;grid-template-columns:1.6fr 1fr;gap:64px;align-items:end;margin-bottom:88px}
.s4-top .ks-lede{justify-self:end}
.s4-top .ks-h{font-size:clamp(28px,3.4vw,44px)}

.os-i{flex-shrink:0;width:20px;height:20px;fill:none;stroke:var(--ink);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}

.os-stage{display:flex;flex-direction:column;align-items:center;padding:56px 32px 0;border:1px solid var(--line)}
.os-row{display:flex;flex-direction:column;align-items:center;width:100%;max-width:960px}
.os-k{display:flex;align-items:center;gap:10px;margin-bottom:22px;font:400 11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.os-k b{font-weight:400;color:var(--ink-2)}

/* the lines between the rows, with dots running down them */
.os-link{display:block;width:100%;max-width:960px;height:auto;overflow:visible}
.os-link path{fill:none;stroke:var(--line-2);stroke-width:1;stroke-dasharray:4 6}
.os-link circle{fill:#fff;filter:drop-shadow(0 0 4px #fff) drop-shadow(0 0 10px rgba(249,168,212,.8))}
.os-link.m{display:none}

/* 01 your AI */
.os-ais{display:flex;flex-direction:column;align-items:center;gap:18px}
.os-pile{display:flex;flex-direction:column;width:140px}
.os-ai{position:relative;width:100%}
.os-ai:first-child{z-index:1}
.os-swap{animation:osSwap .45s var(--ease)}
@keyframes osSwap{from{opacity:0;transform:translateY(-8px) scale(.96)}to{opacity:1;transform:none}}
.os-labs{display:flex;flex-direction:column;align-items:center;gap:6px}
/* an exploded stack: the chip at work solid and lifted, the other a line drawing, dashed guides between */
.os-ai + .os-ai{margin-top:-25%}
.os-ai{transition:transform .6s cubic-bezier(.65,0,.35,1)}
.os-ai.on{transform:translateY(-5px)}
.chip .solid,.chip .wire{transition:opacity .6s ease}
.os-ai .solid{opacity:0}
.os-ai.on .solid{opacity:1}
.os-ai.on .wire{opacity:0}
.chip .wire rect,.chip .wire path{fill:none;stroke:rgba(255,255,255,.22);stroke-width:1;vector-effect:non-scaling-stroke}
.chip .wire .wt{fill:rgba(255,255,255,.015);stroke:rgba(255,255,255,.34)}
.chip .wm{opacity:.45;filter:grayscale(1) brightness(1.6)}
.chip .cg path{fill:none;stroke:rgba(255,255,255,.2);stroke-dasharray:3 4;vector-effect:non-scaling-stroke}
.chip .cv path{stroke:rgba(0,0,0,.4);stroke-width:2.2;stroke-linecap:round}
.os-ai.x-cl .solid{filter:drop-shadow(0 14px 18px rgba(217,119,87,.35))}
.os-ai.x-gpt .solid{filter:drop-shadow(0 14px 18px rgba(63,191,148,.3))}
.os-ai.x-cl .cm{filter:drop-shadow(0 0 3px rgba(240,160,120,.9))}
.os-ai.x-gpt .cm{filter:drop-shadow(0 0 3px rgba(255,255,255,.8))}
.os-lab{display:flex;align-items:center;gap:8px;padding:7px 12px;border:1px solid var(--line);border-radius:999px;background:#0a0a0b;font:500 13px/1 var(--sans);color:var(--ink)}
.os-lab small{font:400 10.5px/1 var(--mono);letter-spacing:.04em;color:var(--muted)}

/* 02 the systems */
/* one box; the systems slide up through it in turn: the next waits below, the last leaves above */
/* a row of small glass tiles, like the engine's, sliding sideways round a loop; the centre one
   lifts and lights. Tiles at the far ends are see-through, so the one wrapping round goes unseen. */
.os-sys{--step:86px;position:relative;display:flex;flex-direction:column;align-items:center;width:100%}
.os-rail{position:relative;width:100%;height:110px}
.os-g{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;padding:5px;border:0;border-radius:19px;cursor:pointer;background:linear-gradient(165deg,rgba(255,255,255,.26),rgba(255,255,255,.04) 40%,rgba(255,255,255,.02) 62%,rgba(255,255,255,.12));box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 -1px 0 rgba(255,255,255,.08),0 16px 30px -14px #000;transition:transform .5s cubic-bezier(.65,0,.35,1),opacity .5s cubic-bezier(.65,0,.35,1)}
.os-gw{display:grid;place-items:center;width:100%;height:100%;border-radius:14px;background:radial-gradient(110% 80% at 50% 0%,#1c1a1f 0%,#0e0e10 60%,#0a0a0b 100%);box-shadow:inset 0 2px 6px rgba(0,0,0,.85),inset 0 0 0 1px rgba(255,255,255,.05)}
.os-g .os-i{width:22px;height:22px;stroke:var(--muted);transition:stroke .6s,filter .6s}
.os-g:hover .os-i{stroke:var(--ink-2)}
.os-rail .os-g{transform:translateX(calc(var(--k) * var(--step)))}
.os-rail .os-g.on{transform:translateY(-10px) scale(1.2)}
.os-g[data-d="5"]{opacity:0;pointer-events:none}
.os-g[data-d="4"]{opacity:.25}
.os-g[data-d="3"]{opacity:.5}
.os-g[data-d="2"]{opacity:.75}
.os-g.on{z-index:1;background:linear-gradient(165deg,rgba(255,255,255,.5),rgba(255,255,255,.08) 40%,rgba(255,255,255,.04) 62%,rgba(255,255,255,.22))}
.os-g.on::before{content:"";position:absolute;left:24%;right:24%;bottom:-1px;height:2px;border-radius:50%;background:#fff;filter:blur(1.5px)}
.os-g.on .os-gw{background:radial-gradient(110% 90% at 50% 100%,#2b2129 0%,#121014 50%,#0a0a0b 100%)}
.os-g.on .os-i{stroke:#fff;filter:drop-shadow(0 0 4px rgba(255,236,220,.8)) drop-shadow(0 0 10px rgba(249,168,212,.6))}
.os-nm{display:flex;flex-direction:column;align-items:center;min-height:28px;margin-top:6px;text-align:center;animation:osIn .6s var(--ease)}
.os-nm h3{display:flex;align-items:center;gap:10px;font:500 19px/1.25 var(--sans);letter-spacing:-.015em;color:var(--ink)}
.os-nm p{margin-top:6px;font-size:14px;line-height:1.45;color:var(--muted)}
.os-nm small{font:400 10px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border:1px dashed var(--line-2);border-radius:999px;padding:4px 7px}
/* the systems as an index: a thin rail, a soft highlight and a lit marker sliding to the one at work */
.os-list{--row:42px;position:relative;display:flex;flex-direction:column;padding-left:12px}
.os-list::before{content:"";position:absolute;left:0;top:4px;bottom:4px;width:1px;background:var(--line)}
.os-ind{position:absolute;left:12px;right:0;top:0;height:var(--row);transform:translateY(calc(var(--i) * var(--row)));transition:transform .5s cubic-bezier(.65,0,.35,1),opacity .4s;pointer-events:none}
.os-ind::before{content:"";position:absolute;left:-13px;top:12px;bottom:12px;width:3px;border-radius:2px;background:#fff;box-shadow:0 0 6px #fff,0 0 14px rgba(249,168,212,.9)}
.os-raw .os-ind{opacity:0}
.os-it{position:relative;display:flex;align-items:center;justify-content:center;width:40px;gap:12px;height:var(--row);padding:0;border:0;background:none;cursor:pointer;text-align:left;font:450 14px/1 var(--sans);color:var(--muted);white-space:nowrap;transition:color .4s}
.os-it:hover{color:var(--ink-2)}
.os-it.on{color:var(--ink)}
.os-it.soon{color:color-mix(in srgb,var(--muted) 70%,transparent)}
.os-n{width:16px;font:400 10px/1 var(--mono);letter-spacing:.04em;color:var(--muted);opacity:.6;font-variant-numeric:tabular-nums}
.os-it .os-g{position:relative;left:auto;top:auto;flex:none;width:34px;height:34px;margin:0;padding:3px;border-radius:11px;cursor:inherit;opacity:.75;transition:opacity .4s,transform .5s cubic-bezier(.65,0,.35,1)}
.os-it .os-g.on{opacity:1;transform:scale(1.1)}
.os-it:hover .os-g{opacity:1}
.os-it .os-gw{border-radius:8px}
.os-it .os-i{width:15px;height:15px;stroke:var(--muted);transition:stroke .4s,filter .4s}
.os-it.on .os-n{opacity:1;color:var(--ink-2)}
.os-it.on .os-i{stroke:#fff;filter:drop-shadow(0 0 4px rgba(255,236,220,.8)) drop-shadow(0 0 10px rgba(249,168,212,.6))}
.os-t{display:flex;align-items:center;gap:8px}
.os-t small{font:400 9.5px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);opacity:.8}
/* one system at a time: a glass tile, its icon and name swapping in */
.os-one{display:flex;flex-direction:column;align-items:center;gap:16px;width:100%}
.os-one .os-g{position:relative;left:auto;top:auto;width:72px;height:72px;margin:0;padding:6px;border-radius:22px;cursor:default}
.os-one .os-gw{border-radius:16px;animation:osPop .35s var(--ease)}
.os-one .os-i{width:26px;height:26px}
.os-onm{display:flex;flex-direction:column;align-items:center;gap:6px;min-height:40px;text-align:center;font:500 14px/1.3 var(--sans);color:var(--ink);animation:osIn .35s var(--ease)}
.os-onm small{font:400 9.5px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
@keyframes osPop{from{opacity:.2;transform:scale(.85)}to{opacity:1;transform:none}}
@keyframes osIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.os-bf{display:flex;align-items:center;gap:8px;margin-top:14px;font:400 11.5px/1 var(--mono);color:var(--muted)}
.os-bf .os-i{width:14px;height:14px;stroke:var(--muted);animation:osSpin 6s linear infinite}
.os-bf b{font-weight:400;color:var(--ink-2);font-variant-numeric:tabular-nums}

/* 03 the engine */
/* the engine: a glass tile the systems' light falls into, traces curving out from its sides */
.os-eng{position:relative;display:flex;flex-direction:column;align-items:center;width:100%}
.os-eng .os-k{margin:14px 0 10px}
.os-eng p{font-size:14px;color:var(--muted)}
/* the beam, from the systems box down onto the tile: a soft cone, a bright core, a falling spark */
.os-beam{position:relative;z-index:0;width:220px;height:150px;margin-top:-20px;margin-bottom:-34px;pointer-events:none}
.os-beam::after{content:"";position:absolute;left:50%;top:0;bottom:34px;border-left:1px dashed var(--line-2)}
.os-beam i{position:absolute;left:50%;top:0;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:#fff;animation:osDrop 1.1s cubic-bezier(.5,0,.9,.6) infinite}
.os-flare{animation:osFlare .9s var(--ease)}
@keyframes osDrop{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(96px);opacity:0}}
@keyframes osFlare{0%{filter:brightness(1)}30%{filter:brightness(1.7)}100%{filter:brightness(1)}}

.os-cw{position:relative;display:grid;place-items:center;width:min(100%,760px);padding:24px 0}
.os-tr{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.os-tr path{fill:none;stroke-linecap:round}
.os-tr .b{stroke:rgba(255,255,255,.1);stroke-width:1.5;transition:stroke .4s}
.os-tr .b.on{stroke:rgba(255,255,255,.28)}
.os-tr .l{stroke:#fff;stroke-width:1.5;stroke-dasharray:30 400;stroke-dashoffset:30;animation:osTrace .55s cubic-bezier(.45,0,.3,1) forwards}
/* a branch's end: its system's small glass tile, like the systems row's */
.os-g.os-nd{width:40px;height:40px;margin:-20px 0 0 -20px;padding:3px;border-radius:12px;cursor:default;opacity:.6}
.os-nd .os-gw{border-radius:9px}
.os-g.os-nd .os-i{width:16px;height:16px}
.os-g.os-nd.on{opacity:1;transform:scale(1.15);transition-delay:.3s}
@keyframes osTrace{to{stroke-dashoffset:-200}}

/* the tile: a glossy rim, a dark well, and the mark lit in four layers (soft halo, wide blur, near blur, crisp) */
.os-core{position:relative;z-index:1;width:196px;height:196px;padding:13px;border-radius:54px;background:linear-gradient(165deg,rgba(255,255,255,.34),rgba(255,255,255,.05) 38%,rgba(255,255,255,.02) 62%,rgba(255,255,255,.16));box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(255,255,255,.12),0 40px 70px -24px #000}
.os-well{position:relative;display:grid;place-items:center;width:100%;height:100%;border-radius:42px;overflow:hidden;background:radial-gradient(110% 80% at 50% 0%,#2b2129 0%,#121014 45%,#0a0a0b 100%);box-shadow:inset 0 3px 10px rgba(0,0,0,.85),inset 0 0 0 1px rgba(255,255,255,.06)}
.os-well > *{grid-area:1/1}
.os-well img{width:76px;height:76px}
.os-well .w{filter:blur(16px);opacity:.75;mix-blend-mode:plus-lighter}
.os-well .n{filter:blur(4px) brightness(1.6);opacity:.55;mix-blend-mode:plus-lighter}
.os-well .c{filter:drop-shadow(0 0 6px rgba(255,214,170,.7)) drop-shadow(0 0 22px rgba(249,168,212,.45))}
.os-hit .os-well{animation:osHit .9s var(--ease)}
@keyframes osBreath{50%{opacity:.6;transform:scale(.9)}}

/* 04 the site */
/* the site, drawn: thin lines, the part just made in pink */
.os-ill{display:block;width:100%;max-width:440px;height:auto;overflow:visible}
.os-ill .fr,.os-ill .p{fill:none;stroke:rgba(255,255,255,.2);stroke-width:1.2;stroke-linecap:round;vector-effect:non-scaling-stroke}
.os-ill .dt{fill:rgba(255,255,255,.18)}
.os-ill .p{transition:stroke .4s,fill .4s,filter .4s}
.os-ill .p.on{stroke:#f9a8d4;fill:rgba(249,168,212,.12);filter:drop-shadow(0 0 6px rgba(249,168,212,.65))}
.os-ill .p.on path{fill:none}
.os-raw .os-ill .p{stroke:rgba(255,255,255,.12)}
.os-said{display:flex;flex-direction:column;align-items:center;gap:6px;margin-top:20px;text-align:center;animation:osIn .5s var(--ease)}
.os-said h3{font:500 18px/1.25 var(--sans);letter-spacing:-.015em;color:var(--ink)}
.os-said p{font-size:14px;line-height:1.45;color:var(--muted)}
.os-said a{margin-top:4px;font:400 11.5px/1 var(--mono);color:var(--ink-2);text-decoration:none}
.os-said a:hover{color:var(--ink)}
.os-win{width:100%;border:1px solid var(--line-2);border-radius:var(--r-card,14px);overflow:hidden;background:#0a0a0b}
.os-bar{display:flex;align-items:center;gap:6px;height:38px;padding:0 14px;border-bottom:1px solid var(--line)}
.os-bar > i{width:9px;height:9px;border-radius:50%;background:var(--line-2)}
.os-url{display:flex;align-items:center;gap:8px;margin:0 auto;padding:5px 12px;border-radius:999px;background:#151517;font:400 11.5px/1 var(--mono);color:var(--ink-2)}
.os-url b{width:7px;height:7px;border-radius:50%;background:#58c26c;box-shadow:0 0 8px #58c26c}
/* Relay, drawn as in the showcase: dark, a blue glow, its inbox answering on its own */
.os-view{position:relative;aspect-ratio:16/10;overflow:hidden;container-type:inline-size;background:#0a0a0b;color:#fff;font-family:var(--sans)}
@keyframes rlG{50%{opacity:.65}}
.rl-nv{position:relative;display:flex;align-items:center;gap:2.6cqw;padding:2.4cqw 3.4cqw;font-size:1.3cqw;color:#c9cde0}
.rl-lg{display:flex;align-items:center;gap:.8cqw;margin-right:auto;font-weight:600;font-size:1.7cqw;color:#fff}
.rl-lg i{width:2cqw;height:2cqw;border-radius:.6cqw;background:linear-gradient(135deg,#6b8fff,#3563ff)}
.rl-bt{background:#3563ff;color:#fff;border-radius:.8cqw;padding:.8cqw 1.4cqw;font-weight:500}
.rl-hc{position:relative;margin-top:5cqw;text-align:center}
.rl-pill{display:inline-flex;align-items:center;gap:.8cqw;padding:.6cqw 1.2cqw;border:1px solid rgba(160,180,255,.3);border-radius:999px;background:rgba(53,99,255,.12);font-size:1.15cqw;color:#c9d2ff}
.rl-pill b{font-weight:600;color:#fff}
.rl-hc h4{margin-top:2cqw;font:600 5.6cqw/1.02 var(--sans);letter-spacing:-.05em}
.rl-hc p{max-width:44ch;margin:1.6cqw auto 2.2cqw;font-size:1.4cqw;color:#a4abc4}
.rl-ctas{display:flex;justify-content:center;gap:1.2cqw;font-size:1.3cqw}
.rl-ctas .rl-bt{padding:1cqw 1.8cqw}
.rl-ctas span + span{padding:1cqw 1.8cqw;border:1px solid rgba(255,255,255,.2);border-radius:.8cqw;color:#dfe3f3}
.rl-app{position:absolute;left:12%;right:12%;bottom:0;height:30%;display:grid;grid-template-columns:30% 1fr;border:1px solid rgba(160,180,255,.35);border-bottom:0;border-radius:1.4cqw 1.4cqw 0 0;background:rgba(14,16,26,.85);overflow:hidden}
.rl-list{padding:1.4cqw;border-right:1px solid rgba(160,180,255,.15);display:flex;flex-direction:column;gap:1cqw}
.rl-list div{display:flex;align-items:center;gap:.8cqw;font-size:1cqw;color:#a4abc4}
.rl-list div i{width:2cqw;height:2cqw;border-radius:50%;background:#2a3350}
.rl-list div:first-child{color:#fff}
.rl-list div:first-child i{background:linear-gradient(135deg,#6b8fff,#3563ff)}
.rl-chat{display:flex;flex-direction:column;gap:1cqw;padding:1.4cqw 2cqw;font-size:1.1cqw}
.rl-m{max-width:62%;padding:.9cqw 1.3cqw;border-radius:1cqw;opacity:0;transform:translateY(1cqw);animation:rlM 8s var(--ease) infinite}
.rl-m.u{align-self:flex-start;background:#1f2538;color:#dfe3f3}
.rl-m.a{align-self:flex-end;background:#3563ff;color:#fff}
.rl-m:nth-child(2){animation-delay:1.2s}
.rl-m:nth-child(3){animation-delay:2.4s}
@keyframes rlM{0%{opacity:0;transform:translateY(1cqw)}6%,80%{opacity:1;transform:none}90%,100%{opacity:0;transform:none}}
.rl-chat{position:relative}
.rl-m.ok{align-self:flex-end;max-width:none;padding:.5cqw 1cqw;border-radius:999px;background:rgba(88,194,108,.15);color:#8ee39f;font-size:.95cqw}
.rl-typ{position:absolute;right:2cqw;top:5.2cqw;display:flex;gap:.4cqw;padding:.9cqw 1.2cqw;border-radius:1cqw;background:rgba(53,99,255,.25);opacity:0;animation:rlT 8s steps(1) .3s infinite both}
.rl-typ i{width:.6cqw;height:.6cqw;border-radius:50%;background:#c9d2ff;animation:rlD 1s ease-in-out infinite}
.rl-typ i:nth-child(2){animation-delay:.15s}
.rl-typ i:nth-child(3){animation-delay:.3s}
@keyframes rlT{0%,10%{opacity:1}11%,100%{opacity:0}}
@keyframes rlD{50%{transform:translateY(-.4cqw);opacity:.5}}
.sy:not(.vis) .os-view *{animation-play-state:paused}
.os-cap{display:flex;justify-content:space-between;gap:16px;width:100%;margin-top:16px;font-size:14px;color:var(--muted)}
.os-cap a{color:var(--ink);text-decoration:none}
.os-cap a span{color:var(--muted)}
.os-cap em{font:normal 400 12px/1.6 var(--mono);color:var(--ink-2)}

/* same AI, different system: one switch under the two AIs, its thumb sliding between sides */
.os-say{display:flex;flex-direction:column;align-items:center;margin-bottom:48px}
.os-say .os-k{margin-bottom:14px}
.os-sw{position:relative;display:grid;grid-template-columns:1fr 1fr;padding:4px;border:1px solid var(--line-2);border-radius:999px;background:#0a0a0b}
.os-sw::before{content:"";position:absolute;top:4px;bottom:4px;left:4px;width:calc(50% - 4px);border-radius:999px;background:linear-gradient(165deg,rgba(255,255,255,.22),rgba(255,255,255,.06));box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 6px 16px -6px #000;transform:translateX(100%);transition:transform .5s cubic-bezier(.65,0,.35,1)}
.os-raw .os-sw::before{transform:none}
.os-sw button{position:relative;z-index:1;padding:10px 20px;border:0;background:none;font:500 14px/1 var(--sans);color:var(--muted);cursor:pointer;white-space:nowrap;transition:color .4s}
.os-sw button.on{color:var(--ink)}
.os-stage{position:relative;background:var(--bg)}
.os-say.os-box{flex-direction:row;justify-content:space-between;gap:24px;margin:0;padding:18px 32px;border:1px solid var(--line);border-bottom:0}
.os-box .os-k{margin:0}
@media (max-width:760px){
  .os-say.os-box{flex-direction:column;align-items:stretch;gap:14px;margin:0;padding:18px}
  .os-box .os-k{justify-content:center}
}

/* alone: the systems and the engine sit out, and a generic page comes out */
.os-sys,.os-eng,.os-link,.os-beam,.os-tr .l{transition:opacity .6s,filter .6s}
.os-raw .r2 .os-v,.os-raw .r3 .os-v{opacity:.25;filter:grayscale(1)}
/* their captions go entirely: with your AI alone there are no systems or engine to name */
.os-raw .r2 .os-c,.os-raw .r3 .os-c{opacity:0;visibility:hidden;transition:opacity .6s,visibility 0s .6s}
.r2 .os-v,.r3 .os-v,.r2 .os-c,.r3 .os-c{transition:opacity .6s,filter .6s}
.os-raw .os-beam,.os-raw .os-tr .l{opacity:0}
.os-raw .os-link{opacity:.3}
.os-direct{display:none}
.os-raw .os-g{pointer-events:none}
.os-raw .os-url b,.os-raw .os-made i{background:var(--muted);box-shadow:none}
.os-off{position:relative;display:flex;justify-content:center;width:100%}
.gp{position:absolute;inset:0;padding:2.4cqw 3.4cqw;background:#fff;color:#222;font-family:Arial,Helvetica,sans-serif;text-align:center;opacity:0;transition:opacity .6s}
.os-raw .gp{opacity:1}
.gp-nv{display:flex;justify-content:space-between;font-size:1.3cqw;color:#555}
.gp-nv b{color:#4f46e5;font-size:1.6cqw}
.gp h4{margin-top:7cqw;font-size:4.4cqw;font-weight:700}
.gp p{max-width:44ch;margin:1.4cqw auto 0;font-size:1.45cqw;line-height:1.5;color:#777}
.gp-bt{display:inline-block;margin-top:2.4cqw;padding:1.1cqw 2.6cqw;border-radius:999px;background:linear-gradient(90deg,#6366f1,#a855f7);color:#fff;font-size:1.3cqw;font-weight:700}
.gp-cd{display:grid;grid-template-columns:repeat(3,1fr);gap:1.6cqw;max-width:72%;margin:5cqw auto 0}
.gp-cd div{padding:1.8cqw 1cqw;border-radius:1cqw;box-shadow:0 .3cqw 1.4cqw rgba(0,0,0,.08);font-size:1.2cqw}
.gp-cd i{display:block;width:3.6cqw;height:3.6cqw;margin:0 auto 1cqw;border-radius:50%;background:#e0e7ff}

/* behind the creation: the lit system outlines what it made */
.tg{outline:1.5px dashed transparent;outline-offset:.6cqw;border-radius:.6cqw;transition:outline-color .4s}
.tg.on{outline-color:#f9a8d4}
.rl-hc h4{display:table;margin-inline:auto}
.rl-app.tg,.rl-chat.tg{outline-offset:-.5cqw}
.os-url.tg{outline-offset:3px;border-radius:999px}
.os-made{display:flex;align-items:center;gap:10px;min-width:0}
.os-made i{flex:none;width:8px;height:8px;border-radius:50%;background:#f9a8d4;box-shadow:0 0 8px #f9a8d4}

.os-foot{align-self:stretch;display:flex;align-items:center;justify-content:space-between;gap:24px;margin:56px -32px 0;padding:22px 32px;border-top:1px solid var(--line)}
.os-foot p{max-width:64ch;font-size:15px;line-height:1.55;color:var(--ink-2)}
.os-foot span{font:400 12px/1.5 var(--mono);color:var(--muted);white-space:nowrap}

/* the chip: one rounded square in isometric view, its side built from stacked copies */
.chip{display:block;width:100%;height:auto;overflow:visible}
.chip .cs{fill:#0c0c0e}
.chip .cb{fill:#0c0c0e;stroke:rgba(255,255,255,.16);vector-effect:non-scaling-stroke}
.chip .ct{fill:#0a0a0b;stroke:rgba(255,255,255,.6);vector-effect:non-scaling-stroke}
.chip .ci{fill:rgba(255,255,255,.03);stroke:rgba(255,255,255,.14);vector-effect:non-scaling-stroke}
.chip .cd{fill:#fff}

@keyframes osFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes osSpin{to{transform:rotate(360deg)}}
@keyframes osHit{0%{filter:none}40%{filter:brightness(1.35) drop-shadow(0 0 18px rgba(249,168,212,.55))}100%{filter:none}}
.sy:not(.vis) .chip,.sy:not(.vis) .os-i,.sy:not(.vis) .os-beam i,.sy:not(.vis) .os-tr .l,.sy:not(.vis) .os-well .g{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){
  .os-ai .chip,.os-beam i,.os-flare,.os-tr .l,.os-well .g,.os-hit .os-well,.os-bf .os-i{animation:none}
  .os-tr .l{stroke-dasharray:none}
}

/* the flow, one row on wide screens: AI → systems → engine → site, joined by running lines.
   Each step is a label, a drawing and a caption; on wide screens all four share those three rows. */
.os-flow{position:relative;display:flex;flex-direction:column;align-items:center;width:100%}
.os-hl{display:none}
.os-v{display:grid;place-items:center;width:100%}
.os-c{display:flex;flex-direction:column;align-items:center;gap:8px;margin-top:18px;text-align:center;font-size:14px;line-height:1.45;color:var(--muted)}
.os-in{animation:osIn .35s var(--ease)}
.os-xf{display:grid;justify-items:center;width:100%}
.os-xf>div{grid-area:1/1;display:flex;flex-direction:column;align-items:center;gap:8px}
.os-xf .xi{animation:osXIn .8s cubic-bezier(.22,1,.36,1) both}
.os-xf .xo{pointer-events:none;animation:osXOut .5s cubic-bezier(.4,0,.2,1) both}
@keyframes osXIn{from{opacity:0;transform:translateY(8px);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}
@keyframes osXOut{from{opacity:1}to{opacity:0;transform:translateY(-8px);filter:blur(4px)}}
@media (prefers-reduced-motion:reduce){.os-xf .xi,.os-xf .xo{animation:none}.os-xf .xo{display:none}}
.os-c h3{font:500 16px/1.3 var(--sans);letter-spacing:-.01em;color:var(--ink)}
.os-c h3::first-letter{text-transform:uppercase}
.os-c a{font:400 11.5px/1 var(--mono);color:var(--ink-2);text-decoration:none}
.os-c a:hover{color:var(--ink)}
.os-ct{display:inline-flex;align-items:center;gap:8px;font:400 10.5px/1 var(--mono);letter-spacing:.06em;color:var(--muted);font-variant-numeric:tabular-nums}
.os-ct b{font-weight:400;color:var(--ink-2)}
.os-ct small{font:inherit;text-transform:uppercase;border:1px dashed var(--line-2);border-radius:999px;padding:3px 7px}

/* 02: the tile, with two ghost tiles stacked behind it: one of eleven */
.os-deck{position:relative;display:grid;place-items:center}
.os-deck > i{position:absolute;inset:0;border-radius:22px;background:linear-gradient(165deg,rgba(255,255,255,.16),rgba(255,255,255,.02) 50%,rgba(255,255,255,.06));box-shadow:inset 0 1px 0 rgba(255,255,255,.2)}
.os-deck > i:nth-child(1){transform:translateY(-22px) scale(.74);opacity:.22}
.os-deck > i:nth-child(2){transform:translateY(-11px) scale(.87);opacity:.45}
.os-deck > .os-g{z-index:1}
.os-raw .os-deck > i{opacity:.1}

/* 03: the engine, a ring of eleven ticks round it filling as each system lights, glowing in the AI's colour */
.os-cw{--rs:290px;isolation:isolate;width:auto;padding:0}
.os-cw::before,.os-cw::after{content:"";position:absolute;z-index:-1;left:50%;top:50%;width:calc(var(--rs) * 1.25);height:calc(var(--rs) * 1.25);transform:translate(-50%,-50%);border-radius:50%;transition:opacity .8s;pointer-events:none}
.os-cw::before{background:radial-gradient(closest-side,rgba(217,119,87,.32),rgba(217,119,87,.08) 55%,transparent)}
.os-cw::after{background:radial-gradient(closest-side,rgba(63,191,148,.3),rgba(63,191,148,.07) 55%,transparent);opacity:0}
.ai-g .os-cw::before{opacity:0}
.ai-g .os-cw::after{opacity:1}
.os-raw .os-cw::before,.os-raw .os-cw::after{opacity:0}
.r3 .os-v{padding:48px 0}
@media (min-width:1180px){.r3 .os-v{padding:0}}
.os-ring{position:absolute;z-index:0;left:50%;top:50%;width:var(--rs);height:var(--rs);transform:translate(-50%,-50%);overflow:visible;pointer-events:none}
.os-ring circle{fill:none;stroke:rgba(255,255,255,.07);stroke-dasharray:1 5}
.os-ring line{stroke:rgba(255,255,255,.14);stroke-width:2.4;stroke-linecap:round;transition:stroke .4s,filter .4s}
.os-ring line.done{stroke:rgba(255,255,255,.55)}
.os-ring line.on{stroke:#f9a8d4;filter:drop-shadow(0 0 4px #f9a8d4)}
/* the dial: a faint track, a pink arc run round to the system at work, a bright dot at its head.
   At the start of a round (rs) it resets at once rather than winding back. */
.os-dial{transition:opacity .5s}
.os-ring .os-dial circle{stroke-dasharray:none}
.os-dial .tk{fill:none;stroke:rgba(255,255,255,.07);stroke-width:1}
.os-dial .ar{fill:none;stroke:#f9a8d4;stroke-width:1.6;stroke-linecap:round;filter:drop-shadow(0 0 3px rgba(249,168,212,.7));transition:stroke-dasharray .6s cubic-bezier(.65,0,.35,1)}
.os-dial .hd{transform-box:view-box;transform-origin:100px 100px;transition:transform .6s cubic-bezier(.65,0,.35,1)}
.os-dial .hd circle{fill:#fff;stroke:none;filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 8px #f9a8d4)}
.os-dial.rs .ar,.os-dial.rs .hd{transition:none}
.os-ring line{transition:stroke .4s,filter .4s}
/* the engine, as each system lands: two soft ripples leave the tile */
.os-hit::before,.os-hit::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;border:1px solid rgba(249,168,212,.7);pointer-events:none;animation:osPulse 1.1s cubic-bezier(.2,.7,.3,1) forwards}
.os-hit::after{animation-delay:.18s;opacity:0}
@keyframes osPulse{0%{opacity:.8;transform:scale(1)}100%{opacity:0;transform:scale(1.55)}}

/* 02: each system has its own tint (--h, a hue that blends from one to the next). Its icons roll
   through the tile like a reel, a glint crosses the glass, a halo glows behind, pips count along below. */
@property --h{syntax:"<number>";inherits:true;initial-value:330}
.os-one{--h:330;transition:--h .7s ease}
.os-deck::before{content:"";position:absolute;left:50%;top:50%;width:200px;height:200px;margin:-100px;border-radius:50%;background:radial-gradient(closest-side,hsl(var(--h) 85% 60% / .22),hsl(var(--h) 85% 60% / .05) 60%,transparent);pointer-events:none}
.os-one .os-g{width:84px;height:84px;padding:6px;border-radius:25px}
.os-one .os-g.on::before{background:hsl(var(--h) 90% 80%);box-shadow:0 0 10px hsl(var(--h) 90% 65%)}
.os-one .os-gw{position:relative;overflow:hidden;border-radius:19px;animation:none}
.os-one .os-g.on .os-gw{background:radial-gradient(90% 65% at 50% 115%,hsl(var(--h) 85% 58% / .5),transparent 72%),radial-gradient(110% 80% at 50% 0%,#1d1b20 0%,#0e0e10 60%,#0a0a0b 100%)}
.os-ico{position:absolute;inset:0;display:grid;place-items:center}
.os-ico.in{animation:osReelIn .55s cubic-bezier(.2,.8,.2,1) both}
.os-ico.out{animation:osReelOut .45s cubic-bezier(.6,0,.4,1) both}
@keyframes osReelIn{from{opacity:0;transform:translateY(80%) scale(.7);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
@keyframes osReelOut{to{opacity:0;transform:translateY(-80%) scale(.7);filter:blur(3px)}}
.os-one .os-i{width:28px;height:28px}
.os-one .os-g.on .os-i{stroke:#fff;filter:drop-shadow(0 0 4px hsl(var(--h) 90% 78% / .9)) drop-shadow(0 0 12px hsl(var(--h) 90% 60% / .7))}
.os-gl{position:absolute;inset:0;z-index:1;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.18) 50%,transparent 65%);transform:translateX(-120%);animation:osGlint .9s .1s ease-out;pointer-events:none}
@keyframes osGlint{to{transform:translateX(120%)}}
.os-one{position:relative}
.os-pips{position:absolute;left:50%;top:calc(100% + 20px);display:flex;align-items:center;gap:5px;transform:translateX(-50%)}
.os-pips i{width:4px;height:4px;border-radius:2px;background:rgba(255,255,255,.16);transition:width .5s cubic-bezier(.65,0,.35,1),background .5s}
.os-pips i.done{background:rgba(255,255,255,.45)}
.os-pips i.on{width:16px;background:hsl(var(--h) 90% 75%);box-shadow:0 0 8px hsl(var(--h) 90% 60% / .8)}
@media (prefers-reduced-motion:reduce){.os-ico.in,.os-ico.out,.os-gl{animation:none}.os-ico.out{display:none}}

/* 01 → 02: the dot leaving your AI carries its colour */
.os-hl.a i{background:#d97757;box-shadow:0 0 4px #d97757,0 0 12px rgba(217,119,87,.8)}
.ai-g .os-hl.a i{background:#3fbf94;box-shadow:0 0 4px #3fbf94,0 0 12px rgba(63,191,148,.8)}

@keyframes osRun{0%{left:0;opacity:0}15%,85%{opacity:1}100%{left:calc(100% - 6px);opacity:0}}
@media (min-width:1180px){
  .os-stage{padding-top:48px}
  .os-flow{display:grid;grid-template-columns:1fr 48px 1fr 48px 1.15fr 48px 1.5fr;grid-template-rows:auto 250px auto;row-gap:24px;align-items:center}
  .os-flow > *{position:relative;min-width:0}
  .os-flow > .os-row{display:grid;grid-row:1/4;grid-template-rows:subgrid;justify-items:center;align-self:stretch;max-width:none}
  .os-flow .os-k{margin:0;align-self:start}
  .os-flow .os-v{height:100%}
  .os-flow .os-c{align-self:start;margin-top:0}
  .os-flow > .r1{grid-column:1}
  .os-flow > .r2{grid-column:3}
  .os-flow > .r3{grid-column:5}
  .os-flow > .r4{grid-column:7}
  .os-flow > .h1{grid-column:2}
  .os-flow > .h2{grid-column:4}
  .os-flow > .h3{grid-column:6}
  .os-flow .os-link{display:none}
  /* each line reaches from one drawing's edge to the next: --fr is one grid fraction, the drawings
     are the chip (96 wide), the tile (72), the engine (112) and the site (up to 300) */
  .os-flow{container-type:inline-size}
  .os-hl,.os-direct{--fr:calc((100cqw - 144px) / 4.65)}
  .os-flow > .h1{margin:0 calc(42px - var(--fr) / 2) 0 calc(48px - var(--fr) / 2)}
  .os-flow > .h2{margin:0 calc(56px - var(--fr) * 1.15 / 2) 0 calc(42px - var(--fr) / 2)}
  .os-flow > .h3{margin:0 min(0px,calc(150px - var(--fr) * 1.5 / 2)) 0 calc(56px - var(--fr) * 1.15 / 2)}
  .os-hl{display:block;grid-row:2;height:0;border-top:1px dashed var(--line-2);transition:opacity .6s}
  .os-hl i{position:absolute;top:-3.5px;left:0;width:6px;height:6px;border-radius:50%;background:#fff;box-shadow:0 0 4px #fff,0 0 10px rgba(249,168,212,.8);animation:osRun 3.2s linear infinite}
  .sy:not(.vis) .os-hl i{animation-play-state:paused}
  .os-raw .os-hl{opacity:0}
  .os-raw .os-hl i{display:none}
  /* alone: the tile and engine step aside and one straight line runs from your AI to the site */
  .os-raw .r2 .os-v,.os-raw .r3 .os-v{opacity:0}
  .os-direct{display:block;grid-row:2;grid-column:2/7;height:0;margin:0 min(0px,calc(150px - var(--fr) * 1.5 / 2)) 0 calc(48px - var(--fr) / 2);border-top:1px dashed rgba(255,255,255,.4);opacity:0;transform:scaleX(0);transform-origin:left;transition:opacity .4s,transform .8s cubic-bezier(.65,0,.35,1)}
  .os-raw .os-direct{opacity:1;transform:none;transition-delay:.25s}
  .os-foot{margin-top:40px}
  .os-pile{width:120px}
  .os-cw{--rs:172px}
  .os-core{width:112px;height:112px;padding:8px;border-radius:32px}
  .os-well{border-radius:25px}
  .os-well img{width:44px;height:44px}
  .os-ill{max-width:300px}
}

@media (max-width:1024px){
  .s4-top{grid-template-columns:1fr;gap:20px;margin-bottom:56px}
  .s4-top .ks-lede{justify-self:start}
}
@media (max-width:760px){
  .os-stage{padding:36px 18px 0}
  .os-link{display:none}
  .os-link.m{display:block;flex:none;width:20px;height:56px;min-height:56px}
  .os-ais{gap:20px}
  .os-pile{width:120px}
  .os-sys{--step:66px}
  .os-rail{height:96px;overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent);mask:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent)}
  .os-g{width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:16px;padding:4px}
  .os-gw{border-radius:12px}
  .os-g[data-d="4"],.os-g[data-d="5"]{opacity:0;pointer-events:none}
  .os-g[data-d="3"]{opacity:.2}
  .os-g[data-d="2"]{opacity:.5}
  .os-nm h3{font-size:17px;flex-wrap:wrap;justify-content:center}
  .os-bf{text-align:center;line-height:1.5}
  .os-tr,.os-nd{display:none}
  .os-cw{--rs:244px;aspect-ratio:auto;padding:0}
  .os-core{width:164px;height:164px;padding:11px;border-radius:46px}
  .os-well{border-radius:36px}
  .os-well img{width:64px;height:64px}
  .os-beam{height:100px;margin-bottom:-28px}
  .os-cap{flex-direction:column;gap:4px}
  .os-say{margin-top:28px;width:100%}
  .os-sw{width:100%}
  .os-sw button{padding:10px 8px;font-size:13px}
  .os-foot{flex-direction:column;align-items:flex-start;gap:10px;margin:40px -18px 0;padding:20px 18px}
}
`;

const I = (d: ReactNode) => <svg className="os-i" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>;

// at: the part of the Relay site it made (outlined while it's lit), made: what it made, in words.
type Sys = { name: string; ic: ReactNode; soon?: boolean; at?: string; made: string };

const systems: Sys[] = [
  { name: "Design knowledge & skills", at: "hl", made: "the headline's type and words", ic: <><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h11" /></> },
  { name: "Design DNA engine", at: "pill", made: "Relay's blue, from a reference", ic: <><path d="M7 3c0 6 10 6 10 9s-10 3-10 9" /><path d="M17 3c0 6-10 6-10 9s10 3 10 9" /><path d="M8.5 7h7M8.5 17h7" /></> },
  { name: "Component library", at: "app", made: "the inbox, restyled to the brand", ic: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></> },
  { name: "Creative tools", at: "art", made: "Relay's logo mark", ic: <><path d="M4 20 14 10" /><path d="m15 3 1.4 3.1L19.5 7.5l-3.1 1.4L15 12l-1.4-3.1-3.1-1.4 3.1-1.4z" /></> },
  { name: "Component builder", at: "cta", made: "the two buttons", ic: <><path d="m8 6-5 6 5 6" /><path d="m16 6 5 6-5 6" /><path d="m13.5 4-3 16" /></> },
  { name: "Animation engine", at: "chat", made: "the replies that type themselves", ic: <path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 3.5-4 5-4" /> },
  { name: "Design critique engine", at: "copy", made: "the line under it, rewritten twice", ic: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></> },
  { name: "Creative canvas", at: "nav", made: "the menu, laid out and tried", ic: <><rect x="3" y="4" width="8" height="7" rx="1.5" /><rect x="13" y="4" width="8" height="16" rx="1.5" /><rect x="3" y="13" width="8" height="7" rx="1.5" /></> },
  { name: "Multi-agent system", soon: true, made: "coming soon", ic: <><circle cx="12" cy="6" r="2.6" /><circle cx="5.5" cy="17.5" r="2.6" /><circle cx="18.5" cy="17.5" r="2.6" /><path d="M10.6 8.2 7 15.2M13.4 8.2l3.6 7M8.1 17.5h7.8" /></> },
  { name: "Optimization engine", soon: true, made: "coming soon", ic: <><path d="M4 18a8 8 0 1 1 16 0" /><path d="m12 18 4-6" /></> },
  { name: "Publishing infrastructure", at: "url", made: "its live address, in one click", ic: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></> },
];
const N = systems.length;
// Each system's tint in the tile, as a hue, in systems order.
const HUES = [330, 25, 205, 270, 160, 45, 300, 190, 225, 120, 285];
const RAW_BEATS = 6;

// Claude's mark: a burst of rounded rays in its clay orange.
const rays = [0, 31, 62, 95, 128, 160, 190, 222, 253, 287, 318, 342];
const claude = (
  <g stroke="#d97757" strokeWidth="2.3" strokeLinecap="round" fill="none">
    {rays.map((a, k) => {
      const r = (a * Math.PI) / 180, l = k % 3 === 0 ? 10.5 : k % 3 === 1 ? 8.5 : 9.5;
      return <line key={a} x1={12 + Math.cos(r) * 2.2} y1={12 + Math.sin(r) * 2.2} x2={12 + Math.cos(r) * l} y2={12 + Math.sin(r) * l} />;
    })}
  </g>
);
// ChatGPT's mark: six interlocking petals.
const chatgpt = (
  <g stroke="#fff" strokeWidth="1.5" fill="none">
    {[0, 60, 120, 180, 240, 300].map((a) => <rect key={a} x="9.2" y="2.6" width="5.6" height="11" rx="2.8" transform={`rotate(${a} 12 12)`} />)}
  </g>
);

// A 120-unit rounded square laid into isometric view, 26 units thick. The side is the same
// square stacked every 2 units below the top, filled with the chip's own gradient; the top
// carries a mark, drawn in the 24-unit icon grid, or the OriginKit logo.
const ISO = "matrix(.866 .5 -.866 .5 0 0)";
const DEPTH = 26;
const layers = Array.from({ length: DEPTH / 2 }, (_, k) => DEPTH - k * 2);
const corners = [[12, 12], [108, 12], [12, 108], [108, 108]];

// The stack's spacing: the lower chip starts GAP units below the upper one (its margin in CSS,
// -25% of the width, gives the same), so the upper chip's guides run down to the lower one's corners.
const GAP = 111;
// Vents on the two front sides, near their outer corners: where along the edge (0 to 1).
const VENTS = [0.1, 0.15, 0.2, 0.25, 0.3];

function Chip({ mark, grad, guides }: { mark: ReactNode; grad: string; guides?: boolean }) {
  return (
    <svg className="chip" viewBox="0 0 260 176" aria-hidden="true">
      {guides && (
        <g className="cg">
          <path d={`M26.1 100V${GAP + 74}M233.9 100V${GAP + 74}M130 160V${GAP + 134}`} />
        </g>
      )}
      {/* resting: a line drawing of the chip */}
      <g className="wire">
        <g transform={`translate(130 ${14 + DEPTH})`}><rect transform={ISO} width="120" height="120" rx="16" /></g>
        <path d={`M26.1 74v${DEPTH}M233.9 74v${DEPTH}M130 134v${DEPTH}`} />
        <g transform="translate(130 14)">
          <g transform={ISO}>
            <rect width="120" height="120" rx="16" className="wt" />
            <rect x="18" y="18" width="84" height="84" rx="10" />
            <g transform="translate(36 36) scale(2)" className="wm">{mark}</g>
          </g>
        </g>
      </g>
      {/* at work: solid, vented, its mark lit */}
      <g className="solid">
        {layers.map((k) => (
          <g key={k} transform={`translate(130 ${14 + k})`}>
            <rect transform={ISO} width="120" height="120" rx="16" style={{ fill: `url(#${grad})` }} />
          </g>
        ))}
        <g className="cv">
          {VENTS.map((t) => <path key={t} d={`M${26.1 + t * 103.9} ${80 + t * 60}v12M${233.9 - t * 103.9} ${80 + t * 60}v12`} />)}
        </g>
        <g transform="translate(130 14)">
          <g transform={ISO}>
            <rect width="120" height="120" rx="16" className="ct" />
            <rect x="18" y="18" width="84" height="84" rx="10" className="ci" />
            {corners.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" className="cd" />)}
            <g transform="translate(36 36) scale(2)" className="cm">{mark}</g>
          </g>
        </g>
      </g>
    </svg>
  );
}

// A line between two rows, drawn in a 960-wide box so it scales with the row, with a dot
// (or a few, staggered) running down each path.
function Link({ h, paths, still, dur = 2.4 }: { h: number; paths: string[]; still: boolean; dur?: number }) {
  return (
    <>
      <svg className="os-link" viewBox={`0 0 960 ${h}`} aria-hidden="true">
        {paths.map((d) => <path key={d} d={d} />)}
        {!still && paths.map((d, i) => (
          <circle key={d} r="3" opacity="0">
            <animateMotion dur={`${dur}s`} begin={`${(i * dur) / paths.length}s`} repeatCount="indefinite" path={d} />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur={`${dur}s`} begin={`${(i * dur) / paths.length}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
      <svg className="os-link m" viewBox="0 0 20 56" aria-hidden="true">
        <path d="M10 0V56" />
        {!still && (
          <circle r="3" opacity="0">
            <animateMotion dur="1.6s" repeatCount="indefinite" path="M10 0V56" />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="1.6s" repeatCount="indefinite" />
          </circle>
        )}
      </svg>
    </>
  );
}

const RELAY = "originkit-made.orble.co";

// The engine's branches, one per system, in a 760×320 box with the engine tile in the middle
// (its sides at x 282 and 478). The tiles sit scattered round it, in no order, each branch
// leaving the engine's side at its own height and bending at its own point (mx) into its tile.
// In systems order: x, y the tile's centre, sy where it leaves the engine. Placed so nothing
// crosses: on each side the branches keep their top-to-bottom order, the ones rising bend
// nearer the engine the higher they go, the ones falling the lower they go.
const NODES = [
  { x: 50, y: 84, sy: 124, mx: 200 },
  { x: 730, y: 100, sy: 132, mx: 560 },
  { x: 30, y: 200, sy: 176, mx: 160 },
  { x: 610, y: 292, sy: 216, mx: 505 },
  { x: 150, y: 24, sy: 100, mx: 250 },
  { x: 620, y: 160, sy: 160, mx: 540 },
  { x: 90, y: 300, sy: 224, mx: 255 },
  { x: 640, y: 40, sy: 104, mx: 510 },
  { x: 120, y: 150, sy: 150, mx: 200 },
  { x: 720, y: 228, sy: 188, mx: 570 },
  { x: 170, y: 250, sy: 200, mx: 225 },
];
// Two lines into the engine from the left, two out to the right, in the same 760×320 box.
const WIRES = [
  "M0 150H170C226 150 226 128 282 128",
  "M0 170H170C226 170 226 192 282 192",
  "M478 128C534 128 534 150 590 150H760",
  "M478 192C534 192 534 170 590 170H760",
];
const BRANCHES = NODES.map(({ x, y, sy, mx }) => ({
  x, y,
  d: x < 380
    ? `M282 ${sy}H${mx + 20}C${mx} ${sy} ${mx} ${y} ${mx - 20} ${y}H${x + 22}`
    : `M478 ${sy}H${mx - 20}C${mx} ${sy} ${mx} ${y} ${mx + 20} ${y}H${x - 22}`,
}));

// Crossfades its content when id changes: the old one drifts out while the new one drifts in, in the same spot.
function Swap({ id, children }: { id: string; children: ReactNode }) {
  const [items, setItems] = useState([{ id, node: children }]);
  const [prev, setPrev] = useState(id);
  if (id !== prev) {
    setPrev(id);
    setItems((p) => [...p.filter((x) => x.id !== id).slice(-1), { id, node: children }]);
  }
  useEffect(() => {
    const t = setTimeout(() => setItems((p) => p.slice(-1)), 750);
    return () => clearTimeout(t);
  }, [id]);
  return (
    <div className="os-xf">
      {items.map((x, i) => (
        <div key={x.id} className={i === items.length - 1 ? "xi" : "xo"} aria-hidden={i !== items.length - 1 || undefined}>
          {x.id === id ? children : x.node}
        </div>
      ))}
    </div>
  );
}

export default function OurSystem() {
  const [live, setLive] = useState(false);
  const [still, setStill] = useState(false);
  const [tick, setTick] = useState(0);
  const [pinned, setPinned] = useState<"ok" | "raw" | null>("ok");
  const [hover, setHover] = useState<number | null>(null);
  const [ai, setAi] = useState(0);
  const ref = useRef<HTMLElement>(null);

  // Until the switch is clicked, it flips on its own: a pass inside OriginKit, a few beats alone.
  const phase = tick % (N + RAW_BEATS);
  const raw = pinned ? pinned === "raw" : phase >= N;
  const on = hover ?? (pinned ? tick % N : Math.min(phase, N - 1));
  const lit = !raw && (!still || hover !== null) ? on : -1;
  const at = lit >= 0 ? systems[lit].at : undefined;
  // The tile's reel: the icon rolling out (the last system) and the one rolling in.
  const reel = useRef({ cur: on, prev: on });
  if (on !== reel.current.cur) reel.current = { cur: on, prev: reel.current.cur };
  const P = (k: string, d: ReactNode) => <g className={`p${at === k ? " on" : ""}`}>{d}</g>;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStill(true);
    return () => io.disconnect();
  }, []);

  // Switch the AI chip between Claude and ChatGPT.
  useEffect(() => {
    if (!live || still) return;
    const id = setInterval(() => setAi((a) => 1 - a), 3600);
    return () => clearInterval(id);
  }, [live, still]);

  // Light the systems one after another while the section is on screen.
  useEffect(() => {
    // Switched to "Your AI alone", the systems sit out, so they hold still too.
    if (!live || still || hover !== null || pinned === "raw") return;
    const id = setInterval(() => setTick((a) => a + 1), 1600);
    return () => clearInterval(id);
  }, [live, still, hover, pinned]);

  return (
    <section ref={ref} className={`ks alt sy${live ? " vis" : ""}${raw ? " os-raw" : ""}${ai ? " ai-g" : ""}`}>
      <style>{css}</style>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <linearGradient id="os-iri" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7dd3fc" />
            <stop offset=".35" stopColor="#c4b5fd" />
            <stop offset=".65" stopColor="#f9a8d4" />
            <stop offset="1" stopColor="#fdba74" />
          </linearGradient>
          <linearGradient id="os-cl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f0b48f" />
            <stop offset="1" stopColor="#b4552e" />
          </linearGradient>
          <linearGradient id="os-gp" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7fe0c0" />
            <stop offset="1" stopColor="#0f8a6a" />
          </linearGradient>
        </defs>
      </svg>
      <div className="wrap wide">
        <div className="s4-top">
          <div>
            <span className="ks-tag">Our system</span>
            <h2 className="ks-h">We build the system.<br /><em>You build the remarkable.</em></h2>
          </div>
          <p className="ks-lede">No more wiring up agents, hunting for tools or rewriting instructions. We keep the whole system behind your AI running and improving, so you can spend your time creating.</p>
        </div>

        {/* the switch, in a box of its own above the stage */}
        <div className="os-say os-box">
          <span className="os-k">Same AI, different system</span>
          <div className="os-sw" role="group" aria-label="Same AI, different system">
            <button type="button" className={raw ? "on" : undefined} aria-pressed={raw} onClick={() => setPinned("raw")}>Your AI alone</button>
            <button type="button" className={raw ? undefined : "on"} aria-pressed={!raw} onClick={() => setPinned("ok")}>Inside OriginKit</button>
          </div>
        </div>

        <div className="os-stage">

          <div className="os-flow">
          <div className="os-row r1">
            <span className="os-k"><b>01</b> Your AI</span>
            {/* one chip, switching between Claude and ChatGPT: its mark, colour and name */}
            <div className="os-v">
              {/* both chips stacked like layers; the one at work is lit */}
              <div className="os-pile">
                <div className={`os-ai x-cl${ai ? "" : " on"}`}><Chip mark={claude} grad="os-cl" guides /></div>
                <div className={`os-ai x-gpt${ai ? " on" : ""}`}><Chip mark={chatgpt} grad="os-gp" /></div>
              </div>
            </div>
            <div className="os-c">
              <Swap id={`l${ai}`}><span className="os-lab" aria-live="polite">{ai ? <>ChatGPT <small>OpenAI</small></> : <>Claude <small>Anthropic</small></>}</span></Swap>
            </div>
          </div>

          <Link h={90} still={still || raw} paths={["M330 0C330 55 480 40 480 90", "M630 0C630 55 480 40 480 90"]} />
          <span className="os-hl a h1" aria-hidden="true">{!still && <i />}</span>

          <div className="os-row r2" onMouseLeave={() => setHover(null)}>
            <span className="os-k"><b>02</b> Eleven systems</span>
            {/* one glass tile, two ghosts stacked behind; its icon and name change to the system at work. Hovering holds it. */}
            <div className="os-v">
              <div className="os-one" style={{ "--h": HUES[on] } as CSSProperties} onMouseEnter={() => !raw && setHover(on)} onMouseLeave={() => setHover(null)}>
                <span className="os-deck">
                  <span className={`os-g${raw ? "" : " on"}`}>
                    <span className="os-gw">
                      {reel.current.prev !== on && <span key={`o${on}`} className="os-ico out">{I(systems[reel.current.prev].ic)}</span>}
                      <span key={`i${on}`} className="os-ico in">{I(systems[on].ic)}</span>
                      {!still && !raw && <span key={`g${on}`} className="os-gl" />}
                    </span>
                  </span>
                </span>
                <span className="os-pips" aria-hidden="true">
                  {systems.map((s, k) => <i key={s.name} className={k === on && !raw ? "on" : k < on && !raw ? "done" : undefined} />)}
                </span>
              </div>
            </div>
            <div className="os-c" aria-live="polite">
              <Swap id={`n${on}`}>
                <h3>{systems[on].name}</h3>
                <span className="os-ct"><b>{String(on + 1).padStart(2, "0")}</b> / {N}{systems[on].soon && <small>Soon</small>}</span>
              </Swap>
            </div>
          </div>

          <Link h={80} still={still || raw} dur={3.2} paths={["M480 0V80"]} />
          <span className="os-hl h2" aria-hidden="true">{!still && <i />}</span>

          <div className="os-row r3">
            <span className="os-k"><b>03</b> OriginKit engine</span>
            <div className="os-v">
              <div className="os-cw">
                <div key={`c${still || raw ? 0 : on}`} className={`os-core${still || raw ? "" : " os-hit"}`}>
                  <div className="os-well">
                    <img className="w" src="/originkit-logo.svg" alt="" />
                    <img className="n" src="/originkit-logo.svg" alt="" />
                    <img className="c" src="/originkit-logo.svg" alt="OriginKit engine" />
                  </div>
                </div>
              </div>
            </div>
            <div className="os-c"><p>Every system, working on your idea.</p></div>
          </div>

          <Link h={80} still={still || raw} dur={3.2} paths={["M480 0V80"]} />
          <span className="os-hl h3" aria-hidden="true">{!still && <i />}</span>
          <span className="os-direct" aria-hidden="true" />

          <div className="os-row r4">
            <span className="os-k"><b>04</b> {raw ? "What your AI makes alone" : "Your site, live"}</span>
            {/* the site as a line drawing; the part the lit system made glows */}
            <div className="os-v">
            <svg className="os-ill" viewBox="0 0 320 230" aria-hidden="true">
              <rect className="fr" x="1" y="1" width="318" height="228" rx="12" />
              <circle className="dt" cx="14" cy="16" r="2.5" /><circle className="dt" cx="23" cy="16" r="2.5" /><circle className="dt" cx="32" cy="16" r="2.5" />
              <line className="fr" x1="1" y1="30" x2="319" y2="30" />
              {P("url", <rect x="110" y="10" width="100" height="12" rx="6" />)}
              {P("art", <rect x="16" y="41" width="11" height="11" rx="3" />)}
              {P("nav", <><path d="M190 47h20M218 47h20M246 47h16" /><rect x="270" y="41" width="36" height="12" rx="4" /></>)}
              {P("pill", <rect x="128" y="64" width="64" height="10" rx="5" />)}
              {P("hl", <><rect x="92" y="82" width="136" height="15" rx="3" /><rect x="104" y="101" width="112" height="15" rx="3" /></>)}
              {P("copy", <path d="M106 125h108M124 132h72" />)}
              {P("cta", <><rect x="118" y="142" width="40" height="12" rx="4" /><rect x="162" y="142" width="40" height="12" rx="4" /></>)}
              {P("app", <><path d="M56 229V172a6 6 0 0 1 6-6h196a6 6 0 0 1 6 6v57M116 166v63" /><circle cx="68" cy="180" r="4" /><circle cx="68" cy="194" r="4" /><circle cx="68" cy="208" r="4" /><path d="M78 180h26M78 194h20M78 208h24" /></>)}
              {P("chat", <><rect x="126" y="176" width="60" height="10" rx="5" /><rect x="194" y="192" width="60" height="14" rx="5" /><rect x="212" y="212" width="42" height="9" rx="4.5" /></>)}
            </svg>
            </div>
            {/* what the lit system made, in words; its name is already under step 02 */}
            <div key={raw ? "raw" : lit} className="os-c os-in" aria-live="polite">
              <h3>{raw ? "Same AI, no system" : lit >= 0 ? systems[lit].made : "Relay, an AI support desk"}</h3>
              <p>{raw ? "A template, still on your machine." : "Built in 3h 40m"}</p>
              {/* kept in both modes (hidden when alone) so the stage's height never jumps */}
              <a href={`https://${RELAY}/`} target="_blank" rel="noopener" style={raw ? { visibility: "hidden" } : undefined} aria-hidden={raw || undefined} tabIndex={raw ? -1 : undefined}>{RELAY} ↗</a>
            </div>
          </div>
          </div>

          <div className="os-foot">
            <p>Eleven systems, one engine. We maintain it and improve it every week, so every site you make gets better too.</p>
            <span>Free app · Pay only for hosting</span>
          </div>
        </div>
      </div>
    </section>
  );
}
