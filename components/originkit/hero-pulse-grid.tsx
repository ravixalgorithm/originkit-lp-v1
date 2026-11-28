"use client";

import PulseGrid from "@/components/originkit/ui/pulse-grid";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";
import HeroNav from "@/components/originkit/ui/hero-nav";

// Hero version: pulse grid. OriginKit's Pulse Grid fills the section in ember cells that
// flare and fade, like a page laid out block by block; the main hero's copy sits on it,
// then the same OriginKit app window in its frosted frame, running off the bottom edge.
// Spacing lives in the stylesheet: site.css resets margins and padding outside Tailwind.

const css = `
.hpg{position:relative;overflow:clip;background:#000;border-top:1px solid var(--line)}
.hpg::after{content:"";position:absolute;left:0;right:0;bottom:0;height:min(90px,12%);z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.35) 50%,var(--bg) 100%)}
.hpg-bg{position:absolute;inset:0;
  --hpg-mask:radial-gradient(30% 26% at 52% 14%,#000 0%,rgba(0,0,0,.5) 50%,transparent 100%),
    radial-gradient(16% 20% at 9% 34%,rgba(0,0,0,.85),transparent 100%),
    radial-gradient(15% 18% at 92% 22%,rgba(0,0,0,.85),transparent 100%),
    radial-gradient(14% 14% at 30% 58%,rgba(0,0,0,.6),transparent 100%),
    radial-gradient(14% 16% at 80% 52%,rgba(0,0,0,.6),transparent 100%);
  -webkit-mask-image:var(--hpg-mask);mask-image:var(--hpg-mask)}
.hpg-scrim{position:absolute;inset:0;pointer-events:none;background:radial-gradient(40% 32% at 52% 0%,rgba(255,255,255,.12),rgba(255,255,255,.03) 60%,transparent 100%)}
.hpg-in{position:relative;z-index:1;padding-top:168px;pointer-events:none}
.hpg-in a,.hpg-frame{pointer-events:auto}
.hpg-top{display:grid;grid-template-columns:1.1fr 1fr;gap:64px;align-items:end}
.hpg-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:24px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.18);border-radius:999px;
  background:rgba(0,0,0,.55);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font:500 13px/1 var(--sans);letter-spacing:-.005em;color:#fff}
.hpg-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.hpg h2{font:500 clamp(36px,4.5vw,60px)/1.05 var(--sans);letter-spacing:-.04em;color:var(--ink)}
.hpg-side{text-align:right;display:flex;flex-direction:column;align-items:flex-end}
.hpg-lede{max-width:48ch;font-size:17px;line-height:1.6;color:#fff;text-wrap:balance}
.hpg-side .btn{margin-top:28px}
.hpg-side .btn-note{color:#fff}
.hpg-frame{position:relative;margin-top:72px;padding:10px 10px 0;border:1px solid rgba(255,255,255,.12);border-bottom:0;border-radius:18px 18px 0 0;
  background:rgba(0,0,0,.4);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.hpg-frame::before{content:"";position:absolute;left:18%;right:18%;top:-1px;height:1px;z-index:2;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.9),transparent)}
.hpg-frame::after{content:"";position:absolute;left:22%;right:22%;top:-48px;height:96px;z-index:-1;pointer-events:none;
  background:radial-gradient(closest-side,rgba(255,255,255,.14),transparent)}
@media (max-width:900px){.hpg-top{grid-template-columns:1fr;gap:28px}.hpg-side{text-align:left;align-items:flex-start}
  .hpg-in{padding-top:120px}.hpg-frame{margin-top:56px}}
@media (max-width:620px){.hpg-frame{padding:6px 6px 0}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroPulseGrid() {
  return (
    <section className="hpg" aria-labelledby="hpg-h">
      <style>{css}</style>
      <HeroNav home="#hero-pulse-grid" />
      <div className="hpg-bg" aria-hidden="true">
        <PulseGrid
          boardColor="#000000"
          lineColor="#161616"
          cellSize={18}
          thickness={2}
          palette={["#fd5a1e", "#ffad2f", "#ffcf8a"]}
          intensity={2}
          fadeOut={9}
          brightness={70}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        />
      </div>
      <div className="hpg-scrim" aria-hidden="true" />
      <div className="wrap wide hpg-in">
        <div className="hpg-top">
          <div>
            <span className="hpg-tag">Now in beta for Mac</span>
            <h2 id="hpg-h">Your site,<br />block by block.</h2>
          </div>
          <div className="hpg-side">
            <p className="hpg-lede">
              Describe your company in a sentence. Claude lays out the page in front of you, and it goes live in one click.
            </p>
            <a className="btn" href="#join">{apple}Download for macOS</a>
            <p className="btn-note">For Mac with Apple silicon</p>
          </div>
        </div>
        <div className="hpg-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
          <AppWindow />
        </div>
      </div>
    </section>
  );
}
