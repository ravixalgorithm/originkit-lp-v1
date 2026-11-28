"use client";

import { useEffect, useState } from "react";
import EmberRise from "@/components/originkit/ui/ember-rise/ember-rise";
import AsciiFlame from "@/components/originkit/ui/ascii-flame";

// Footer E3 · sign-off note: Footer E's glow and ASCII flame under a short note from the team, signed,
// with the visitor's own time ticking under it ("a good time to ship"), and the links as a list of
// ruled rows on the right, each with an arrow that slides as you point at it.
const css = `
.fe3{display:grid;grid-template-columns:1.25fr 1fr;gap:clamp(40px,8vw,120px);align-items:start;padding-top:clamp(96px,10vw,128px)}
.fe3-note{margin:0;max-width:540px;font:500 clamp(24px,2.4vw,32px)/1.28 var(--sans);letter-spacing:-.03em;color:#fff}
.fe3-note em{font:italic 400 1.08em/1 var(--serif);letter-spacing:-.01em;color:#ffb36b}
.fe3-sig{display:flex;align-items:center;gap:12px;margin-top:26px;font:400 14px/1 var(--sans);color:rgba(255,255,255,.75)}
.fe3-sig img{width:20px;height:auto}
.fe3-time{display:inline-flex;align-items:center;gap:10px;margin-top:28px;padding:9px 14px;border:1px solid rgba(255,255,255,.16);background:rgba(0,0,0,.35);font:400 12px/1 var(--mono);letter-spacing:.05em;color:rgba(255,255,255,.7)}
.fe3-time i{width:6px;height:6px;border-radius:50%;background:#fd5a1e;box-shadow:0 0 10px #fd5a1e;animation:fe3Blink 2s ease-in-out infinite}
.fe3-time b{font-weight:500;color:#fff}
@keyframes fe3Blink{0%,100%{opacity:.35}50%{opacity:1}}
.fe3-list{margin:0;padding:0;list-style:none;border-top:1px solid rgba(255,255,255,.16)}
.fe3-list a{display:flex;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.16);font:400 16px/1 var(--sans);color:rgba(255,255,255,.86);transition:color .2s,padding .25s}
.fe3-list a span{font:400 11px/1 var(--mono);letter-spacing:.1em;color:rgba(255,255,255,.4);margin-right:14px}
.fe3-list a svg{width:14px;height:14px;opacity:.5;transition:transform .25s,opacity .2s}
.fe3-list a:hover{color:#fff;padding-left:8px}
.fe3-list a:hover svg{opacity:1;transform:translate(3px,-3px);color:#ffb36b}
.fe3-small{position:absolute;left:0;right:0;bottom:16px;display:flex;justify-content:space-between;padding:0 var(--er-x);font:400 11px/1 var(--mono);letter-spacing:.06em;color:rgba(255,255,255,.55)}
.fe3-list a,.fe3-small{text-shadow:0 0 6px #000,0 0 14px #000,0 0 2px #000}
.fe3-small{color:rgba(255,255,255,.75)}
@media (max-width:860px){.fe3{grid-template-columns:1fr;gap:40px;padding-top:80px}.fe3-small{justify-content:center;gap:16px}}
@media (prefers-reduced-motion:reduce){.fe3-time i{animation:none}}
`;

const flame = (
  <AsciiFlame intensity={100} decay={2} turbulence={36} windForce={10} sparks embers charset="classic" palette="custom"
    shades={["#3a0c03", "#7c2105", "#b93608", "#fd5a1e", "#ff8b18", "#ffb36b", "#ffe2bf"]} sparkColor="#FFB36B" backgroundColor="#000000" />
);

const LINKS: [string, string, boolean?][] = [
  ["Showcase", "#wall-c-magnetic-letters"],
  ["Our system", "#our-system-web-f-dark"],
  ["Our goal", "#our-goal"],
  ["Join the beta", "#join"],
  ["Discord", "https://discord.gg/kgGCR5b6gC", true],
  ["Contact", "mailto:hello@originkit.app"],
];

const arrow = <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" /></svg>;

// the visitor's own time, filled in on their machine (blank on the server, so nothing mismatches)
function LocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    f();
    const id = window.setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return <b>{t || "--:--"}</b>;
}

export default function FooterSignOff() {
  return (
    <footer className="ks" style={{ padding: 0 }}>
      <EmberRise texture={flame}>
        <style>{css}</style>
        <div className="fe3">
          <div>
            <p className="fe3-note">Every founder deserves a first page they&rsquo;re <em>proud</em> of. So we built the tool we wished we&rsquo;d had.</p>
            <div className="fe3-sig"><img src="/originkit-logo.svg" alt="" width="20" height="19" />The OriginKit team</div>
            <div className="fe3-time"><i />It&rsquo;s <LocalTime /> where you are. A good time to ship.</div>
          </div>
          <ul className="fe3-list">
            {LINKS.map(([label, href, ext], i) => (
              <li key={label}>
                <a href={href} {...(ext ? { target: "_blank", rel: "noopener" } : {})}>
                  <div><span>0{i + 1}</span>{label}</div>
                  {arrow}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="fe3-small"><span>© 2026 OriginKit</span><span>ORIGINKIT.APP</span></div>
      </EmberRise>
    </footer>
  );
}
