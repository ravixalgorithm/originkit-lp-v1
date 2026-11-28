"use client";

import { useState, type FormEvent } from "react";

// Invite popup B · App window. The popup is a small OriginKit window, in the hero mockup's graphite:
// a title bar with the three lights, the form on the left (headline, a composer-style code field,
// the Download button) and, on the right, a side panel like the app's chat column with the two
// ways in without a code.
const DISCORD = "https://discord.gg/kgGCR5b6gC";

const css = `
.ib{position:relative;height:800px;display:grid;place-items:center;overflow:hidden;background:#000;font-family:var(--sans)}
.ib-bg{position:absolute;inset:0;background:
  radial-gradient(60% 50% at 70% 0%,rgba(253,90,30,.5),transparent 70%),
  radial-gradient(40% 40% at 20% 10%,rgba(255,173,47,.25),transparent 70%),
  repeating-linear-gradient(90deg,rgba(0,0,0,0) 0 70px,rgba(0,0,0,.35) 70px 120px);filter:blur(20px)}
.ib-scrim{position:absolute;inset:0;background:rgba(0,0,0,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.ib-frame{position:relative;width:min(800px,calc(100% - 32px));padding:8px;border-radius:20px;border:1px solid rgba(255,255,255,.12);
  background:rgba(255,255,255,.04);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 40px 80px -20px rgba(0,0,0,.9)}
.ib-frame::before{content:"";position:absolute;left:25%;right:25%;top:-1px;height:1px;background:linear-gradient(90deg,transparent,#ffad2f,transparent)}
.ib-win{overflow:hidden;border-radius:13px;background:var(--g1);border:1px solid rgba(255,255,255,.08)}
.ib-bar{position:relative;display:flex;align-items:center;gap:8px;height:44px;padding:0 14px;border-bottom:1px solid var(--line);background:var(--g0)}
.ib-dot{width:11px;height:11px;border-radius:50%;background:var(--g4)}
.ib-title{position:absolute;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;font:500 13px/1 var(--sans);color:var(--ink-2)}
.ib-title img{width:15px;height:15px}
.ib-x{margin-left:auto;width:30px;height:30px;display:grid;place-items:center;border:0;border-radius:8px;background:transparent;color:var(--muted);cursor:pointer}
.ib-x:hover{background:rgba(255,255,255,.06);color:var(--ink)}
.ib-x svg{width:15px;height:15px}
.ib-x:focus-visible,.ib-go:focus-visible,.ib-way:focus-visible{outline:2px solid var(--accent-2);outline-offset:2px}
.ib-body{display:grid;grid-template-columns:1fr 280px}
.ib-main{padding:36px 36px 32px}
.ib-eye{display:inline-flex;align-items:center;gap:8px;font:500 11px/1 var(--mono);letter-spacing:.2em;text-transform:uppercase;color:var(--accent-2)}
.ib-eye::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--accent);box-shadow:0 0 8px var(--accent)}
.ib h2{margin-top:14px;font:500 30px/1.12 var(--sans);letter-spacing:-.035em;color:var(--ink)}
.ib-lede{margin-top:10px;max-width:36ch;font-size:16px;line-height:1.5;color:var(--ink-2)}
.ib form{margin-top:26px}
.ib label{display:block;margin-bottom:8px;font:500 12px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.ib-field{display:flex;align-items:center;gap:10px;height:52px;padding:0 8px 0 14px;border-radius:12px;background:var(--g0);border:1px solid var(--line-2);transition:border-color .2s,box-shadow .2s}
.ib-field:focus-within{border-color:var(--accent-2);box-shadow:0 0 0 3px rgba(255,173,47,.16),0 0 24px -6px rgba(253,90,30,.6)}
.ib-key{flex:none;width:18px;height:18px;color:var(--accent-2)}
.ib-field input{flex:1;min-width:0;height:100%;border:0;background:transparent;color:var(--ink);font:500 16px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase}
.ib-field input::placeholder{color:#77777d}
.ib-field input:focus{outline:none}
.ib-len{flex:none;padding:5px 8px;border-radius:6px;background:var(--g2);font:500 11px/1 var(--mono);color:var(--muted)}
.ib-err{min-height:20px;margin-top:8px;font-size:13px;color:#ff8a5c}
.ib-go{width:100%;justify-content:center;height:46px}
.ib-note{margin-top:10px;text-align:center;font:400 12px/1.5 var(--mono);color:var(--muted)}
.ib-side{display:flex;flex-direction:column;gap:10px;padding:28px 20px 24px;border-left:1px solid var(--line);background:var(--g0)}
.ib-side h3{font:500 12px/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.ib-side>p{margin-bottom:6px;font-size:14px;line-height:1.5;color:var(--ink-2)}
.ib-way{display:block;padding:14px;border-radius:12px;background:var(--g2);border:1px solid var(--line);color:var(--ink);transition:border-color .2s,background .2s}
a.ib-way:hover{border-color:var(--line-2);background:var(--g3)}
.ib-way-top{display:flex;align-items:center;gap:10px;font:500 15px/1.2 var(--sans)}
.ib-way-top svg{width:18px;height:18px;flex:none}
.ib-way-top .arr{margin-left:auto;width:14px;height:14px;color:var(--muted)}
.ib-way>span:not(.ib-way-top){display:block;margin-top:6px;font-size:13px;line-height:1.45;color:var(--ink-2)}
.ib-live{display:flex;align-items:center;gap:8px;margin-top:auto;padding-top:14px;font:400 12px/1.4 var(--mono);color:var(--muted)}
.ib-live i{width:7px;height:7px;border-radius:50%;background:#3ecf6e;box-shadow:0 0 8px #3ecf6e}
@media (max-width:760px){.ib-body{grid-template-columns:1fr}.ib-side{border-left:0;border-top:1px solid var(--line)}.ib-main{padding:28px 22px}}
@media (prefers-reduced-motion:no-preference){
  .ib-frame{animation:ib-in .8s cubic-bezier(.16,1,.3,1) both}
  .ib-scrim{animation:ib-f .5s ease both}
  .ib-side>*{animation:ib-up .6s cubic-bezier(.2,.7,.2,1) both}
  .ib-side>:nth-child(1){animation-delay:.35s}.ib-side>:nth-child(2){animation-delay:.42s}
  .ib-side>:nth-child(3){animation-delay:.5s}.ib-side>:nth-child(4){animation-delay:.58s}.ib-side>:nth-child(5){animation-delay:.66s}
  @keyframes ib-in{from{opacity:0;transform:perspective(1400px) translateY(30px) rotateX(10deg) scale(.97)}to{opacity:1;transform:none}}
  @keyframes ib-up{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
  @keyframes ib-f{from{opacity:0}}
}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);
const discord = (
  <svg viewBox="0 0 24 24" fill="#8b95ff" aria-hidden="true"><path d="M19.6 5.3A17 17 0 0 0 15.4 4l-.5 1a15.7 15.7 0 0 0-5.8 0L8.6 4a17 17 0 0 0-4.2 1.3C1.7 9.3 1 13.2 1.3 17a17 17 0 0 0 5.2 2.6l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3a12.2 12.2 0 0 0 11.4 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-3.1-11.7zM8.7 14.7c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1zm6.6 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z"/></svg>
);
const friend = (
  <svg viewBox="0 0 24 24" fill="none" stroke="#ffad2f" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2" /><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5" /><path d="M17 7.5v5M14.5 10h5" /></svg>
);

export default function Design() {
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const n = code.replace(/[^A-Za-z0-9]/g, "").length;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setErr(code.trim() ? "" : "Paste your invite code first, then download.");
  };

  return (
    <section className="ib">
      <style>{css}</style>
      <div className="ib-bg" aria-hidden="true" />
      <div className="ib-scrim" aria-hidden="true" />
      <div className="ib-frame" role="dialog" aria-modal="true" aria-labelledby="ib-title">
        <div className="ib-win">
          <div className="ib-bar">
            <span className="ib-dot" aria-hidden="true" /><span className="ib-dot" aria-hidden="true" /><span className="ib-dot" aria-hidden="true" />
            <span className="ib-title"><img src="/originkit-logo.svg" alt="" width="15" height="15" />OriginKit · Private beta</span>
            <button className="ib-x" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
          </div>
          <div className="ib-body">
            <div className="ib-main">
              <span className="ib-eye">Invite only</span>
              <h2 id="ib-title">OriginKit is invite only, for now.</h2>
              <p className="ib-lede">Paste your invite code below to start downloading the app.</p>
              <form onSubmit={submit} noValidate>
                <label htmlFor="ib-code">Invite code</label>
                <div className="ib-field">
                  <svg className="ib-key" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="8" cy="15" r="4" /><path d="m11 12 8-8M16 7l2 2M14 9l2 2" /></svg>
                  <input id="ib-code" value={code} placeholder="OK-XXXX-XXXX" autoComplete="one-time-code" spellCheck={false} aria-describedby="ib-err"
                    onChange={(e) => { setErr(""); setCode(e.target.value); }} />
                  <span className="ib-len" aria-hidden="true">{n}/8</span>
                </div>
                <p id="ib-err" className="ib-err" role="alert">{err}</p>
                <button type="submit" className="btn ib-go">{apple}Download for macOS</button>
                <p className="ib-note">For Mac with Apple silicon</p>
              </form>
            </div>
            <aside className="ib-side" aria-label="No invite yet?">
              <h3>No invite yet?</h3>
              <p>Two ways in while the beta is closed.</p>
              <a className="ib-way" href={DISCORD} target="_blank" rel="noopener">
                <span className="ib-way-top">{discord}Join our Discord<svg className="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg></span>
                <span>Get notified when we share new codes.</span>
              </a>
              <div className="ib-way">
                <span className="ib-way-top">{friend}Get referred</span>
                <span>A friend already inside the beta can invite you.</span>
              </div>
              <p className="ib-live"><i aria-hidden="true" />New codes go out in waves</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
