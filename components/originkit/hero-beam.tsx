import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";
import HeroNav from "@/components/originkit/ui/hero-nav";

// Hero version: beam. A black stage with one white light beam falling from the top right
// and a soft halo behind it; the main hero's copy centred under it, a row of four short
// facts, then the OriginKit app window with a light travelling round its border.
// Drawn in CSS only. Spacing lives in the stylesheet: site.css resets margins and padding
// outside Tailwind.

const css = `
.hbm{position:relative;overflow:clip;background:#000;border-top:1px solid var(--line)}
.hbm::after{content:"";position:absolute;left:0;right:0;bottom:0;height:min(120px,14%);z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,var(--bg) 100%)}
.hbm-sky{position:absolute;inset:0;pointer-events:none}
.hbm-halo{position:absolute;top:-30%;left:30%;width:80%;height:75%;
  background:radial-gradient(closest-side,rgba(255,255,255,.16),rgba(255,255,255,.05) 55%,transparent 100%)}
.hbm-beam{position:absolute;top:-25%;left:58%;width:16%;height:95%;transform-origin:50% 0;rotate:28deg;filter:blur(38px);
  background:linear-gradient(180deg,rgba(255,255,255,.9) 0%,rgba(255,255,255,.35) 40%,transparent 100%)}
.hbm-core{position:absolute;top:-20%;left:62%;width:3%;height:70%;transform-origin:50% 0;rotate:28deg;filter:blur(10px);
  background:linear-gradient(180deg,#fff 0%,rgba(255,255,255,.4) 45%,transparent 100%)}
@media (prefers-reduced-motion:no-preference){
  .hbm-beam,.hbm-core{animation:hbm-sway 9s ease-in-out infinite alternate}
  .hbm-core{animation-duration:7s}
  @keyframes hbm-sway{from{rotate:25deg;opacity:.8}to{rotate:31deg;opacity:1}}
}
.hbm-in{position:relative;z-index:1;padding-top:176px}
.hbm-copy{display:flex;flex-direction:column;align-items:center;text-align:center}
.hbm-tag{display:inline-flex;align-items:center;gap:10px;margin-bottom:24px;padding:4px 12px 4px 4px;border:1px solid rgba(255,255,255,.18);border-radius:999px;
  background:rgba(0,0,0,.45);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font:500 13px/1 var(--sans);letter-spacing:-.005em;color:#ededed}
.hbm-tag b{padding:5px 9px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);font-weight:500;font-size:12px;color:#fff}
.hbm h2{font:500 clamp(38px,5vw,64px)/1.04 var(--sans);letter-spacing:-.045em;
  background:linear-gradient(100deg,#9a9a9a 0%,#e6e6e6 45%,#fff 60%,#bdbdbd 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.hbm-lede{max-width:52ch;margin-top:20px;font-size:17px;line-height:1.6;color:#c9c9c9;text-wrap:balance}
.hbm-copy .btn{margin-top:30px;box-shadow:0 0 0 1px rgba(255,255,255,.2),0 8px 40px -6px rgba(255,255,255,.45)}
.hbm-copy .btn-note{color:#bdbdbd}
.hbm-facts{list-style:none;display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:72px}
.hbm-facts li{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:1px solid rgba(255,255,255,.14);border-radius:999px;
  background:rgba(255,255,255,.04);font:500 14.5px/1 var(--sans);letter-spacing:-.01em;color:#f2f2f2}
.hbm-facts svg{width:14px;height:14px;color:#fff;filter:drop-shadow(0 0 6px rgba(255,255,255,.7))}
.hbm-stage{position:relative;max-width:1040px;margin:28px auto 0}
.hbm-stage::before{content:"";position:absolute;left:25%;right:25%;top:-40px;height:80px;z-index:0;pointer-events:none;
  background:radial-gradient(closest-side,rgba(255,255,255,.12),transparent)}
.hbm-frame{position:relative;z-index:1;padding:10px 10px 0;border:1px solid rgba(255,255,255,.12);border-bottom:0;border-radius:16px 16px 0 0;
  background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.015))}
.hbm-frame::before{content:"";position:absolute;left:15%;right:15%;top:-1px;height:1px;z-index:2;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.9),transparent)}
.hbm-ring{position:absolute;inset:-1px -1px 0;z-index:2;pointer-events:none;overflow:hidden;border-radius:17px 17px 0 0;padding:1px 1px 0;
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
.hbm-ring i{position:absolute;left:50%;top:50%;width:140%;aspect-ratio:1;translate:-50% -50%;
  background:conic-gradient(from 0deg,transparent 0deg,transparent 230deg,rgba(255,255,255,.3) 290deg,#fff 345deg,transparent 360deg)}
.hbm-ring.glow{inset:-4px -4px 0;padding:4px 4px 0;border-radius:20px 20px 0 0}
.hbm-blur{position:absolute;inset:0;z-index:2;pointer-events:none;filter:blur(8px)}
@media (prefers-reduced-motion:no-preference){
  .hbm-ring i{animation:hbm-spin 8s linear infinite}
  @keyframes hbm-spin{to{rotate:360deg}}
}
@media (max-width:900px){.hbm-in{padding-top:128px}.hbm-facts{margin-top:56px}.hbm-beam{left:45%;width:30%}.hbm-core{left:55%}}
@media (max-width:620px){.hbm-frame{padding:6px 6px 0}.hbm h2 br{display:none}.hbm-facts li{font-size:14px}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

const spark = (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0c.4 3.9 2.1 5.6 6 6-3.9.4-5.6 2.1-6 6-.4-3.9-2.1-5.6-6-6 3.9-.4 5.6-2.1 6-6z" transform="translate(0 2)"/></svg>
);

const facts = ["Free for Mac", "Works with your own AI", "Click anything to change it", "Live in one click"];

export default function HeroBeam() {
  return (
    <section className="hbm" aria-labelledby="hbm-h">
      <style>{css}</style>
      <HeroNav home="#hero-beam" />
      <div className="hbm-sky" aria-hidden="true">
        <div className="hbm-halo" />
        <div className="hbm-beam" />
        <div className="hbm-core" />
      </div>
      <div className="wrap wide hbm-in">
        <div className="hbm-copy">
          <span className="hbm-tag"><b>Beta</b>The future of web design</span>
          <h2 id="hbm-h">If you can imagine it,<br />{" "}you can build it.</h2>
          <p className="hbm-lede">
            A new way to design, build and publish high-quality marketing websites with AI.
          </p>
          <a className="btn" href="#join">{apple}Download for macOS</a>
          <p className="btn-note">For Mac with Apple silicon</p>
        </div>
        <ul className="hbm-facts">
          {facts.map((f) => <li key={f}>{spark}{f}</li>)}
        </ul>
        <div className="hbm-stage">
          <div className="hbm-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
            <span className="hbm-blur" aria-hidden="true"><span className="hbm-ring glow"><i /></span></span>
            <span className="hbm-ring" aria-hidden="true"><i /></span>
            <AppWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
