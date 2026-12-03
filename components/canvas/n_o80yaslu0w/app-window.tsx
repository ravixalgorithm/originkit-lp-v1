"use client";

import { useEffect, useRef } from "react";
import { ic } from "@/components/originkit/ui/inbox-hero/icons";

// The OriginKit app window for "Tabs beside the window", copied from the hero's window and
// taught to show one view at a time: Layers (the page tree beside the live preview), Canvas
// (the page's sections side by side), Assets (images, logos, fonts and colours), Data (the
// entries a page pulls from) and Analytics (visits and clicks). The hero picks the view; the
// rail lights the matching icon, the composer's prompt follows it, and the views crossfade.
// It scales to its box's width and shows the top `shown` px of the 680px-tall window.
// Only transform and opacity move.

export const VIEWS = ["layers", "canvas", "assets", "data", "analytics"] as const;
export type View = (typeof VIEWS)[number];

const css = `
.aw-fit{position:relative;width:100%;overflow:hidden;border-radius:var(--r-card) var(--r-card) 0 0}
.aw-in{position:absolute;left:0;top:0;width:1120px;transform-origin:0 0;
  --b0:#131314;--b1:#1E1E1F;--b2:#242426;--b3:#29292B;--b4:#2F2F31;--b5:#363638;--b6:#3D3D40;--bi:#0F0F10;
  --l1:#2A2A2C;--l2:#303032;--l3:#404041;--l4:#4E4E51;
  --t1:#EBEBEB;--t2:#D3D3D5;--t3:#8A8C90;--t4:#77777A;--ok:#5CC98A;--warn:#E8B04A;--act:#F2F2F2;--act-fg:#141414}
.aw-in svg{display:block;flex:none}
.aw-in .app{background:var(--b0);box-shadow:none;grid-template-rows:44px minmax(0,1fr) 28px;color:var(--t2);
  font:13px/1.45 var(--sans);letter-spacing:-.01em;font-feature-settings:'cv01','cv05','cv09','cv11','ss03','ss07'}
.aw-in .blk{opacity:0;transform:translateY(10px)}
.aw-in .blk.go{opacity:1;transform:none;transition:opacity .5s var(--ease),transform .5s var(--ease)}
.aw-in .ib{width:32px;height:32px;display:grid;place-items:center;border-radius:10px;color:var(--t3)}
.aw-in .ib svg{width:16px;height:16px}

/* Tab strip */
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

/* Rail and the one panel beside it. */
.aw-in .bdy{display:grid;grid-template-columns:56px minmax(0,1fr);min-height:0}
.aw-in .rl{display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 0 10px;color:var(--t3)}
.aw-in .rl .logo{width:26px;height:auto;margin-bottom:6px}
.aw-in .rs{width:24px;height:0;margin:4px 0;border-top:1px solid var(--l2)}
.aw-in .ri{width:36px;height:36px;display:grid;place-items:center;border-radius:10px;transition:background-color .25s,color .25s,box-shadow .25s}
.aw-in .ri svg{width:18px;height:18px}
.aw-in .ri.on{background:var(--b3);color:var(--t1);box-shadow:inset 0 0 0 1px var(--l2)}
.aw-in .ws{position:relative;display:grid;grid-template-columns:240px minmax(0,1fr) 320px;min-height:0;margin-right:8px;
  border:1px solid var(--l2);border-radius:14px;background:linear-gradient(90deg,transparent 226px,var(--b1) 0) top/100% 48px no-repeat}

/* Layers card */
.aw-in .ly{position:relative;z-index:3;margin:-1px 0 -1px -1px;min-height:0;display:grid;grid-template-rows:48px minmax(0,1fr);
  background:var(--b2);border:1px solid var(--l3);border-radius:14px 14px 0 14px;font-size:13.5px;transition:opacity .3s}
.aw-in .app:not(.v-layers) .ly{opacity:0}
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

/* Preview column */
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

/* Chat */
.aw-in .ch{display:grid;grid-template-rows:48px minmax(0,1fr) auto;min-height:0;background:var(--b0);border-radius:0 13px 13px 0;overflow:hidden}
.aw-in .chb{display:flex;align-items:center;gap:4px;padding:0 8px 0 10px}
.aw-in .ct{height:30px;display:flex;align-items:center;gap:6px;padding:0 11px;border-radius:10px;background:var(--b1);color:var(--t3);font-size:13.5px;white-space:nowrap}
.aw-in .ct.on{background:var(--b3);color:var(--t1);box-shadow:inset 0 0 0 1px var(--l2)}
.aw-in .chb .tsp{flex:1}
.aw-in .thr{display:flex;flex-direction:column;gap:12px;padding:12px 18px 14px;overflow:hidden;min-height:0}
.aw-in .m{opacity:1}
.aw-in .m.u{align-self:flex-end;max-width:86%;padding:10px 14px;border-radius:16px;background:var(--b2);border:1px solid var(--l2);color:var(--t1);font-size:14px;line-height:1.45}
.aw-in .m.a{display:grid;gap:8px;color:var(--t2);font-size:13.5px;line-height:1.45}
.aw-in .tht{display:flex;align-items:center;gap:6px;color:var(--t3);font-size:12.5px}
.aw-in .tht .st{width:14px;height:14px}
.aw-in .stp{list-style:none;display:grid;gap:5px;font-size:13px;color:var(--t1)}
.aw-in .stp[data-k="steps2"]{grid-template-columns:1fr 1fr;column-gap:12px}
.aw-in .stp li{display:flex;align-items:center;gap:8px}
.aw-in .stp li i{position:relative;width:14px;height:14px;flex:none}
.aw-in .stp li i svg{position:absolute;inset:0;width:14px;height:14px;color:var(--ok)}
.aw-in .cmp{margin:0 12px 12px;padding:14px;border-radius:22px;background:var(--b2);border:1px solid var(--l3)}
.aw-in .cmp-t{height:52px;padding:4px 8px 0;font-size:15px;line-height:1.5;color:var(--t3)}
.aw-in .cmp-t span{display:none}
.aw-in .app.v-layers .cmp-t .c-layers,.aw-in .app.v-canvas .cmp-t .c-canvas,.aw-in .app.v-assets .cmp-t .c-assets,
.aw-in .app.v-data .cmp-t .c-data,.aw-in .app.v-analytics .cmp-t .c-analytics{display:inline}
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

/* Status bar */
.aw-in .stb{display:flex;align-items:center;gap:16px;padding:0 8px 0 56px;font-size:12px;color:var(--t3);white-space:nowrap}
.aw-in .stb span{display:inline-flex;align-items:center;gap:6px}
.aw-in .stb svg{width:13px;height:13px}
.aw-in .stb .on{color:var(--t2)}
.aw-in .stb .ok svg{color:var(--ok)}
.aw-in .stb i{width:6px;height:6px;border-radius:50%;background:var(--ok)}
.aw-in .stb em{font-style:normal;color:var(--t4)}
.aw-in .stb .u{color:var(--t3)}

/* The views that cover the Layers card and the preview: Canvas, Assets, Data, Analytics. */
.aw-in .bo,.aw-in .vw{position:absolute;z-index:4;left:0;top:0;bottom:0;right:320px;display:grid;grid-template-rows:48px minmax(0,1fr);
  border-radius:13px 0 0 13px;overflow:hidden;border-right:1px solid var(--l1);background:var(--b1);
  opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .35s var(--ease),transform .5s var(--ease)}
.aw-in .app.v-canvas .bo,.aw-in .app.v-assets .vw.as,.aw-in .app.v-data .vw.da,.aw-in .app.v-analytics .vw.an{opacity:1;transform:none}
.aw-in .bo-b{display:flex;align-items:center;gap:4px;padding:0 10px}
.aw-in .bo-b b{margin-left:6px;font-weight:500;font-size:13.5px;color:var(--t1)}
.aw-in .bo-b .tsp{flex:1}
.aw-in .bo-b .ib{color:var(--t2)}
.aw-in .lb{height:32px;display:flex;align-items:center;gap:7px;padding:0 12px 0 10px;margin-right:2px;border-radius:10px;background:var(--b2);border:1px solid var(--l3);color:var(--t1);font-size:13.5px}
.aw-in .lb svg{width:15px;height:15px}
.aw-in .lb + .ib{margin-left:6px}
.aw-in .brd{position:relative;overflow:hidden;background:var(--bi)}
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

/* Tidewell's page in the preview */
.aw-in .tw-glow{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(38% 34% at 4% 32%,rgba(53,99,255,.4),transparent 70%),radial-gradient(40% 36% at 98% 50%,rgba(53,99,255,.3),transparent 70%),radial-gradient(60% 40% at 50% 92%,rgba(70,115,255,.6),transparent 70%)}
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

/* Shared bits of the new views: a dark body, items that rise in turn when their view opens. */
.aw-in .vb{position:relative;overflow:hidden;background:var(--bi);padding:16px 18px}
.aw-in .vi{opacity:0;transform:translateY(8px);transition:opacity .4s var(--ease),transform .5s var(--ease)}
.aw-in .app.v-assets .as .vi,.aw-in .app.v-data .da .vi,.aw-in .app.v-analytics .an .vi{opacity:1;transform:none;transition-delay:calc(.12s + var(--i) * 45ms)}
.aw-in .srch{height:30px;width:190px;display:flex;align-items:center;gap:7px;padding:0 10px;margin-right:6px;border-radius:10px;background:var(--b2);border:1px solid var(--l3);color:var(--t4);font-size:12.5px}
.aw-in .srch svg{width:14px;height:14px}

/* Assets */
.aw-in .chips{display:flex;gap:6px;margin-bottom:14px}
.aw-in .chip{height:26px;display:flex;align-items:center;gap:6px;padding:0 10px;border-radius:999px;border:1px solid var(--l2);color:var(--t3);font-size:12px}
.aw-in .chip em{font-style:normal;color:var(--t4)}
.aw-in .chip.on{background:var(--b3);border-color:var(--l3);color:var(--t1)}
.aw-in .ag{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px 12px}
.aw-in .at{display:flex;flex-direction:column;gap:6px;min-width:0}
.aw-in .at-t{position:relative;height:100px;border-radius:8px;outline:1px solid var(--l2);overflow:hidden;display:grid;place-items:center;background:#0a0a0b}
.aw-in .at.on .at-t{outline:2px solid var(--act);outline-offset:1px}
.aw-in .at b{font-weight:500;font-size:12.5px;line-height:1.3;color:var(--t1);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.aw-in .at small{display:block;margin-top:-4px;font-size:11.5px;color:var(--t4)}
.aw-in .th-shot{width:76%;height:66%;margin-top:22%;border-radius:4px 4px 0 0;background:#eef0f6;display:grid;grid-template-columns:24% 32% 1fr;box-shadow:0 0 0 3px rgba(255,255,255,.08)}
.aw-in .th-shot i{border-right:1px solid #dfe3ee}
.aw-in .th-logo{width:34px;height:34px;border-radius:9px;background:linear-gradient(135deg,#6b8fff,#3563ff);box-shadow:0 10px 24px -8px rgba(53,99,255,.9)}
.aw-in .th-logo.s{width:18px;height:18px;border-radius:5px}
.aw-in .th-og{position:relative;font:600 13px/1.05 var(--sans);letter-spacing:-.04em;color:#fff;text-align:center}
.aw-in .th-aa{font:600 34px/1 var(--sans);letter-spacing:-.04em;color:#fff}
.aw-in .th-aa.sf{font:italic 400 40px/1 var(--serif);letter-spacing:0}
.aw-in .th-av{width:44px;height:44px;border-radius:50%;box-shadow:0 0 0 3px #fff}

/* Data */
.aw-in .dtabs{display:flex;gap:4px;margin-bottom:14px;border-bottom:1px solid var(--l2)}
.aw-in .dtab{display:flex;align-items:center;gap:7px;padding:0 10px 10px;font-size:13px;color:var(--t3)}
.aw-in .dtab em{font-style:normal;font-size:11px;padding:1px 6px;border-radius:999px;background:var(--b3);color:var(--t3)}
.aw-in .dtab.on{color:var(--t1);box-shadow:inset 0 -1.5px var(--t1)}
.aw-in .dt{border:1px solid var(--l2);border-radius:10px;overflow:hidden;background:var(--b0)}
.aw-in .dr{display:grid;grid-template-columns:148px 100px minmax(0,1fr) 78px 92px;align-items:center;gap:12px;height:46px;padding:0 14px;border-top:1px solid var(--l1);font-size:12.5px;color:var(--t2);white-space:nowrap}
.aw-in .dr.hd{height:34px;border-top:0;background:var(--b1);font-size:11.5px;color:var(--t4)}
.aw-in .dr.on{background:var(--b2);box-shadow:inset 2px 0 var(--t1)}
.aw-in .dr .nm{display:flex;align-items:center;gap:8px;font-weight:500;color:var(--t1)}
.aw-in .dr .av{width:20px;height:20px;flex:none;border-radius:50%;display:grid;place-items:center;font-size:9.5px;font-weight:600;color:#fff}
.aw-in .dr q{overflow:hidden;text-overflow:ellipsis;color:var(--t3)}
.aw-in .pill{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--t2)}
.aw-in .pill::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--ok)}
.aw-in .pill.w::before{background:var(--warn)}
.aw-in .dfoot{display:flex;justify-content:space-between;margin-top:10px;font-size:12px;color:var(--t4)}

/* Analytics */
.aw-in .seg{display:flex;padding:2px;margin-right:4px;border-radius:10px;background:var(--b2);border:1px solid var(--l3)}
.aw-in .seg span{height:26px;display:flex;align-items:center;padding:0 10px;border-radius:8px;font-size:12.5px;color:var(--t3)}
.aw-in .seg span.on{background:var(--b5);color:var(--t1)}
.aw-in .an .vb{display:grid;gap:12px;align-content:start}
.aw-in .kp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.aw-in .kc,.aw-in .crt,.aw-in .lst{border:1px solid var(--l2);border-radius:10px;background:var(--b0)}
.aw-in .kc{padding:12px 14px}
.aw-in .kc small{display:block;font-size:11.5px;color:var(--t3)}
.aw-in .kc b{display:block;margin-top:7px;font:500 22px/1 var(--sans);letter-spacing:-.03em;color:var(--t1)}
.aw-in .kc em{display:block;margin-top:6px;font-style:normal;font-size:11.5px;color:var(--ok)}
.aw-in .crt{padding:12px 14px 10px}
.aw-in .crt-h{display:flex;align-items:center;gap:10px;font-size:12.5px;color:var(--t3)}
.aw-in .crt-h b{font-weight:500;color:var(--t1)}
.aw-in .crt-h span{margin-left:auto;display:flex;align-items:center;gap:6px;font-size:11.5px}
.aw-in .crt-h span i{width:8px;height:8px;border-radius:2px;background:linear-gradient(var(--accent-2),var(--accent))}
.aw-in .bars{height:140px;margin-top:12px;display:flex;align-items:flex-end;gap:4px;
  background:repeating-linear-gradient(180deg,var(--l1) 0 1px,transparent 1px 35px)}
.aw-in .bars i{flex:1;height:var(--h);border-radius:3px 3px 0 0;background:linear-gradient(180deg,#bdbab4,#4a4946);
  transform:scaleY(0);transform-origin:50% 100%;transition:transform .6s var(--ease)}
.aw-in .bars i.pk{background:linear-gradient(180deg,var(--accent-2),var(--accent))}
.aw-in .app.v-analytics .bars i{transform:none;transition-delay:calc(.25s + var(--i) * 18ms)}
.aw-in .crt-x{display:flex;justify-content:space-between;margin-top:6px;font-size:11px;color:var(--t4)}
.aw-in .tp{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.aw-in .lst{padding:12px 14px}
.aw-in .lst b{display:block;margin-bottom:6px;font-weight:500;font-size:12.5px;color:var(--t1)}
.aw-in .lst div{position:relative;display:flex;justify-content:space-between;align-items:center;height:24px;padding:0 8px;font-size:12px;color:var(--t2)}
.aw-in .lst div::before{content:"";position:absolute;left:0;top:2px;bottom:2px;width:var(--w);border-radius:5px;background:var(--b3);
  transform:scaleX(0);transform-origin:0 50%;transition:transform .6s var(--ease)}
.aw-in .app.v-analytics .lst div::before{transform:none;transition-delay:calc(.45s + var(--i) * 60ms)}
.aw-in .lst span{position:relative}
.aw-in .lst span:last-child{color:var(--t3)}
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
};

// The rail's glyph for each view, for the hero's list too.
export const viewIcons: Record<View, string> = {
  layers: g.layers, canvas: g.frame, assets: g.images, data: g.db, analytics: g.chart,
};

const p = (i: number, tag: string, cls: string, html: string, style = "") =>
  `<${tag} class="pc ${cls}" style="--i:${i}${style ? `;${style}` : ""}">${html}</${tag}>`;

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

const iso = (() => {
  const box = (x: number, y: number, s: number) =>
    `<g transform="translate(${x} ${y})"><path d="M0 ${s * .5}L${s} 0L${s * 2} ${s * .5}L${s} ${s}Z" fill="#2a2c33"/><path d="M0 ${s * .5}L${s} ${s}V${s * 1.6}L0 ${s * 1.1}Z" fill="#17181c"/><path d="M${s} ${s}L${s * 2} ${s * .5}V${s * 1.1}L${s} ${s * 1.6}Z" fill="#202227"/><path d="M${s * .7} ${s * .45}l${s * .5} -${s * .25}" stroke="#7d9bff" stroke-width="1.2"/></g>`;
  return `<svg viewBox="0 0 160 70" aria-hidden="true"><path d="M10 40L80 6L150 40L80 74Z" fill="#1d1e23" stroke="#2c2e36"/>${box(40, 16, 13)}${box(70, 10, 15)}${box(96, 22, 13)}${box(62, 32, 11)}</svg>`;
})();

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

const canvasView = `
<div class="bo">
  <div class="bo-b">
    <span class="ib">${g.panelL}</span><b>Canvas</b><span class="tsp"></span>
    <span class="lb">${g.crop}Add frame</span><span class="lb">${g.download}Import</span>
    <span class="ib">${g.broom}</span><span class="ib">${g.fit}</span>
  </div>
  <div class="brd"><div class="bw"><div class="grp">
    <span class="gt">${g.group}Tidewell home<em>${frames.length}</em></span>
    <div class="frs">${frames
      .map(([name, body, tone]) =>
        `<div class="fr go done"><div class="fr-h">${g.monitor}<span>${name}</span><span class="fr-st"><span class="n">Building</span><span class="y">Built</span></span></div><div class="fc${tone ? ` ${tone}` : ""}">${body}</div></div>`)
      .join("")}</div>
  </div></div></div>
