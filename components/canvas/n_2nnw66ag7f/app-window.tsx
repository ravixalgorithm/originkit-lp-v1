"use client";

import { useEffect, useRef, useState } from "react";
import { ic } from "@/components/originkit/ui/inbox-hero/icons";

// This design's own copy of the OriginKit app window (from n_nq1zhslhqm-app-window), with
// its left rail made real: Layers, Canvas, Assets, Data and Analytics are buttons, and each
// switches the panel's main area to that view, as the app does. Layers shows the page tree
// and the live preview; Canvas the page's sections side by side; Assets the site's files;
// Data a collection's entries; Analytics the published site's numbers. Until the visitor
// picks one, it plays its own loop: the page builds, then the cursor goes down the rail and
// opens each view in turn. A small "Try the rail" hint points at it and fades after the
// first click. Only transform and opacity move.

const css = `
.aw-fit{position:relative;width:100%;overflow:hidden;border-radius:var(--r-card) var(--r-card) 0 0}
.aw-in{position:absolute;left:0;top:0;width:1120px;transform-origin:0 0;
  --b0:#131314;--b1:#1E1E1F;--b2:#242426;--b3:#29292B;--b4:#2F2F31;--b5:#363638;--b6:#3D3D40;--bi:#0F0F10;
  --l1:#2A2A2C;--l2:#303032;--l3:#404041;--l4:#4E4E51;
  --t1:#EBEBEB;--t2:#D3D3D5;--t3:#8A8C90;--t4:#77777A;--ok:#5CC98A;--warn:#E8B04A;--act:#F2F2F2;--act-fg:#141414}
.aw-in svg{display:block;flex:none}
.aw-in .app{background:var(--b0);box-shadow:none;grid-template-rows:44px minmax(0,1fr) 28px;color:var(--t2);
  font:13px/1.45 var(--sans);letter-spacing:-.01em;font-feature-settings:'cv01','cv05','cv09','cv11','ss03','ss07'}
.aw-in .cursor{z-index:10}
.aw-in .cursor.press svg{transform:scale(.84)}
.aw-in .blk{opacity:0;transform:translateY(10px)}
.aw-in .blk.go{opacity:1;transform:none}
.aw-in .ib{width:32px;height:32px;display:grid;place-items:center;border-radius:10px;color:var(--t3)}
.aw-in .ib svg{width:16px;height:16px}

/* Tab strip: the lights, Back / Forward / Home, the project's tab in front, then the top actions. */
.aw-in .ts{position:relative;z-index:1;display:flex;align-items:center;padding:0 8px 0 0;background:var(--b0);font-size:13px;color:var(--t3)}
.aw-in .lt{position:absolute;left:16px;top:16px;display:flex;gap:8px}
.aw-in .lt i{width:12px;height:12px;border-radius:50%;background:#3c3c3f}
.aw-in .tbb{width:30px;height:30px;display:grid;place-items:center;border-radius:10px;color:var(--t4)}
.aw-in .tbb svg{width:16px;height:16px}
.aw-in .tbb.off{color:var(--l4)}
.aw-in .tbb.back{margin-left:84px}
.aw-in .tbb.home{margin:0 4px 0 10px}
.aw-in .tbb.new{margin-left:5px;color:var(--t3)}
.aw-in .tab{position:relative;width:220px;flex:none;display:flex;align-items:center;gap:10px;padding:0 9px 0 14px;color:var(--t3);white-space:nowrap}
.aw-in .tab span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}
.aw-in .tab.on{z-index:2;align-self:flex-start;height:28px;margin:7px 0 0 14px;padding:0 5px 0 14px;color:var(--t1);
  background:var(--b1);border:1px solid var(--l2);border-bottom:0;border-radius:10px 10px 0 0}
.aw-in .tab.on::after{content:"";position:absolute;z-index:-2;top:100%;left:-1px;right:-1px;height:10px;background:var(--b1)}
.aw-in .tab.on::before{content:"";position:absolute;z-index:-1;top:100%;left:-10px;right:-10px;height:10px;
  --ft:transparent 9px,var(--l2) 9px,var(--l2) 10px,var(--b1) 10.5px;
  background:radial-gradient(circle at 0 0,var(--ft)) left top/10px 10px no-repeat,radial-gradient(circle at 100% 0,var(--ft)) right top/10px 10px no-repeat}
.aw-in .tab.on + .tab{height:30px;padding-left:17px;background:linear-gradient(var(--l3),var(--l3)) right 0 top 8px/1px 14px no-repeat}
.aw-in .tx{width:20px;height:20px;display:grid;place-items:center;border-radius:8px;color:var(--t1)}
.aw-in .tx svg{width:14px;height:14px}
.aw-in .tsp{flex:1}
.aw-in .ta{display:flex;align-items:center;gap:6px}
.aw-in .ob{height:30px;display:flex;align-items:center;gap:8px;padding:0 11px;border-radius:10px;background:var(--b1);border:1px solid var(--l2);color:var(--t1);font-size:13.5px;white-space:nowrap}
.aw-in .ob svg{width:16px;height:16px}
.aw-in .ob.gh{position:relative;width:30px;padding:0;justify-content:center;color:var(--t2)}
.aw-in .ob.gh b{position:absolute;top:-2px;right:-2px;width:8px;height:8px;border-radius:50%;background:var(--warn);box-shadow:0 0 0 2px var(--b0)}
.aw-in .ob.sh{padding-left:6px}
.aw-in .fcs{display:flex}
.aw-in .fcs img{width:20px;height:20px;border-radius:50%;object-fit:cover;background:var(--b4);box-shadow:0 0 0 2px var(--b1);display:block}
.aw-in .fcs img+img{margin-left:-6px}
.aw-in .pb{height:30px;display:flex;align-items:center;padding:0 12px;border-radius:10px;background:var(--act);color:var(--act-fg);font-weight:500;font-size:13.5px}

/* Rail and the one panel beside it. The rail's five views are real buttons. */
.aw-in .bdy{display:grid;grid-template-columns:56px minmax(0,1fr);min-height:0}
.aw-in .rl{position:relative;z-index:6;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 0 10px;color:var(--t3)}
.aw-in .rl .logo{width:26px;height:auto;margin-bottom:6px}
.aw-in .rs{width:24px;height:0;margin:4px 0;border-top:1px solid var(--l2)}
.aw-in .ri{width:36px;height:36px;display:grid;place-items:center;border-radius:10px}
.aw-in .ri svg{width:18px;height:18px;transition:transform .2s var(--ease)}
.aw-in .ri.on{background:var(--b3);color:var(--t1);box-shadow:inset 0 0 0 1px var(--l2)}
.aw-in button.ri{position:relative;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;transition:transform .15s var(--ease)}
.aw-in button.ri.on{background:var(--b3);color:var(--t1)}
.aw-in button.ri::after{content:"";position:absolute;inset:-3px -10px}
.aw-in button.ri:hover{color:var(--t1)}
.aw-in button.ri:hover svg{transform:scale(1.08)}
.aw-in button.ri:active{transform:scale(.92)}
.aw-in button.ri:focus-visible{outline:2px solid var(--accent-2);outline-offset:2px}
.aw-in .rl-ind{position:absolute;left:0;top:0;width:3px;height:20px;border-radius:0 3px 3px 0;background:var(--accent);
  box-shadow:0 0 10px rgba(253,90,30,.7);transition:transform .45s var(--ease)}
.aw-in .ws{position:relative;display:grid;grid-template-columns:240px minmax(0,1fr) 320px;min-height:0;margin-right:8px;
  border:1px solid var(--l2);border-radius:14px;background:linear-gradient(90deg,transparent 226px,var(--b1) 0) top/100% 48px no-repeat}

/* Layers card: pages, then the page's tree. */
.aw-in .ly{position:relative;z-index:3;margin:-1px 0 -1px -1px;min-height:0;display:grid;grid-template-rows:48px minmax(0,1fr);
  background:var(--b2);border:1px solid var(--l3);border-radius:14px 14px 0 14px;font-size:13.5px;transition:opacity .3s}
.aw-in .app.ov .ly{opacity:0}
.aw-in .ly-h{position:relative;display:flex;align-items:center;gap:6px;padding:0 8px 0 16px}
.aw-in .ly-h::before{content:"";position:absolute;left:14px;right:14px;bottom:0;height:1px;border-radius:1px;background:var(--l3)}
.aw-in .ly-h b{flex:1;font-weight:500;color:var(--t1)}
.aw-in .ly-h .ib,.aw-in .ly-s .ib{width:26px;height:26px}
.aw-in .ly-h .ib svg,.aw-in .ly-s .ib svg{width:14px;height:14px}
.aw-in .ly-b{padding:6px 6px 16px;overflow:hidden}
.aw-in .ly-s{display:flex;align-items:center;justify-content:space-between;height:32px;margin-top:6px;padding:0 2px 0 10px;font-size:12px;font-weight:500;color:var(--t3)}
.aw-in .ly-pp{display:grid;gap:2px;padding-bottom:8px;border-bottom:1px solid var(--l3)}
.aw-in .lp{display:flex;align-items:center;gap:8px;height:28px;padding:0 10px;border-radius:10px;color:#AFB0B3}
.aw-in .lp svg{width:14px;height:14px;color:var(--t4)}
.aw-in .lp.on{background:var(--b5);color:var(--t1);font-weight:500}
.aw-in .lp.on svg{color:var(--t1)}
.aw-in .ltr,.aw-in .ly-pp{grid-template-columns:minmax(0,1fr)}
.aw-in .ltr{display:grid;gap:2px}
.aw-in .lr{position:relative;display:flex;align-items:center;gap:4px;height:28px;padding:0 4px 0 calc(4px + var(--d,0) * 14px);border-radius:10px;color:var(--t2)}
.aw-in .lr .cv{width:18px;height:18px;display:grid;place-items:center;color:var(--t3)}
.aw-in .lr .cv svg{width:12px;height:12px}
.aw-in .lr .cv.o svg{transform:rotate(90deg)}
.aw-in .lr .cv.no{visibility:hidden}
.aw-in .lr > svg{width:14px;height:14px;color:var(--t3)}
.aw-in .lr span{flex:1;min-width:0;margin-left:4px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.aw-in .lr.f > svg{color:var(--t2)}
.aw-in .lr.f span{font-weight:500;color:var(--t1)}
.aw-in .lr.on{background:var(--b5);color:var(--t1)}
.aw-in .lr i.g{position:absolute;top:-1px;bottom:-1px;left:13px;width:1px;background:var(--l3)}

/* The preview column: its bar (device, address, the open pair, more) over the page. */
.aw-in .cc{display:grid;grid-template-rows:48px minmax(0,1fr);min-width:0;min-height:0;border-right:1px solid var(--l1)}
.aw-in .cb{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 10px;background:var(--b1)}
.aw-in .cb-c{display:flex;align-items:center;gap:6px}
.aw-in .cb-r{display:flex;justify-content:flex-end}
.aw-in .cb .ib{color:var(--t2)}
.aw-in .cb-c .ib{width:28px;height:28px}
.aw-in .cb-c .ib svg{width:15px;height:15px}
.aw-in .adr{display:flex;align-items:center;width:200px;height:28px;border-radius:10px;background:var(--b2);border:1px solid var(--l3)}
.aw-in .adr-b{flex:1;min-width:0;display:flex;align-items:center;gap:6px;padding:0 6px 0 10px;font-size:12px;color:var(--t1)}
.aw-in .adr-b em{flex:1;font-style:normal;color:var(--t3)}
.aw-in .adr svg{width:13px;height:13px;color:var(--t3)}
.aw-in .sep{width:1px;height:14px;background:var(--l3)}
.aw-in .rld{width:28px;height:100%;display:grid;place-items:center}
.aw-in .pr{display:flex;align-items:center;height:28px;margin-left:2px;border-radius:10px;background:var(--b2);border:1px solid var(--l3)}
.aw-in .pr span{width:30px;height:26px;display:grid;place-items:center;color:var(--t2)}
.aw-in .pr svg{width:15px;height:15px}
.aw-in .pv{position:relative;overflow:hidden;background:#0a0a0b;color:#fff;font-family:var(--sans);letter-spacing:normal;font-feature-settings:normal}

/* Chat: tabs, the thread, the box. */
.aw-in .ch{display:grid;grid-template-rows:48px minmax(0,1fr) auto;min-height:0;background:var(--b0);border-radius:0 13px 13px 0;overflow:hidden}
.aw-in .chb{display:flex;align-items:center;gap:4px;padding:0 8px 0 10px}
.aw-in .ct{height:30px;display:flex;align-items:center;gap:6px;padding:0 11px;border-radius:10px;background:var(--b1);color:var(--t3);font-size:13.5px;white-space:nowrap}
.aw-in .ct.on{background:var(--b3);color:var(--t1);box-shadow:inset 0 0 0 1px var(--l2)}
.aw-in .chb .tsp{flex:1}
.aw-in .thr{display:flex;flex-direction:column;gap:12px;padding:12px 18px 14px;overflow:hidden;min-height:0}
.aw-in .m{opacity:0;transform:translateY(8px);max-height:none;overflow:visible;transition:opacity .45s var(--ease),transform .45s var(--ease)}
.aw-in .m.go{opacity:1;transform:none}
.aw-in .m.u{align-self:flex-end;max-width:86%;padding:10px 14px;border-radius:16px;background:var(--b2);border:1px solid var(--l2);color:var(--t1);font-size:14px;line-height:1.45}
.aw-in .m.a{display:grid;gap:8px;color:var(--t2);font-size:13.5px;line-height:1.45}
.aw-in .tht{display:flex;align-items:center;gap:6px;color:var(--t3);font-size:12.5px}
.aw-in .tht .st{width:14px;height:14px}
.aw-in .stp{list-style:none;display:grid;gap:5px;font-size:13px;color:var(--t3)}
.aw-in .stp[data-k="steps2"]{grid-template-columns:1fr 1fr;column-gap:12px}
.aw-in .stp li{display:flex;align-items:center;gap:8px;transition:color .3s}
.aw-in .stp li i{position:relative;width:14px;height:14px;flex:none;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--l4);transition:box-shadow .3s}
.aw-in .stp li i svg{position:absolute;inset:0;width:14px;height:14px;color:var(--ok);opacity:0;transform:scale(.6);transition:opacity .3s,transform .3s var(--ease)}
.aw-in .stp li.ok{color:var(--t1)}
.aw-in .stp li.ok i{box-shadow:inset 0 0 0 1.5px transparent}
.aw-in .stp li.ok i svg{opacity:1;transform:none}
.aw-in .cmp{margin:0 12px 12px;padding:14px;border-radius:22px;background:var(--b2);border:1px solid var(--l3)}
.aw-in .cmp-t{height:52px;padding:4px 8px 0;font-size:15px;line-height:1.5;color:var(--t3)}
.aw-in .cmp-t .c{display:none}
.aw-in .app.cv .cmp-t .p{display:none}
.aw-in .app.cv .cmp-t .c{display:inline}
.aw-in .cmp-r{display:flex;align-items:center;gap:4px;margin-top:6px}
.aw-in .cmp-r .tl{width:28px;height:28px;display:grid;place-items:center;border-radius:50%;background:var(--b4);color:var(--t2)}
.aw-in .cmp-r .tl svg{width:15px;height:15px}
.aw-in .cmp-r .tl.md svg{width:14px;height:14px}
.aw-in .cmp-r .tsp{flex:1}
.aw-in .mdl{display:flex;align-items:center;gap:5px;height:28px;padding:0 6px;font-size:12px;color:var(--t2);white-space:nowrap}
.aw-in .mdl .st{width:13px;height:13px}
.aw-in .mdl svg:last-child{width:12px;height:12px;color:var(--t3)}
.aw-in .snd{width:28px;height:28px;display:grid;place-items:center;border-radius:50%;background:var(--act);color:var(--act-fg)}
.aw-in .snd svg{width:15px;height:15px}

/* Status bar: from the panel's left edge to its right. */
.aw-in .stb{display:flex;align-items:center;gap:16px;padding:0 8px 0 56px;font-size:12px;color:var(--t3);white-space:nowrap}
.aw-in .stb span{display:inline-flex;align-items:center;gap:6px}
.aw-in .stb svg{width:13px;height:13px}
.aw-in .stb .on{color:var(--t2)}
.aw-in .stb .ok svg{color:var(--ok)}
.aw-in .stb i{width:6px;height:6px;border-radius:50%;background:var(--ok)}
.aw-in .stb em{font-style:normal;color:var(--t4)}
.aw-in .stb .u{color:var(--t3)}

/* The views the rail opens over the Layers card and the preview: each its bar, then its board. */
.aw-in .vw{position:absolute;z-index:4;left:0;top:0;bottom:0;right:320px;display:grid;grid-template-rows:48px minmax(0,1fr);
  border-radius:13px 0 0 13px;overflow:hidden;border-right:1px solid var(--l1);background:var(--b1);
  opacity:0;transform:scale(.985);transform-origin:50% 0;pointer-events:none;transition:opacity .35s var(--ease),transform .45s var(--ease)}
.aw-in .vw.on{opacity:1;transform:none}
.aw-in .vi{opacity:0;transform:translateY(8px);transition:opacity .45s var(--ease),transform .45s var(--ease)}
.aw-in .vw.on .vi{opacity:1;transform:none;transition-delay:calc(.08s + var(--i,0) * 55ms)}
.aw-in .bo-b{display:flex;align-items:center;gap:4px;padding:0 10px}
.aw-in .bo-b b{margin-left:6px;font-weight:500;font-size:13.5px;color:var(--t1)}
.aw-in .bo-b .cn{margin-left:8px;color:var(--t4);font-size:13px}
.aw-in .bo-b .tsp{flex:1}
.aw-in .bo-b .ib{color:var(--t2)}
.aw-in .lb{height:32px;display:flex;align-items:center;gap:7px;padding:0 12px 0 10px;margin-right:2px;border-radius:10px;background:var(--b2);border:1px solid var(--l3);color:var(--t1);font-size:13.5px;white-space:nowrap}
.aw-in .lb svg{width:15px;height:15px}
.aw-in .lb + .ib{margin-left:6px}
.aw-in .sr{height:32px;width:190px;display:flex;align-items:center;gap:7px;padding:0 10px;margin-right:6px;border-radius:10px;background:var(--b2);border:1px solid var(--l3);color:var(--t3);font-size:13px}
.aw-in .sr svg{width:14px;height:14px}
.aw-in .brd{position:relative;overflow:hidden;background:var(--bi)}
.aw-in .vbd{position:relative;overflow:hidden;background:var(--bi);padding:18px 20px}
.aw-in .vs{display:flex;align-items:center;gap:8px;height:24px;margin-bottom:10px;font-size:12px;font-weight:500;color:var(--t3)}
.aw-in .vs em{font-style:normal;font-weight:400;color:var(--t4)}

/* Canvas */
.aw-in .bw{position:absolute;left:0;top:0;width:calc(100% / .74);height:calc(100% / .74);transform:scale(.74);transform-origin:0 0;padding:28px 24px}
.aw-in .grp{position:relative;padding:48px 18px 18px;border-radius:20px;border:1px dashed var(--l3);background:rgba(255,255,255,.02)}
.aw-in .gt{position:absolute;left:16px;top:12px;height:30px;display:flex;align-items:center;gap:8px;padding:0 12px;border-radius:10px;
  border:1px solid var(--l2);background:var(--b2);color:var(--t1);font-size:15px}
.aw-in .gt svg{width:17px;height:17px;color:var(--t3)}
.aw-in .gt em{font-style:normal;color:var(--t4)}
.aw-in .frs{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:226px;gap:22px}
.aw-in .fr{display:flex;flex-direction:column;gap:6px;opacity:0;transform:translateY(8px) scale(.98);
  transition:opacity .45s var(--ease),transform .45s var(--ease)}
.aw-in .fr.go{opacity:1;transform:none}
.aw-in .fr:not(.go){transition:none}
.aw-in .fr-h{display:flex;align-items:center;gap:7px;height:22px;font-size:14px;color:var(--t3)}
.aw-in .fr-h > svg{width:16px;height:16px}
.aw-in .fr-h > span:first-of-type{flex:1}
.aw-in .fr-st{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--t3)}
.aw-in .fr-st::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--accent-2);animation:awPulse 1s ease-in-out infinite}
.aw-in .fr-st .y{display:none}
.aw-in .fr.done .fr-st{color:var(--ok)}
.aw-in .fr.done .fr-st::before{background:var(--ok);animation:none}
.aw-in .fr.done .fr-st .n{display:none}
.aw-in .fr.done .fr-st .y{display:inline}
.aw-in .fr.go:not(.done) .fc{box-shadow:0 0 0 1.5px rgba(255,173,47,.55)}
@keyframes awPulse{50%{opacity:.35}}

.aw-in .fc{position:relative;flex:1;min-height:0;border-radius:6px;padding:12px;overflow:hidden;outline:1px solid var(--l2);
  display:flex;flex-direction:column;gap:6px;transition:box-shadow .3s;font-family:var(--sans);letter-spacing:normal;font-feature-settings:normal;
  background:#0a0a0b;color:#fff}
.aw-in .fc.bl{background:linear-gradient(180deg,#3563ff 0%,#7f9dff 60%,#c4d2ff 100%)}
.aw-in .fc.wt{background:#fff;color:#0e142f}
.aw-in .pc{opacity:0;transform:translateY(6px);transition:opacity .5s var(--ease),transform .5s var(--ease);
  transition-delay:calc(var(--i) * 170ms)}
.aw-in .fr.go .pc{opacity:1;transform:none}
.aw-in .fr:not(.go) .pc{transition:none}

/* Assets: the site's images, then its colours. */
.aw-in .as-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:18px}
.aw-in .at{display:flex;flex-direction:column;gap:7px;min-width:0}
.aw-in .at-i{position:relative;height:92px;border-radius:8px;overflow:hidden;outline:1px solid var(--l2);background:#0a0a0b;display:grid;place-items:center;
  font-family:var(--sans);letter-spacing:normal;color:#fff}
.aw-in .at.on .at-i{outline:2px solid rgba(255,173,47,.75);outline-offset:1px}
.aw-in .at-n{display:flex;justify-content:space-between;gap:8px;font-size:12px;color:var(--t2);white-space:nowrap}
.aw-in .at-n span{overflow:hidden;text-overflow:ellipsis}
.aw-in .at-n em{font-style:normal;color:var(--t4)}
.aw-in .at-i .f-net{right:auto;left:50%;top:50%;width:88px;height:88px;transform:translate(-50%,-50%)}
.aw-in .at-i .f-iso{position:absolute;inset:6px}
.aw-in .at-i .f-shot{align-self:end;height:64px;width:80%;margin:0}
.aw-in .at-i .tw-faces{transform:scale(2.4)}
.aw-in .as-c{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
.aw-in .sw{display:flex;align-items:center;gap:9px;min-width:0;padding:8px;border-radius:10px;background:var(--b1);border:1px solid var(--l2);font-size:12px;color:var(--t1);white-space:nowrap}
.aw-in .sw i{width:26px;height:26px;flex:none;border-radius:6px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}
.aw-in .sw small{display:block;font:11px/1.3 var(--mono);color:var(--t4)}

/* Data: a collection's entries as a table. */
.aw-in .ctb{display:flex;gap:2px;margin-left:12px;padding:2px;border-radius:10px;background:var(--b2);border:1px solid var(--l3)}
.aw-in .ctb span{height:26px;display:flex;align-items:center;gap:6px;padding:0 10px;border-radius:8px;font-size:12.5px;color:var(--t3)}
.aw-in .ctb span.on{background:var(--b5);color:var(--t1)}
.aw-in .ctb em{font-style:normal;color:var(--t4);font-size:11.5px}
.aw-in .vbd.dt{padding:0}
.aw-in .dr{display:grid;grid-template-columns:34px 150px 128px minmax(0,1fr) 100px 76px;align-items:center;height:44px;padding:0 12px 0 8px;border-bottom:1px solid var(--l1);font-size:12.5px;color:var(--t2)}
.aw-in .dr.h{height:36px;font-size:11.5px;font-weight:500;color:var(--t4);background:var(--b1)}
.aw-in .dr > span{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;padding-right:12px}
.aw-in .dr .nm{display:flex;align-items:center;gap:8px;color:var(--t1);font-weight:500}
.aw-in .dr .tw-av{width:20px;height:20px;flex:none;font-size:9px}
.aw-in .dr .bx{width:14px;height:14px;margin-left:6px;border-radius:4px;box-shadow:inset 0 0 0 1.5px var(--l4)}
.aw-in .dr.on{background:rgba(255,255,255,.035)}
.aw-in .dr.on .bx{background:var(--t1);box-shadow:none}
.aw-in .dr q{color:var(--t3)}
.aw-in .pl{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 8px;border-radius:999px;background:var(--b2);font-size:11.5px;color:var(--t2)}
.aw-in .pl::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--ok)}
.aw-in .pl.d::before{background:var(--warn)}
.aw-in .dr time{color:var(--t4)}
.aw-in .dfoot{display:flex;align-items:center;gap:8px;height:40px;padding:0 16px;font-size:12px;color:var(--t4)}

/* Analytics: the published site's numbers. */
.aw-in .vbd.an{display:grid;gap:14px;align-content:start}
.aw-in .an-s{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.aw-in .kc{padding:12px 14px;border-radius:12px;background:var(--b1);border:1px solid var(--l2)}
.aw-in .kc small{display:block;font-size:12px;color:var(--t3)}
.aw-in .kc b{display:flex;align-items:baseline;gap:8px;margin-top:6px;font:500 22px/1 var(--sans);letter-spacing:-.02em;color:var(--t1)}
.aw-in .kc b em{font:400 11.5px/1 var(--sans);font-style:normal;letter-spacing:0;color:var(--ok)}
.aw-in .an-c{padding:12px 14px 10px;border-radius:12px;background:var(--b1);border:1px solid var(--l2)}
.aw-in .an-h{display:flex;align-items:center;gap:14px;font-size:12.5px;color:var(--t2)}
.aw-in .an-h b{flex:1;font-weight:500;color:var(--t1)}
.aw-in .an-h span{display:flex;align-items:center;gap:6px;color:var(--t3)}
.aw-in .an-h i{width:8px;height:2px;border-radius:1px;background:var(--accent)}
.aw-in .an-h i.p{background:var(--l4)}
.aw-in .an-c svg{width:100%;height:138px;margin-top:8px}
.aw-in .an-c .gr{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(.12);opacity:0;transition:transform .9s var(--ease),opacity .5s}
.aw-in .vw.on .an-c .gr{transform:none;opacity:1;transition-delay:.18s}
.aw-in .an-x{display:flex;justify-content:space-between;margin-top:4px;font:11px/1 var(--mono);color:var(--t4)}
.aw-in .an-l{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.aw-in .lc{padding:12px 14px;border-radius:12px;background:var(--b1);border:1px solid var(--l2)}
.aw-in .lc > b{display:block;margin-bottom:6px;font-weight:500;font-size:12.5px;color:var(--t1)}
.aw-in .br{position:relative;display:flex;align-items:center;justify-content:space-between;height:26px;padding:0 8px;font-size:12px;color:var(--t2)}
.aw-in .br i{position:absolute;inset:2px 0;border-radius:6px;background:rgba(253,90,30,.16);transform-origin:0 50%;transform:scaleX(0);transition:transform .8s var(--ease)}
.aw-in .vw.on .br i{transform:scaleX(var(--w));transition-delay:calc(.25s + var(--j) * 80ms)}
.aw-in .br span,.aw-in .br em{position:relative}
.aw-in .br em{font:11.5px/1 var(--mono);font-style:normal;color:var(--t3)}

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
.aw-in .tw-glow{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(38% 34% at 4% 32%,rgba(53,99,255,.4),transparent 70%),radial-gradient(40% 36% at 98% 50%,rgba(53,99,255,.3),transparent 70%),radial-gradient(60% 40% at 50% 92%,rgba(70,115,255,.6),transparent 70%)}
.aw-in .tw-glow.go{animation:twGlow 6.8s ease-in-out infinite}
@keyframes twGlow{50%{opacity:.7;transform:scale(1.03)}}
@media (prefers-reduced-motion:reduce){.aw-in .tw-glow.go{animation:none}}
.aw-in .tw-faces{display:flex}
.aw-in .tw-faces i{width:13px;height:13px;border-radius:50%;border:1.5px solid #141828;margin-left:-4px;background:#d39a6a}
.aw-in .tw-faces i:first-child{margin-left:0;background:#7fb59a}.aw-in .tw-faces i:last-child{background:#9b8cf0}
.aw-in .tw-nav{position:relative;display:flex;align-items:center;gap:14px;padding:14px 18px;font-size:10px;color:#c9cde0;white-space:nowrap}
.aw-in .tw-logo{display:flex;align-items:center;gap:7px;font-weight:600;font-size:12.5px;color:#fff}
.aw-in .tw-logo i{width:17px;height:17px;border-radius:5px;background:linear-gradient(135deg,#6b8fff,#3563ff)}
.aw-in .tw-links{display:flex;gap:11px}
.aw-in .tw-r{margin-left:auto;display:flex;gap:6px}
.aw-in .tw-ghost{background:#1b1c22;color:#fff;padding:6px 10px;border-radius:7px}
.aw-in .tw-btn{background:#3563ff;color:#fff;padding:6px 10px;border-radius:7px;font-weight:500;box-shadow:0 6px 16px -8px rgba(53,99,255,.9)}
.aw-in .tw-hero{position:relative;text-align:center;padding-top:24px;display:flex;flex-direction:column;align-items:center}
.aw-in .tw-badge{display:inline-flex;align-items:center;gap:7px;padding:3px 10px 3px 3px;border:1px solid #2a3150;border-radius:999px;background:rgba(20,24,40,.7);font-size:9px;color:#c9cde0}
.aw-in .tw-badge b{background:#3563ff;color:#fff;border-radius:999px;padding:3px 8px;font-weight:500}
.aw-in .tw-hero h4{margin-top:14px;font:600 38px/1.04 var(--sans);letter-spacing:-.045em;color:#fff}
.aw-in .tw-hero p{margin-top:11px;max-width:52ch;padding:0 20px;font-size:10.5px;line-height:1.55;color:#a4abc4}
.aw-in .tw-btn.lg{margin-top:16px;padding:9px 15px;font-size:11px}
.aw-in .tw-shot{position:relative;margin:24px 18px 0;padding:6px 6px 0;border:1px solid rgba(160,180,255,.32);border-bottom:0;border-radius:12px 12px 0 0;background:rgba(255,255,255,.07);
  -webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent)}
.aw-in .tw-shot::before{content:"";position:absolute;top:-1px;left:18%;right:18%;height:1.5px;background:linear-gradient(90deg,transparent,#dfe8ff,transparent)}
.aw-in .tw-app{display:grid;grid-template-columns:96px 150px 1fr;height:230px;background:#eef0f6;border-radius:7px 7px 0 0;overflow:hidden;color:#0e142f;font-size:8px}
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
.aw-in .tw-ai{margin:0 10px 0 auto;width:78%;border:1px solid #a9bcff;background:#f3f6ff;border-radius:8px;padding:7px 9px;font-size:7.5px;line-height:1.45}
.aw-in .tw-ai b{display:block;font-size:6px;letter-spacing:.1em;color:#3563ff;margin-bottom:3px}
.aw-in .tw-ai small{display:block;margin-top:4px;font-size:6.5px;color:#8a90a8}

/* The hint beside the rail: unscaled, placed by the window's scale (--s), gone after the first pick. */
.aw-hint{position:absolute;z-index:6;left:calc(var(--s,1) * 60px + 8px);top:calc(var(--s,1) * 205px);transform:translateY(-50%);pointer-events:none;
  transition:opacity .45s var(--ease),transform .45s var(--ease)}
.aw-hint.gone{opacity:0;transform:translate(-10px,-50%)}
.aw-hint span{display:flex;align-items:center;gap:7px;height:30px;padding:0 13px 0 9px;border-radius:999px;background:rgba(18,18,19,.94);
  border:1px solid rgba(255,173,47,.5);box-shadow:0 12px 30px -12px rgba(253,90,30,.6);font:500 12.5px/1 var(--sans);color:var(--ink);white-space:nowrap}
.aw-hint svg{width:14px;height:14px;flex:none;color:var(--accent-2)}
@media (prefers-reduced-motion:no-preference){
  .aw-hint span{animation:aw-hin .7s 2.8s var(--ease) both,aw-nudge 2.4s 3.6s ease-in-out infinite}
  @keyframes aw-hin{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:none}}
  @keyframes aw-nudge{0%,100%{transform:none}50%{transform:translateX(-5px)}}
}
@media (max-width:620px){.aw-hint span{height:24px;padding:0 10px 0 7px;gap:5px;font-size:11px}.aw-hint svg{width:12px;height:12px}}
`;

