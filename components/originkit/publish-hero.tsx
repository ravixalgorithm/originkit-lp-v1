"use client";

import RayColumn from "@/components/originkit/ui/ray-column";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";

// A second hero, about publishing: the headline on the left, a line and the button on
// the right, then the first hero's OriginKit app window, building the same page,
// running off the bottom edge in a frosted frame, with a warm column of light rays
// rising behind it.
// Spacing lives in the stylesheet below: site.css resets every margin and padding
// outside Tailwind's layers, so spacing utilities don't apply here.

const css = `
section.ph{position:relative;overflow:clip;background:var(--bg)}
.ph>.nav{position:sticky;top:0;margin-bottom:-64px}
.ph>.nav .btn{margin:0 0 0 auto;height:34px;padding:0 14px;font-size:14px}
.ph>.nav .btn svg{width:14px;height:14px}
.ph-glow{position:absolute;left:0;right:0;bottom:0;height:78%;pointer-events:none;opacity:.85;
  -webkit-mask-image:linear-gradient(180deg,transparent 0%,#000 40%);mask-image:linear-gradient(180deg,transparent 0%,#000 40%)}
.ph-in{position:relative;padding-top:168px}
.ph-top{display:grid;grid-template-columns:1.1fr 1fr;gap:64px;align-items:end}
section.ph h2{font:500 clamp(40px,6vw,80px)/1.02 var(--sans);letter-spacing:-.04em;color:var(--ink)}
.ph-side{text-align:right;display:flex;flex-direction:column;align-items:flex-end}
.ph-lede{max-width:40ch;font-size:17px;line-height:1.6;color:var(--ink-2)}
.ph-side .btn{margin-top:28px}
.ph-frame{margin-top:72px;padding:10px 10px 0;border:1px solid rgba(255,255,255,.12);border-bottom:0;border-radius:18px 18px 0 0;
  background:rgba(255,255,255,.04);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
@media (max-width:900px){.ph-top{grid-template-columns:1fr;gap:28px}.ph-side{text-align:left;align-items:flex-start}
  .ph-in{padding-top:120px}.ph-frame{margin-top:56px}}
@media (max-width:620px){.ph-frame{padding:6px 6px 0}.ph-glow{height:60%}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function PublishHero() {
  return (
    <section id="publish" className="ph">
      <style>{css}</style>
      <nav className="nav" aria-label="Main">
        <div className="wrap wide">
          <a className="brand" href="#top" aria-label="OriginKit home">
            <img src="/originkit-logo.svg" alt="" width="26" height="25" />
            OriginKit
          </a>
          <a className="btn" href="#top">{apple}Download for macOS</a>
        </div>
      </nav>
      <div className="ph-glow" aria-hidden="true">
        <RayColumn
          background="#111112"
          baseColor="#fd5a1e"
          accentColor="#ffad2f"
          highlight="#ffe2b8"
          direction="bottom"
          speed={30}
          style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0 }}
        />
      </div>

      <div className="wrap wide ph-in">
        <div className="ph-top">
          <div>
            <p className="eyebrow">Publish</p>
            <h2>Live before the coffee cools.</h2>
          </div>
          <div className="ph-side">
            <p className="ph-lede">
              When the page feels right, press Publish. It goes up on its own address in under a minute,
              and the app shows you who came, from where, and what they did.
            </p>
            <a className="btn" href="#top">{apple}Download for macOS</a>
            <p className="btn-note">For Mac with Apple silicon</p>
          </div>
        </div>

        <div className="ph-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
          <AppWindow />
        </div>
      </div>
    </section>
  );
}