</div>`;

// Assets: the site's images, logos, fonts and colours.
const glow = "radial-gradient(60% 55% at 50% 105%,rgba(70,115,255,.8),transparent 70%),radial-gradient(40% 40% at 0 40%,rgba(53,99,255,.4),transparent 70%),#0a0a0b";
const assets: [string, string, string, string, boolean?][] = [
  ["inbox-screenshot.png", "PNG · 2400 × 1500", glow, '<div class="th-shot"><i></i><i></i><i></i></div>'],
  ["hero-glow.png", "PNG · 1600 × 900", glow, "", true],
  ["tidewell-mark.svg", "SVG · Logo", "#0a0a0b", '<i class="th-logo"></i>'],
  ["og-image.png", "PNG · 1200 × 630", "radial-gradient(70% 60% at 50% 110%,rgba(70,115,255,.7),transparent 70%),#0a0a0b", '<span class="th-og">Support that<br>answers itself.</span>'],
  ["Inter", "Font · 4 weights", "#141416", '<span class="th-aa">Aa</span>'],
  ["Instrument Serif", "Font · Italic", "#141416", '<span class="th-aa sf">Aa</span>'],
  ["maya-chen.jpg", "JPG · 512 × 512", "#eef0f6", '<i class="th-av" style="background:#d39a6a"></i>'],
  ["luis-ortega.jpg", "JPG · 512 × 512", "#e8ece6", '<i class="th-av" style="background:#7fb59a"></i>'],
  ["Tidewell blue", "Colour · #3563FF", "#3563ff", ""],
  ["Night", "Colour · #0A0A0B", "#0a0a0b", ""],
  ["Mist", "Colour · #EEF0F6", "#eef0f6", ""],
  ["favicon.svg", "SVG · 32 × 32", "#1b1c22", '<i class="th-logo s"></i>'],
];
const assetsView = `
<div class="vw as">
  <div class="bo-b">
    <span class="ib">${g.panelL}</span><b>Assets</b><span class="tsp"></span>
    <span class="srch">${g.search}Search assets</span><span class="lb">${g.upload}Upload</span>
  </div>
  <div class="vb">
    <div class="chips vi" style="--i:0">${[["All", 12], ["Images", 5], ["Logos", 2], ["Fonts", 2], ["Colours", 3]].map(([n, c], i) => `<span class="chip${i ? "" : " on"}">${n}<em>${c}</em></span>`).join("")}</div>
    <div class="ag">${assets.map(([n, m, bg, inner, on], i) =>
      `<div class="at vi${on ? " on" : ""}" style="--i:${i + 1}"><div class="at-t" style="background:${bg}">${inner}</div><b>${n}</b><small>${m}</small></div>`).join("")}</div>
  </div>
