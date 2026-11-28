"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

// Showcase: sites built in OriginKit as a wall of two rows that run off both edges of the
// window, every card the same size. The top row drifts left and the bottom row right, on
// their own and back again, pausing on hover (on phones each row swipes on its own). Each card is the real site,
// live, over a drawn still while it loads, with its name and build time on a chip.

const css = `
.sc{padding:112px 0 112px;overflow:hidden}
.sh-outer{position:relative;z-index:1}
.sh-pin .ks-top{margin-bottom:48px}
/* the wall: two full-bleed rows, a row's height sets each card's width by its shape */
.sh-wall{--rh:clamp(260px,30vw,420px);display:flex;flex-direction:column;gap:12px}
.sh-track{display:flex;gap:12px;width:max-content;will-change:transform}
.sh-card{position:relative;flex:none;height:var(--rh);width:calc(var(--rh) * var(--ar))}
.sh-media{position:relative;display:block;width:100%;height:100%;border-radius:var(--r-card);overflow:hidden;container-type:inline-size;background:#0e0e0f}
.sh-media::after{content:"";position:absolute;z-index:3;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);pointer-events:none}
a.sh-media{cursor:none}
.sc-pg{position:absolute;inset:0}
.sc:not(.vis) .sc-pg *,.sh-media:not(:hover) .sc-pg *{animation-play-state:paused!important}
.sh-thumb{position:absolute;z-index:1;inset:0;width:100%;height:100%;object-fit:cover;object-position:top}
.sh-cur{position:absolute;z-index:5;left:0;top:0;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;background:var(--btn);color:#111112;display:grid;place-items:center;font:500 13.5px/1 var(--sans);pointer-events:none;opacity:0;scale:.4;transition:opacity .25s,scale .35s var(--ease)}
a.sh-media:hover .sh-cur,a.sh-media:focus-visible .sh-cur{opacity:1;scale:1}
/* the chip on each card: its name (a link to the live site) and its build time */
.sh-cap{position:absolute;z-index:4;left:12px;bottom:12px;display:flex;align-items:center;gap:10px;padding:7px 8px 7px 12px;border-radius:999px;background:rgba(17,17,18,.86);border:1px solid rgba(255,255,255,.14);transition:opacity .3s}
.sh-cap h3{font:500 14px/1 var(--sans);letter-spacing:-.01em;color:#fff}
.sh-time{display:inline-flex;align-items:center;gap:6px;padding:5px 8px;border-radius:999px;background:rgba(255,255,255,.08);font:400 11px/1 var(--mono);color:#d6d6d8;white-space:nowrap}
.sh-time i{width:6px;height:6px;border-radius:50%;background:#58c26c}

/* 01 Relay: dark SaaS, blue glow, and the real site live over it */
.p-tw{background:#0a0a0b;color:#fff;font-family:var(--sans)}
.p-tw .gl{position:absolute;inset:0;background:radial-gradient(45% 40% at 50% 100%,rgba(53,99,255,.7),transparent 70%),radial-gradient(30% 30% at 0% 30%,rgba(53,99,255,.35),transparent 70%);animation:twG 6s ease-in-out infinite}
@keyframes twG{50%{opacity:.65}}
.p-tw .nv{position:relative;display:flex;align-items:center;gap:2.6cqw;padding:2.4cqw 3.4cqw;font-size:1.3cqw;color:#c9cde0}
.p-tw .lg{display:flex;align-items:center;gap:.8cqw;font-weight:600;font-size:1.6cqw;color:#fff}
.p-tw .lg i{width:2cqw;height:2cqw;border-radius:.6cqw;background:linear-gradient(135deg,#6b8fff,#3563ff)}
.p-tw .bt{background:#3563ff;color:#fff;border-radius:.8cqw;padding:.8cqw 1.4cqw;font-weight:500}
.p-tw .hc{position:relative;text-align:center;margin-top:9cqw}
.p-tw h4{font:600 5.6cqw/1.02 var(--sans);letter-spacing:-.05em}
.p-tw p{font-size:1.4cqw;color:#a4abc4;margin:1.6cqw auto 2.2cqw;max-width:44ch}
.p-tw .sh{position:absolute;left:12%;right:12%;bottom:0;height:24%;border:1px solid rgba(160,180,255,.35);border-bottom:0;border-radius:1.4cqw 1.4cqw 0 0;background:rgba(255,255,255,.06);padding:.8cqw .8cqw 0}
.p-tw .sh div{height:100%;border-radius:.8cqw .8cqw 0 0;background:#eef0f6}
.sc-pg iframe{position:absolute;left:0;top:0;width:200%;height:200%;border:0;transform:scale(.5);transform-origin:0 0;opacity:0;transition:opacity .6s;pointer-events:none;background:transparent}
.sc-pg iframe.sh-live{z-index:2}
.sc-pg iframe.ok{opacity:1}
/* for now: each card is its picture only, no chip, hint or live interaction */
.sh-cap,.sh-hint{display:none!important}
.sh-hint{position:absolute;z-index:3;right:12px;top:12px;padding:6px 10px;border-radius:999px;background:rgba(17,17,18,.86);border:1px solid rgba(255,255,255,.14);font:400 11px/1 var(--mono);color:#fff;pointer-events:none;opacity:0;transition:opacity .3s}
.sh-card:hover .sh-hint{opacity:1}
.sh-card:hover .sh-cap{opacity:.35}
.sh-card:hover .sh-cap:hover{opacity:1}
.sh-visit{color:inherit;text-decoration:none;transition:opacity .2s}
.sh-visit span{display:inline-block;font-size:.8em;color:var(--muted);transition:transform .25s var(--ease),color .2s}
.sh-visit:hover span{transform:translate(2px,-2px);color:var(--ink)}

/* Only: blue dusk, a glowing square over a field (stand-in until the live site loads) */
.p-on{background:radial-gradient(70% 55% at 50% 18%,#1b2c74 0%,#0a1236 45%,#03050d 80%)}
.p-on::before{content:"";position:absolute;left:0;right:0;bottom:0;height:46%;background:radial-gradient(60% 80% at 50% 100%,rgba(70,120,255,.45),transparent 70%)}
.p-on::after{content:"";position:absolute;left:36.5%;top:28.5%;width:27%;height:48.5%;border-radius:1cqw;background:linear-gradient(180deg,#2a52e8,#0d1c66 60%,#183cc4);box-shadow:0 0 6cqw rgba(60,110,255,.45)}

/* This footer section: black, a silvery wordmark rising from the bottom */
.p-vf{background:radial-gradient(40% 70% at 45% 10%,rgba(120,130,170,.35),transparent 70%),#000}
.p-vf b{position:absolute;left:4cqw;right:4cqw;bottom:6cqw;font:600 24cqw/.8 var(--sans);letter-spacing:-.05em;background:linear-gradient(180deg,#e6ebff 10%,#6c75a8 70%,transparent);-webkit-background-clip:text;background-clip:text;color:transparent}

/* Sundial: a warm cream page over a plum footer card, a peach-and-violet glow, "Say hello." (stand-in until the live site loads) */
.p-sd{background:#f6f3f1;font-family:var(--sans)}
.p-sd::before{content:"";position:absolute;left:5cqw;top:13%;width:28cqw;height:3.2cqw;border-radius:.6cqw;background:#1b1027;box-shadow:0 4.4cqw 0 0 #1b1027,8cqw 4.4cqw 0 0 #1b1027}
.p-sd::after{content:"";position:absolute;left:59cqw;top:20%;width:15.5cqw;height:4.2cqw;border-radius:999px;background:#1b1027;box-shadow:0 2cqw 3cqw -1cqw rgba(27,16,39,.35)}
.p-sd i{position:absolute;left:1.6cqw;right:1.6cqw;top:33.5%;bottom:1.6cqw;border-radius:2.6cqw;overflow:hidden;
  background:radial-gradient(22% 60% at 22% 70%,rgba(255,170,120,.9),transparent 70%),radial-gradient(26% 40% at 18% 15%,rgba(170,90,170,.75),transparent 70%),#1b1027}
.p-sd i::before{content:"";position:absolute;left:1.8cqw;right:1.8cqw;top:1.8cqw;height:38%;border-radius:1.8cqw;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2);background:rgba(255,255,255,.06)}
.p-sd i::after{content:"";position:absolute;right:4.4cqw;top:6.6cqw;width:3cqw;height:3cqw;border-radius:50%;background:#ff8a4c}
.p-sd b{position:absolute;z-index:1;left:0;right:0;bottom:6%;text-align:center;font:600 13.5cqw/.9 var(--sans);letter-spacing:-.05em;background:linear-gradient(90deg,#ffd2b0,#e9d3c9 55%,#a8848a);-webkit-background-clip:text;background-clip:text;color:transparent}

/* Errand, Strider and Oriel: drawn in each site's own look, shown until the live page loads */
.p-er{background:radial-gradient(60% 60% at 50% 40%,#efeeea,#dedcd6);color:#0b0b0b;font-family:var(--sans)}
.p-er b{position:absolute;left:0;right:0;top:34%;text-align:center;font:800 21cqw/.8 var(--sans);letter-spacing:-.04em}
.p-er i{position:absolute;left:50%;top:14%;width:26cqw;height:26cqw;margin-left:-13cqw;border-radius:50%;background:radial-gradient(circle at 40% 35%,#f4f4f2,#c9c8c4);box-shadow:0 3cqw 5cqw -2cqw rgba(0,0,0,.35)}
.p-er i::after{content:"";position:absolute;inset:11%;border-radius:50%;background:#0b0b0b}
/* the visor's two eyes: soft glowing rounded squares */
.p-er i::before{content:"";position:absolute;z-index:1;left:36%;top:40%;width:12%;height:18%;border-radius:1cqw;background:#fff;box-shadow:4.2cqw 0 0 #fff,0 0 2cqw rgba(255,255,255,.7),4.2cqw 0 2cqw rgba(255,255,255,.7)}
.p-st{background:#ececec;color:#141414;font-family:var(--sans)}
.p-st b{position:absolute;left:3.4cqw;top:16%;max-width:30cqw;font:600 3cqw/1.1 var(--sans);letter-spacing:-.02em}
.p-st b span{display:block;font-weight:400;color:#6b6b6b}
.p-st i{position:absolute;left:52%;top:34%;width:20cqw;height:16cqw;border-radius:50%;background:radial-gradient(circle at 35% 30%,#666,#111 60%);box-shadow:0 0 0 .3cqw #ff2b36 inset,0 4cqw 5cqw -2cqw rgba(0,0,0,.4)}
.p-orl{background:#ede4d6;color:#1a1714;font-family:var(--sans)}
.p-orl b{position:absolute;left:8cqw;top:30%;max-width:36cqw;font:400 5.6cqw/1.1 var(--sans);letter-spacing:-.04em}
.p-orl i{position:absolute;right:9cqw;top:14%;width:34cqw;height:34cqw;border-radius:50%;border:1px solid rgba(255,255,255,.9);background:radial-gradient(35% 30% at 55% 40%,#a2564a,transparent 70%),radial-gradient(30% 28% at 50% 66%,#f0a36a,transparent 70%),radial-gradient(18% 18% at 32% 32%,#a98be0,transparent 70%),#e4d8c6}


@media (max-width:900px){
  .sc{padding:72px 0 80px}
  .sh-wall{--rh:min(56vw,240px);gap:10px}
  /* each row swipes on its own */
  .sh-track{width:auto;transform:none!important;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 var(--gut);gap:10px;padding:0 var(--gut);scrollbar-width:none}
  .sh-track::-webkit-scrollbar{display:none}
  .sh-card{scroll-snap-align:start}
  .sh-cur,.sh-hint{display:none}
  .sh-cap{left:8px;bottom:8px;padding:5px 6px 5px 10px}
  .sh-cap h3{font-size:13px}
  .sh-time{display:none}
}
`;

