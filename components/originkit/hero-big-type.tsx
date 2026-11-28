// Hero version: big type. The headline runs the full frame over an ember horizon,
// with one quiet row under a dashed rule: the line, the three moments, the button.
// Spacing lives in the stylesheet: site.css resets margins and padding outside Tailwind.

const css = `
.hbt{position:relative;overflow:clip;background:var(--bg);padding:160px 0 128px;border-top:1px solid var(--line)}
.hbt-glow{position:absolute;left:50%;bottom:0;width:min(1500px,160%);aspect-ratio:2.4/1;transform:translate(-50%,58%);pointer-events:none;
  background:radial-gradient(50% 50% at 50% 50%,rgba(253,90,30,.42) 0%,rgba(255,173,47,.14) 38%,rgba(0,0,0,0) 70%)}
.hbt-hz{position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,transparent,rgba(255,207,138,.55),transparent);pointer-events:none}
.hbt-in{position:relative}
.hbt h2{font:500 clamp(46px,8.6vw,116px)/.94 var(--sans);letter-spacing:-.055em;color:var(--ink);max-width:12.5ch}
.hbt h2 span{background:linear-gradient(92deg,#ffcf8a 0%,#ffad2f 30%,#fd5a1e 75%);-webkit-background-clip:text;background-clip:text;color:transparent}
.hbt-row{display:grid;grid-template-columns:1.15fr 1fr auto;gap:48px;align-items:end;margin-top:80px;padding-top:28px;border-top:1px dashed var(--line-2)}
.hbt-lede{font-size:17px;line-height:1.6;color:var(--ink-2);max-width:40ch}
.hbt-steps{list-style:none;display:grid;gap:10px;font:400 13px/1.4 var(--mono);color:var(--muted)}
.hbt-steps b{font-weight:400;color:#ffcf8a;margin-right:12px}
.hbt-cta{display:flex;flex-direction:column;align-items:flex-start}
@media (max-width:900px){.hbt{padding:120px 0 96px}.hbt-row{grid-template-columns:1fr;gap:28px;margin-top:56px}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroBigType() {
  return (
    <section className="hbt" aria-labelledby="hbt-h">
      <style>{css}</style>
      <div className="hbt-glow" aria-hidden="true" />
      <div className="hbt-hz" aria-hidden="true" />
      <div className="wrap wide hbt-in">
        <span className="ks-tag">Now in beta, free for Mac</span>
        <h2 id="hbt-h">If you can imagine it, <span>you can build it.</span></h2>
        <div className="hbt-row">
          <p className="hbt-lede">
            Describe your company in a sentence. Claude designs and builds the page while you watch, and it goes live in one click.
          </p>
          <ul className="hbt-steps">
            <li><b>01</b>Describe it in a sentence</li>
            <li><b>02</b>Watch the page appear</li>
            <li><b>03</b>Publish to a live address</li>
          </ul>
          <div className="hbt-cta">
            <a className="btn" href="#join">{apple}Download for macOS</a>
            <p className="btn-note">For Mac with Apple silicon</p>
          </div>
        </div>
      </div>
    </section>
  );
}