</div>`;

// Data: the entries the page pulls its quotes from.
const entries: [string, string, string, string, string, string, boolean][] = [
  ["Maya Chen", "#d39a6a", "Northpeak", "Half our tickets close before anyone opens them.", "Home", "Published", true],
  ["Luis Ortega", "#7fb59a", "Fernway", "Set up in an afternoon, live by dinner.", "Home", "Published", false],
  ["Sara Ahmed", "#9b8cf0", "Kitebox", "The drafts sound like us, not like a bot.", "Customers", "Published", false],
  ["Kofi Adu", "#6b8fff", "Lumen Studio", "We stopped hiring for the night shift.", "Customers", "Draft", false],
  ["Maya Lin", "#c98a8a", "Orbital", "WhatsApp support used to be a mess. Not now.", "Home", "Published", false],
  ["Jonas Weber", "#8aa6a0", "Parcelly", "Our first reply now lands in seconds.", "Pricing", "Draft", false],
];
const dataView = `
<div class="vw da">
  <div class="bo-b">
    <span class="ib">${g.panelL}</span><b>Data</b><span class="tsp"></span>
    <span class="srch">${g.search}Search entries</span><span class="ib">${g.filter}</span><span class="lb">${g.plus}New entry</span>
  </div>
  <div class="vb">
    <div class="dtabs vi" style="--i:0">${[["Testimonials", 6], ["Pricing plans", 3], ["FAQ", 8], ["Changelog", 12]].map(([n, c], i) => `<span class="dtab${i ? "" : " on"}">${n}<em>${c}</em></span>`).join("")}</div>
    <div class="dt">
      <div class="dr hd vi" style="--i:1"><span>Name</span><span>Company</span><span>Quote</span><span>Page</span><span>Status</span></div>
      ${entries.map(([n, c, co, q, pg, st, on], i) =>
        `<div class="dr vi${on ? " on" : ""}" style="--i:${i + 2}"><span class="nm"><i class="av" style="background:${c}">${n[0]}</i>${n}</span><span>${co}</span><q>${q}</q><span>${pg}</span><span class="pill${st === "Draft" ? " w" : ""}">${st}</span></div>`).join("")}
    </div>
    <div class="dfoot vi" style="--i:8"><span>6 entries · used on 3 pages</span><span>Edited 4 min ago</span></div>
  </div>
