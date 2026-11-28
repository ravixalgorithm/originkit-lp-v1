"use client";

import RayColumn from "@/components/originkit/ui/ray-column";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";
import HeroNav from "@/components/originkit/ui/hero-nav";

// Hero version: horizon. A centred headline, then the main hero's OriginKit app window
// in the same frosted frame, with OriginKit's Ray Column behind it: warm shafts rise
// from below the window and fan out behind the headline.
// Spacing lives in the stylesheet: site.css resets margins and padding outside Tailwind.

const css = `
.hhz{position:relative;overflow:clip;background:#000;border-top:1px solid var(--line)}
.hhz::after{content:"";position:absolute;left:0;right:0;bottom:0;height:min(90px,12%);z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.35) 50%,var(--bg) 100%)}
.hhz-bg{position:absolute;inset:0;pointer-events:auto}
.hhz-in{position:relative;z-index:1;padding-top:168px;pointer-events:none}
.hhz-in a,.hhz-frame{pointer-events:auto}
.hhz-copy{display:flex;flex-direction:column;align-items:center;text-align:center}
.hhz-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:24px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.18);border-radius:999px;
  background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font:500 13px/1 var(--sans);letter-spacing:-.005em;color:#fff}
.hhz-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.hhz h2{font:500 clamp(36px,4.5vw,60px)/1.05 var(--sans);letter-spacing:-.04em;color:var(--ink)}
.hhz-lede{max-width:48ch;margin-top:20px;font-size:17px;line-height:1.6;color:#fff;text-wrap:balance}
.hhz-copy .btn{margin-top:28px}
.hhz-copy .btn-note{color:#fff}
.hhz-frame{position:relative;margin-top:72px;padding:10px 10px 0;border:1px solid rgba(255,255,255,.12);border-bottom:0;border-radius:18px 18px 0 0;
  background:rgba(255,255,255,.04);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
@media (max-width:900px){.hhz-in{padding-top:120px}.hhz-frame{margin-top:56px}}
@media (max-width:620px){.hhz-frame{padding:6px 6px 0}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroHorizon() {
  return (
    <section className="hhz" aria-labelledby="hhz-h">
      <style>{css}</style>
      <HeroNav home="#hero-horizon" />
      <div className="hhz-bg" aria-hidden="true">
        <RayColumn
          background="#000000"
          baseColor="#fd5a1e"
          accentColor="#ffad2f"
          highlight="#ffe2b8"
          direction="bottom"
          speed={30}
          style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0 }}
        />
      </div>
      <div className="wrap wide hhz-in">
        <div className="hhz-copy">
          <span className="hhz-tag">The future of web design</span>
          <h2 id="hhz-h">If you can imagine it,<br />you can build it.</h2>
          <p className="hhz-lede">
            A new way to design, build and publish high-quality marketing websites with AI.
          </p>
          <a className="btn" href="#join">{apple}Download for macOS</a>
          <p className="btn-note">For Mac with Apple silicon</p>
        </div>
        <div className="hhz-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
          <AppWindow />
        </div>
      </div>
    </section>
  );
}
