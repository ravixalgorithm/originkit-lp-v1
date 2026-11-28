"use client";

import { useRef, useState, type FormEvent } from "react";

// Invite popup A · Ember key. A dark card in three clear parts: who it's for (the flame, a line of
// private-beta context, the headline), the code (eight keys that light amber, then Download), and a
// quiet footer band for anyone without a code.
const DISCORD = "https://discord.gg/kgGCR5b6gC";
const LEN = 8;

const css = `
.ia{position:relative;height:640px;display:grid;place-items:center;overflow:hidden;background:#000;font-family:var(--sans)}
.ia-bg{position:absolute;inset:0;background:
  radial-gradient(60% 50% at 30% 0%,rgba(253,90,30,.5),transparent 70%),
  radial-gradient(40% 40% at 75% 10%,rgba(255,173,47,.25),transparent 70%);filter:blur(20px)}
.ia-scrim{position:absolute;inset:0;background:rgba(0,0,0,.55)}
.ia-card{position:relative;width:min(440px,calc(100% - 32px));border-radius:20px;overflow:hidden;
  background:linear-gradient(180deg,#1d1c1b,#121212);border:1px solid rgba(255,255,255,.1);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 40px 80px -20px rgba(0,0,0,.9)}
.ia-main{padding:36px 32px 28px;text-align:center}
.ia-x{position:absolute;top:12px;right:12px;width:32px;height:32px;display:grid;place-items:center;border:0;border-radius:8px;background:transparent;color:var(--muted);cursor:pointer}
.ia-x:hover{background:rgba(255,255,255,.06);color:var(--ink)}
.ia-x:focus-visible,.ia-link:focus-visible,.ia-go:focus-visible{outline:2px solid var(--accent-2);outline-offset:2px}
.ia-x svg{width:16px;height:16px}
.ia-mark{width:48px;height:48px;margin:0 auto;display:grid;place-items:center;border-radius:14px;
  background:radial-gradient(100% 90% at 50% 0%,#2a2724,#121110);border:1px solid rgba(255,255,255,.12);box-shadow:0 0 36px -8px rgba(253,90,30,.65)}
.ia-mark img{width:24px;height:23px}
.ia-eye{display:inline-flex;align-items:center;gap:8px;margin-top:20px;font:500 11px/1 var(--mono);letter-spacing:.18em;text-transform:uppercase;color:var(--accent-2)}
.ia-eye::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--accent);box-shadow:0 0 8px var(--accent)}
.ia h2{margin-top:12px;font:500 26px/1.2 var(--sans);letter-spacing:-.03em;color:var(--ink);text-wrap:balance}
.ia-lede{margin:8px auto 0;max-width:32ch;font-size:16px;line-height:1.5;color:var(--ink-2);text-wrap:balance}
.ia form{margin-top:28px}
.ia-keys{position:relative;display:flex;justify-content:center;align-items:center;gap:6px}
.ia-keys input{position:absolute;inset:0;width:100%;opacity:0;cursor:text;font-size:16px}
.ia-k{flex:1;max-width:42px;height:48px;display:grid;place-items:center;border-radius:10px;font:500 19px/1 var(--mono);color:var(--ink);
  background:#0b0b0b;border:1px solid var(--line-2);transition:border-color .2s,box-shadow .2s}
.ia-k.on{border-color:rgba(255,173,47,.5);box-shadow:0 0 14px -6px rgba(253,90,30,.9)}
.ia-k.at{border-color:var(--accent-2)}
.ia-k.at::after{content:"";width:2px;height:20px;background:var(--accent-2);animation:ia-caret 1s steps(1) infinite}
.ia-dash{flex:none;width:8px;height:1px;margin:0 4px;background:var(--muted)}
.ia-keys:has(input:focus-visible){outline:2px solid var(--accent-2);outline-offset:4px;border-radius:12px}
.ia-hint{margin-top:14px;font:400 12px/1.5 var(--mono);color:var(--muted)}
.ia-err{font-size:13px;line-height:1.4;color:#ff8a5c}
.ia-err:not(:empty){margin-top:8px}
.ia-go{width:100%;justify-content:center;height:48px;margin-top:20px;border:1px solid transparent;transition:background .2s,color .2s,border-color .2s}
.ia-go[aria-disabled=true]{background:rgba(255,255,255,.06);color:var(--ink-2);border-color:var(--line-2);cursor:default}
.ia-go[aria-disabled=true]:hover{background:rgba(255,255,255,.08)}
.ia-foot{display:flex;align-items:center;gap:16px;padding:18px 32px;border-top:1px solid var(--line);background:rgba(0,0,0,.35);text-align:left}
.ia-foot p{flex:1;font-size:14px;line-height:1.45;color:var(--muted)}
.ia-foot b{display:block;font-weight:500;color:var(--ink)}
.ia-link{flex:none;display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 12px;border-radius:8px;border:1px solid var(--line-2);font-size:14px;font-weight:500;color:var(--ink);transition:background .2s,border-color .2s}
.ia-link:hover{background:rgba(255,255,255,.05);border-color:#555}
.ia-link svg{width:16px;height:16px}
@keyframes ia-caret{50%{opacity:0}}
@media (max-width:420px){.ia-main{padding:32px 20px 24px}.ia-foot{padding:16px 20px;flex-wrap:wrap}}
@media (prefers-reduced-motion:no-preference){
  .ia-card{animation:ia-in .6s cubic-bezier(.16,1,.3,1) both}
  .ia-scrim{animation:ia-fade .5s ease both}
  @keyframes ia-in{from{opacity:0;transform:translateY(12px) scale(.97)}to{opacity:1;transform:none}}
  @keyframes ia-fade{from{opacity:0}}
}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);
const discord = (
  <svg viewBox="0 0 24 24" fill="#8b95ff" aria-hidden="true"><path d="M19.6 5.3A17 17 0 0 0 15.4 4l-.5 1a15.7 15.7 0 0 0-5.8 0L8.6 4a17 17 0 0 0-4.2 1.3C1.7 9.3 1 13.2 1.3 17a17 17 0 0 0 5.2 2.6l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3a12.2 12.2 0 0 0 11.4 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-3.1-11.7zM8.7 14.7c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1zm6.6 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z"/></svg>
);

export default function Design() {
  const [code, setCode] = useState("");
  const [focus, setFocus] = useState(false);
  const [err, setErr] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  const whole = code.length === LEN;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setErr(whole ? "" : "Your invite code has 8 letters and numbers. Paste the whole code to continue.");
  };

  return (
    <section className="ia">
      <style>{css}</style>
      <div className="ia-bg" aria-hidden="true" />
      <div className="ia-scrim" aria-hidden="true" />
      <div className="ia-card" role="dialog" aria-modal="true" aria-labelledby="ia-title">
        <button className="ia-x" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>

        <div className="ia-main">
          <div className="ia-mark"><img src="/originkit-logo.svg" alt="" width="24" height="23" /></div>
          <span className="ia-eye">Private beta</span>
          <h2 id="ia-title">OriginKit is invite only, for now.</h2>
          <p className="ia-lede">Paste your invite code to start downloading the app.</p>

          <form onSubmit={submit} noValidate>
            <div className="ia-keys" onClick={() => ref.current?.focus()}>
              <input
                ref={ref}
                id="ia-code"
                value={code}
                aria-label="Invite code, 8 letters and numbers"
                autoComplete="one-time-code"
                autoCapitalize="characters"
                spellCheck={false}
                aria-describedby="ia-hint ia-err"
                onFocus={() => setFocus(true)}
                onBlur={() => setFocus(false)}
                onChange={(e) => { setErr(""); setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, LEN)); }}
              />
              {Array.from({ length: LEN }, (_, i) => (
                <span key={i} style={{ display: "contents" }}>
                  {i === 4 && <span className="ia-dash" aria-hidden="true" />}
                  <span aria-hidden="true" className={`ia-k${code[i] ? " on" : ""}${focus && i === Math.min(code.length, LEN - 1) && !code[i] ? " at" : ""}`}>{code[i] ?? ""}</span>
                </span>
              ))}
            </div>
            <p id="ia-hint" className="ia-hint">Invite code · 8 characters</p>
            <p id="ia-err" className="ia-err" role="alert">{err}</p>
            <button type="submit" className="btn ia-go" aria-disabled={!whole}>{apple}Download for macOS</button>
            <p className="ia-hint">For Mac with Apple silicon</p>
          </form>
        </div>

        <div className="ia-foot">
          <p><b>No invite yet?</b>We share new codes on Discord first, or ask a friend in the beta.</p>
          <a className="ia-link" href={DISCORD} target="_blank" rel="noopener">{discord}Discord<span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>
    </section>
  );
}