</div>`;

// Analytics: the published site's last 30 days.
const bars = Array.from({ length: 30 }, (_, i) => {
  const wk = i % 7 === 5 || i % 7 === 6 ? -12 : 0;
  const h = i === 22 ? 96 : Math.max(14, Math.min(82, Math.round(30 + i * 1.3 + 11 * Math.sin(i * 0.9) + wk)));
  return `<i${i === 22 ? ' class="pk"' : ""} style="--h:${h}%;--i:${i}"></i>`;
}).join("");
const list = (title: string, rows: [string, string, number][], i0: number) =>
  `<div class="lst vi" style="--i:${i0}"><b>${title}</b>${rows.map(([n, v, w], i) => `<div style="--w:${w}%;--i:${i}"><span>${n}</span><span>${v}</span></div>`).join("")}</div>`;
const analyticsView = `
<div class="vw an">
  <div class="bo-b">
    <span class="ib">${g.panelL}</span><b>Analytics</b><span class="tsp"></span>
    <span class="seg"><span>7 days</span><span class="on">30 days</span><span>90 days</span></span><span class="ib">${g.more}</span>
  </div>
  <div class="vb">
    <div class="kp">${[["Visitors", "12,480", "+18%"], ["Sign-ups", "742", "+9%"], ["Conversion", "5.9%", "+0.6 pts"], ["Time on page", "1m 48s", "+12s"]].map(([l, v, d], i) =>
      `<div class="kc vi" style="--i:${i}"><small>${l}</small><b>${v}</b><em>${d}</em></div>`).join("")}</div>
    <div class="crt vi" style="--i:4">
      <div class="crt-h"><b>Visitors</b>tidewell.originkit.site<span><i></i>Product Hunt launch</span></div>
      <div class="bars">${bars}</div>
      <div class="crt-x"><span>Nov 3</span><span>Nov 17</span><span>Dec 2</span></div>
    </div>
    <div class="tp">
      ${list("Top pages", [["Home", "8,214", 100], ["Pricing", "2,106", 34], ["Customers", "1,390", 22], ["Contact", "770", 12]], 5)}
      ${list("Top sources", [["Direct", "4,920", 100], ["Product Hunt", "3,310", 67], ["Google", "2,140", 44], ["X", "1,105", 22]], 6)}
    </div>
  </div>