// thumb: a still screenshot of the live site (e.g. "/uploads/only.png"), shown in place of the live site.
type Project = { name: string; kind: string; time: string; url: string; tags: string[]; live?: boolean; thumb?: string };

const projects: Project[] = [
  { name: "Relay", kind: "AI support desk", time: "3h 40m", url: "originkit-made.orble.co", tags: ["SaaS", "Dark"], live: true, thumb: "/uploads/image-171d587f.png" },
  { name: "Only", kind: "Studio portfolio", time: "2h 50m", url: "only.orble.co", tags: ["Portfolio", "Scroll story"], live: true, thumb: "/uploads/image-8e7c107e.png" },
  { name: "This footer section", kind: "Footer", time: "1h 10m", url: "this-footer-section.orble.co", tags: ["Footer", "ASCII type"], live: true, thumb: "/uploads/image-a3cbf769.png" },
  { name: "Sundial", kind: "Studio footer", time: "1h 20m", url: "originkit-x-posts.vercel.app/p/15-sundial-footer", tags: ["Footer", "Soft glow"], live: true, thumb: "/uploads/image-37cc613e.png" },
  { name: "Errand", kind: "AI that waits on hold", time: "1h 45m", url: "originkit-x-posts.vercel.app/p/09-errand-hero", tags: ["Consumer AI", "3D mascot"], live: true, thumb: "/uploads/image-467ddf62.png" },
  { name: "Strider", kind: "Robotic site survey", time: "2h 20m", url: "originkit-x-posts.vercel.app/p/11-strider-hero", tags: ["Hardware", "Interactive 3D"], live: true, thumb: "/uploads/image-e36b5786.png" },
  { name: "Oriel Motion", kind: "Motion studio", time: "1h 30m", url: "originkit-x-posts.vercel.app/p/13-oriel-hero", tags: ["Studio", "Soft 3D"], live: true, thumb: "/uploads/image-a919b394.png" },
];
// A live site's address: a bare host gets a trailing slash, a page's path is used as is.
const href = (url: string) => `https://${url}${url.includes("/") ? "" : "/"}`;

