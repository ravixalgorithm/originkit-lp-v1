// Tag B · engine console: a square instrument readout with corner brackets, an index number,
// the name in mono capitals, and a small live meter that keeps moving, as if the engine is running.
const css = `
.tb{display:flex;flex-direction:column;align-items:center;text-align:center;padding:120px 24px;background:#000}
.tb-tag{position:relative;display:inline-flex;align-items:stretch;margin-bottom:28px;border:1px solid rgba(255,255,255,.1);background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.01));font:400 11px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase}
.tb-tag i{position:absolute;width:7px;height:7px;border-color:#ffad2f;border-style:solid;border-width:0}
.tb-tag i:nth-child(1){left:-1px;top:-1px;border-left-width:1px;border-top-width:1px}
.tb-tag i:nth-child(2){right:-1px;top:-1px;border-right-width:1px;border-top-width:1px}
.tb-tag i:nth-child(3){left:-1px;bottom:-1px;border-left-width:1px;border-bottom-width:1px}
.tb-tag i:nth-child(4){right:-1px;bottom:-1px;border-right-width:1px;border-bottom-width:1px}
.tb-cell{display:flex;align-items:center;gap:8px;padding:10px 14px}
.tb-cell+.tb-cell{border-left:1px solid rgba(255,255,255,.08)}
.tb-idx{color:#6d6d72}
.tb-name{color:#f7f7f7}
.tb-dot{width:6px;height:6px;background:#fd5a1e;box-shadow:0 0 8px #fd5a1e;animation:tbBlink 1.6s steps(1) infinite}
.tb-live{color:#ffad2f}
.tb-bars{display:flex;align-items:flex-end;gap:2px;height:12px}
.tb-bars span{width:2px;background:#ffad2f;border-radius:1px;animation:tbBar 1s ease-in-out infinite alternate}
.tb-bars span:nth-child(1){animation-delay:-.2s}.tb-bars span:nth-child(2){animation-delay:-.6s}
.tb-bars span:nth-child(3){animation-delay:-.1s}.tb-bars span:nth-child(4){animation-delay:-.8s}.tb-bars span:nth-child(5){animation-delay:-.4s}
@keyframes tbBlink{50%{opacity:.25}}
@keyframes tbBar{from{height:2px;opacity:.5}to{height:12px;opacity:1}}
@media (prefers-reduced-motion:reduce){.tb-dot,.tb-bars span{animation:none;height:8px}}
`;

export default function Design() {
  return (
    <section className="tb">
      <style>{css}</style>
      <span className="tb-tag">
        <i /><i /><i /><i />
        <span className="tb-cell tb-idx">03</span>
        <span className="tb-cell"><span className="tb-dot" aria-hidden="true" /><span className="tb-name">The Creative Engine</span></span>
        <span className="tb-cell tb-live"><span className="tb-bars" aria-hidden="true"><span /><span /><span /><span /><span /></span>Running</span>
      </span>
      <h2 className="ks-h" style={{ fontSize: "clamp(32px,4.4vw,56px)", lineHeight: 1.08 }}>We build the system.<br /><em>You push the boundaries.</em></h2>
    </section>
  );
}
