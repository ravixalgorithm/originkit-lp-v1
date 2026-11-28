"use client";

import EmberRise from "@/components/originkit/ui/ember-rise/ember-rise";
import AsciiFlame from "@/components/originkit/ui/ascii-flame";

// Footer E1 · final call: Footer E's glow and ASCII flame, with the page's last word in the middle:
// a serif line, the Download for macOS button, one note under it, and the links in a single row.
const css = `
.fe1{display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:clamp(110px,13vw,150px)}
.fe1-eye{display:inline-flex;align-items:center;gap:10px;font:500 12px/1 var(--mono);letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.6)}
.fe1-eye i{width:6px;height:6px;border-radius:50%;background:#fd5a1e;box-shadow:0 0 10px #fd5a1e}
.fe1-h{margin:22px 0 0;font:400 clamp(40px,5vw,68px)/1.02 var(--serif);letter-spacing:-.02em;color:#fff}
.fe1-h em{font-style:italic;color:#ffb36b}
.fe1-cta{display:flex;flex-direction:column;align-items:center;gap:12px;margin-top:32px}
.fe1 .btn{height:46px;padding:0 20px;background:#fff;color:#0b0a09}
.fe1 .btn:hover{background:#ffe2bf}
.fe1-note{font:400 12px/1 var(--mono);letter-spacing:.04em;color:rgba(255,255,255,.55)}
.fe1-links{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 28px;margin:44px 0 0;padding:0;list-style:none}
.fe1-links a{font-size:14px;color:rgba(255,255,255,.75);transition:color .2s}
.fe1-links a:hover{color:#fff}
.fe1-small{position:absolute;left:0;right:0;bottom:16px;display:flex;justify-content:space-between;padding:0 var(--er-x);font:400 11px/1 var(--mono);letter-spacing:.06em;color:rgba(255,255,255,.55)}
.fe1-links a,.fe1-small,.fe1-note{text-shadow:0 0 6px #000,0 0 14px #000,0 0 2px #000}
.fe1-small{color:rgba(255,255,255,.75)}
.fe1-er .fe1-small{bottom:calc(20.6vw * .72 + 22px)}
.fe1-er .er-word{left:0;right:0;bottom:-.08em;display:flex;align-items:center;justify-content:center;gap:.06em;
  font:600 20.6vw/.8 var(--sans);letter-spacing:-.065em;text-align:center;transform:translateX(-.04em)}
.fe1-er .er-word .fe1-logo{flex:none;width:.74em;height:.706em;margin-right:.04em;
  -webkit-mask:url(/originkit-logo.svg) center/contain no-repeat;mask:url(/originkit-logo.svg) center/contain no-repeat;
  background:radial-gradient(var(--er-lr,300px) var(--er-lry,300px) at var(--er-lx,50%) var(--er-lby,100%),#fff 0%,rgba(255,255,255,calc(.2 + var(--er-e) * .8)) 100%)}
@media (max-width:760px){.fe1-er .er-word{font-size:20.6vw;bottom:-.08em}}
@media (max-width:760px){.fe1{padding-top:84px}.fe1-links{margin-top:32px;gap:8px 20px}.fe1-small{justify-content:center;gap:16px}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z" /></svg>
);

const flame = (
  <AsciiFlame intensity={100} decay={2} turbulence={36} windForce={10} sparks embers charset="classic" palette="custom"
    shades={["#3a0c03", "#7c2105", "#b93608", "#fd5a1e", "#ff8b18", "#ffb36b", "#ffe2bf"]} sparkColor="#FFB36B" backgroundColor="#000000" />
);

export default function FooterFinalCall() {
  return (
    <footer className="ks" style={{ padding: 0 }}>
      <EmberRise texture={flame} className="fe1-er" word={<><span className="fe1-logo er-lit" />OriginKit</>}>
        <style>{css}</style>
        <div className="fe1">
          <span className="fe1-eye"><i />One live session</span>
          <h2 className="fe1-h">Your page, <em>live</em> by tonight.</h2>
          <div className="fe1-cta">
            <a className="btn" href="#inbox-hero">{apple}Download for macOS</a>
            <span className="fe1-note">Free · Apple silicon</span>
          </div>
          <ul className="fe1-links">
            <li><a href="#wall-c-magnetic-letters">Showcase</a></li>
            <li><a href="#our-system-web-f-dark">Our system</a></li>
            <li><a href="#our-goal">Our goal</a></li>
            <li><a href="#join">Join the beta</a></li>
            <li><a href="https://discord.gg/kgGCR5b6gC" target="_blank" rel="noopener">Discord</a></li>
            <li><a href="mailto:hello@originkit.app">Contact</a></li>
          </ul>
        </div>
        <div className="fe1-small"><span>© 2026 OriginKit</span><span>ORIGINKIT.APP</span></div>
      </EmberRise>
    </footer>
  );
}
