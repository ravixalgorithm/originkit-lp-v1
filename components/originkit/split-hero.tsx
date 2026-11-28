"use client";

import DappleGradient from "@/components/originkit/ui/dapple-gradient";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";

// A fourth hero, split in two inside one hairline frame: on the left a small note, the
// headline, one line, the button and a row of three figures; on the right a panel of
// warm dappled light with the first hero's app window set into it, cropped by the
// panel's edges. A strip of grid squares closes the frame underneath.
// Spacing lives in the stylesheet below: site.css resets every margin and padding
// outside Tailwind's layers, so spacing utilities don't apply here.

const css = `
.sh{position:relative;background:var(--bg);overflow-x:clip}
.sh>.nav{position:sticky;top:0;margin-bottom:-64px;border-bottom:1px solid var(--line)}
.sh>.nav ul{margin:0 auto;gap:32px}
.sh>.nav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.sh>.nav .btn svg{width:14px;height:14px}
.sh-in{padding-top:64px}
.sh-grid{display:grid;grid-template-columns:1fr 1fr;min-height:640px}
.sh-copy{display:flex;flex-direction:column;justify-content:center;padding:96px 48px 56px 0}
.sh-note{display:inline-flex;align-items:center;gap:10px;font-size:14px;color:var(--ink-2)}
.sh-note b{flex:none;white-space:nowrap;font:400 11px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--accent-2);
  padding:5px 7px;border:1px solid rgba(255,173,47,.35);border-radius:var(--r-tile)}
.sh h2{margin-top:24px;font:500 clamp(40px,4.6vw,60px)/1.04 var(--sans);letter-spacing:-.04em;color:var(--ink)}
.sh-lede{margin-top:22px;max-width:42ch;font-size:17px;line-height:1.6;color:var(--ink-2)}
.sh-cta{margin-top:32px;display:flex;flex-direction:column;align-items:flex-start;gap:18px}
.sh-meta{display:flex;align-items:center;gap:12px;font-size:13px;color:var(--muted)}
.sh-meta i{width:1px;height:14px;background:var(--line-2)}
.sh-meta span{display:inline-flex;align-items:center;gap:6px;color:var(--ink-2)}
.sh-meta svg{width:14px;height:14px}
.sh-stats{margin-top:72px;display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.sh-stat{padding-left:16px;border-left:2px solid var(--line-2)}
.sh-stat strong{display:block;font:400 clamp(32px,3.4vw,44px)/1 var(--sans);letter-spacing:-.04em;color:var(--ink)}
.sh-stat span{display:block;margin-top:10px;font-size:14px;color:var(--muted)}
.sh-panel{position:relative;overflow:hidden;border:1px solid var(--line);
  margin:48px 0;border-radius:var(--r-card)}
.sh-light{position:absolute;inset:0;opacity:.9}
.sh-win{position:absolute;left:64px;top:64px;width:1100px;padding:10px;border:1px solid rgba(255,255,255,.12);border-radius:18px;
  background:rgba(255,255,255,.04);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
  box-shadow:0 30px 80px rgba(0,0,0,.55)}
.sh-strip{height:40px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);
  background-image:linear-gradient(90deg,var(--line) 1px,transparent 1px),linear-gradient(0deg,var(--line) 1px,transparent 1px);
  background-size:20px 20px;opacity:.7}
@media (max-width:900px){
  .sh>.nav ul{display:none}.sh>.nav .btn{margin-left:auto}
  .sh-grid{grid-template-columns:1fr;min-height:0}
  .sh-copy{padding:72px 0 48px}
  .sh-stats{margin-top:48px}
  .sh-panel{height:420px;margin:0 0 48px}
  .sh-win{left:32px;top:40px;bottom:auto;width:720px}}
@media (max-width:620px){.sh-copy{padding:64px 0 40px}.sh-stats{gap:14px}.sh-stat{padding-left:12px}.sh-stat span{font-size:13px}
  .sh-panel{height:320px}.sh-win{left:20px;top:28px;width:560px;padding:6px}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

const claude = (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#D97757" d="M12 2l1.6 6.9L20 6l-4.6 5.1L22 12l-6.6.9L20 18l-6.4-2.9L12 22l-1.6-6.9L4 18l4.6-5.1L2 12l6.6-.9L4 6l6.4 2.9z"/></svg>
);

export default function SplitHero() {
  return (
    <section className="sh">
      <style>{css}</style>
      <nav className="nav" aria-label="Main">
        <div className="wrap wide">
          <a className="brand" href="#top" aria-label="OriginKit home">
            <img src="/originkit-logo.svg" alt="" width="26" height="25" />
            OriginKit
          </a>
          <ul>
            <li><a href="#hero-dapple">Build</a></li>
            <li><a href="#publish-hero">Publish</a></li>
            <li><a href="#inbox-hero">Inbox</a></li>
          </ul>
          <a className="btn" href="#top">{apple}Download for macOS</a>
        </div>
      </nav>

      <div className="wrap wide sh-in">
        <div className="sh-frame">
          <div className="sh-grid">
            <div className="sh-copy">
              <div>
                <p className="sh-note">Change any part of the page by pointing at it</p>
                <h2>The quiet room where your page gets made.</h2>
                <p className="sh-lede">
                  Say what you make. Claude lays out the page, writes the words and picks the type,
                  while you watch it come together beside the chat.
                </p>
                <div className="sh-cta">
                  <a className="btn" href="#top">{apple}Download for macOS</a>
                  <p className="sh-meta">
                    <span>{claude}Built with Claude</span>
                    <i aria-hidden="true" />
                    For Mac with Apple silicon
                  </p>
                </div>
              </div>
            </div>

            <div className="sh-panel" role="img" aria-label="The OriginKit app building a page, set in warm light">
              <div className="sh-light" aria-hidden="true">
                <DappleGradient
                  background="#1a1410"
                  light="#ffcf8a"
                  halo="#fd5a1e"
                  speed={3}
                  style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0 }}
                />
              </div>
              <div className="sh-win">
                <AppWindow shown={680} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