// lucide's glyphs, as the app draws them (stroke 1.6 on the 24 grid).
const lu = (d: string, sw = 1.6) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const g = {
  chevL: lu('<path d="m15 18-6-6 6-6"/>'),
  chevR: lu('<path d="m9 18 6-6-6-6"/>'),
  chevD: lu('<path d="m6 9 6 6 6-6"/>'),
  house: lu('<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  x: lu('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', 2),
  plus: lu('<path d="M5 12h14"/><path d="M12 5v14"/>'),
  upload: lu('<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>'),
  layers: lu('<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>'),
  frame: lu('<path d="M22 6H2M22 18H2M6 2v20M18 2v20"/>'),
  images: lu('<path d="M18 22H4a2 2 0 0 1-2-2V6"/><path d="m22 13-1.3-1.3a2.4 2.4 0 0 0-3.4 0L11 18"/><circle cx="12" cy="8" r="2"/><rect width="16" height="16" x="6" y="2" rx="2"/>'),
  db: lu('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>'),
  chart: lu('<path d="M12 16v5"/><path d="M16 14v7"/><path d="M20 10v11"/><path d="m22 3-8.65 8.65a.5.5 0 0 1-.7 0L9.35 8.35a.5.5 0 0 0-.7 0L2 15"/><path d="M4 18v3"/><path d="M8 14v7"/>'),
  gear: lu('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'),
  panelL: lu('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>'),
  file: lu('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>'),
  hash: lu('<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>'),
  rows: lu('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M21 9H3M21 15H3"/>'),
  type: lu('<path d="M12 4v16"/><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6"/>'),
  link: lu('<path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><path d="M8 12h8"/>'),
  image: lu('<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>'),
  monitor: lu('<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>'),
  reload: lu('<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'),
  open: lu('<path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6"/><path d="m21 3-9 9"/><path d="M15 3h6v6"/>'),
  full: lu('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),
  more: lu('<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>'),
  history: lu('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>'),
  gridPlus: lu('<path d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3"/><path d="M16 19h6M19 22v-6"/>'),
  pointer: lu('<path d="M4.04 4.69a.5.5 0 0 1 .65-.65l16 6.5a.5.5 0 0 1-.06.95l-6.13 1.58a2 2 0 0 0-1.43 1.43l-1.58 6.13a.5.5 0 0 1-.95.06z"/>'),
  mic: lu('<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>'),
  check: lu('<path d="M20 6 9 17l-5-5"/>', 2.2),
  circleX: lu('<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>'),
  alert: lu('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>'),
  crop: lu('<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>'),
  download: lu('<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>'),
  broom: lu('<path d="m16 22-1-4"/><path d="M19 14a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1"/><path d="M5 14h14l1.97 6.77A1 1 0 0 1 20 22H4a1 1 0 0 1-.97-1.23z"/><path d="m8 22 1-4"/>'),
  fit: lu('<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>'),
  group: lu('<path d="M3 7V5c0-1.1.9-2 2-2h2M17 3h2c1.1 0 2 .9 2 2v2M21 17v2c0 1.1-.9 2-2 2h-2M7 21H5c-1.1 0-2-.9-2-2v-2"/><rect width="7" height="5" x="7" y="7" rx="1"/><rect width="7" height="5" x="10" y="12" rx="1"/>'),
  search: lu('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
  filter: lu('<path d="M3 6h18M7 12h10M10 18h4"/>'),
  cal: lu('<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
};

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

// The Canvas view: its bar, then the plain board with the page's sections in one group.
const canvasView = `
<div class="vw" data-view="canvas">
  <div class="bo-b">
    <span class="ib">${g.panelL}</span><b>Canvas</b><span class="tsp"></span>
    <span class="lb">${g.crop}Add frame</span><span class="lb">${g.download}Import</span>
    <span class="ib">${g.broom}</span><span class="ib">${g.fit}</span>
  </div>
  <div class="brd"><div class="bw"><div class="grp">
    <span class="gt">${g.group}Tidewell home<em>${frames.length}</em></span>
    <div class="frs">${frames
      .map(([name, body, tone]) =>
        `<div class="fr"><div class="fr-h">${g.monitor}<span>${name}</span><span class="fr-st"><span class="n">Building</span><span class="y">Built</span></span></div><div class="fc${tone ? ` ${tone}` : ""}">${body}</div></div>`)
      .join("")}</div>
  </div></div></div>
</div>`;

// The Assets view: the site's images, then its colours.
const thumbs: [string, string, string][] = [
  ["hero-glow.png", "412 KB", ` style="background:radial-gradient(60% 55% at 50% 105%,rgba(70,115,255,.9),transparent 70%),radial-gradient(40% 45% at 0 30%,rgba(53,99,255,.45),transparent 70%),#0a0a0b">`],
  ["inbox-shot.png", "1.2 MB", `><div class="f-shot"><div><span></span><span></span></div></div>`],
  ["tidewell-mark.svg", "2 KB", `><span class="f-logo" style="font-size:14px;gap:8px"><i style="width:20px;height:20px;border-radius:6px"></i>Tidewell</span>`],
  ["support-tray.svg", "9 KB", `><div class="f-iso">${iso}</div>`],
  ["proof-web.svg", "6 KB", `>${net}`],
  ["team-faces.png", "88 KB", ` style="background:radial-gradient(50% 60% at 50% 50%,rgba(211,154,106,.25),transparent 70%),#141416"><span class="tw-faces"><i></i><i></i><i></i></span>`],
  ["suite-bg.png", "236 KB", ` style="background:linear-gradient(180deg,#3563ff 0%,#7f9dff 60%,#c4d2ff 100%)"><span class="f-h" style="font-size:12px;text-align:center">Stop answering tickets.</span>`],
  ["share-card.png", "174 KB", ` style="background:#fff;color:#0e142f"><span class="f-h" style="font-size:15px;text-align:center">Support that<br>answers itself.</span>`],
];
const assetsView = `
<div class="vw" data-view="assets">
  <div class="bo-b">
    <span class="ib">${g.panelL}</span><b>Assets</b><span class="cn">13 files</span><span class="tsp"></span>
    <span class="sr">${g.search}Search assets</span><span class="lb">${g.upload}Upload</span>
  </div>
  <div class="vbd">
    <div class="vs vi" style="--i:0">Images<em>${thumbs.length}</em></div>
    <div class="as-g">${thumbs
      .map(([n, s, inner], i) =>
        `<div class="at vi${i ? "" : " on"}" style="--i:${i + 1}"><div class="at-i"${inner}</div><div class="at-n"><span>${n}</span><em>${s}</em></div></div>`)
      .join("")}</div>
    <div class="vs vi" style="--i:9">Colours<em>5</em></div>
    <div class="as-c">${[["#0a0a0b", "Night"], ["#3563ff", "Tide blue"], ["#7d9bff", "Soft blue"], ["#eef0f6", "Mist"], ["#d39a6a", "Sand"]]
      .map(([c, n], i) => `<div class="sw vi" style="--i:${10 + i}"><i style="background:${c}"></i><span>${n}<small>${c}</small></span></div>`)
      .join("")}</div>
  </div>
</div>`;

// The Data view: the Customers collection's quotes, as the page reads them.
const entries: [string, string, string, string, string, boolean, string][] = [
  ["M", "", "Maya Chen", "Northwind Goods", "We answer twice as many questions with the same team.", true, "2m ago"],
  ["L", " g", "Luis Ortega", "Harbor & Pine", "Billing tickets used to take a day. Now it's minutes.", true, "1h ago"],
  ["S", " v", "Sara Ahmed", "Fieldnote", "Our customers stopped waiting for replies on WhatsApp.", false, "3h ago"],
  ["K", " g", "Kofi Adu", "Brightloop", "Set up in an afternoon, live the same evening.", true, "Yesterday"],
  ["J", "", "Jun Park", "Oak & Ember", "The AI drafts sound like us, not like a robot.", true, "2d ago"],
  ["E", " v", "Elena Rossi", "Lumen Studio", "Most of our tickets now close without a human.", false, "4d ago"],
  ["T", "", "Tomás Silva", "Paperplane", "Support is the quietest part of our week now.", true, "6d ago"],
];
const dataView = `
<div class="vw" data-view="data">
  <div class="bo-b">
    <span class="ib">${g.panelL}</span><b>Data</b>
    <span class="ctb"><span class="on">Customers<em>${entries.length}</em></span><span>FAQ<em>12</em></span><span>Changelog<em>4</em></span></span>
    <span class="tsp"></span><span class="ib">${g.filter}</span><span class="ib">${g.search}</span><span class="lb">${g.plus}New entry</span>
  </div>
  <div class="vbd dt">
    <div class="dr h"><span><i class="bx" style="display:block"></i></span><span>Name</span><span>Company</span><span>Quote</span><span>Status</span><span>Updated</span></div>
    ${entries
      .map(([l, c, n, co, q, pub, t], i) =>
        `<div class="dr vi${i === 1 ? " on" : ""}" style="--i:${i}"><span><i class="bx" style="display:block"></i></span><span class="nm"><span class="tw-av${c}">${l}</span>${n}</span><span>${co}</span><span><q>${q}</q></span><span><span class="pl${pub ? "" : " d"}">${pub ? "Published" : "Draft"}</span></span><span><time>${t}</time></span></div>`)
      .join("")}
    <div class="dfoot vi" style="--i:8">${entries.length} entries · shown on Home and Customers</div>
  </div>
</div>`;

// The Analytics view: the published site's last thirty days.
const chart = (() => {
  const n = 30, W = 700, H = 138;
  const v = Array.from({ length: n }, (_, i) => 34 + i * 2.1 + 13 * Math.sin(i * 0.7) + 7 * Math.sin(i * 1.9) + (i > 21 ? (i - 21) * 4.5 : 0));
  const prev = Array.from({ length: n }, (_, i) => 30 + i * 1.1 + 9 * Math.sin(i * 0.6 + 1) + 5 * Math.sin(i * 2.3));
  const xy = (arr: number[]) => arr.map((y, i) => [(i / (n - 1)) * W, H - 6 - y] as const);
  const line = (pts: readonly (readonly [number, number])[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  const cur = xy(v), old = xy(prev);
  const area = `${line(cur)}L${W} ${H}L0 ${H}Z`;
  const [lx, ly] = cur[n - 1];
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="awAn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fd5a1e" stop-opacity=".32"/><stop offset="1" stop-color="#fd5a1e" stop-opacity="0"/></linearGradient></defs>
    <g stroke="#2A2A2C" stroke-width="1" vector-effect="non-scaling-stroke">${[24, 62, 100].map((y) => `<line x1="0" x2="${W}" y1="${y}" y2="${y}" vector-effect="non-scaling-stroke"/>`).join("")}</g>
    <g class="gr">
      <path d="${line(old)}" fill="none" stroke="#4E4E51" stroke-width="1.5" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>
      <path d="${area}" fill="url(#awAn)"/>
      <path d="${line(cur)}" fill="none" stroke="#fd5a1e" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
      <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.5" fill="#ffad2f"/>
    </g>
  </svg>`;
})();
const bars = (rows: [string, string, number][]) =>
  rows.map(([l, n, w], j) => `<div class="br"><i style="--w:${w};--j:${j}"></i><span>${l}</span><em>${n}</em></div>`).join("");
const analyticsView = `
<div class="vw" data-view="analytics">
  <div class="bo-b">
    <span class="ib">${g.panelL}</span><b>Analytics</b><span class="cn">tidewell.originkit.site</span><span class="tsp"></span>
    <span class="lb">${g.cal}Last 30 days${g.chevD}</span><span class="ib">${g.download}</span>
  </div>
  <div class="vbd an">
    <div class="an-s">${[["Visitors", "12,480", "+18%"], ["Trial sign-ups", "642", "+9%"], ["Conversion", "5.1%", "+0.4"], ["Time on page", "1m 48s", "+12s"]]
      .map(([l, n, d], i) => `<div class="kc vi" style="--i:${i}"><small>${l}</small><b>${n}<em>${d}</em></b></div>`)
      .join("")}</div>
    <div class="an-c vi" style="--i:4">
      <div class="an-h"><b>Visitors</b><span><i></i>This month</span><span><i class="p"></i>Last month</span></div>
      ${chart}
      <div class="an-x"><span>Nov 3</span><span>Nov 10</span><span>Nov 17</span><span>Nov 24</span><span>Dec 2</span></div>
    </div>
    <div class="an-l">
      <div class="lc vi" style="--i:5"><b>Top pages</b>${bars([["Home", "8,214", 1], ["Pricing", "2,106", 0.42], ["Customers", "1,388", 0.3], ["Contact", "772", 0.18]])}</div>
      <div class="lc vi" style="--i:6"><b>Sources</b>${bars([["Direct", "5,020", 1], ["Search", "3,960", 0.8], ["Product Hunt", "2,140", 0.46], ["X", "1,360", 0.3]])}</div>
    </div>
  </div>
</div>`;

// The Layers card: the site's pages, then the open page's tree (Hero open and picked).
const row = (d: number, icon: string, name: string, cls = "", kids?: boolean, open?: boolean) =>
  `<div class="lr${cls}" style="--d:${d}">${d ? '<i class="g"></i>' : ""}<i class="cv${kids ? (open ? " o" : "") : " no"}">${g.chevR}</i>${icon}<span>${name}</span></div>`;
const layers = `
<div class="ly">
  <div class="ly-h"><b>Layers</b><span class="ib">${g.panelL}</span></div>
  <div class="ly-b">
    <div class="ly-s"><span>Pages</span><span class="ib">${g.plus}</span></div>
    <div class="ly-pp">${["Home", "Pricing", "Customers", "Contact"].map((n, i) => `<div class="lp${i ? "" : " on"}">${g.file}${n}</div>`).join("")}</div>
    <div class="ly-s"><span>Home</span></div>
    <div class="ltr">
      ${row(0, g.hash, "Hero", " f on", true, true)}
      ${row(1, g.rows, "Navigation", "", true)}
      ${row(1, g.type, "Support that answers itself.")}
      ${row(1, g.link, "Start free trial")}
      ${row(1, g.image, "Inbox screenshot")}
      ${frames.slice(1).map(([n]) => row(0, g.hash, n, " f", true)).join("")}
    </div>
  </div>
</div>`;

const convos: [string, string, string, string, string[], boolean?][] = [
  ["M", "", "Maya Chen", "Can I change the size on my order?", ["Chat", "AI draft ready"], true],
  ["L", " g", "Luis Ortega", "My invoice shows the wrong company name", ["Email", "AI draft ready"]],
  ["S", " v", "Sara Ahmed", "Does the Team plan cost per seat?", ["WhatsApp"]],
];

const steps = (k: string, names: string[]) =>
  `<ul class="stp" data-k="${k}">${names.map((n) => `<li><i>${g.check}</i>${n}</li>`).join("")}</ul>`;

// The rail's views, in order.
const VIEWS: [string, string, string][] = [
  ["layers", "Layers", g.layers],
  ["canvas", "Canvas", g.frame],
  ["assets", "Assets", g.images],
  ["data", "Data", g.db],
  ["analytics", "Analytics", g.chart],
];

const app = `
<div class="app" data-k="app" data-v="layers">
  <div class="cursor" data-k="cur" style="opacity:0" aria-hidden="true"><svg viewBox="0 0 18 22"><path d="M2 1.5v17l4.6-4.2 2.9 6.4 2.6-1.2-2.9-6.2H15z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg></div>
  <div class="ts" aria-hidden="true">
    <div class="lt"><i></i><i></i><i></i></div>
    <span class="tbb back">${g.chevL}</span><span class="tbb off">${g.chevR}</span>
    <span class="tbb home">${g.house}</span>
    <div class="tab on"><span>Tidewell</span><b class="tx">${g.x}</b></div>
    <div class="tab"><span>Lumen Studio</span></div>
    <span class="tbb new">${g.plus}</span>
    <span class="tsp"></span>
    <div class="ta">
      <span class="ob gh">${ic.github}<b></b></span>
      <span class="ob">${g.upload}Export</span>
      <span class="ob sh"><span class="fcs"><img src="/avatars/maya-lin.svg" alt="" width="20" height="20"><img src="/avatars/kofi-adu.svg" alt="" width="20" height="20"></span>Share</span>
      <span class="pb">Publish</span>
    </div>
  </div>
  <div class="bdy">
    <nav class="rl" aria-label="App views">
      <span class="rl-ind" data-k="ind" aria-hidden="true"></span>
      <span aria-hidden="true">${ic.logo}</span><span class="rs" aria-hidden="true"></span>
      ${VIEWS.map(([v, label, icon], i) => `<button type="button" class="ri${i ? "" : " on"}" data-v="${v}" aria-label="${label}" title="${label}" aria-pressed="${i ? "false" : "true"}">${icon}</button>`).join("")}
      <span class="rs" aria-hidden="true"></span><span class="ri" aria-hidden="true">${g.gear}</span>
    </nav>
    <div class="ws" aria-hidden="true">
      ${layers}
      <section class="cc">
        <div class="cb">
          <span></span>
          <div class="cb-c">
            <span class="ib">${g.monitor}</span>
            <div class="adr"><span class="adr-b">Home<em>/</em>${g.chevD}</span><i class="sep"></i><span class="rld">${g.reload}</span></div>
            <div class="pr"><span>${g.open}</span><i class="sep"></i><span>${g.full}</span></div>
          </div>
          <div class="cb-r"><span class="ib">${g.more}</span></div>
        </div>
        <div class="pv">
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
      </section>
      <aside class="ch">
        <div class="chb"><span class="ct on">Tidewell page</span><span class="ct">Pricing ideas</span><span class="ib">${g.plus}</span><span class="tsp"></span><span class="ib">${g.history}</span></div>
        <div class="thr">
          <div class="m u go">An AI support desk that answers customers on chat, email and WhatsApp.</div>
          <div class="m a" data-m="1">
            <div class="tht">${ic.star}Claude</div>
            Building a dark, calm page with the product front and centre.
            ${steps("steps", ["Navigation", "Hero and headline", "Inbox screenshot", "Blue glow"])}
          </div>
          <div class="m a" data-m="2">
            <div class="tht">${ic.star}Claude</div>
            Laying out the rest of the page on the canvas, side by side.
            ${steps("steps2", frames.map(([n]) => n))}
          </div>
        </div>
        <div class="cmp">
          <div class="cmp-t"><span class="p">Describe a change to the page</span><span class="c">Describe a design for the canvas</span></div>
          <div class="cmp-r"><span class="tl">${g.plus}</span><span class="tl">${g.gridPlus}</span><span class="tl md">${g.pointer}</span><span class="tsp"></span><span class="mdl">${ic.star}Opus 5.5${g.chevD}</span><span class="snd">${g.mic}</span></div>
        </div>
      </aside>
      ${canvasView}
      ${assetsView}
      ${dataView}
      ${analyticsView}
    </div>
  </div>
  <div class="stb" aria-hidden="true">
    <span class="on"><i></i>Preview live</span><span>${g.circleX}0 ${g.alert}0</span><span class="ok">${g.check}Synced</span>
    <span class="tsp" style="flex:1"></span>
    <span class="on"><i></i>OriginKit</span><span class="on"><i></i>Claude Code<em>Max</em></span><span class="on"><i></i>Figma</span><span class="on"><i></i>GitHub</span><span class="on">Plugins</span>
    <span class="on"><i></i>Published<span class="u">tidewell.originkit.site</span></span>
  </div>
</div>
`;

export default function AppWindow({ shown = 600 }: { shown?: number }) {
  const fitRef = useRef<HTMLDivElement>(null);
  const innRef = useRef<HTMLDivElement>(null);
  const [tried, setTried] = useState(false);

  // Scale the 1120px window to the box's width; the hint reads the same scale.
  useEffect(() => {
    const fit = fitRef.current, inn = innRef.current;
    if (!fit || !inn) return;
    const scale = () => {
      const s = Math.min(1, fit.clientWidth / 1120);
      inn.style.transform = `scale(${s})`;
      fit.style.height = `${shown * s}px`;
      fit.style.setProperty("--s", String(s));
    };
    scale();
    const ro = new ResizeObserver(scale);
    ro.observe(fit);
    return () => ro.disconnect();
  }, [shown]);

  // The rail's buttons switch the view. Until the first pick, the loop plays: the page builds,
  // then the cursor goes down the rail, opening each view in turn. Paused while off screen.
  useEffect(() => {
    const root = innRef.current;
    if (!root) return;
    const q = (k: string) => root.querySelector<HTMLElement>(`[data-k="${k}"]`)!;
    const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
    const app = q("app"), cur = q("cur"), ind = q("ind");
    const rails = all("button.ri"), views = all(".vw");
    const lis = all('[data-k="steps"] li'), lis2 = all('[data-k="steps2"] li');
    const frs = all(".fr");
    const m = (n: number) => root.querySelector<HTMLElement>(`[data-m="${n}"]`)!;
    const b = (n: number) => root.querySelector<HTMLElement>(`[data-b="${n}"]`)!;
    const rb = (v: string) => rails.find((e) => e.dataset.v === v)!;

    const setView = (v: string) => {
      app.dataset.v = v;
      app.classList.toggle("cv", v === "canvas");
      app.classList.toggle("ov", v !== "layers");
      rails.forEach((e) => {
        const on = e.dataset.v === v;
        e.classList.toggle("on", on);
        e.setAttribute("aria-pressed", String(on));
        if (on) ind.style.transform = `translateY(${e.offsetTop + 8}px)`;
      });
      views.forEach((e) => e.classList.toggle("on", e.dataset.view === v));
    };
    const built = () => {
      all(".blk,.m,.fr").forEach((e) => e.classList.add("go"));
      frs.forEach((e) => e.classList.add("done"));
      [...lis, ...lis2].forEach((e) => e.classList.add("ok"));
    };

    let dead = false;
    let manual = false;
    const onRail = (e: Event) => {
      const v = (e.currentTarget as HTMLElement).dataset.v!;
      if (!manual) {
        manual = true;
        built();
        cur.style.opacity = "0";
        setTried(true);
      }
      setView(v);
    };
    rails.forEach((e) => e.addEventListener("click", onRail));
    const off = () => rails.forEach((e) => e.removeEventListener("click", onRail));

    built();
    setView("layers");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return off;

    let active = true;
    const w = window as any;
    const stop = w.originkitMotion?.watch(root, ({ active: a }: { active: boolean }) => { active = a; });
    // Waits that also hold while the window is off screen, and end when it goes or the visitor takes over.
    const wait = (ms: number) =>
      new Promise<void>((res, rej) => {
        const t0 = Date.now();
        let held = 0, last = t0;
        const tick = () => {
          if (dead || manual) return rej(new Error("gone"));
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
      return { x: (r.left - c.left) / s, y: (r.top - c.top) / s };
    };
    const moveTo = (el: HTMLElement, dx: number, dy: number) => {
      const r = rel(el);
      cur.style.transform = `translate(${r.x + dx}px,${r.y + dy}px)`;
    };
    const click = async () => { cur.classList.add("press"); await wait(140); cur.classList.remove("press"); };
    const open = async (v: string, hold: number) => {
      moveTo(rb(v), 12, 12); await wait(1000); await click();
      setView(v); await wait(hold);
    };
    const reset = () => {
      all(".blk,.m.a,.fr").forEach((e) => e.classList.remove("go", "done"));
      [...lis, ...lis2].forEach((e) => e.classList.remove("ok"));
      setView("layers");
      cur.style.transform = "translate(560px,440px)";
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
        await wait(900);
        await open("canvas", 450);
        m(2).classList.add("go"); await wait(300);
        for (let i = 0; i < frs.length; i++) {
          frs[i].classList.add("go");
          finish(i).catch(() => {});
          await wait(420);
        }
        await wait(1700);
        await open("assets", 2600);
        await open("data", 2600);
        await open("analytics", 3200);
        await open("layers", 200);
      }
    };
    run().catch(() => {});
    return () => { dead = true; stop?.(); off(); };
  }, []);

  return (
    <div className="aw-fit" ref={fitRef}>
      <style>{css}</style>
      <div className="aw-in" ref={innRef} dangerouslySetInnerHTML={{ __html: app }} />
      <div className={`aw-hint${tried ? " gone" : ""}`} aria-hidden="true">
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
          Try the rail
        </span>
      </div>
    </div>
  );
}
