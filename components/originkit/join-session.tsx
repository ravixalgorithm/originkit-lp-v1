// The closing call: one evening's session, start to live. The headline and the one download
// button on the left; on the right, a session log that reads like a receipt, timestamp by
// timestamp, ending in a live address.

const css = `
.js{padding:144px 0}
.js-grid{display:grid;grid-template-columns:1fr 1.05fr;gap:72px;align-items:center}
.js-copy .ks-lede{margin-top:24px}
.js-cta{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-top:36px}
.js-cta .btn{height:44px;padding:0 20px}
.js-note{font:400 12px/1.5 var(--mono);letter-spacing:.02em;color:var(--muted)}
.js-facts{list-style:none;display:flex;flex-wrap:wrap;gap:8px 24px;margin-top:40px;padding-top:24px;border-top:1px dashed var(--line-2);font-size:15px;color:var(--ink-2)}
.js-facts li{display:flex;align-items:center;gap:8px}
.js-facts li::before{content:"";width:5px;height:5px;border-radius:50%;background:var(--accent-2)}

/* the log: a matte card with a warm light pooling behind it */
.js-log{position:relative;isolation:isolate}
.js-log::before{content:"";position:absolute;inset:-18% -14%;z-index:-1;pointer-events:none;
  background:radial-gradient(46% 42% at 62% 40%,rgba(253,90,30,.22),transparent 70%),radial-gradient(34% 30% at 34% 70%,rgba(255,173,47,.14),transparent 70%);filter:blur(10px)}
.js-card{border:1px solid var(--line);border-radius:16px;background:linear-gradient(180deg,#19191a,#111112);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 40px 80px -40px #000;overflow:hidden}
.js-bar{display:flex;align-items:center;gap:12px;height:44px;padding:0 18px;border-bottom:1px solid var(--line);font:400 12px/1 var(--mono);color:var(--muted)}
.js-bar i{display:flex;gap:6px}
.js-bar i b{width:9px;height:9px;border-radius:50%;background:var(--line-2)}
.js-bar span:last-child{margin-left:auto}
.js-rows{list-style:none;padding:8px 18px}
.js-row{display:grid;grid-template-columns:64px 1fr;gap:16px;padding:14px 0;border-bottom:1px dashed var(--line)}
.js-row:last-child{border-bottom:0}
.js-t{font:400 12px/1.7 var(--mono);color:var(--muted)}
.js-e{font-size:15px;line-height:1.55;color:var(--ink-2)}
.js-e b{font-weight:500;color:var(--ink)}
.js-say{display:inline-block;margin-top:6px;padding:8px 12px;border-radius:12px;background:var(--surface-2);color:var(--ink);font-size:14.5px}
.js-live{display:inline-flex;align-items:center;gap:8px;margin-top:8px;padding:6px 12px;border:1px solid var(--line-2);border-radius:999px;font:400 12.5px/1 var(--mono);color:var(--ink)}
.js-live i{width:7px;height:7px;border-radius:50%;background:#58c26c;animation:ping 2.8s infinite}
.js-sum{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:18px;border-top:1px solid var(--line);background:rgba(255,255,255,.02)}
.js-sum strong{font:500 40px/1 var(--sans);letter-spacing:-.04em;color:var(--ink)}
.js-sum strong small{font-size:16px;letter-spacing:-.01em;color:var(--muted);margin-left:6px;font-weight:400}
.js-sum span{font:400 12px/1.5 var(--mono);color:var(--muted);text-align:right}

/* the log's lines arrive one by one as it scrolls into view */
@supports (animation-timeline:view()){
  @media (prefers-reduced-motion:no-preference){
    .js-row{animation:jsIn linear both;animation-timeline:view();animation-range:entry 10% entry 70%}
    .js-row:nth-child(2){animation-range:entry 18% entry 78%}
    .js-row:nth-child(3){animation-range:entry 26% entry 86%}
    .js-row:nth-child(4){animation-range:entry 34% entry 94%}
    .js-row:nth-child(5){animation-range:entry 42% cover 40%}
  }
}
@keyframes jsIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}

@media (max-width:900px){
  .js{padding:104px 0}
  .js-grid{grid-template-columns:1fr;gap:56px}
}
@media (max-width:480px){
  .js-row{grid-template-columns:1fr;gap:4px}
  .js-cta .btn{width:100%;justify-content:center}
  .js-sum{flex-direction:column;align-items:flex-start}
  .js-sum span{text-align:left}
}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z" /></svg>
);

export default function JoinSession() {
  return (
    <section className="ks js" aria-labelledby="js-h">
      <style>{css}</style>
      <div className="wrap wide js-grid">
        <div className="js-copy">
          <span className="ks-tag">One evening</span>
          <h2 id="js-h" className="ks-h">Begin after dinner.<br /><em>Be live before dessert.</em></h2>
          <p className="ks-lede">
            Describe your company in a sentence. Claude designs the page and builds it in the
            preview beside the chat. Click anything to change it, then publish to a live address.
            No code, and nothing to set up.
          </p>
          <div className="js-cta">
            <a className="btn" href="#inbox-hero">{apple}Download for macOS</a>
            <span className="js-note">Free in beta · Apple silicon</span>
          </div>
          <ul className="js-facts">
            <li>Your own Claude account</li>
            <li>A real live URL</li>
            <li>Edit any time</li>
          </ul>
        </div>

        <div className="js-log">
          <div className="js-card">
            <div className="js-bar" aria-hidden="true">
              <i><b /><b /><b /></i>
              <span>session.log</span>
              <span>Tuesday</span>
            </div>
            <ol className="js-rows" aria-label="One session in OriginKit, start to live">
              <li className="js-row">
                <span className="js-t">9:02 pm</span>
                <div className="js-e">
                  <b>You describe it</b>
                  <br /><span className="js-say">A calm page for my pottery studio in Lisbon.</span>
                </div>
              </li>
              <li className="js-row">
                <span className="js-t">9:03 pm</span>
                <p className="js-e"><b>Claude picks a look.</b> Warm clay, a quiet serif, plenty of air.</p>
              </li>
              <li className="js-row">
                <span className="js-t">9:09 pm</span>
                <p className="js-e"><b>The page appears.</b> Classes, prices and a booking form, built in the preview.</p>
              </li>
              <li className="js-row">
                <span className="js-t">9:13 pm</span>
                <p className="js-e"><b>You click the headline</b> and ask for something softer. It changes in place.</p>
              </li>
              <li className="js-row">
                <span className="js-t">9:16 pm</span>
                <div className="js-e">
                  <b>Published.</b>
                  <br /><span className="js-live"><i aria-hidden="true" />claystudio.originkit.site</span>
                </div>
              </li>
            </ol>
            <div className="js-sum">
              <strong>14<small>minutes</small></strong>
              <span>From one sentence<br />to a page people can visit.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
