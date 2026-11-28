// Tag C · serif light sweep: no pill at all. The name in an italic serif, with a band of warm light
// passing through the letters, and two hairlines reaching in from the sides carrying sparks toward it.
const css = `
.tc{display:flex;flex-direction:column;align-items:center;text-align:center;padding:120px 24px;background:#000}
.tc-tag{display:flex;align-items:center;gap:18px;margin-bottom:22px}
.tc-line{position:relative;width:clamp(48px,10vw,120px);height:1px;overflow:hidden}
.tc-line.l{background:linear-gradient(90deg,transparent,rgba(255,255,255,.22))}
.tc-line.r{background:linear-gradient(270deg,transparent,rgba(255,255,255,.22))}
.tc-line::after{content:"";position:absolute;top:-1px;width:28px;height:3px;border-radius:2px;background:radial-gradient(closest-side,#fff3dc,#ffad2f 50%,transparent);filter:drop-shadow(0 0 4px #fd5a1e)}
.tc-line.l::after{left:-30px;animation:tcL 2.8s cubic-bezier(.6,0,.4,1) infinite}
.tc-line.r::after{right:-30px;animation:tcR 2.8s cubic-bezier(.6,0,.4,1) infinite}
.tc-name{font:italic 400 26px/1 var(--serif);letter-spacing:.005em;
  background:linear-gradient(100deg,#8a8a90 0%,#8a8a90 35%,#ffe3b8 45%,#fd5a1e 50%,#ffad2f 55%,#8a8a90 65%,#8a8a90 100%);background-size:250% 100%;
  -webkit-background-clip:text;background-clip:text;color:transparent;animation:tcSweep 2.8s cubic-bezier(.6,0,.4,1) infinite;padding:0 2px}
.tc-star{width:6px;height:6px;transform:rotate(45deg);background:#ffad2f;box-shadow:0 0 8px #fd5a1e}
@keyframes tcL{0%{left:-30px;opacity:0}15%{opacity:1}60%,100%{left:100%;opacity:0}}
@keyframes tcR{0%{right:-30px;opacity:0}15%{opacity:1}60%,100%{right:100%;opacity:0}}
@keyframes tcSweep{0%,45%{background-position:120% 0}100%{background-position:-30% 0}}
@media (prefers-reduced-motion:reduce){.tc-line::after,.tc-name{animation:none}}
`;

export default function Design() {
  return (
    <section className="tc">
      <style>{css}</style>
      <span className="tc-tag">
        <span className="tc-line l" aria-hidden="true" />
        <span className="tc-star" aria-hidden="true" />
        <span className="tc-name">The Creative Engine</span>
        <span className="tc-star" aria-hidden="true" />
        <span className="tc-line r" aria-hidden="true" />
      </span>
      <h2 className="ks-h" style={{ fontSize: "clamp(32px,4.4vw,56px)", lineHeight: 1.08 }}>We build the system.<br /><em>You push the boundaries.</em></h2>
    </section>
  );
}
