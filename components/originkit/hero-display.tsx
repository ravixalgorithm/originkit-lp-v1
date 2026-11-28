import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";
import HeroNav from "@/components/originkit/ui/hero-nav";

// Hero version: display. The graphite hero's night sky (stars, soft light from the top
// right), an oversized capitals headline, small corner notes, then the OriginKit app window
// shown on a desktop monitor with its stand. Drawn in CSS only. Spacing lives in the
// stylesheet: site.css resets margins and padding outside Tailwind.

const css = `
.hdp{position:relative;overflow:clip;background:#0b0b0c;border-top:1px solid var(--line)}
.hdp-sky{position:absolute;inset:0;pointer-events:none}
.hdp-stars{position:absolute;inset:0;opacity:.7;
  background-image:
    radial-gradient(1px 1px at 12% 18%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 27% 42%,#fff 50%,transparent 51%),
    radial-gradient(1px 1px at 38% 12%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 64% 22%,#fff 50%,transparent 51%),
    radial-gradient(1px 1px at 72% 38%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 83% 14%,#fff 50%,transparent 51%),
    radial-gradient(1px 1px at 91% 31%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 8% 36%,#fff 50%,transparent 51%),
    radial-gradient(1px 1px at 55% 8%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 47% 47%,#fff 50%,transparent 51%),
    radial-gradient(1px 1px at 19% 55%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 88% 52%,#fff 50%,transparent 51%);
  -webkit-mask-image:linear-gradient(180deg,#000 0%,#000 45%,transparent 70%);mask-image:linear-gradient(180deg,#000 0%,#000 45%,transparent 70%)}
.hdp-light{position:absolute;top:-20%;right:-10%;width:70%;height:80%;
  background:radial-gradient(closest-side,rgba(255,255,255,.12),rgba(255,255,255,.045) 55%,transparent 100%)}
@media (prefers-reduced-motion:no-preference){
  .hdp-stars{animation:hdp-twinkle 6s ease-in-out infinite alternate}
  @keyframes hdp-twinkle{from{opacity:.45}to{opacity:.8}}
}
.hdp-in{position:relative;z-index:1;padding-top:168px;padding-bottom:96px}
.hdp-copy{display:flex;flex-direction:column;align-items:center;text-align:center}
.hdp h2{font:700 clamp(34px,5vw,64px)/.95 var(--sans);letter-spacing:-.055em;text-transform:uppercase;color:#fff}
.hdp-lede{max-width:46ch;margin-top:32px;font-size:17px;line-height:1.6;color:#d4d4d4;text-wrap:balance}
.hdp-copy .btn{margin-top:28px}
.hdp-copy .btn-note{color:#c4c4c4}
.hdp-meta{display:flex;align-items:center;gap:20px;margin-top:56px;color:#fff}
.hdp-tag{display:inline-flex;align-items:center;gap:10px;flex:none;margin:0;padding:7px 12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.03);
  font:500 12px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:#fff}
.hdp-tag span{color:#a3a3a3}
.hdp-dot{width:6px;height:6px;border-radius:50%;background:#fff;box-shadow:0 0 8px 2px rgba(255,255,255,.55)}
@media (prefers-reduced-motion:no-preference){.hdp-dot{animation:hdp-blink 2.4s ease-in-out infinite}}
@keyframes hdp-blink{50%{opacity:.35}}
.hdp-rule{flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45))}
.hdp-rule:last-child{background:linear-gradient(90deg,rgba(255,255,255,.45),transparent)}
.hdp-badge{display:flex;align-items:center;gap:16px;flex:none}
.hdp-line{flex:none;margin:0;font:400 26px/1 var(--serif);letter-spacing:-.01em;color:#fff}
.hdp-line em{font-style:normal;color:#a3a3a3}
@media (max-width:620px){.hdp-meta{gap:12px}.hdp-badge{flex-direction:column;gap:12px}.hdp-line{font-size:22px;text-align:center}}
.hdp-display{max-width:1040px;margin:20px auto 0}
.hdp-bezel{position:relative;padding:12px;border:1px solid rgba(255,255,255,.1);border-radius:14px;background:#0c0c0e;
  box-shadow:0 40px 120px -30px rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.03)}
.hdp-bezel::before{content:"";position:absolute;left:20%;right:20%;top:-1px;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.85),transparent)}
.hdp-cam{position:absolute;top:4px;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:#22232a}
.hdp-screen{position:relative;overflow:hidden;border-radius:4px;background:#000}
.hdp-stand{position:relative;width:24%;height:120px;margin:0 auto;
  background:linear-gradient(180deg,#2a2a2e 0%,#5a5a60 18%,#3a3a3f 60%,#1a1a1d 100%);
  -webkit-mask-image:linear-gradient(180deg,#000 55%,transparent 100%);mask-image:linear-gradient(180deg,#000 55%,transparent 100%)}
.hdp-stand::before{content:"";position:absolute;left:35%;right:35%;top:0;height:10px;border-radius:0 0 50% 50%;background:rgba(255,255,255,.25);filter:blur(3px)}
@media (max-width:900px){.hdp-in{padding-top:128px;padding-bottom:64px}.hdp-meta{font-size:15px}.hdp-stand{height:80px}}
@media (max-width:620px){.hdp-bezel{padding:6px;border-radius:10px}.hdp-meta{margin-top:40px}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroDisplay() {
  return (
    <section className="hdp" aria-labelledby="hdp-h">
      <style>{css}</style>
      <HeroNav home="#hero-display" />
      <div className="hdp-sky" aria-hidden="true">
        <div className="hdp-stars" />
        <div className="hdp-light" />
      </div>
      <div className="wrap wide hdp-in">
        <div className="hdp-copy">
          <h2 id="hdp-h">If you can imagine it,<br />{" "}you can build it.</h2>
          <p className="hdp-lede">
            A new way to design, build and publish high-quality marketing websites with AI.
          </p>
          <a className="btn" href="#join">{apple}Download for macOS</a>
          <p className="btn-note">For Mac with Apple silicon</p>
        </div>
        <div className="hdp-meta">
          <span className="hdp-rule" aria-hidden="true" />
          <div className="hdp-badge">
            <p className="hdp-tag"><i className="hdp-dot" aria-hidden="true" />Beta <span>· for Mac</span></p>
            <p className="hdp-line">The future <em>of web design</em></p>
          </div>
          <span className="hdp-rule" aria-hidden="true" />
        </div>
        <div className="hdp-display">
          <div className="hdp-bezel" role="img" aria-label="The OriginKit app on a desktop monitor, building a page beside the chat">
            <span className="hdp-cam" aria-hidden="true" />
            <div className="hdp-screen"><AppWindow /></div>
          </div>
          <div className="hdp-stand" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
