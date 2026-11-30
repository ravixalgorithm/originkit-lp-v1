"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import LightCurtain from "@/components/originkit/ui/light-curtain";

// The invite popup the Download buttons open (from the canvas's Invite C · sunrise light):
// a native modal dialog over the page, which blurs behind it. Escape, the close button or a
// click outside the card closes it. Loaded only once someone clicks Download.

// The curtain of ember light across the card's top; the motion gate (and reduced motion) pause its loop.
function Curtain() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const motion = (window as any).originkitMotion;
    if (!motion) { setActive(true); return; }
    const stop = motion.watch(el, ({ active }: { active: boolean }) => setActive(active));
    return () => stop?.();
  }, []);
  return (
    <div ref={ref} className={`ic-curtain${ready ? " is-ready" : ""}`}>
      <LightCurtain
        style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0 }}
        background="#1b1b1c" baseColor="#8a2808" accentColor="#e2501a" highlight="#ffad2f"
        density={70} speed={100} hover={100} reach={30}
        curtain={{ spread: 30, striation: 40, curtainWidth: 150 }}
        startAt={450}
        paused={!active}
        onReady={() => setReady(true)}
      />
    </div>
  );
}

const DISCORD = "https://discord.gg/FWd9TpWfE2";

const css = `
.ic-dlg{margin:auto;padding:0;border:0;background:transparent;color:var(--ink);font-family:var(--sans);
  width:min(500px,calc(100% - 32px));max-width:none;max-height:calc(100dvh - 32px);overflow:auto;overscroll-behavior:contain}
html:has(.ic-dlg[open]){overflow:hidden}
.ic-dlg::backdrop{background:rgba(0,0,0,.65);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.ic-card{position:relative;overflow:hidden;border-radius:20px;text-align:center;
  background:var(--g1);border:1px solid rgba(255,255,255,.1);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 40px 80px -20px rgba(0,0,0,.9)}
.ic-sky{position:relative;height:156px;margin:8px 8px 0;border-radius:13px;overflow:hidden;isolation:isolate;background:#1b1b1c}
.ic-sky::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),inset 0 -40px 50px -20px rgba(20,12,8,.55);
  background:radial-gradient(60% 70% at 50% 46%,rgba(18,14,12,.4),rgba(18,14,12,0) 70%)}
.ic-curtain{position:absolute;left:0;right:0;top:-40px;height:260px;opacity:0;transition:opacity .4s ease}
.ic-curtain.is-ready{opacity:1}
.ic-x{position:absolute;top:18px;right:18px;z-index:2;width:32px;height:32px;display:grid;place-items:center;border:0;border-radius:8px;background:rgba(0,0,0,.3);color:#fff;cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.ic-x:hover{background:rgba(0,0,0,.5)}
.ic-x svg{width:15px;height:15px}
.ic-x:focus-visible,.ic-go:focus-visible,.ic-t:focus-visible{outline:2px solid var(--accent-2);outline-offset:2px}
.ic-mark{position:absolute;z-index:2;top:64px;left:calc(50% - 30px);width:60px;height:60px;display:grid;place-items:center;border-radius:17px;
  background:radial-gradient(100% 90% at 50% 0%,#2a2724,#121110);border:1px solid rgba(255,255,255,.14);box-shadow:0 12px 30px -8px rgba(0,0,0,.8),0 0 30px -6px rgba(253,90,30,.7)}
.ic-mark img{width:30px;height:29px}
.ic-in{position:relative;z-index:1;padding:0 32px 24px}
.ic-tag{position:relative;width:fit-content;margin:-14px auto 0;display:flex;align-items:center;gap:8px;padding:6px 12px 6px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:#232324;box-shadow:0 6px 16px -6px rgba(0,0,0,.7);font:500 13px/1 var(--sans);color:var(--ink)}
.ic-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 3px rgba(253,90,30,.22),0 0 10px var(--accent)}
.ic-dlg h2{margin-top:18px;font:500 26px/1.2 var(--sans);letter-spacing:-.03em;color:var(--ink);text-wrap:balance}
.ic-lede{margin:6px auto 0;max-width:34ch;font-size:16px;line-height:1.5;color:var(--ink-2);text-wrap:balance}
.ic-dlg form{margin-top:22px}
.ic-dlg input{display:block;width:100%;height:48px;padding:0 16px;border-radius:var(--r-btn);border:1px solid var(--line-2);background:var(--g0);color:var(--ink);
  font:500 17px/1 var(--mono);letter-spacing:.16em;text-align:center;text-transform:uppercase;transition:border-color .2s,box-shadow .2s}
.ic-dlg input::placeholder{color:#77777d}
.ic-dlg input:focus{outline:none;border-color:var(--accent-2);box-shadow:0 0 0 3px rgba(255,173,47,.16),0 0 24px -6px rgba(253,90,30,.6)}
.ic-err{font-size:13px;line-height:1.4;color:#ff8a5c}
.ic-err:not(:empty){margin-top:8px}
.ic-go{width:100%;justify-content:center;height:46px;margin-top:14px}
.ic-note{margin-top:8px;font:400 12px/1.5 var(--mono);color:var(--muted)}
.ic-or{display:flex;flex-direction:column;align-items:center;gap:12px;margin-top:20px;padding-top:18px;border-top:1px solid var(--line);font-size:14px;line-height:1.4;color:var(--muted)}
.ic-or b{font-weight:500;color:var(--ink)}
.ic-or>span{max-width:none;text-wrap:balance}
.ic-t{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0 10px;border-radius:8px;border:1px solid var(--line-2);background:var(--g2);font-size:14px;font-weight:500;color:var(--ink);transition:border-color .2s,background .2s}
.ic-t:hover{background:var(--g3);border-color:#555}
.ic-t svg{width:16px;height:16px}
@media (max-width:480px){.ic-in{padding:0 20px 22px}}
@media (prefers-reduced-motion:no-preference){
  .ic-dlg[open] .ic-card{animation:ic-in .6s cubic-bezier(.16,1,.3,1) both}
  .ic-dlg[open] .ic-mark{animation:ic-mark .7s .25s cubic-bezier(.3,1.4,.5,1) both}
  .ic-dlg[open]::backdrop{animation:ic-f .4s ease both}
  @keyframes ic-in{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}
  @keyframes ic-mark{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
  @keyframes ic-f{from{opacity:0}}
}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.350-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.930-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);
const discord = (
  <svg viewBox="0 0 24 24" fill="#8b95ff" aria-hidden="true"><path d="M19.6 5.3A17 17 0 0 0 15.4 4l-.5 1a15.7 15.7 0 0 0-5.8 0L8.6 4a17 17 0 0 0-4.2 1.3C1.7 9.3 1 13.2 1.3 17a17 17 0 0 0 5.2 2.6l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3a12.2 12.2 0 0 0 11.4 0l.4.3c-.5.3-1.100.6-1.7.8l1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-3.1-11.7zM8.7 14.7c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1zm6.6 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z"/></svg>
);

export default function InviteDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setErr(code.trim() ? "" : "Enter your invite code to download the app.");
  };

  return (
    <dialog
      ref={ref}
      className="ic-dlg"
      aria-labelledby="ic-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <style>{css}</style>
      <div className="ic-card">
        <div className="ic-sky" aria-hidden="true">{open && <Curtain />}</div>
        <button type="button" className="ic-x" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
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
            <p className="ic-note">Needs a Mac with Apple silicon (M1 or later)</p>
          </form>
          <p className="ic-or">
            <span><b>Don&apos;t have a code?</b> Ask a friend who&apos;s already in the beta, or join our Discord, where we share new codes first.</span>
            <a className="ic-t" href={DISCORD} target="_blank" rel="noopener">{discord}Join our Discord<span className="sr-only"> (opens in a new tab)</span></a>
          </p>
        </div>
      </div>
    </dialog>
  );
}
