// Hero version: four moments. The headline and button over a bento of the session:
// a big tile where a page assembles from a sentence, then click to change, publish,
// and the chat. CSS loops only; with reduced motion every piece shows in place.
// Spacing lives in the stylesheet: site.css resets margins and padding outside Tailwind.

const css = `
.hfm{position:relative;overflow:clip;background:var(--bg);padding:160px 0 128px;border-top:1px solid var(--line)}
.hfm-in{position:relative}
.hfm-top{display:grid;grid-template-columns:1.3fr 1fr;gap:64px;align-items:end}
.hfm h2{font:500 clamp(36px,4.5vw,60px)/1.05 var(--sans);letter-spacing:-.04em;color:var(--ink)}
.hfm h2 em{font-style:normal;color:var(--muted)}
.hfm-side{display:flex;flex-direction:column;align-items:flex-end;text-align:right}
.hfm-lede{max-width:42ch;font-size:17px;line-height:1.6;color:var(--ink-2)}
.hfm-side .btn{margin-top:28px}

.hfm-grid{list-style:none;display:grid;grid-template-columns:repeat(12,1fr);grid-template-rows:auto auto;gap:16px;margin-top:72px}
.hfm-tile{position:relative;overflow:hidden;border:1px solid var(--line);border-radius:16px;background:var(--surface);display:flex;flex-direction:column}
.hfm-a{grid-column:span 7;grid-row:span 2}
.hfm-b,.hfm-c{grid-column:span 5}
.hfm-vis{position:relative;flex:1;min-height:200px;overflow:hidden}
.hfm-a .hfm-vis{min-height:420px;background:radial-gradient(70% 60% at 50% 100%,rgba(253,90,30,.22),rgba(0,0,0,0) 70%)}
.hfm-txt{padding:4px 24px 24px}
.hfm-txt .n{display:block;font:400 12px var(--mono);color:var(--muted);margin-bottom:8px}
.hfm-txt h3{font:500 18px/1.3 var(--sans);letter-spacing:-.01em;color:var(--ink)}
.hfm-txt p{font-size:15px;line-height:1.55;color:var(--ink-2);margin-top:6px;max-width:44ch}

/* A: a page assembling under the sentence */
.hfm-win{position:absolute;left:32px;right:32px;top:32px;bottom:-24px;background:#f6f1ea;border-radius:10px;color:#1d1c1a;padding:14px 20px;box-shadow:0 30px 60px -30px rgba(0,0,0,.9)}
.hfm-win .nv{display:flex;justify-content:space-between;font-size:10.5px;color:#6b665e}.hfm-win .nv b{font-size:12px;font-weight:600;color:#1d1c1a}
.hfm-win .hr{display:grid;grid-template-columns:1.1fr 1fr;gap:18px;margin-top:26px;align-items:center}
.hfm-win .h{font:400 32px/1.02 var(--serif);letter-spacing:-.01em}
.hfm-win .ln{display:block;height:6px;border-radius:3px;background:#e2dbcf;margin-top:12px;width:80%}.hfm-win .ln+.ln{width:56%;margin-top:7px}
.hfm-win .bt{display:inline-block;margin-top:16px;background:#1d1c1a;color:#fff;font-size:10px;padding:7px 12px;border-radius:3px}
.hfm-win .im{height:150px;border-radius:6px;background:
  radial-gradient(38% 34% at 50% 58%,#d9a982 0,#c08a63 55%,transparent 56%),
  radial-gradient(26% 22% at 30% 72%,#e7cdb2 0,#d2b08f 60%,transparent 61%),
  linear-gradient(180deg,#efe4d6 0 64%,#e2d3c0 64%)}
.hfm-win .cd{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:22px}
.hfm-win .cd i{height:70px;background:#fff;border:1px solid #ece7df;border-radius:4px}
.hfm-bk{animation:hfmIn 9s var(--ease) infinite both;animation-delay:calc(var(--i) * .5s)}
@keyframes hfmIn{0%{opacity:0;transform:translateY(10px)}8%,86%{opacity:1;transform:none}96%,100%{opacity:0;transform:none}}
.hfm-say{position:absolute;z-index:2;left:50%;bottom:28px;transform:translateX(-50%);width:min(420px,84%);background:#222224;border:1px solid #323235;border-radius:16px;padding:12px 14px;
  box-shadow:0 24px 50px -16px rgba(0,0,0,.85);font-size:14px;line-height:1.45;color:var(--ink)}
.hfm-say .caret{display:inline-block;width:1px;height:14px;background:var(--ink);vertical-align:-2px;margin-left:2px;animation:blink 1s steps(1) infinite}

/* B: click to change */
.hfm-b .hfm-vis{display:flex;align-items:center;justify-content:center;padding:28px}
.hfm-pick{position:relative;padding:4px 8px;font:400 28px/1.05 var(--serif);color:#1d1c1a;background:#f6f1ea;outline:1.5px solid #5aa2ff}
.hfm-pick::before{content:"Headline";position:absolute;left:-1.5px;top:-21px;background:#5aa2ff;color:#fff;font:500 10px/1 var(--sans);padding:5px 7px}
.hfm-pick .a,.hfm-pick .b{display:inline-block;animation:hfmSwapA 6s infinite}
.hfm-pick .b{position:absolute;left:8px;top:4px;opacity:0;animation-name:hfmSwapB}
@keyframes hfmSwapA{0%,45%{opacity:1}50%,95%{opacity:0}100%{opacity:1}}
@keyframes hfmSwapB{0%,45%{opacity:0}50%,95%{opacity:1}100%{opacity:0}}
.hfm-ptr{position:absolute;width:16px;right:30%;bottom:34px;color:#fff}

/* C: publish */
.hfm-c .hfm-vis{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:28px}
.hfm-url{display:flex;align-items:center;gap:10px;padding:11px 16px;border:1px solid #323235;border-radius:999px;background:#141415;font:400 13px/1 var(--mono);color:var(--ink)}
.hfm-url i{width:7px;height:7px;border-radius:50%;background:#58c26c;animation:ping 2.8s infinite}
.hfm-pub{height:30px;padding:0 16px;border-radius:999px;background:#fff;color:#111;font:500 13px/30px var(--sans)}

@media (max-width:900px){
  .hfm{padding:120px 0 96px}
  .hfm-top{grid-template-columns:1fr;gap:28px}.hfm-side{align-items:flex-start;text-align:left}
  .hfm-grid{grid-template-columns:1fr;margin-top:56px}
  .hfm-a,.hfm-b,.hfm-c{grid-column:auto;grid-row:auto}
  .hfm-a .hfm-vis{min-height:360px}
}
@media (max-width:560px){
  .hfm-win{left:16px;right:16px;top:20px;padding:12px 14px}
  .hfm-win .hr{grid-template-columns:1fr}.hfm-win .im{display:none}
  .hfm-win .h{font-size:26px}
  .hfm-txt{padding:4px 20px 22px}
}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

const bk = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function HeroFourMoments() {
  return (
    <section className="hfm" aria-labelledby="hfm-h">
      <style>{css}</style>
      <div className="wrap wide hfm-in">
        <div className="hfm-top">
          <div>
            <span className="ks-tag">Describe, watch, change, publish</span>
            <h2 id="hfm-h">A whole website, <em>in the time it takes to describe one.</em></h2>
          </div>
          <div className="hfm-side">
            <p className="hfm-lede">
              OriginKit is a Mac app where Claude builds your landing page in one live session, beside the chat.
            </p>
            <a className="btn" href="#join">{apple}Download for macOS</a>
            <p className="btn-note">For Mac with Apple silicon</p>
          </div>
        </div>

        <ul className="hfm-grid">
          <li className="hfm-tile hfm-a">
            <div className="hfm-vis">
              <div className="hfm-win" aria-hidden="true">
                <div className="nv hfm-bk" style={bk(0)}><b>Barro</b><span>Classes · Prices · Visit</span></div>
                <div className="hr">
                  <div className="hfm-bk" style={bk(1)}>
                    <p className="h">Slow hands, warm clay.</p>
                    <i className="ln" /><i className="ln" />
                    <span className="bt">Book a class</span>
                  </div>
                  <div className="im hfm-bk" style={bk(2)} />
                </div>
                <div className="cd hfm-bk" style={bk(3)}><i /><i /><i /></div>
              </div>
              <p className="hfm-say">A ceramics studio in Lisbon, warm and quiet.<span className="caret" aria-hidden="true" /></p>
            </div>
            <div className="hfm-txt">
              <span className="n">01 · 02</span>
              <h3>Describe it, then watch it appear</h3>
              <p>One sentence about your company. Claude designs and builds the page in the live preview beside the chat.</p>
            </div>
          </li>
          <li className="hfm-tile hfm-b">
            <div className="hfm-vis" aria-hidden="true">
              <p className="hfm-pick"><span className="a">Slow hands, warm clay.</span><span className="b">Made by hand, in Lisbon.</span></p>
              <svg className="hfm-ptr" viewBox="0 0 16 20" fill="currentColor"><path d="M1 1l13 8.5-5.6 1.2 3.3 6.6-2.3 1.2-3.3-6.6L1 15.5z" stroke="#111" strokeWidth="1" /></svg>
            </div>
            <div className="hfm-txt">
              <span className="n">03</span>
              <h3>Click anything to change it</h3>
              <p>Point at a headline, a picture or a price and say what you want instead.</p>
            </div>
          </li>
          <li className="hfm-tile hfm-c">
            <div className="hfm-vis" aria-hidden="true">
              <span className="hfm-pub">Published</span>
              <p className="hfm-url"><i />barro.originkit.site</p>
            </div>
            <div className="hfm-txt">
              <span className="n">04</span>
              <h3>Publish in one click</h3>
              <p>Your page goes live on its own address, ready to share today.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
