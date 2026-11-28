"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

// Built with OriginKit, as a ring: the headline sits in the middle of the section and the
// sites made in OriginKit circle it as square cards, with a few small drawn cards between
// them (a quote, a build time, the chat, publishing). The cards fan out from the middle
// once, when the section comes into view, and lift on hover. Each site card links to the live site.

const css = `
.rg{padding:112px 0;overflow:hidden}
.rg-stage{position:relative;width:100%;max-width:1440px;margin:0 auto;aspect-ratio:16/9;container-type:inline-size}
.rg-mid{position:absolute;z-index:20;left:50%;top:48.5%;width:40cqw;transform:translate(-50%,-50%);text-align:center;display:flex;flex-direction:column;align-items:center}
.rg-mid .ks-tag{margin-bottom:1.6cqw}
.rg-mid .ks-h{font-size:clamp(30px,3.6cqw,56px)}
.rg-mid .ks-lede{margin-top:1cqw;font-size:clamp(15px,1.3cqw,18px);max-width:36ch}

.rg-tile{position:absolute;left:calc(var(--l) * 1cqw);top:calc(var(--t) * 1cqw);width:11.4cqw;height:12.9cqw;z-index:var(--z,1);
  border-radius:var(--r-tile);overflow:hidden;box-shadow:0 1.4cqw 3cqw -1cqw rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.08);
  opacity:0;transform:translate(calc(var(--dx) * 1cqw),calc(var(--dy) * 1cqw)) scale(.82);
  transition:opacity .7s var(--ease),transform 1s var(--ease),box-shadow .35s;transition-delay:calc(var(--i) * 45ms)}
.rg.in .rg-tile{opacity:1;transform:none}
.rg.in .rg-tile:hover{transform:translateY(-.6cqw) scale(1.04);z-index:30;transition-delay:0s;box-shadow:0 2.4cqw 4cqw -1cqw rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,255,255,.14)}
a.rg-tile{display:block;color:inherit;text-decoration:none}
a.rg-tile:focus-visible{outline:2px solid var(--btn);outline-offset:3px}

/* a site card: its name, the site in a little window (whole, never cropped), its build time */
.rg-site{display:flex;flex-direction:column;justify-content:space-between;padding:1cqw}
.rg-site b{font:500 max(11px,.95cqw)/1 var(--sans);letter-spacing:-.01em;color:#141414}
.rg-win{border-radius:.45cqw;overflow:hidden;background:#0e0e0f;box-shadow:0 1cqw 2cqw -.8cqw rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.1)}
.rg-win i{display:flex;gap:.25cqw;padding:.38cqw .45cqw;background:#1c1c1e}
.rg-win i::before,.rg-win i::after,.rg-win i span{content:"";width:.38cqw;height:.38cqw;border-radius:50%;background:#4a4a4e}
.rg-win img{display:block;width:100%;aspect-ratio:1.74;object-fit:cover;object-position:top}
.rg-site small{display:flex;align-items:center;gap:.4cqw;font:400 max(10px,.75cqw)/1 var(--mono);color:rgba(20,20,20,.7)}
.rg-site small::before{content:"";width:.45cqw;height:.45cqw;border-radius:50%;background:#2f9e48}
.rg-site.dk b{color:#fff}.rg-site.dk small{color:rgba(255,255,255,.7)}

/* the drawn cards */
.rg-q{background:linear-gradient(180deg,#fff6ee,#f6e7dc);color:#1a1714;padding:1.2cqw;display:flex;flex-direction:column;justify-content:space-between}
.rg-q em{font:400 3cqw/.6 var(--serif);color:var(--accent)}
.rg-q p{font:400 max(11px,.98cqw)/1.35 var(--sans);letter-spacing:-.01em}
.rg-q span{font:400 max(10px,.78cqw)/1.3 var(--sans);color:rgba(26,23,20,.6)}
.rg-q.w{background:#f4f4f2}
.rg-mark{background:radial-gradient(70% 60% at 30% 25%,rgba(255,173,47,.35),transparent 70%),radial-gradient(60% 60% at 80% 90%,rgba(253,90,30,.35),transparent 70%),#151516;display:grid;place-items:center}
.rg-mark img{width:52%;filter:drop-shadow(0 1cqw 2cqw rgba(253,90,30,.45))}
.rg-chat{background:#111112;padding:1cqw;display:flex;flex-direction:column;justify-content:flex-end;gap:.6cqw}
.rg-chat p{max-width:90%;padding:.6cqw .75cqw;border-radius:.7cqw;font:400 max(10px,.82cqw)/1.35 var(--sans)}
.rg-chat .u{align-self:flex-end;background:#2a2a2d;color:#f2f2f2}
.rg-chat .a{align-self:flex-start;background:transparent;border:1px solid #2f2f33;color:#b7b7b8}
.rg-chat .a span{display:inline-flex;gap:.2cqw;margin-left:.3cqw}
.rg-chat .a span i{width:.32cqw;height:.32cqw;border-radius:50%;background:var(--accent-2)}
.rg-stat{background:linear-gradient(180deg,#fbf8f0,#efe9da);color:#1a1714;padding:1.2cqw;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.rg-stat strong{font:400 4cqw/1 var(--serif);letter-spacing:-.02em;background:linear-gradient(180deg,#3b5a4a,#9a8a62);-webkit-background-clip:text;background-clip:text;color:transparent}
.rg-stat span{margin-top:.8cqw;font:400 max(9px,.7cqw)/1.4 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:rgba(26,23,20,.7)}
.rg-pub{background:radial-gradient(rgba(255,255,255,.16) 1px,transparent 1.2px) 0 0/.9cqw .9cqw,radial-gradient(60% 60% at 50% 40%,#2a2a2e,#0c0c0d);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.9cqw}
.rg-pub b{padding:.7cqw 1.4cqw;border-radius:var(--r-btn);background:var(--btn);color:#111112;font:500 max(11px,.95cqw)/1 var(--sans)}
.rg-pub span{display:flex;align-items:center;gap:.4cqw;font:400 max(10px,.75cqw)/1 var(--mono);color:#d6d6d8}
.rg-pub span::before{content:"";width:.45cqw;height:.45cqw;border-radius:50%;background:#58c26c;box-shadow:0 0 .6cqw #58c26c}
.rg-app{background:#f7f7f5;color:#1a1714;padding:1cqw;display:flex;flex-direction:column;gap:.35cqw}
.rg-app header{display:flex;align-items:center;gap:.5cqw;margin-bottom:.6cqw;font:500 max(10px,.85cqw)/1 var(--sans)}
.rg-app header img{width:1.3cqw}
.rg-app div{padding:.55cqw .6cqw;border-radius:.35cqw;font:400 max(10px,.8cqw)/1 var(--sans);color:rgba(26,23,20,.65)}
.rg-app div.on{background:#fff;color:#1a1714;box-shadow:0 0 0 1px rgba(0,0,0,.08)}
.rg-say{background:radial-gradient(80% 70% at 85% 100%,rgba(253,90,30,.28),transparent 70%),#fbf6f1;color:#1a1714;padding:1.2cqw;display:flex;align-items:center}
.rg-say p{font:400 2.1cqw/1.05 var(--serif);letter-spacing:-.01em}
.rg-say p em{color:var(--accent)}
.rg-tags{background:radial-gradient(70% 60% at 70% 90%,rgba(255,173,47,.35),transparent 70%),linear-gradient(180deg,#eef3f8,#dce7f1);padding:1.2cqw;display:flex;flex-wrap:wrap;align-content:center;gap:.5cqw}
.rg-tags span{padding:.5cqw .7cqw;border-radius:.3cqw;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.08);font:400 max(9px,.68cqw)/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:#2a2f36}

@media (max-width:900px){
  .rg{padding:80px 0}
  /* on phones: the headline, then the sites two across with the build-time card */
  .rg-stage{aspect-ratio:auto;container-type:normal;display:grid;grid-template-columns:repeat(2,1fr);gap:10px;padding:0 var(--gut)}
  .rg-mid{position:static;grid-column:1/-1;order:-1;width:auto;transform:none;margin-bottom:28px}
  .rg-mid .ks-tag{margin-bottom:20px}
  .rg-mid .ks-lede{margin-top:12px}
  .rg-tile{position:relative;left:auto;top:auto;width:auto;height:auto;aspect-ratio:.9;opacity:1;transform:none}
  .rg-tile:not(.rg-site):not(.rg-stat){display:none}
  .rg-site{padding:12px}
  .rg-site b{font-size:14px}
  .rg-site small{font-size:11px;gap:6px}
  .rg-site small::before{width:6px;height:6px}
  .rg-win{border-radius:5px}
  .rg-win i{gap:3px;padding:4px 5px}
  .rg-win i::before,.rg-win i::after,.rg-win i span{width:4px;height:4px}
  .rg-stat strong{font-size:44px}
  .rg-stat span{margin-top:10px;font-size:10px}
}
@media (prefers-reduced-motion:reduce){.rg-tile{transition:none;opacity:1;transform:none}}
`;

