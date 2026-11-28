"use client";

import EmberRise from "@/components/originkit/ui/ember-rise/ember-rise";
import AsciiFlame from "@/components/originkit/ui/ascii-flame";

// Footer E2 · index columns: Footer E's glow and ASCII flame under a tidy index along the top: the
// brand and its one line on the left, the links sorted into three short columns, and a way back up.
const css = `
.fe2{padding-top:clamp(96px,10vw,128px)}
.fe2-grid{display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;gap:40px;padding-bottom:36px;border-bottom:1px solid rgba(255,255,255,.16)}
.fe2-brand{display:flex;align-items:center;gap:10px;font:500 17px/1 var(--sans);color:#fff}
.fe2-brand img{width:22px;height:auto}
.fe2-line{margin:18px 0 0;max-width:280px;font:400 clamp(22px,2vw,28px)/1.2 var(--serif);letter-spacing:-.01em;color:rgba(255,255,255,.92)}
.fe2-line em{font-style:italic;color:#ffb36b}
.fe2-dl{display:inline-flex;align-items:center;gap:8px;margin-top:22px;font:500 14px/1 var(--sans);color:#fff;border-bottom:1px solid rgba(255,255,255,.4);padding-bottom:5px;transition:border-color .2s}
.fe2-dl:hover{border-color:#ffb36b}
.fe2-dl svg{width:14px;height:14px}
.fe2-col h3{margin:0 0 18px;font:500 11px/1 var(--mono);letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.5)}
.fe2-col ul{display:grid;gap:12px;margin:0;padding:0;list-style:none}
.fe2-col a{position:relative;font-size:15px;color:rgba(255,255,255,.86);transition:color .2s,padding .25s}
.fe2-col a::before{content:"";position:absolute;left:0;top:50%;width:0;height:1px;background:#ffb36b;transition:width .25s}
.fe2-col a:hover{color:#fff;padding-left:16px}
.fe2-col a:hover::before{width:10px}
.fe2-bar{display:flex;justify-content:space-between;align-items:center;padding-top:16px;font:400 11px/1 var(--mono);letter-spacing:.06em;color:rgba(255,255,255,.55)}
.fe2-bar a{color:rgba(255,255,255,.75);transition:color .2s}
.fe2-bar a:hover{color:#fff}
@media (max-width:900px){.fe2-grid{grid-template-columns:1fr 1fr 1fr}.fe2-grid>div:first-child{grid-column:1/-1}}
@media (max-width:560px){.fe2{padding-top:80px}.fe2-grid{grid-template-columns:1fr 1fr;gap:32px 24px}}
`;

const flame = (
  <AsciiFlame intensity={100} decay={2} turbulence={36} windForce={10} sparks embers charset="classic" palette="custom"
    shades={["#3a0c03", "#7c2105", "#b93608", "#fd5a1e", "#ff8b18", "#ffb36b", "#ffe2bf"]} sparkColor="#FFB36B" backgroundColor="#000000" />
);

const COLS: { title: string; links: [string, string, boolean?][] }[] = [
  { title: "Explore", links: [["Showcase", "#wall-c-magnetic-letters"], ["Our system", "#our-system-web-f-dark"], ["Our goal", "#our-goal"]] },
  { title: "Community", links: [["Discord", "https://discord.gg/kgGCR5b6gC", true], ["Join the beta", "#join"]] },
  { title: "Company", links: [["Contact", "mailto:hello@originkit.app"], ["originkit.app", "#inbox-hero"]] },
];

export default function FooterIndex() {
  return (
    <footer className="ks" style={{ padding: 0 }}>
      <EmberRise texture={flame}>
        <style>{css}</style>
        <div className="fe2">
          <div className="fe2-grid">
            <div>
              <div className="fe2-brand"><img src="/originkit-logo.svg" alt="" width="22" height="21" />OriginKit</div>
              <p className="fe2-line">Landing pages, built in <em>one</em> live session.</p>
              <a className="fe2-dl" href="#inbox-hero">
                Download for macOS
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M8 2v10M3.5 7.5 8 12l4.5-4.5" /></svg>
              </a>
            </div>
            {COLS.map((c) => (
              <div className="fe2-col" key={c.title}>
                <h3>{c.title}</h3>
                <ul>
                  {c.links.map(([label, href, ext]) => (
                    <li key={label}><a href={href} {...(ext ? { target: "_blank", rel: "noopener" } : {})}>{label}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="fe2-bar">
            <span>© 2026 OriginKit</span>
            <a href="#inbox-hero">Back to top ↑</a>
          </div>
        </div>
      </EmberRise>
    </footer>
  );
}
