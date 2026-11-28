"use client";

import HalftoneBloom from "@/components/originkit/ui/halftone-bloom";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";
import HeroNav from "@/components/originkit/ui/hero-nav";

// Hero version: halftone. The main hero's layout (headline left, line and button
// right), then the same OriginKit app window set on a wide mat of OriginKit's Halftone
// Bloom: ember dots that swell under the pointer frame the window on three sides,
// and both run off the bottom edge together.
// Spacing lives in the stylesheet: site.css resets margins and padding outside Tailwind.

const css = `
.hht{position:relative;overflow:clip;background:var(--bg);border-top:1px solid var(--line)}
.hht::after{content:"";position:absolute;left:0;right:0;bottom:0;height:min(90px,12%);z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.35) 50%,var(--bg) 100%)}
.hht-in{position:relative;padding-top:168px}
.hht-top{display:grid;grid-template-columns:1.1fr 1fr;gap:64px;align-items:end}
.hht-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:24px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.18);border-radius:999px;
  background:rgba(255,255,255,.08);font:500 13px/1 var(--sans);letter-spacing:-.005em;color:#fff}
.hht-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.hht h2{font:500 clamp(36px,4.5vw,60px)/1.05 var(--sans);letter-spacing:-.04em;color:var(--ink)}
.hht-side{text-align:right;display:flex;flex-direction:column;align-items:flex-end}
.hht-lede{max-width:48ch;font-size:17px;line-height:1.6;color:#fff;text-wrap:balance}
.hht-side .btn{margin-top:28px}
.hht-side .btn-note{color:#fff}
.hht-mat{position:relative;margin-top:72px;padding:56px 56px 0;border:1px solid var(--line);border-bottom:0;border-radius:22px 22px 0 0;overflow:hidden;background:#000}
.hht-mat>.fx{position:absolute;inset:0}
.hht-frame{position:relative;z-index:1;padding:10px 10px 0;border:1px solid rgba(255,255,255,.14);border-bottom:0;border-radius:18px 18px 0 0;
  background:rgba(0,0,0,.35);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 -20px 80px -20px rgba(0,0,0,.9)}
@media (max-width:900px){.hht-top{grid-template-columns:1fr;gap:28px}.hht-side{text-align:left;align-items:flex-start}
  .hht-in{padding-top:120px}.hht-mat{margin-top:56px;padding:32px 24px 0}}
@media (max-width:620px){.hht-mat{padding:20px 12px 0}.hht-frame{padding:6px 6px 0}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroHalftone() {
  return (
    <section className="hht" aria-labelledby="hht-h">
      <style>{css}</style>
      <HeroNav home="#hero-halftone" />
      <div className="wrap wide hht-in">
        <div className="hht-top">
          <div>
            <span className="hht-tag">One live session</span>
            <h2 id="hht-h">Say it once.<br />Watch it take shape.</h2>
          </div>
          <div className="hht-side">
            <p className="hht-lede">
              Describe your company in a sentence. Claude designs and builds the page beside the chat, and it goes live in one click.
            </p>
            <a className="btn" href="#join">{apple}Download for macOS</a>
            <p className="btn-note">For Mac with Apple silicon</p>
          </div>
        </div>

        <div className="hht-mat">
          <div className="fx" aria-hidden="true">
            <HalftoneBloom
              background="#000000"
              color1="#fd5a1e"
              color2="#ffcf8a"
              speed={40}
              size={160}
              angle={-30}
              dotSize={7}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />
          </div>
          <div className="hht-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
            <AppWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
