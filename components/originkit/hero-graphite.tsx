import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";
import HeroNav from "@/components/originkit/ui/hero-nav";

// Hero version: graphite. A quiet night-sky hero: a faint grid and a scatter of stars,
// soft light from the top right, a centred headline fading from grey to white, then the
// main hero's OriginKit app window in a slim frame under a thin line of light.
// Drawn in CSS only (no WebGL). Spacing lives in the stylesheet: site.css resets margins
// and padding outside Tailwind.

const css = `
.hgr{position:relative;overflow:clip;background:#0b0b0c;border-top:1px solid var(--line)}
.hgr::after{content:"";position:absolute;left:0;right:0;bottom:0;height:min(120px,14%);z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(11,11,12,0) 0%,var(--bg) 100%)}
.hgr-sky{position:absolute;inset:0;pointer-events:none}
.hgr-stars{position:absolute;inset:0;opacity:.7;
  background-image:
    radial-gradient(1px 1px at 12% 18%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 27% 42%,#fff 50%,transparent 51%),
    radial-gradient(1px 1px at 38% 12%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 64% 22%,#fff 50%,transparent 51%),
    radial-gradient(1px 1px at 72% 38%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 83% 14%,#fff 50%,transparent 51%),
    radial-gradient(1px 1px at 91% 31%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 8% 36%,#fff 50%,transparent 51%),
    radial-gradient(1px 1px at 55% 8%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 47% 47%,#fff 50%,transparent 51%),
    radial-gradient(1px 1px at 19% 55%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 88% 52%,#fff 50%,transparent 51%);
  -webkit-mask-image:linear-gradient(180deg,#000 0%,#000 45%,transparent 70%);mask-image:linear-gradient(180deg,#000 0%,#000 45%,transparent 70%)}
.hgr-light{position:absolute;top:-20%;right:-10%;width:70%;height:80%;
  background:radial-gradient(closest-side,rgba(255,255,255,.12),rgba(255,255,255,.045) 55%,transparent 100%)}
@media (prefers-reduced-motion:no-preference){
  .hgr-stars{animation:hgr-twinkle 6s ease-in-out infinite alternate}
  @keyframes hgr-twinkle{from{opacity:.45}to{opacity:.8}}
}
.hgr-in{position:relative;z-index:1;padding-top:176px}
.hgr-copy{display:flex;flex-direction:column;align-items:center;text-align:center}
.hgr-tag{display:inline-flex;align-items:center;gap:10px;margin-bottom:24px;padding:4px 12px 4px 4px;border:1px solid rgba(255,255,255,.16);border-radius:999px;
  background:rgba(255,255,255,.05);font:500 13px/1 var(--sans);letter-spacing:-.005em;color:#e8e8e8}
.hgr-tag b{padding:5px 9px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);font-weight:500;font-size:12px;color:#fff}
.hgr h2{font:500 clamp(38px,5vw,64px)/1.04 var(--sans);letter-spacing:-.045em;
  background:linear-gradient(100deg,#a3a3a3 0%,#d9d9d9 45%,#fff 70%);-webkit-background-clip:text;background-clip:text;color:transparent}
.hgr-lede{max-width:68ch;margin-top:20px;font-size:17px;line-height:1.6;color:#c9c9c9;text-wrap:balance}
.hgr-copy .btn{margin-top:30px}
.hgr-copy .btn-note{color:#bdbdbd}
.hgr-stage{position:relative;max-width:1040px;margin:80px auto 0}
.hgr-stage::before{content:"";position:absolute;left:18%;right:18%;top:-1px;height:1px;z-index:2;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.85),transparent)}
.hgr-stage::after{content:"";position:absolute;left:25%;right:25%;top:-40px;height:80px;z-index:0;pointer-events:none;
  background:radial-gradient(closest-side,rgba(255,255,255,.09),transparent)}
.hgr-frame{position:relative;z-index:1;padding:10px 10px 0;border:1px solid rgba(255,255,255,.1);border-bottom:0;border-radius:16px 16px 0 0;
  background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.015))}
.hgr-ring{position:absolute;inset:-1px -1px 0;z-index:2;pointer-events:none;overflow:hidden;border-radius:17px 17px 0 0;padding:1px 1px 0;
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
.hgr-ring i{position:absolute;left:50%;top:50%;width:140%;aspect-ratio:1;translate:-50% -50%;
  background:conic-gradient(from 0deg,transparent 0deg,transparent 230deg,rgba(255,255,255,.3) 290deg,#fff 345deg,transparent 360deg)}
.hgr-ring.glow{inset:-4px -4px 0;padding:4px 4px 0;border-radius:20px 20px 0 0}
.hgr-blur{position:absolute;inset:0;z-index:2;pointer-events:none;filter:blur(8px)}
@media (prefers-reduced-motion:no-preference){
  .hgr-ring i{animation:hgr-spin 8s linear infinite}
  @keyframes hgr-spin{to{rotate:360deg}}
}
@media (max-width:900px){.hgr-in{padding-top:128px}.hgr-stage{margin-top:56px}}
@media (max-width:620px){.hgr-frame{padding:6px 6px 0}.hgr h2 br{display:none}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroGraphite() {
  return (
    <section className="hgr" aria-labelledby="hgr-h">
      <style>{css}</style>
      <HeroNav home="#hero-graphite" />
      <div className="hgr-sky" aria-hidden="true">
        <div className="hgr-stars" />
        <div className="hgr-light" />
      </div>
      <div className="wrap wide hgr-in">
        <div className="hgr-copy">
          <span className="hgr-tag"><b>Beta</b>The future of web design</span>
          <h2 id="hgr-h">If you can imagine it,<br />{" "}you can build it.</h2>
          <p className="hgr-lede">
            A new way to design, build and publish high-quality marketing websites with AI.
          </p>
          <a className="btn" href="#join">{apple}Download for macOS</a>
          <p className="btn-note">For Mac with Apple silicon</p>
        </div>
        <div className="hgr-stage">
          <div className="hgr-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
            <span className="hgr-blur" aria-hidden="true"><span className="hgr-ring glow"><i /></span></span>
            <span className="hgr-ring" aria-hidden="true"><i /></span>
            <AppWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