</div>`;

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

const railItem = (v: View, icon: string) => `<span class="ri${v === "layers" ? " on" : ""}" data-v="${v}">${icon}</span>`;

const app = `
<div class="app v-layers" data-k="app">
  <div class="ts">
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
    <div class="rl">${ic.logo}<span class="rs"></span>${VIEWS.map((v) => railItem(v, viewIcons[v])).join("")}<span class="rs"></span><span class="ri">${g.gear}</span></div>
    <div class="ws">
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
          <div class="tw-glow blk go"></div>
          <div class="tw-nav blk go">
            <span class="tw-logo"><i></i>Tidewell</span>
            <span class="tw-links"><span>Features</span><span>Product</span><span>Customers</span><span>Pricing</span></span>
            <span class="tw-r"><span class="tw-ghost">Log in</span><span class="tw-btn">Get started →</span></span>
          </div>
          <div class="tw-hero blk go">
            <span class="tw-badge"><b>★ 4.8 rating</b><span class="tw-faces"><i></i><i></i><i></i></span>2M+ questions answered</span>
            <h4>Support that<br>answers itself.</h4>
            <p>Tidewell's AI agent clears most questions in seconds, across chat, email and WhatsApp, and hands the rest to your team with a reply already written.</p>
            <span class="tw-btn lg">Start free trial →</span>
          </div>
          <div class="tw-shot blk go">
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
          <div class="m u">An AI support desk that answers customers on chat, email and WhatsApp.</div>
          <div class="m a">
            <div class="tht">${ic.star}Claude</div>
            Building a dark, calm page with the product front and centre.
            ${steps("steps", ["Navigation", "Hero and headline", "Inbox screenshot", "Blue glow"])}
          </div>
          <div class="m a">
            <div class="tht">${ic.star}Claude</div>
            Laying out the rest of the page on the canvas, side by side.
            ${steps("steps2", frames.map(([n]) => n))}
          </div>
        </div>
        <div class="cmp">
          <div class="cmp-t"><span class="c-layers">Describe a change to the page</span><span class="c-canvas">Describe a design for the canvas</span><span class="c-assets">Ask for an image, a logo or a font</span><span class="c-data">Ask to add or edit entries</span><span class="c-analytics">Ask what changed this week</span></div>
          <div class="cmp-r"><span class="tl">${g.plus}</span><span class="tl">${g.gridPlus}</span><span class="tl md">${g.pointer}</span><span class="tsp"></span><span class="mdl">${ic.star}Opus 5.5${g.chevD}</span><span class="snd">${g.mic}</span></div>
        </div>
      </aside>
      ${canvasView}
      ${assetsView}
      ${dataView}
      ${analyticsView}
    </div>
  </div>
  <div class="stb">
    <span class="on"><i></i>Preview live</span><span>${g.circleX}0 ${g.alert}0</span><span class="ok">${g.check}Synced</span>
    <span class="tsp" style="flex:1"></span>
    <span class="on"><i></i>OriginKit</span><span class="on"><i></i>Claude Code<em>Max</em></span><span class="on"><i></i>Figma</span><span class="on"><i></i>GitHub</span><span class="on">Plugins</span>
    <span class="on"><i></i>Published<span class="u">tidewell.originkit.site</span></span>
  </div>