// A real site, live in the card: loads out of sight once the showcase is near, so its
// intro has played by the time it's wanted. Until then the card shows a still (its thumb,
// else the drawn stand-in); once loaded the site's settled screen shows at rest, and it
// takes the mouse only while the card is hovered (`on`). Half scale reads as a desktop.
let near = false;
const nearSubs = new Set<() => void>();
function Live({ url, on, title }: { url: string; on: boolean; title: string }) {
  const [load, setLoad] = useState(near);
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (near) return;
    const f = () => setLoad(true);
    nearSubs.add(f);
    return () => { nearSubs.delete(f); };
  }, []);
  // Shown only once its intro has had time to finish, so the card rests on the loaded screen.
  const ready = () => setTimeout(() => setOk(true), 4000);
  return load ? (
    <iframe className={`sh-live${ok ? " ok" : ""}`} src={href(url)} title={`${title}, live`} onLoad={ready} tabIndex={on ? 0 : -1} />
  ) : null;
}

function Relay({ on }: { on: boolean }) {
  return (
    <>
      <div className="gl" />
      <div className="nv"><span style={{ marginLeft: "auto" }}>Features</span><span>Customers</span><span>Pricing</span><span className="bt">Get started →</span></div>
      <div className="hc">
        <h4>Support that<br />answers itself.</h4>
        <p>An AI agent that clears most questions in seconds, across chat, email and WhatsApp.</p>
        <span className="bt">Start free trial →</span>
      </div>
      <div className="sh"><div /></div>
      <Live url="originkit-made.orble.co" on={on} title="Relay" />
    </>
  );
}

