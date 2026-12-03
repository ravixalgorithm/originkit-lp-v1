"use client";

import { useEffect, useRef } from "react";
import { ic } from "@/components/originkit/ui/inbox-hero/icons";

// The OriginKit app window for the hero. It plays its own loop, on `go` in place of `in`
// (the styles here override site.css's `.blk.in` and `.m.in`): the page builds block by
// block beside Claude's steps, then the cursor opens the Canvas from the rail and the
// rest of the page's sections build there side by side, each in its own frame. No
// typing: the prompt is already sent. It scales to its box's width and shows the top
// `shown` px of the 680px-tall window. The page it builds is Tidewell, a sample
// support product drawn as a dark page with a blue glow.

const css = `
.aw-fit{position:relative;width:100%;overflow:hidden;border-radius:var(--r-card) var(--r-card) 0 0}
.aw-in{position:absolute;left:0;top:0;width:1120px;transform-origin:0 0}
.aw-in .app{box-shadow:none}
.aw-in .blk{opacity:0;transform:translateY(10px)}
.aw-in .blk.go{opacity:1;transform:none}
.aw-in .m{opacity:0;transform:translateY(8px);max-height:0}
.aw-in .m.go{opacity:1;transform:none;max-height:240px}
.aw-in .body{grid-template-columns:56px 220px 1fr 300px}
.aw-in .rail{gap:6px;padding:8px 0 10px;color:#8a8c90}
.aw-in .rail .logo{margin-bottom:6px}
.aw-in .rail .sep{width:24px;height:1px;background:#303032;margin:2px 0}
.aw-in .ri{width:36px;height:36px;display:grid;place-items:center;border-radius:10px;transition:background .25s,color .25s}
.aw-in .ri svg{width:18px;height:18px}
.aw-in .ri.on{background:#29292b;color:#ebebeb}
.aw-in .rail .me{margin-top:auto;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:600;color:#141414;background:linear-gradient(135deg,#ffad2f,#fd3801)}

/* The top bar, as the app draws it now: GitHub as an icon, Export, Share and Publish. */
.aw-in .bar-r{gap:6px}
.aw-in .bb{height:28px;padding:0 10px;border-radius:10px;background:#1e1e1f;box-shadow:0 0 0 1px #303032;color:#ebebeb;font-size:12.5px;display:flex;align-items:center;gap:6px;position:relative}
.aw-in .bb svg{width:15px;height:15px}
.aw-in .bb.ico{width:28px;padding:0;justify-content:center}
.aw-in .bb .dot{position:absolute;top:5px;right:5px;width:6px;height:6px;border-radius:50%;background:#e8b04a}
.aw-in .faces{display:flex}
.aw-in .faces img{width:18px;height:18px;border-radius:50%;border:2px solid #1e1e1f;margin-left:-6px;object-fit:cover;background:#2f2f31;display:block}
.aw-in .faces img:first-child{margin-left:0}
.aw-in .live{flex:none;display:block;width:6px !important;height:6px !important;padding:0 !important;margin:0 !important;border-radius:50%;background:#2e9e5e}
.aw-in .bar .pub{height:28px;border-radius:10px;background:#f2f2f2;color:#141414;gap:7px;font-size:12.5px}
.aw-in .bar .pub .live{background:#2e9e5e}

/* The preview's toolbar: layers toggle, device, address, open and full preview, more, chat. */
.aw-in .tools{gap:6px;color:#d3d3d5}
.aw-in .tb{height:26px;min-width:26px;padding:0 7px;border-radius:8px;background:#242426;display:flex;align-items:center;justify-content:center;gap:6px;color:#d3d3d5}
.aw-in .tb.bare{background:none}
.aw-in .tb svg{width:14px;height:14px}
.aw-in .mid{margin:0 auto;display:flex;align-items:center;gap:6px}
.aw-in .addr{width:200px;justify-content:space-between;padding:0 8px;color:#ebebeb;font-size:12px}
.aw-in .addr span{display:flex;align-items:center;gap:6px}
.aw-in .addr em{font-style:normal;color:#8a8c90}
.aw-in .pair{display:flex;gap:1px;border-radius:8px;overflow:hidden}
.aw-in .pair .tb{border-radius:0}
.aw-in .compose .ph.c{display:none}
.aw-in .app.cv .compose .ph.p{display:none}
.aw-in .app.cv .compose .ph.c{display:inline}
.aw-in .chat-h{gap:4px;padding:0 10px}
.aw-in .chat-h .tab{display:flex;align-items:center;gap:6px;background:none;border:0;border-radius:8px;padding:5px 9px;color:#8a8c90;font-weight:400;font-size:12px}
.aw-in .chat-h .tab.on{background:#29292b;color:#ebebeb;font-weight:500}
.aw-in .chat-h .tab i{width:6px;height:6px;border-radius:50%;background:#5cc98a}
.aw-in .compose{border-radius:20px;background:#242426;border-color:#303032}

/* The Outline panel beside the rail: the page and its sections. */
.aw-in .ol{background:#1f1f21;border:1px solid #2a2a2c;border-right:0;border-bottom:0;border-radius:14px 0 0 0;display:flex;flex-direction:column;min-height:0;font-size:12px;color:#c9c7c2}
.aw-in .ol svg{width:12px;height:12px;color:#a8a6a1}
.aw-in .ol-h{display:flex;justify-content:space-between;align-items:center;flex:none;height:44px;padding:0 14px;border-bottom:1px solid #2a2a2c;color:#f2f1ee;font-weight:500;font-size:12.5px}
.aw-in .ol-l{font-size:11.5px;color:#a8a6a1;padding:13px 0 6px 34px}
.aw-in .ol-pg{display:flex;align-items:center;gap:7px;padding:4px 14px;color:#f2f1ee;font-weight:500}
.aw-in .ol-pg svg:nth-child(2){width:14px;height:14px}
.aw-in .ol-ss{margin:3px 0 0 20px;border-left:1px solid #2f2f31;padding-left:6px;display:flex;flex-direction:column}
.aw-in .ol-s{position:relative;display:flex;align-items:center;gap:9px;padding:4px 6px;color:#e7e5e1}
.aw-in .ol-s i{font:400 10.5px/1 var(--mono);font-style:normal;color:#7d7b77;width:14px}
.aw-in .ol-s.on::before{content:"";position:absolute;left:-13px;top:4px;bottom:4px;width:2px;border-radius:2px;background:#fff}
.aw-in .ol-s.add{color:#a8a6a1}
.aw-in .ol-g{display:flex;align-items:center;gap:8px;padding:12px 14px 0 16px;color:#c9c7c2}
.aw-in .ol-g em{font-style:normal;color:#7d7b77}
/* Canvas mode, as the app draws it: the outline folds away, the toolbar turns into the canvas's. */
.aw-in .body{transition:grid-template-columns .5s var(--ease)}
.aw-in .app.cv .body{grid-template-columns:52px 0px 1fr 292px}
.aw-in .ol{overflow:hidden;transition:opacity .3s}
.aw-in .app.cv .ol{opacity:0}
.aw-in .ct{display:none;flex:1;align-items:center;gap:8px;min-width:0}
.aw-in .app.cv .tools > :not(.ct){display:none}
.aw-in .app.cv .ct{display:flex}
.aw-in .ct-t{font-size:13.5px;font-weight:500;color:#f2f1ee;margin:0 4px 0 6px}
.aw-in .cp{height:26px;padding:0 10px;border-radius:999px;background:#222;border:1px solid #2e2e2e;color:#e7e5e1;display:flex;align-items:center;gap:6px}
.aw-in .cp svg{width:12px;height:12px;color:#b5b3ae}
.aw-in .ct-r{margin-left:auto;display:flex;align-items:center;gap:5px}
.aw-in .ct-i{display:flex;align-items:center;gap:12px;margin-left:8px;color:#a8a6a1}
.aw-in .ct-i i{width:1px;height:16px;background:#2e2e30}
.aw-in .board{zoom:.74}
.aw-in .ticons{display:none}
.aw-in .pg-sel b{font-weight:inherit}
.aw-in .seg{transition:opacity .3s}
.aw-in .main.board-on .seg{opacity:.35}
.aw-in .site{transition:opacity .35s}
.aw-in .main.board-on .site{opacity:0}

.aw-in .board{position:absolute;inset:0;background:#1b1b1c;
  background-image:radial-gradient(#323235 1px,transparent 1.2px);background-size:16px 16px;
  padding:24px;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:214px;gap:22px;
  opacity:0;pointer-events:none;transition:opacity .35s}
.aw-in .main.board-on .board{opacity:1}
.aw-in .fr{display:flex;flex-direction:column;gap:6px;opacity:0;transform:translateY(8px) scale(.98);
  transition:opacity .45s var(--ease),transform .45s var(--ease)}
.aw-in .fr.go{opacity:1;transform:none}
.aw-in .fr:not(.go){transition:none}
.aw-in .fr-h{display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#a8a6a1;height:16px}
.aw-in .fr-st{display:flex;align-items:center;gap:5px;font-size:10px;color:#8d8b87}
.aw-in .fr-st::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--accent-2);animation:awPulse 1s ease-in-out infinite}
.aw-in .fr-st .y{display:none}
.aw-in .fr.done .fr-st{color:#9fd3aa}
.aw-in .fr.done .fr-st::before{background:#58c26c;animation:none}
.aw-in .fr.done .fr-st .n{display:none}
.aw-in .fr.done .fr-st .y{display:inline}
.aw-in .fr.go:not(.done) .fc{box-shadow:0 0 0 1.5px rgba(255,173,47,.55)}
@keyframes awPulse{50%{opacity:.35}}

.aw-in .fc{position:relative;flex:1;min-height:0;border-radius:6px;padding:12px;overflow:hidden;
  display:flex;flex-direction:column;gap:6px;transition:box-shadow .3s;font-family:var(--sans);
  background:#0a0a0b;color:#fff}
.aw-in .fc.bl{background:linear-gradient(180deg,#3563ff 0%,#7f9dff 60%,#c4d2ff 100%)}
.aw-in .fc.wt{background:#fff;color:#0e142f}
.aw-in .pc{opacity:0;transform:translateY(6px);transition:opacity .5s var(--ease),transform .5s var(--ease);
  transition-delay:calc(var(--i) * 170ms)}
.aw-in .fr.go .pc{opacity:1;transform:none}
.aw-in .fr:not(.go) .pc{transition:none}

/* Frame parts */
.aw-in .f-glow{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(60% 40% at 50% 105%,rgba(53,99,255,.75),transparent 70%),radial-gradient(35% 30% at 0% 35%,rgba(53,99,255,.35),transparent 70%)}
.aw-in .f-row{position:relative;display:flex;align-items:center;justify-content:space-between;gap:6px}
.aw-in .f-col{position:relative;display:flex;flex-direction:column;gap:5px;align-items:center;text-align:center}
.aw-in .f-logo{display:flex;align-items:center;gap:4px;font-size:7.5px;font-weight:600}
.aw-in .f-logo i{width:9px;height:9px;border-radius:2.5px;background:linear-gradient(135deg,#6b8fff,#3563ff)}
.aw-in .f-eb{font:italic 400 8px/1 var(--serif);color:#7d9bff}
.aw-in .bl .f-eb{color:rgba(255,255,255,.85)}
.aw-in .wt .f-eb{color:#3563ff}
.aw-in .f-h{font:600 14px/1.02 var(--sans);letter-spacing:-.04em}
.aw-in .f-h.xl{font-size:18px}
.aw-in .f-t{font-size:6.5px;line-height:1.45;color:#a4abc4;max-width:40ch}
.aw-in .bl .f-t{color:rgba(255,255,255,.88)}
.aw-in .wt .f-t{color:#5a6180}
.aw-in .f-btn{background:#3563ff;color:#fff;font-size:6.5px;font-weight:500;padding:4px 7px;border-radius:4px;box-shadow:0 4px 10px -5px rgba(53,99,255,.9)}
.aw-in .f-btn.w{background:#fff;color:#0e142f;box-shadow:0 4px 10px -6px rgba(20,50,140,.5)}
.aw-in .f-badge{display:inline-flex;align-items:center;gap:4px;padding:2px 6px 2px 2px;border:1px solid #2a3150;border-radius:999px;font-size:5.5px;color:#c9cde0}
.aw-in .f-badge b{background:#3563ff;color:#fff;border-radius:999px;padding:1.5px 4px;font-weight:500}
.aw-in .f-shot{position:relative;margin-top:4px;width:86%;height:44px;border-radius:5px 5px 0 0;border:1px solid rgba(160,180,255,.35);border-bottom:0;padding:3px 3px 0;background:rgba(255,255,255,.06)}
.aw-in .f-shot::before{content:"";position:absolute;top:-1px;left:22%;right:22%;height:1px;background:linear-gradient(90deg,transparent,#dfe8ff,transparent)}
.aw-in .f-shot div{height:100%;border-radius:3px 3px 0 0;background:#eef0f6;display:grid;grid-template-columns:22% 30% 1fr}
.aw-in .f-shot span{border-right:1px solid #dfe3ee}
.aw-in .f-iso{position:relative;flex:1;min-height:0;display:grid;place-items:center;
  background:radial-gradient(40% 50% at 50% 55%,rgba(53,99,255,.22),transparent 70%)}
.aw-in .f-iso svg{height:100%;max-height:62px}
.aw-in .f-tabs{position:relative;display:grid;grid-template-columns:repeat(4,1fr);border:1px solid #23252c}
.aw-in .f-tabs span{display:flex;flex-direction:column;align-items:center;gap:3px;padding:7px 2px;font-size:6px;color:#9aa0b6;border-right:1px solid #23252c}
.aw-in .f-tabs span:last-child{border-right:0}
.aw-in .f-tabs i{width:10px;height:10px;border-radius:3px;border:1px solid #3a3d48}
.aw-in .f-tabs .on{color:#fff;background:radial-gradient(80% 90% at 50% 100%,rgba(53,99,255,.35),transparent)}
.aw-in .f-tabs .on i{background:#3563ff;border-color:#3563ff}
.aw-in .f-stats{position:relative;display:grid;grid-template-columns:repeat(2,1fr);gap:0;border-top:1px solid #23252c;margin-top:auto}
.aw-in .f-stats div{padding:6px 0 6px 7px;border-left:1.5px solid #3563ff;margin-top:6px}
.aw-in .f-stats b{display:block;font:600 12px/1 var(--sans);letter-spacing:-.03em}
.aw-in .f-stats small{font-size:5.5px;color:#a4abc4}
.aw-in .f-net{position:absolute;right:-14px;top:8px;width:96px;height:96px;opacity:.85}
.aw-in .f-stk{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;margin-top:auto}
.aw-in .f-stk span{display:flex;align-items:center;gap:5px;width:78%;padding:4px 6px;border-radius:5px;background:rgba(255,255,255,.55);color:#2a3150;font-size:6px}
.aw-in .f-stk span i{width:9px;height:9px;border-radius:3px;background:#6b8fff}
.aw-in .f-stk span.on{width:88%;background:#fff;color:#0e142f;font-weight:600;box-shadow:0 6px 14px -8px rgba(20,50,140,.6)}
.aw-in .f-stk span.on i{background:#d39a6a}
.aw-in .f-stk em{margin-left:auto;font-style:normal;font-weight:400;font-size:5.5px;color:#8a90a8}
.aw-in .f-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:auto}
.aw-in .f-cards div{border:1px solid #e6e9f2;border-radius:5px;padding:6px;display:flex;flex-direction:column;gap:3px;background:linear-gradient(180deg,#f3f6ff,#fff)}
.aw-in .f-cards i{width:9px;height:9px;border-radius:3px;background:#3563ff}
.aw-in .f-cards b{font-size:6.5px;font-weight:600}
.aw-in .f-cards small{font-size:5.5px;line-height:1.35;color:#5a6180}
.aw-in .f-ft{position:relative;display:flex;justify-content:space-between;font-size:5.5px;color:#6f7590;padding-top:6px;border-top:1px solid #23252c;margin-top:auto}

/* The Home view: Tidewell's dark page, its nav, hero and inbox shot. */
.aw-in .site.tw{background:#0a0a0b;color:#fff}
.aw-in .tw-glow{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(38% 34% at 4% 32%,rgba(53,99,255,.4),transparent 70%),radial-gradient(40% 36% at 98% 50%,rgba(53,99,255,.3),transparent 70%),radial-gradient(60% 40% at 50% 92%,rgba(70,115,255,.6),transparent 70%)}
.aw-in .tw-glow.go{animation:twGlow 6.8s ease-in-out infinite}
@keyframes twGlow{50%{opacity:.7;transform:scale(1.03)}}
@media (prefers-reduced-motion:reduce){.aw-in .tw-glow.go{animation:none}}
.aw-in .tw-faces{display:flex}
.aw-in .tw-faces i{width:13px;height:13px;border-radius:50%;border:1.5px solid #141828;margin-left:-4px;background:#d39a6a}
.aw-in .tw-faces i:first-child{margin-left:0;background:#7fb59a}.aw-in .tw-faces i:last-child{background:#9b8cf0}
.aw-in .tw-btn,.aw-in .tw-ghost{transition:transform .2s,box-shadow .2s}
.aw-in .tw-nav{position:relative;display:flex;align-items:center;gap:24px;padding:14px 26px;font-size:10.5px;color:#c9cde0}
.aw-in .tw-logo{display:flex;align-items:center;gap:7px;font-weight:600;font-size:12.5px;color:#fff}
.aw-in .tw-logo i{width:17px;height:17px;border-radius:5px;background:linear-gradient(135deg,#6b8fff,#3563ff)}
.aw-in .tw-links{display:flex;gap:18px}
.aw-in .tw-r{margin-left:auto;display:flex;gap:6px}
.aw-in .tw-ghost{background:#1b1c22;color:#fff;padding:6px 11px;border-radius:7px}
.aw-in .tw-btn{background:#3563ff;color:#fff;padding:6px 11px;border-radius:7px;font-weight:500;box-shadow:0 6px 16px -8px rgba(53,99,255,.9)}
.aw-in .tw-hero{position:relative;text-align:center;padding-top:24px;display:flex;flex-direction:column;align-items:center}
.aw-in .tw-badge{display:inline-flex;align-items:center;gap:7px;padding:3px 10px 3px 3px;border:1px solid #2a3150;border-radius:999px;background:rgba(20,24,40,.7);font-size:9px;color:#c9cde0}
.aw-in .tw-badge b{background:#3563ff;color:#fff;border-radius:999px;padding:3px 8px;font-weight:500}
.aw-in .tw-hero h4{margin-top:14px;font:600 38px/1.04 var(--sans);letter-spacing:-.045em;color:#fff}
.aw-in .tw-hero p{margin-top:11px;max-width:52ch;font-size:10.5px;line-height:1.55;color:#a4abc4}
.aw-in .tw-btn.lg{margin-top:16px;padding:9px 15px;font-size:11px}
.aw-in .tw-shot{position:relative;margin:26px 46px 0;padding:6px 6px 0;border:1px solid rgba(160,180,255,.32);border-bottom:0;border-radius:12px 12px 0 0;background:rgba(255,255,255,.07);
  -webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent)}
.aw-in .tw-shot::before{content:"";position:absolute;top:-1px;left:18%;right:18%;height:1.5px;background:linear-gradient(90deg,transparent,#dfe8ff,transparent)}
.aw-in .tw-nav{gap:16px !important;padding:14px 20px !important}
.aw-in .tw-links{gap:12px !important}
.aw-in .tw-shot{margin:24px 20px 0 !important}
.aw-in .tw-app{display:grid;grid-template-columns:100px 158px 1fr;height:230px;background:#eef0f6;border-radius:7px 7px 0 0;overflow:hidden;color:#0e142f;font-size:8px}
.aw-in .tw-sb{padding:9px 8px;border-right:1px solid #dfe3ee;display:flex;flex-direction:column;gap:4px}
.aw-in .tw-sb .tw-logo{font-size:9px;color:#0e142f;margin-bottom:5px}
.aw-in .tw-sb .tw-logo i{width:12px;height:12px;border-radius:3.5px}
.aw-in .tw-it{display:flex;justify-content:space-between;align-items:center;padding:4px 6px;border-radius:5px;color:#4a5170}
.aw-in .tw-it.on{background:#fff;border:1px solid #dfe3ee;color:#0e142f;font-weight:500}
.aw-in .tw-it em{font-style:normal;background:#3563ff;color:#fff;border-radius:999px;padding:1px 5px;font-size:6.5px}
.aw-in .tw-lb{font-size:6px;letter-spacing:.1em;color:#8a90a8;margin:5px 0 1px 6px}
.aw-in .tw-ls{border-right:1px solid #dfe3ee;display:flex;flex-direction:column}
.aw-in .tw-lh{display:flex;justify-content:space-between;padding:9px;font-weight:600;font-size:8.5px;border-bottom:1px solid #dfe3ee}
.aw-in .tw-lh span{font-weight:400;color:#8a90a8}
.aw-in .tw-cv{padding:7px 9px;border-bottom:1px solid #dfe3ee;display:flex;flex-direction:column;gap:3px}
.aw-in .tw-cv.on{background:#e3e7f3;box-shadow:inset 2px 0 #3563ff}
.aw-in .tw-n{display:flex;align-items:center;gap:5px;font-weight:600}
.aw-in .tw-n time{margin-left:auto;font-weight:400;color:#8a90a8;font-size:7px}
.aw-in .tw-av{width:13px;height:13px;border-radius:50%;display:grid;place-items:center;font-size:6px;color:#fff;background:#d39a6a}
.aw-in .tw-av.g{background:#7fb59a}.aw-in .tw-av.v{background:#9b8cf0}
.aw-in .tw-cv p{color:#4a5170;font-size:7.5px}
.aw-in .tw-tg{display:flex;gap:3px}
.aw-in .tw-tg span{font-size:6.5px;padding:1px 5px;border-radius:999px;background:#e1e4ec;color:#4a5170}
.aw-in .tw-tg span.ai{background:#dbe4ff;color:#3563ff}
.aw-in .tw-cn{display:flex;flex-direction:column}
.aw-in .tw-ch{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-bottom:1px solid #dfe3ee}
.aw-in .tw-ch b{font-size:9px}
.aw-in .tw-ch small{display:block;font-size:7px;color:#8a90a8;margin-top:2px}
.aw-in .tw-ch span{border:1px solid #cdd2e0;border-radius:5px;padding:3px 8px;font-size:7px;background:#fff}
.aw-in .tw-bub{margin:10px 10px 8px;align-self:flex-start;background:#fff;border:1px solid #dfe3ee;border-radius:8px;padding:6px 9px;font-size:7.5px;max-width:82%}
.aw-in .tw-ai{margin:0 10px 0 auto;width:74%;border:1px solid #a9bcff;background:#f3f6ff;border-radius:8px;padding:7px 9px;font-size:7.5px;line-height:1.45}
.aw-in .tw-ai b{display:block;font-size:6px;letter-spacing:.1em;color:#3563ff;margin-bottom:3px}
.aw-in .tw-ai small{display:block;margin-top:4px;font-size:6.5px;color:#8a90a8}
`;