type Site = { name: string; time: string; url: string; thumb: string };
const S: Record<string, Site> = {
  oriel: { name: "Oriel Motion", time: "1h 30m", url: "originkit-x-posts.vercel.app/p/13-oriel-hero", thumb: "/uploads/image-a919b394.png" },
  errand: { name: "Errand", time: "1h 45m", url: "originkit-x-posts.vercel.app/p/09-errand-hero", thumb: "/uploads/image-467ddf62.png" },
  strider: { name: "Strider", time: "2h 20m", url: "originkit-x-posts.vercel.app/p/11-strider-hero", thumb: "/uploads/image-e36b5786.png" },
  relay: { name: "Relay", time: "3h 40m", url: "originkit-made.orble.co", thumb: "/uploads/image-171d587f.png" },
  only: { name: "Only", time: "2h 50m", url: "only.orble.co", thumb: "/uploads/image-8e7c107e.png" },
  sundial: { name: "Sundial", time: "1h 20m", url: "originkit-x-posts.vercel.app/p/15-sundial-footer", thumb: "/uploads/image-37cc613e.png" },
  vane: { name: "Vane", time: "1h 10m", url: "this-footer-section.orble.co", thumb: "/uploads/image-a3cbf769.png" },
};
const href = (url: string) => `https://${url}${url.includes("/") ? "" : "/"}`;

