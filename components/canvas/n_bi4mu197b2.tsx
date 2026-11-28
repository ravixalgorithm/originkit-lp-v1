"use client";

import { useState, type FormEvent } from "react";

// Invite C · Get notified. The light-shaft card, with a footer band that turns "no invite" into one
// clear action: leave an email for the next batch (a quiet outlined button, never rivalling Download),
// with Discord and a friend as a small line beneath.
const DISCORD = "https://discord.gg/kgGCR5b6gC";

const css = `
.ic{position:relative;min-height:100vh;min-height:100dvh;display:grid;place-items:center;overflow:hidden;background:#000;font-family:var(--sans)}
.ic-scrim{position:absolute;inset:0;background:rgba(0,0,0,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.ic-card{position:relative;width:min(460px,calc(100% - 32px));overflow:hidden;border-radius:20px;text-align:center;
  background:var(--g1);border:1px solid rgba(255,255,255,.1);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 40px 80px -20px rgba(0,0,0,.9)}
.ic-sky{position:relative;height:96px;overflow:hidden}
.ic-sky i{position:absolute;inset:-30px;background:
  repeating-linear-gradient(90deg,rgba(0,0,0,0) 0 22px,rgba(0,0,0,.45) 22px 46px,rgba(0,0,0,0) 46px 64px,rgba(0,0,0,.25) 64px 96px),
  radial-gradient(80% 120% at 50% 0%,#ffad2f,#fd5a1e 40%,#7a2408 75%,var(--g1));filter:blur(9px)}
.ic-sky::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,var(--g1))}
.ic-x{position:absolute;top:12px;right:12px;z-index:2;width:32px;height:32px;display:grid;place-items:center;border:0;border-radius:8px;background:rgba(0,0,0,.3);color:#fff;cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.ic-x:hover{background:rgba(0,0,0,.5)}
.ic-x svg{width:15px;height:15px}
.ic-x:focus-visible,.ic-go:focus-visible,.ic-t:focus-visible{outline:2px solid var(--accent-2);outline-offset:2px}
.ic-mark{position:relative;z-index:1;width:52px;height:52px;margin:-34px auto 0;display:grid;place-items:center;border-radius:15px;
  background:radial-gradient(100% 90% at 50% 0%,#2a2724,#121110);border:1px solid rgba(255,255,255,.14);box-shadow:0 12px 30px -8px rgba(0,0,0,.8),0 0 30px -6px rgba(253,90,30,.7)}
.ic-mark img{width:26px;height:25px}
.ic-in{padding:16px 32px 24px}
.ic-tag{display:inline-flex;align-items:center;gap:8px;padding:6px 12px 6px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);font:500 13px/1 var(--sans);color:var(--ink)}
.ic-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 3px rgba(253,90,30,.22),0 0 10px var(--accent)}
.ic h2{margin-top:14px;font:500 26px/1.2 var(--sans);letter-spacing:-.03em;color:var(--ink);text-wrap:balance}
.ic-lede{margin:6px auto 0;max-width:34ch;font-size:16px;line-height:1.5;color:var(--ink-2);text-wrap:balance}
.ic form{margin-top:22px}
.ic label{display:block;margin-bottom:8px;font:500 12px/1 var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.ic input{display:block;width:100%;height:48px;padding:0 16px;border-radius:var(--r-btn);border:1px solid var(--line-2);background:var(--g0);color:var(--ink);
  font:500 17px/1 var(--mono);letter-spacing:.16em;text-align:center;text-transform:uppercase;transition:border-color .2s,box-shadow .2s}
.ic input::placeholder{color:#77777d}
.ic input:focus{outline:none;border-color:var(--accent-2);box-shadow:0 0 0 3px rgba(255,173,47,.16),0 0 24px -6px rgba(253,90,30,.6)}
.ic-err{font-size:13px;line-height:1.4;color:#ff8a5c}
.ic-err:not(:empty){margin-top:8px}
.ic-go{width:100%;justify-content:center;height:46px;margin-top:14px}
.ic-note{margin-top:8px;font:400 12px/1.5 var(--mono);color:var(--muted)}
.ic-foot{padding:20px 32px 22px;border-top:1px solid var(--line);background:rgba(0,0,0,.28)}
.ic-foot h3{font:500 15px/1.4 var(--sans);color:var(--ink)}
.ic-foot>p{margin-top:2px;font-size:14px;line-height:1.45;color:var(--ink-2)}
.ic .ic-ask{display:flex;gap:8px;margin-top:14px}
.ic .ic-ask input{flex:1;min-width:0;height:42px;padding:0 14px;font:400 15px/1 var(--sans);letter-spacing:0;text-align:left;text-transform:none}
.ic-ask button{flex:none;height:42px;padding:0 16px;border-radius:var(--r-btn);border:1px solid var(--line-2);background:var(--g2);color:var(--ink);font:500 14px/1 var(--sans);cursor:pointer;transition:background .2s,border-color .2s}
.ic-ask button:hover{background:var(--g3);border-color:#555}
.ic-ask button:focus-visible,.ic-t:focus-visible{outline:2px solid var(--accent-2);outline-offset:2px}
.ic-ok{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;height:42px;border-radius:var(--r-btn);border:1px solid rgba(255,173,47,.35);background:rgba(255,173,47,.06);font-size:14px;color:var(--ink)}
.ic-ok svg{width:16px;height:16px;color:var(--accent-2)}
.ic-ferr{margin-top:8px;font-size:13px;color:#ff8a5c}
.ic-alt{margin-top:12px;font-size:13px;color:var(--muted)}
.ic-t{display:inline-flex;align-items:center;gap:6px;color:var(--ink);text-decoration:underline;text-decoration-color:var(--line-2);text-underline-offset:3px;transition:text-decoration-color .2s}
.ic-t:hover{text-decoration-color:var(--ink)}
.ic-t svg{width:14px;height:14px}
@media (max-width:480px){.ic-in{padding:16px 20px 22px}.ic-foot{padding:18px 20px 20px}}
@media (prefers-reduced-motion:no-preference){
  .ic-card{animation:ic-in .8s cubic-bezier(.16,1,.3,1) both}
  .ic-sky i{animation:ic-sky 1.6s cubic-bezier(.2,.7,.2,1) both}
  .ic-mark{animation:ic-mark .7s .35s cubic-bezier(.3,1.4,.5,1) both}
  .ic-scrim{animation:ic-f .5s ease both}
  @keyframes ic-in{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}
  @keyframes ic-sky{from{opacity:0;transform:translateY(-20%) scale(1.15)}to{opacity:1;transform:none}}
  @keyframes ic-mark{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
  @keyframes ic-f{from{opacity:0}}
}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);
const discord = (
  <svg viewBox="0 0 24 24" fill="#8b95ff" aria-hidden="true"><path d="M19.6 5.3A17 17 0 0 0 15.4 4l-.5 1a15.7 15.7 0 0 0-5.8 0L8.6 4a17 17 0 0 0-4.2 1.3C1.7 9.3 1 13.2 1.3 17a17 17 0 0 0 5.2 2.6l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3a12.2 12.2 0 0 0 11.4 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-3.1-11.7zM8.7 14.7c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1zm6.6 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z"/></svg>
);

const check = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

export default function Design() {
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const [mail, setMail] = useState("");
  const [mailErr, setMailErr] = useState("");
  const [sent, setSent] = useState(false);
  const ask = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(mail.trim())) { setMailErr("Enter an email address like you@company.com."); return; }
    setSent(true);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setErr(code.trim() ? "" : "Paste your invite code first, then download.");
  };

  return (
    <section className="ic">
      <style>{css}</style>
      <div className="ic-scrim" aria-hidden="true" />
      <div className="ic-card" role="dialog" aria-modal="true" aria-labelledby="ic-title">
        <div className="ic-sky" aria-hidden="true"><i /></div>
        <button className="ic-x" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        <div className="ic-mark"><img src="/originkit-logo.svg" alt="" width="30" height="29" /></div>
        <div className="ic-in">
          <span className="ic-tag">Invite-only beta</span>
          <h2 id="ic-title">OriginKit is invite only, for now.</h2>
          <p className="ic-lede">Paste your invite code to start downloading the app.</p>
          <form onSubmit={submit} noValidate>
            <label htmlFor="ic-code" className="sr-only">Invite code</label>
            <input id="ic-code" value={code} placeholder="OK-XXXX-XXXX" autoComplete="one-time-code" spellCheck={false} aria-describedby="ic-err"
              onChange={(e) => { setErr(""); setCode(e.target.value); }} />
            <p id="ic-err" className="ic-err" role="alert">{err}</p>
            <button type="submit" className="btn ic-go">{apple}Download for macOS</button>
            <p className="ic-note">For Mac with Apple silicon</p>
          </form>
        </div>
        <div className="ic-foot">
          <h3>No invite yet?</h3>
          <p>Leave your email and we&apos;ll send you a code when the next batch opens.</p>
          {sent ? (
            <p className="ic-ok" role="status">{check}You&apos;re on the list. Watch your inbox.</p>
          ) : (
            <form className="ic-ask" onSubmit={ask} noValidate>
              <label htmlFor="ic-mail" className="sr-only">Your email</label>
              <input id="ic-mail" type="email" value={mail} placeholder="you@company.com" autoComplete="email" aria-describedby="ic-ferr"
                onChange={(e) => { setMailErr(""); setMail(e.target.value); }} />
              <button type="submit">Notify me</button>
            </form>
          )}
          {mailErr && <p id="ic-ferr" className="ic-ferr" role="alert">{mailErr}</p>}
          <p className="ic-alt">Or ask a friend in the beta, or <a className="ic-t" href={DISCORD} target="_blank" rel="noopener">{discord}join our Discord<span className="sr-only"> (opens in a new tab)</span></a></p>
        </div>
      </div>
    </section>
  );
}