// The app's rail and outline icons, as the app draws them now.
const icon = (d: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const layersIcon = icon('<path d="M12.8 2.2a2 2 0 0 0-1.6 0L2.6 6.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.6 0l8.6-3.9a1 1 0 0 0 0-1.8z"/><path d="m22 17.6-9.2 4.2a2 2 0 0 1-1.6 0L2 17.6"/><path d="m22 12.6-9.2 4.2a2 2 0 0 1-1.6 0L2 12.6"/>');
const canvasIcon = icon('<path d="M22 6H2M22 18H2M6 2v20M18 2v20"/>');
const dataIcon = icon('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>');
const assetsIcon = icon('<path d="M18 22H4a2 2 0 0 1-2-2V6"/><path d="m22 13-1.3-1.3a2.4 2.4 0 0 0-3.4 0L11 18"/><circle cx="12" cy="8" r="2"/><rect width="16" height="16" x="6" y="2" rx="2"/>');
const statsIcon = icon('<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>');
const gearIcon = icon('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>');
const pageIcon = icon('<path d="M14 3H7a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V9z"/><path d="M14 3v3a3 3 0 0 0 3 3h3"/>');
const shareIcon = icon('<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>');
const panelL = icon('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>');
const panelR = icon('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>');
const monitor = icon('<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>');
const reload = icon('<path d="M21 12a9 9 0 1 1-9-9c2.5 0 4.9 1 6.7 2.7L21 8"/><path d="M21 3v5h-5"/>');
const openIcon = icon('<path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6"/><path d="m21 3-9 9M15 3h6v6"/>');
const fullIcon = icon('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>');
const moreIcon = icon('<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>');
const playIcon = icon('<path d="M6 4v16l13-8z"/>');
const importIcon = icon('<path d="M12 15V3"/><path d="m7 10 5 5 5-5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>');
const tidyIcon = icon('<path d="M5 3l14 7-6 2-2 6z"/>');
const canvasTools = [
  '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/>',
  '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
  null,
  '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
].map((d) => (d ? icon(d) : "<i></i>")).join("");

// One part of a frame, appearing in its turn.
const p = (i: number, tag: string, cls: string, html: string, style = "") =>
  `<${tag} class="pc ${cls}" style="--i:${i}${style ? `;${style}` : ""}">${html}</${tag}>`;

// A loose web of lines and dots, for the proof frame.
const net = (() => {
  const pts = Array.from({ length: 22 }, (_, i) => {
    const a = i * 2.39996, r = 44 * Math.sqrt((i + 0.5) / 22);
    return [50 + r * Math.cos(a), 50 + r * Math.sin(a)];
  });
  const lines = pts.flatMap(([x, y], i) =>
    pts.slice(i + 1).filter(([u, v]) => Math.hypot(u - x, v - y) < 30)
      .map(([u, v]) => `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${u.toFixed(1)}" y2="${v.toFixed(1)}"/>`)).join("");
  const dots = pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.3"/>`).join("");
  return `<svg class="f-net" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#7d9bff" stroke-width=".4" opacity=".6">${lines}</g><g fill="#c9d6ff">${dots}</g></svg>`;
})();

// A dark tray of message boxes seen from above at an angle, for the features frame.
const iso = (() => {
  const box = (x: number, y: number, s: number) =>
    `<g transform="translate(${x} ${y})"><path d="M0 ${s * .5}L${s} 0L${s * 2} ${s * .5}L${s} ${s}Z" fill="#2a2c33"/><path d="M0 ${s * .5}L${s} ${s}V${s * 1.6}L0 ${s * 1.1}Z" fill="#17181c"/><path d="M${s} ${s}L${s * 2} ${s * .5}V${s * 1.1}L${s} ${s * 1.6}Z" fill="#202227"/><path d="M${s * .7} ${s * .45}l${s * .5} -${s * .25}" stroke="#7d9bff" stroke-width="1.2"/></g>`;
  return `<svg viewBox="0 0 160 70" aria-hidden="true"><path d="M10 40L80 6L150 40L80 74Z" fill="#1d1e23" stroke="#2c2e36"/>${box(40, 16, 13)}${box(70, 10, 15)}${box(96, 22, 13)}${box(62, 32, 11)}</svg>`;
})();

// The canvas frames: each section of Tidewell's page, drawn small, its parts appearing in turn.
const frames: [string, string, string?][] = [
  ["Hero", `
    <div class="f-glow"></div>
    <div class="f-row">${p(0, "span", "f-logo", "<i></i>Tidewell")}${p(0, "span", "f-btn", "Get started →")}</div>
    <div class="f-col" style="margin-top:4px">
      ${p(1, "span", "f-badge", "<b>★ 4.8</b>2M+ questions answered")}
      ${p(2, "div", "f-h xl", "Support that<br>answers itself.")}
      ${p(3, "div", "f-t", "An AI agent that clears most questions in seconds.")}
      ${p(4, "span", "f-btn", "Start free trial →")}
      ${p(5, "div", "f-shot", "<div><span></span><span></span></div>")}
    </div>`],
  ["Features", `
    <div class="f-col">
      ${p(0, "span", "f-eb", "Why Tidewell")}
      ${p(1, "div", "f-h", "Answer more.<br>Hire less.")}
      ${p(2, "div", "f-t", "Every channel, an AI agent and your team's inbox in one place.")}
    </div>
    ${p(3, "div", "f-iso", iso)}
    ${p(4, "div", "f-tabs", ["Channels", "AI agent", "Inbox", "Insights"].map((t, i) => `<span${i ? "" : ' class="on"'}><i></i>${t}</span>`).join(""))}`],
  ["Proof", `
    ${p(0, "div", "", net, "position:absolute;inset:0")}
    ${p(0, "span", "f-eb", "Trusted by support teams", "position:relative")}
    ${p(1, "div", "f-h xl", "Real<br>teams", "position:relative;font-size:22px")}
    ${p(2, "div", "f-stats", [["38M+", "Questions answered"], ["71%", "Solved by AI"], ["9,000+", "Support teams"], ["4.8/5", "Average rating"]].map(([n, l]) => `<div><b>${n}</b><small>${l}</small></div>`).join(""))}`],
  ["Suite", `
    ${p(0, "span", "f-eb", "The Tidewell suite")}
    ${p(1, "div", "f-h", "Stop answering tickets.<br>Start resolving them.")}
    ${p(2, "span", "f-btn w", "Explore the suite →", "align-self:flex-start")}
    ${p(3, "div", "f-stk", `<span><i></i>Order status</span><span class="on"><i></i>Billing questions<em>81% resolved</em></span><span><i></i>Password resets</span>`)}`, "bl"],
  ["Platform", `
    <div class="f-col">
      ${p(0, "span", "f-eb", "One platform, all connected")}
      ${p(1, "div", "f-h", "Your whole support desk.<br>One place.")}
    </div>
    ${p(2, "div", "f-cards", [["AI agent", "Answers in your brand's voice."], ["Help center", "Articles your AI learns from."], ["Shared inbox", "Every channel, one queue."]].map(([t, d]) => `<div><i></i><b>${t}</b><small>${d}</small></div>`).join(""))}`, "wt"],
  ["Get started", `
    <div class="f-glow" style="background:radial-gradient(60% 50% at 50% 40%,rgba(53,99,255,.4),transparent 70%)"></div>
    <div class="f-col" style="flex:1;justify-content:center">
      ${p(0, "div", "f-h xl", "Answer your first<br>question today.")}
      ${p(1, "div", "f-t", "Set up in an afternoon. Free for 14 days.")}
      ${p(2, "span", "f-btn", "Start free trial →")}
    </div>
    ${p(3, "div", "f-ft", "<span>© 2026 Tidewell</span><span>Pricing · Docs · Status</span>")}`],
];

const board = `<div class="board" data-k="board">${frames
  .map(([name, body, tone]) =>
    `<div class="fr"><div class="fr-h"><span>${name}</span><span class="fr-st"><span class="n">Building</span><span class="y">Built</span></span></div><div class="fc${tone ? ` ${tone}` : ""}">${body}</div></div>`)
  .join("")}</div>`;

const convos: [string, string, string, string, string[], boolean?][] = [
  ["M", "", "Maya Chen", "Can I change the size on my order?", ["Chat", "AI draft ready"], true],
  ["L", " g", "Luis Ortega", "My invoice shows the wrong company name", ["Email", "AI draft ready"]],
  ["S", " v", "Sara Ahmed", "Does the Team plan cost per seat?", ["WhatsApp"]],
];

const app = `
<div class="app" data-k="app">
  <div class="cursor" data-k="cur" style="opacity:0"><svg viewBox="0 0 18 22"><path d="M2 1.5v17l4.6-4.2 2.9 6.4 2.6-1.2-2.9-6.2H15z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg></div>
  <div class="bar">
    <div class="dots"><i></i><i></i><i></i></div>
    <div class="proj">Tidewell ${ic.chev}</div>
    <div class="bar-r">
      <span class="bb ico">${ic.github}<b class="dot"></b></span>
      <span class="bb">${shareIcon}Export</span>
      <span class="bb"><span class="faces"><img src="/avatars/maya-lin.svg" alt="" width="18" height="18"><img src="/avatars/kofi-adu.svg" alt="" width="18" height="18"></span><b class="live"></b>Share</span>
      <div class="pub"><b class="live"></b><span>Publish</span></div>
    </div>
  </div>
  <div class="body">
    <div class="rail">${ic.logo}<span class="ri on" data-k="rPage">${layersIcon}</span><span class="ri" data-k="rCanvas">${canvasIcon}</span><span class="ri">${dataIcon}</span><span class="ri">${assetsIcon}</span><span class="ri">${statsIcon}</span><span class="sep"></span><span class="ri">${gearIcon}</span><span class="me">S</span></div>
    <div class="ol">
      <div class="ol-h">Layers${panelL}</div>
      <div class="ol-l" style="display:flex;justify-content:space-between;padding-right:14px">Pages${ic.plus}</div>
      <div class="ol-pg">${ic.chev}${pageIcon}Home</div>
      <div class="ol-ss">
        ${frames.map(([n], i) => `<span class="ol-s${i ? "" : " on"}"><i>${String(i + 1).padStart(2, "0")}</i>${n}</span>`).join("")}
        <span class="ol-s add"><i>+</i>Add section</span>
      </div>
    </div>
    <div class="main" data-k="main">
      <div class="tools">
        <span class="tb bare">${panelL}</span>
        <div class="mid">
          <span class="tb">${monitor}</span>
          <span class="tb addr"><span>${ic.file}<b data-k="pg" style="font-weight:inherit">Home</b><em>/</em></span>${reload}</span>
          <span class="pair"><span class="tb">${openIcon}</span><span class="tb">${fullIcon}</span></span>
        </div>
        <span class="tb bare">${moreIcon}</span>
        <span class="tb bare">${panelR}</span>
        <div class="ct">
          <span class="ct-t">Canvas</span>
          <span class="cp">${playIcon}Always playing</span>
          <div class="ct-r">
            <span class="cp">${ic.plus}Add frame</span>
            <span class="cp">${importIcon}Import</span>
            <span class="cp">${tidyIcon}Tidy</span>
            <div class="ct-i">${canvasTools}</div>
          </div>
        </div>
      </div>
      <div class="canvas">
        <div class="site tw">
          <div class="tw-glow blk" data-b="4"></div>
          <div class="tw-nav blk" data-b="1">
            <span class="tw-logo"><i></i>Tidewell</span>
            <span class="tw-links"><span>Features</span><span>Product</span><span>Customers</span><span>Pricing</span></span>
            <span class="tw-r"><span class="tw-ghost">Log in</span><span class="tw-btn">Get started →</span></span>
          </div>
          <div class="tw-hero blk" data-b="2">
            <span class="tw-badge"><b>★ 4.8 rating</b><span class="tw-faces"><i></i><i></i><i></i></span>2M+ questions answered</span>
            <h4>Support that<br>answers itself.</h4>
            <p>Tidewell's AI agent clears most questions in seconds, across chat, email and WhatsApp, and hands the rest to your team with a reply already written.</p>
            <span class="tw-btn lg">Start free trial →</span>
          </div>
          <div class="tw-shot blk" data-b="3">
            <div class="tw-app">
              <div class="tw-sb">
                <span class="tw-logo"><i></i>Tidewell</span>
                <span class="tw-it on">Inbox<em>24</em></span>
                <span class="tw-lb">AUTOMATE</span>
                <span class="tw-it">AI agent</span><span class="tw-it">Help center</span><span class="tw-it">Workflows</span>
              </div>
              <div class="tw-ls">
                <div class="tw-lh">Open conversations<span>24</span></div>
                ${convos.map(([l, c, n, m, tags, on], i) =>
                  `<div class="tw-cv${on ? " on" : ""}"><div class="tw-n"><span class="tw-av${c}">${l}</span>${n}<time>${[2, 6, 11][i]}m</time></div><p>${m}</p><div class="tw-tg">${tags.map((t) => `<span${t.startsWith("AI") ? ' class="ai"' : ""}>${t}</span>`).join("")}</div></div>`).join("")}
              </div>
              <div class="tw-cn">
                <div class="tw-ch"><div><b>Maya Chen</b><small>Order #20417 · Live chat</small></div><span>Resolve</span></div>
                <div class="tw-bub">Hi! Can I change the size on order #20417 to a medium?</div>
                <div class="tw-ai"><b>✦ TIDEWELL AI · DRAFT</b>Of course, Maya. It hasn't shipped yet, so I've switched it to a medium. Anything else?<small>Source: Help center › Changing an order</small></div>
              </div>
            </div>
          </div>
        </div>
        ${board}
      </div>
    </div>
    <aside class="chat">
      <div class="chat-h"><span class="tab on"><i></i>Tidewell page</span><span class="tab">Pricing ideas</span>${ic.plus}<span class="end">${ic.list}</span></div>
      <div class="msgs">
        <div class="m u go">An AI support desk that answers customers on chat, email and WhatsApp.</div>
        <div class="m a" data-m="1">
          <div class="who">${ic.star}Claude</div>
          Building a dark, calm page with the product front and centre.
          <ul class="steps" data-k="steps"><li>Navigation</li><li>Hero and headline</li><li>Inbox screenshot</li><li>Blue glow</li></ul>
        </div>
        <div class="m a" data-m="2">
          <div class="who">${ic.star}Claude</div>
          Laying out the rest of the page on the canvas, side by side.
          <ul class="steps" data-k="steps2">${frames.map(([n]) => `<li>${n}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="compose"><span class="ph p">Describe a change to the page</span><span class="ph c">Describe a design for the canvas</span><div class="row">${ic.plus}${ic.grid}<span class="model">${ic.star}Default High ${ic.chev}</span><span class="mic">${ic.mic}</span></div></div>
    </aside>
  </div>
</div>
`;

export default function AppWindow({ shown = 600 }: { shown?: number }) {
  const fitRef = useRef<HTMLDivElement>(null);
  const innRef = useRef<HTMLDivElement>(null);

  // Scale the 1120px window to the box's width.
  useEffect(() => {
    const fit = fitRef.current, inn = innRef.current;
    if (!fit || !inn) return;
    const scale = () => {
      const s = Math.min(1, fit.clientWidth / 1120);
      inn.style.transform = `scale(${s})`;
      fit.style.height = `${shown * s}px`;
    };
    scale();
    const ro = new ResizeObserver(scale);
    ro.observe(fit);
    return () => ro.disconnect();
  }, [shown]);

  // The loop: build the page block by block, open the Canvas from the rail, build the
  // other sections there in overlapping turns. Paused while the window is off screen.
  useEffect(() => {
    const root = innRef.current;
    if (!root) return;
    const q = (k: string) => root.querySelector<HTMLElement>(`[data-k="${k}"]`)!;
    const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
    const app = q("app"), cur = q("cur"), main = q("main"), pg = q("pg");
    const rPage = q("rPage"), rCanvas = q("rCanvas");
    const lis = all('[data-k="steps"] li'), lis2 = all('[data-k="steps2"] li');
    const frs = all(".fr");
    const m = (n: number) => root.querySelector<HTMLElement>(`[data-m="${n}"]`)!;
    const b = (n: number) => root.querySelector<HTMLElement>(`[data-b="${n}"]`)!;

    const showBoard = (on: boolean) => {
      main.classList.toggle("board-on", on);
      app.classList.toggle("cv", on);
      rCanvas.classList.toggle("on", on);
      rPage.classList.toggle("on", !on);
      pg.textContent = on ? "Canvas" : "Home";
    };
    const final = () => {
      all(".blk,.m,.fr").forEach((e) => e.classList.add("go"));
      frs.forEach((e) => e.classList.add("done"));
      [...lis, ...lis2].forEach((e) => e.classList.add("ok"));
      showBoard(true);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      final();
      return;
    }

    let dead = false;
    let active = true;
    const w = window as any;
    const stop = w.originkitMotion?.watch(root, ({ active: a }: { active: boolean }) => { active = a; });
    // Waits that also hold while the window is off screen, and end when it goes.
    const wait = (ms: number) =>
      new Promise<void>((res, rej) => {
        const t0 = Date.now();
        let held = 0, last = t0;
        const tick = () => {
          if (dead) return rej(new Error("gone"));
          const now = Date.now();
          if (!active) held += now - last;
          last = now;
          if (now - t0 - held >= ms) return res();
          setTimeout(tick, Math.min(50, ms));
        };
        tick();
      });
    const rel = (el: HTMLElement) => {
      const c = app.getBoundingClientRect(), r = el.getBoundingClientRect(), s = c.width / app.offsetWidth;
      return { x: (r.left - c.left) / s, y: (r.top - c.top) / s, w: r.width / s, h: r.height / s };
    };
    const moveTo = (el: HTMLElement, dx: number, dy: number) => {
      const r = rel(el);
      cur.style.transform = `translate(${r.x + dx}px,${r.y + dy}px)`;
    };
    const click = async () => { cur.classList.add("press"); await wait(140); cur.classList.remove("press"); };
    const reset = () => {
      all(".blk,.m.a,.fr").forEach((e) => e.classList.remove("go", "done"));
      [...lis, ...lis2].forEach((e) => e.classList.remove("ok"));
      showBoard(false);
      cur.style.transform = "translate(560px,520px)";
    };
    const finish = async (i: number) => {
      await wait(1700);
      frs[i].classList.add("done");
      lis2[i].classList.add("ok");
    };

    const run = async () => {
      await wait(1200);
      cur.style.opacity = "1";
      for (;;) {
        reset(); await wait(600);
        m(1).classList.add("go"); await wait(500);
        for (let i = 1; i <= 4; i++) { b(i).classList.add("go"); await wait(380); lis[i - 1].classList.add("ok"); await wait(320); }
        await wait(700);
        moveTo(rCanvas, 6, 8); await wait(1100); await click();
        showBoard(true); await wait(450);
        m(2).classList.add("go"); await wait(300);
        for (let i = 0; i < frs.length; i++) {
          frs[i].classList.add("go");
          finish(i).catch(() => {});
          await wait(420);
        }
        await wait(1500);
        moveTo(frs[1], 120, 110); await wait(3400);
      }
    };
    final();
    run().catch(() => {});
    return () => { dead = true; stop?.(); };
  }, []);

  return (
    <div className="aw-fit" ref={fitRef} aria-hidden="true" style={{ aspectRatio: `1120 / ${shown}`, maxHeight: shown }}>
      <style>{css}</style>
      <div className="aw-in" ref={innRef} dangerouslySetInnerHTML={{ __html: app }} />
    </div>
  );
}