// Where each card sits, in hundredths of the stage's width (the stage is 16:9, so 56.25 tall),
// and how it stacks; each fans out from the middle of the stage.
function place(i: number, l: number, t: number, z = 1): CSSProperties {
  // nudged a touch toward the middle, so the smaller cards keep the ring's shape
  const L = l + 0.55 + (l + 5.7 - 50) * 0.02, T = t + 0.55;
  const dx = (50 - (L + 5.7)) * 0.55;
  const dy = (27 - (T + 6.45)) * 0.55;
  return { "--i": i, "--l": L.toFixed(2), "--t": T.toFixed(2), "--z": z, "--dx": dx.toFixed(2), "--dy": dy.toFixed(2) } as CSSProperties;
}

function SiteTile({ s, bg, dark, style, hide }: { s: Site; bg: string; dark?: boolean; style: CSSProperties; hide?: boolean }) {
  return (
    <a className={`rg-tile rg-site${dark ? " dk" : ""}${hide ? " m-hide" : ""}`} href={href(s.url)} target="_blank" rel="noopener"
      style={{ ...style, background: bg }} aria-label={`${s.name}, built in ${s.time}, opens the live site`}>
      <b>{s.name}</b>
      <div className="rg-win"><i><span /></i><img src={s.thumb} alt="" loading="lazy" /></div>
      <small>Built in {s.time}</small>
    </a>
  );
}

function Tile({ className, style, children }: { className: string; style: CSSProperties; children: ReactNode }) {
  return <div className={`rg-tile ${className}`} style={style} aria-hidden="true">{children}</div>;
}

