// Tag A · orbiting light: a pill whose border is lit by an amber comet that circles it,
// with a four-point spark that slowly turns beside the words.
const css = `
@property --ta-a{syntax:"<angle>";inherits:false;initial-value:0deg}
.ta{display:flex;flex-direction:column;align-items:center;text-align:center;padding:120px 24px;background:#000}
.ta-tag{position:relative;display:inline-flex;align-items:center;gap:10px;margin-bottom:28px;padding:9px 18px 9px 12px;border-radius:999px;isolation:isolate}
.ta-tag::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;z-index:-1;
  background:conic-gradient(from var(--ta-a),transparent 0deg,transparent 250deg,rgba(253,90,30,.2) 290deg,#ffad2f 340deg,#fff3dc 352deg,transparent 360deg),rgba(255,255,255,.12);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
  animation:taSpin 4s linear infinite}
.ta-tag::after{content:"";position:absolute;inset:1px;border-radius:inherit;z-index:-2;
  background:radial-gradient(120% 140% at 0% 50%,rgba(253,90,30,.18),transparent 60%),#0b0a09}
.ta-glow{position:absolute;inset:-10px;border-radius:inherit;z-index:-3;filter:blur(14px);opacity:.55;
  background:conic-gradient(from var(--ta-a),transparent 0deg,transparent 280deg,#fd5a1e 340deg,transparent 360deg);animation:taSpin 4s linear infinite}
.ta-spark{width:14px;height:14px;color:#ffad2f;filter:drop-shadow(0 0 6px rgba(255,173,47,.8));animation:taTurn 9s linear infinite}
.ta-txt{font:500 13px/1 var(--sans);letter-spacing:.01em;color:#fff}
.ta-txt b{font-weight:500;background:linear-gradient(90deg,#ffcf8a,#fd5a1e);-webkit-background-clip:text;background-clip:text;color:transparent}
@keyframes taSpin{to{--ta-a:360deg}}
@keyframes taTurn{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.ta-tag::before,.ta-glow,.ta-spark{animation:none}}
`;

export default function Design() {
  return (
    <section className="ta">
      <style>{css}</style>
      <span className="ta-tag">
        <span className="ta-glow" aria-hidden="true" />
        <svg className="ta-spark" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" /></svg>
        <span className="ta-txt">The Creative <b>Engine</b></span>
      </span>
      <h2 className="ks-h" style={{ fontSize: "clamp(32px,4.4vw,56px)", lineHeight: 1.08 }}>We build the system.<br /><em>You push the boundaries.</em></h2>
    </section>
  );
}
