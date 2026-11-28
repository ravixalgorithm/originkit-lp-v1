// The footer: one slim dark bar, edge to edge, with the small print, lined up with the page.

const BG = "var(--bg)";

const css = `
.sf{position:relative;z-index:2;padding:0;border-top:0;background:${BG}}
.sf .wrap{display:block;height:auto;font-size:inherit;color:inherit}
/* the panel runs edge to edge; its contents stay lined up with the page */
.sf .wrap.wide{max-width:none;padding:0}
.sf{--sf-x:max(48px,calc((100vw - var(--wide)) / 2))}
.sf-panel{position:relative;overflow:hidden;border-top:1px solid var(--line);background:${BG}}

.sf-bot{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:0 var(--sf-x);padding:24px 0;font:400 13px/1.4 var(--sans);letter-spacing:-.005em;color:var(--muted)}
.sf-bot a{color:var(--ink-2);transition:color .2s}
.sf-bot a:hover{color:var(--ink)}
.sf-bot a:focus-visible{outline:1px solid var(--ink);outline-offset:3px}
.sf-meta{display:flex;flex-wrap:wrap;gap:6px 14px}
.sf-links{display:flex;flex-wrap:wrap;align-items:center;gap:4px 20px;margin:0;padding:0;list-style:none}
.sf-links a{display:inline-flex;align-items:center;min-height:24px}

@media (max-width:900px){
  .sf{--sf-x:24px}
  .sf-bot{flex-direction:column;align-items:flex-start;gap:12px}
  /* stacked, the dividers would dangle at line ends */
  .sf-sep{display:none}
}
`;

const links = [
  { label: "X", href: "https://x.com/originkit" },
  { label: "Discord", href: "https://discord.gg/FWd9TpWfE2" },
  { sep: true },
  { label: "support@originkit.dev", href: "mailto:support@originkit.dev" },
];

export default function SiteFooter() {
  return (
    <footer className="sf">
      <style>{css}</style>
      <div className="wrap wide">
        <div className="sf-panel">
          <div className="sf-bot">
            <p className="sf-meta" style={{ margin: 0 }}>
              <span>OriginKit © 2026</span>
              <span className="sf-sep" aria-hidden="true">|</span>
              <span>Designed, built and published with OriginKit.</span>
            </p>
            <nav aria-label="Footer">
              <ul className="sf-links">
                {links.map((l, i) =>
                  "sep" in l ? (
                    <li key={i} className="sf-sep" aria-hidden="true">|</li>
                  ) : (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...(l.href!.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                      >
                        {l.label}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