export default function BuiltRing() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  // The cards fan out once, the first time the section is well in view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="showcase" className={`ks rg${inView ? " in" : ""}`}>
      <style>{css}</style>
      <div className="rg-stage">
        <div className="rg-mid">
          <span className="ks-tag">Showcase</span>
          <h2 className="ks-h">Built with OriginKit.</h2>
          <p className="ks-lede">Seven sites, seven styles, each one built in a single session.</p>
        </div>

        {/* the top of the ring, left to right */}
        <SiteTile s={S.oriel} bg="linear-gradient(160deg,#efe4d4,#d9c3a6)" style={place(0, 8, 21, 1)} />
        <Tile className="rg-q" style={place(1, 15.8, 12.5, 2)}>
          <em>“</em>
          <p>I described the company over coffee. By lunch it was live.</p>
          <span>Maya, founder of Errand</span>
        </Tile>
        <Tile className="rg-mark" style={place(2, 23.6, 7.7, 3)}><img src="/originkit-logo.svg" alt="" /></Tile>
        <SiteTile s={S.errand} bg="linear-gradient(170deg,#f1f0ec,#cfcdc6)" style={place(3, 32.5, 4.6, 4)} />
        <Tile className="rg-chat m-hide" style={place(4, 43.75, 3.3, 5)}>
          <p className="u">A site for a robot that walks building sites.</p>
          <p className="a">Building the hero now<span><i /><i /><i /></span></p>
        </Tile>
        <Tile className="rg-stat" style={place(5, 56.25, 4.6, 4)}>
          <strong>1h 45m</strong>
          <span>From idea to<br />live URL</span>
        </Tile>
        <SiteTile s={S.strider} bg="radial-gradient(80% 70% at 20% 10%,#ffe08a,transparent 70%),linear-gradient(160deg,#f7d36b,#9cc98a)" style={place(6, 64, 7.7, 5)} />
        <SiteTile s={S.relay} dark bg="radial-gradient(70% 60% at 50% 100%,rgba(53,99,255,.65),transparent 70%),#0a0a0b" style={place(7, 71.7, 12.5, 6)} />
        <Tile className="rg-pub" style={place(8, 79.4, 21, 7)}>
          <b>Publish</b>
          <span>strider.orble.co</span>
        </Tile>

        {/* the bottom of the ring, left to right */}
        <Tile className="rg-q w" style={place(9, 15.6, 29.75, 2)}>
          <em>“</em>
          <p>It asked better questions than my last agency did.</p>
          <span>Theo, indie maker</span>
        </Tile>
        <SiteTile s={S.only} dark bg="radial-gradient(70% 60% at 50% 15%,#2b47b8,#0a1236 60%,#03050d)" style={place(10, 23.6, 34.4, 3)} />
        <Tile className="rg-app" style={place(11, 32.5, 37.75, 4)}>
          <header><img src="/originkit-logo.svg" alt="" />OriginKit</header>
          <div>Pages</div>
          <div className="on">Sections</div>
          <div>Canvas</div>
          <div>Publish</div>
        </Tile>
        <SiteTile s={S.sundial} dark bg="radial-gradient(60% 50% at 25% 80%,rgba(255,170,120,.8),transparent 70%),radial-gradient(60% 50% at 80% 10%,rgba(170,90,170,.7),transparent 70%),#1b1027" style={place(12, 43.75, 38.75, 5)} />
        <Tile className="rg-say" style={place(13, 55, 37.75, 4)}>
          <p>Describe it. <em>Watch</em> it appear.</p>
        </Tile>
        <SiteTile s={S.vane} dark bg="radial-gradient(60% 70% at 45% 10%,rgba(120,130,170,.55),transparent 70%),#050506" style={place(14, 64, 34.4, 5)} />
        <Tile className="rg-tags m-hide" style={place(15, 73, 29.75, 6)}>
          {["SaaS", "Portfolio", "Hardware", "Studio", "Consumer AI", "Footer"].map((t) => <span key={t}>{t}</span>)}
        </Tile>
      </div>
    </section>
  );
}