// Each project's artwork, in the order of `projects`: a drawn still, then the live site over it.
const art = (hov: number) => [
  <Relay key="tw" on={hov === 0} />,
  <Live key="on" url="only.orble.co" on={hov === 1} title="Only" />,
  <><b>Vane</b><Live url="this-footer-section.orble.co" on={hov === 2} title="This footer section" /></>,
  <><b>Say hello.</b><i /><Live url={projects[3].url} on={hov === 3} title="Sundial" /></>,
  <><b>ERRAND</b><i /><Live url={projects[4].url} on={hov === 4} title="Errand" /></>,
  <><b>Strider S-04<span>Walks the site.</span></b><i /><Live url={projects[5].url} on={hov === 5} title="Strider" /></>,
  <><b>Quiet motion for loud brands.</b><i /><Live url={projects[6].url} on={hov === 6} title="Oriel Motion" /></>,
];

const cls = ["p-tw", "p-on", "p-vf", "p-sd", "p-er", "p-st", "p-orl"];
// Each card's shape (width over height) and the two rows it sits in, by index in `projects`.
// the screenshots' own shape, so nothing is cropped
const ratio = [1.74, 1.74, 1.74, 1.74, 1.74, 1.74, 1.74];
const rows = [[4, 5, 6], [0, 1, 2, 3]];

