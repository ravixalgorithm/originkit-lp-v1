// Tag D · the chip: a tiny version of the diagram's engine chip, its pins lighting in turn and its
// core breathing amber, joined by a circuit trace (with a signal running along it) to the name.
const css = `
.td{display:flex;flex-direction:column;align-items:center;text-align:center;padding:120px 24px;background:#000}
.td-tag{display:inline-flex;align-items:center;margin-bottom:28px}
.td-chip{position:relative;width:34px;height:34px;flex:none}
.td-body{position:absolute;inset:7px;border-radius:6px;padding:2px;background:linear-gradient(160deg,#e9d3bf,#3a2a20 45%,#7a4a2a);box-shadow:0 0 18px rgba(253,90,30,.35)}
.td-core{width:100%;height:100%;border-radius:4px;background:radial-gradient(circle at 50% 40%,#ffad2f,#fd5a1e 45%,#1a0d07 80%);animation:tdBreathe 2.4s ease-in-out infinite}
.td-pin{position:absolute;background:#3c3d3e;border-radius:1px;animation:tdPin 2.4s linear infinite}
.td-pin.t,.td-pin.b{width:2px;height:5px}.td-pin.l,.td-pin.r{width:5px;height:2px}
.td-pin.t{top:1px}.td-pin.b{bottom:1px}.td-pin.l{left:1px}.td-pin.r{right:1px}
.td-trace{position:relative;width:38px;height:1px;background:rgba(255,255,255,.18);overflow:hidden}
.td-trace::after{content:"";position:absolute;top:-1px;left:-14px;width:14px;height:3px;border-radius:2px;background:#ffad2f;box-shadow:0 0 6px #fd5a1e;animation:tdSig 2.4s ease-in infinite}
.td-label{display:flex;align-items:center;gap:10px;padding:9px 14px;border:1px solid rgba(255,255,255,.12);border-radius:8px;background:radial-gradient(90% 120% at 0% 50%,rgba(253,90,30,.14),transparent 70%),#0b0a09;font:400 11px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:#f7f7f7}
.td-label small{font-size:10px;color:#6d6d72;letter-spacing:.1em}
@keyframes tdBreathe{0%,100%{filter:brightness(.8)}50%{filter:brightness(1.25)}}
@keyframes tdPin{0%,100%{background:#3c3d3e;box-shadow:none}10%{background:#ffad2f;box-shadow:0 0 5px #fd5a1e}25%{background:#3c3d3e;box-shadow:none}}
@keyframes tdSig{0%{left:-14px}70%,100%{left:100%}}
@media (prefers-reduced-motion:reduce){.td-core,.td-pin,.td-trace::after{animation:none}}
`;

const PINS: { side: "t" | "b" | "l" | "r"; pos: number }[] = [
  { side: "t", pos: 12 }, { side: "t", pos: 20 }, { side: "r", pos: 12 }, { side: "r", pos: 20 },
  { side: "b", pos: 20 }, { side: "b", pos: 12 }, { side: "l", pos: 20 }, { side: "l", pos: 12 },
];

export default function Design() {
  return (
    <section className="td">
      <style>{css}</style>
      <span className="td-tag">
        <span className="td-chip" aria-hidden="true">
          {PINS.map((p, i) => (
            <span key={i} className={`td-pin ${p.side}`}
              style={{ [p.side === "t" || p.side === "b" ? "left" : "top"]: p.pos, animationDelay: `${(i * 0.3).toFixed(1)}s` }} />
          ))}
          <span className="td-body"><span className="td-core" /></span>
        </span>
        <span className="td-trace" aria-hidden="true" />
        <span className="td-label">The Creative Engine <small>v.11</small></span>
      </span>
      <h2 className="ks-h" style={{ fontSize: "clamp(32px,4.4vw,56px)", lineHeight: 1.08 }}>We build the system.<br /><em>You push the boundaries.</em></h2>
    </section>
  );
}