</div>
`;

export default function AppWindow({ shown = 600, view = "layers" }: { shown?: number; view?: View }) {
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

  // Show the chosen view: light its rail icon, crossfade its panel in, and replay what
  // builds there (the preview's blocks for Layers, the frames for Canvas).
  useEffect(() => {
    const root = innRef.current;
    if (!root) return;
    const app = root.querySelector<HTMLElement>('[data-k="app"]')!;
    VIEWS.forEach((v) => app.classList.toggle(`v-${v}`, v === view));
    app.classList.toggle("cv", view === "canvas");
    root.querySelectorAll<HTMLElement>(".ri[data-v]").forEach((r) => r.classList.toggle("on", r.dataset.v === view));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers: number[] = [];
    const later = (ms: number, f: () => void) => timers.push(window.setTimeout(f, ms));
    const blks = Array.from(root.querySelectorAll<HTMLElement>(".blk"));
    const frs = Array.from(root.querySelectorAll<HTMLElement>(".fr"));
    if (view === "layers") {
      blks.forEach((b) => b.classList.remove("go"));
      blks.forEach((b, i) => later(160 + i * 200, () => b.classList.add("go")));
    }
    if (view === "canvas") {
      frs.forEach((f) => f.classList.remove("go", "done"));
      frs.forEach((f, i) => {
        later(220 + i * 260, () => f.classList.add("go"));
        later(1500 + i * 260, () => f.classList.add("done"));
      });
    }
    return () => {
      timers.forEach(clearTimeout);
      blks.forEach((b) => b.classList.add("go"));
      frs.forEach((f) => f.classList.add("go", "done"));
    };
  }, [view]);

  return (
    <div className="aw-fit" ref={fitRef} aria-hidden="true">
      <style>{css}</style>
      <div className="aw-in" ref={innRef} dangerouslySetInnerHTML={{ __html: app }} />
    </div>
  );
}