export default function Showcase() {
  const [live, setLive] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // Animate the drawn sites only while on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.05 });
    // Start loading the live sites a screen before the showcase arrives.
    const pre = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || near) return;
      near = true;
      nearSubs.forEach((f) => f());
      pre.disconnect();
    }, { rootMargin: "100% 0px" });
    pre.observe(el);
    io.observe(el);
    return () => { io.disconnect(); pre.disconnect(); };
  }, []);

  const [hov, setHov] = useState(-1);
  const hovRef = useRef(-1);
  hovRef.current = hov;

  // Desktop: the rows drift on their own, all the time, the top row left and the bottom row
  // right, each gliding over the part of its width that runs past the window and back again.
  // They hold still while a card is hovered and run only while the showcase is on screen.
  const wall = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const w = wall.current, s = ref.current;
    if (!w || !s) return;
    const mq = matchMedia("(min-width: 901px)");
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const tracks = Array.from(w.querySelectorAll<HTMLElement>(".sh-track"));
    const SPEED = 95; // px a second at the middle of a glide
    let raf = 0, seen = false, last = 0;
    const t = [0, 0];
    // each row's overflow, measured once and again only on resize: the loop never reads layout
    let overs = [0, 0];
    const measure = () => {
      const vw = document.documentElement.clientWidth;
      overs = tracks.map((tr) => Math.max(0, tr.scrollWidth - vw));
    };
    const draw = () => {
      tracks.forEach((tr, i) => {
        // a smooth back-and-forth: 0 → 1 → 0 across the row's overflow
        const u = still.matches ? 0.5 : (1 - Math.cos(t[i])) / 2;
        const x = -overs[i] * (i === 0 ? u : 1 - u);
        tr.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      });
    };
    const tick = (now: number) => {
      raf = 0;
      if (!mq.matches || !seen) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!still.matches) {
        // angular speed so the glide's top speed is SPEED px/s whatever the row's overflow
        // one shared phase, so the two rows always move in opposite directions
        const w = dt * Math.min(1.2, (2 * SPEED) / Math.max(1, ...overs));
        t[0] += w; t[1] = t[0];
        draw();
      }
      raf = requestAnimationFrame(tick);
    };
    const onResize = () => { measure(); draw(); };
    measure();
    const start = () => { if (!raf && seen && mq.matches) { last = 0; raf = requestAnimationFrame(tick); } };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) start(); else { cancelAnimationFrame(raf); raf = 0; }
    }, { rootMargin: "100px 0px" });
    io.observe(s);
    const onMq = () => { if (!mq.matches) tracks.forEach((tr) => (tr.style.transform = "")); else { onResize(); start(); } };
    if (mq.matches) draw();
    addEventListener("resize", onResize);
    mq.addEventListener("change", onMq);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", onResize);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const all = art(hov);

  // Leaving a card from inside its live site gives the card no leave event: the next
  // move on the page outside it ends the hover.
  useEffect(() => {
    if (hov < 0) return;
    const off = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.(".sh-media")) setHov(-1);
    };
    window.addEventListener("pointerover", off);
    return () => window.removeEventListener("pointerover", off);
  }, [hov]);

  return (
    <section ref={ref} className={`ks sc${live ? " vis" : ""}`}>
      <style>{css}</style>
      <div className="sh-outer">
        <div className="sh-pin">
          <div className="wrap wide">
            <div className="ks-top">
              <div>
                <span className="ks-tag">Showcase</span>
                <h2 className="ks-h">Built with OriginKit.</h2>
              </div>
              <div>
                <p className="ks-lede">What used to take weeks now takes hours. Seven sites, seven styles, each built in a single session.</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div ref={wall} className="sh-wall" aria-label="Sites built with OriginKit">
        {rows.map((row, ri) => (
          <div key={ri} className="sh-track">
            {row.map((i) => {
              const x = projects[i];
              return (
                <article key={x.name} className="sh-card" style={{ "--ar": ratio[i] } as CSSProperties}>
                  {x.live ? (
                    <div className="sh-media" onPointerEnter={() => setHov(i)} onPointerLeave={(e) => {
                      // Moving into the live site reads as leaving; only a leave past the edge counts.
                      const r = e.currentTarget.getBoundingClientRect();
                      const inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
                      if (!inside) setHov((h) => (h === i ? -1 : h));
                    }}>
                      <div className={`sc-pg ${cls[i]}`}>{x.thumb ? <img className="sh-thumb" src={x.thumb} alt={x.name} /> : all[i]}</div>
                      <span className="sh-hint" aria-hidden="true">Live · try it</span>
                    </div>
                  ) : (
                    <div className="sh-media"><div className={`sc-pg ${cls[i]}`} aria-hidden="true">{all[i]}</div></div>
                  )}
                  <div className="sh-cap">
                    <h3>{x.live ? <a className="sh-visit" href={href(x.url)} target="_blank" rel="noopener">{x.name} <span aria-hidden="true">↗</span></a> : x.name}</h3>
                    <span className="sh-time">{x.live && <i />}Built in {x.time}</span>
                  </div>
                </article>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
