// Hero version: one session. The headline and button sit over a timeline from 00:00
// to 12:00: an ember line runs across it and lights each moment as it gets there,
// from the sentence to the live address. CSS only; with reduced motion all stops show lit.
// Spacing lives in the stylesheet: site.css resets margins and padding outside Tailwind.

const css = `
.hos{position:relative;overflow:clip;background:var(--bg);padding:160px 0 128px;border-top:1px solid var(--line)}
.hos::before{content:"";position:absolute;left:50%;top:0;width:min(1200px,140%);height:520px;transform:translateX(-50%);pointer-events:none;
  background:radial-gradient(50% 60% at 50% 0%,rgba(253,90,30,.2),rgba(255,173,47,.06) 45%,rgba(0,0,0,0) 72%)}
.hos-in{position:relative}
.hos-top{display:grid;grid-template-columns:1.1fr 1fr;gap:64px;align-items:end}
.hos h2{font:500 clamp(36px,4.5vw,60px)/1.05 var(--sans);letter-spacing:-.04em;color:var(--ink)}
.hos h2 em{font-style:normal;color:var(--muted)}
.hos-side{display:flex;flex-direction:column;align-items:flex-end;text-align:right}
.hos-lede{max-width:44ch;font-size:17px;line-height:1.6;color:var(--ink-2)}
.hos-side .btn{margin-top:28px}

.hos-track{position:relative;list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:88px}
.hos-line,.hos-run{position:absolute;left:12.5%;right:12.5%;top:39px;height:1px}
.hos-line{background:var(--line-2)}
.hos-run{background:linear-gradient(90deg,#ffcf8a,#fd5a1e);transform-origin:0 50%;box-shadow:0 0 12px rgba(253,90,30,.6);animation:hosRun 12s linear infinite}
@keyframes hosRun{0%{transform:scaleX(0);opacity:1}72%,92%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}
.hos-stop{display:flex;flex-direction:column;align-items:center;text-align:center}
.hos-t{font:400 12px/1 var(--mono);letter-spacing:.04em;color:var(--muted)}
.hos-dot{position:relative;z-index:1;width:11px;height:11px;margin-top:17px;border-radius:50%;background:#3c3d3e}
.hos-dot::after{content:"";position:absolute;inset:0;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 4px rgba(255,207,138,.16),0 0 14px #fd5a1e;
  animation:var(--a) 12s linear infinite}
.hos-card{animation:var(--c) 12s var(--ease) infinite}
.hos-stop:nth-child(3){--a:hosD0;--c:hosC0}.hos-stop:nth-child(4){--a:hosD1;--c:hosC1}
.hos-stop:nth-child(5){--a:hosD2;--c:hosC2}.hos-stop:nth-child(6){--a:hosD3;--c:hosC3}
@keyframes hosD0{0%,92%{opacity:1}100%{opacity:0}}
@keyframes hosD1{0%,23%{opacity:0}25%,92%{opacity:1}100%{opacity:0}}
@keyframes hosD2{0%,47%{opacity:0}49%,92%{opacity:1}100%{opacity:0}}
@keyframes hosD3{0%,71%{opacity:0}73%,92%{opacity:1}100%{opacity:0}}
@keyframes hosC0{0%,92%{opacity:1;transform:none}100%{opacity:.35;transform:translateY(6px)}}
@keyframes hosC1{0%,23%{opacity:.35;transform:translateY(6px)}28%,92%{opacity:1;transform:none}100%{opacity:.35;transform:translateY(6px)}}
@keyframes hosC2{0%,47%{opacity:.35;transform:translateY(6px)}52%,92%{opacity:1;transform:none}100%{opacity:.35;transform:translateY(6px)}}
@keyframes hosC3{0%,71%{opacity:.35;transform:translateY(6px)}76%,92%{opacity:1;transform:none}100%{opacity:.35;transform:translateY(6px)}}
.hos-stop h3{margin-top:20px;font:500 16px/1.3 var(--sans);color:var(--ink)}
.hos-card{width:100%;margin-top:16px;height:168px;padding:14px;border:1px solid var(--line);border-radius:var(--r-card);background:var(--surface);text-align:left;display:flex;flex-direction:column;justify-content:center;overflow:hidden}

.hos-say{background:#222224;border:1px solid #323235;border-radius:14px;padding:12px 14px;font-size:14px;line-height:1.45;color:var(--ink)}
.hos-say .caret{display:inline-block;width:1px;height:14px;background:var(--ink);vertical-align:-2px;margin-left:2px;animation:blink 1s steps(1) infinite}
.hos-pg{height:100%;background:#f6f1ea;border-radius:8px;padding:10px 12px;color:#1d1c1a}
.hos-pg .n{display:flex;justify-content:space-between;font-size:9px;color:#6b665e}.hos-pg .n b{font-size:10px;font-weight:600;color:#1d1c1a}
.hos-pg .h{font:400 19px/1.02 var(--serif);margin-top:12px;max-width:12ch}
.hos-pg i{display:block;height:5px;border-radius:2px;background:#e2dbcf;margin-top:8px;width:70%}.hos-pg i+i{width:48%;margin-top:6px}
.hos-pg .b{display:inline-block;margin-top:12px;background:#1d1c1a;color:#fff;font-size:8.5px;padding:5px 9px;border-radius:3px}
.hos-pick{position:relative;display:inline-block;align-self:flex-start;margin-top:22px;padding:3px 6px;font:400 20px/1.05 var(--serif);color:#1d1c1a;background:#f6f1ea;outline:1.5px solid #5aa2ff}
.hos-pick::before{content:"Headline";position:absolute;left:-1.5px;top:-19px;background:#5aa2ff;color:#fff;font:500 9px/1 var(--sans);padding:4px 6px}
.hos-ask{margin-top:14px;background:#222224;border:1px solid #323235;border-radius:12px;padding:9px 11px;font-size:13px;color:var(--ink)}
.hos-url{display:flex;align-items:center;gap:8px;padding:10px 12px;border:1px solid #323235;border-radius:999px;background:#141415;font:400 12px/1 var(--mono);color:var(--ink);white-space:nowrap;overflow:hidden}
.hos-url i{width:7px;height:7px;flex:none;border-radius:50%;background:#58c26c;animation:ping 2.8s infinite}
.hos-live{margin-top:14px;font-size:13px;line-height:1.5;color:var(--ink-2)}

@media (max-width:900px){
  .hos{padding:120px 0 96px}
  .hos-top{grid-template-columns:1fr;gap:28px}.hos-side{align-items:flex-start;text-align:left}
  .hos-track{grid-template-columns:1fr 1fr;row-gap:40px;margin-top:64px}
  .hos-line,.hos-run{display:none}
}
@media (max-width:560px){.hos-track{grid-template-columns:1fr}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroOneSession() {
  return (
    <section className="hos" aria-labelledby="hos-h">
      <style>{css}</style>
      <div className="wrap wide hos-in">
        <div className="hos-top">
          <div>
            <span className="ks-tag">One live session</span>
            <h2 id="hos-h">One sentence in.<br /><em>A live site out.</em></h2>
          </div>
          <div className="hos-side">
            <p className="hos-lede">
              Describe your company, watch Claude design and build the page beside the chat, change anything by clicking it, then publish.
            </p>
            <a className="btn" href="#join">{apple}Download for macOS</a>
            <p className="btn-note">For Mac with Apple silicon</p>
          </div>
        </div>

        <ol className="hos-track">
          <li className="hos-line" aria-hidden="true" />
          <li className="hos-run" aria-hidden="true" />
          <li className="hos-stop">
            <span className="hos-t">00:00</span>
            <span className="hos-dot" aria-hidden="true" />
            <h3>You describe it</h3>
            <div className="hos-card">
              <p className="hos-say">A ceramics studio in Lisbon, warm and quiet.<span className="caret" aria-hidden="true" /></p>
            </div>
          </li>
          <li className="hos-stop">
            <span className="hos-t">00:40</span>
            <span className="hos-dot" aria-hidden="true" />
            <h3>The first draft appears</h3>
            <div className="hos-card" aria-hidden="true">
              <div className="hos-pg">
                <div className="n"><b>Barro</b><span>Classes · Visit</span></div>
                <p className="h">Slow hands, warm clay.</p>
                <i /><i />
                <span className="b">Book a class</span>
              </div>
            </div>
          </li>
          <li className="hos-stop">
            <span className="hos-t">06:10</span>
            <span className="hos-dot" aria-hidden="true" />
            <h3>You click to change it</h3>
            <div className="hos-card">
              <span className="hos-pick" aria-hidden="true">Slow hands, warm clay.</span>
              <p className="hos-ask">Make the headline a little softer.</p>
            </div>
          </li>
          <li className="hos-stop">
            <span className="hos-t">12:00</span>
            <span className="hos-dot" aria-hidden="true" />
            <h3>It goes live</h3>
            <div className="hos-card">
              <p className="hos-url"><i aria-hidden="true" />barro.originkit.site</p>
              <p className="hos-live">Published in one click, on its own address.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
