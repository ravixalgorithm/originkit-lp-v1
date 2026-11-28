"use client";

// The closing call. A centred heading, then two doors in: download the app, or watch a
// session first.

import { useEffect, useRef, useState } from "react";
import DappleGradient from "@/components/originkit/ui/dapple-gradient";

const css = `
.ks.jn{padding:164px 0 136px}
.jn-hd{display:flex;flex-direction:column;align-items:center;text-align:center}
.jn-hd{position:relative;z-index:1}
.jn h2{font:600 clamp(44px,6.4vw,88px)/.98 var(--sans);letter-spacing:-.06em;color:var(--ink);max-width:18ch}
.jn h2 em{font-style:normal}
.jn .ks-tag{border-color:color-mix(in srgb,var(--ink) 35%,transparent);background:color-mix(in srgb,var(--bg) 25%,transparent);color:var(--ink)}
.jn .ks-tag::before{box-shadow:none}
.jn-hd p{max-width:46ch;margin-top:24px;font-size:17px;line-height:1.5;color:color-mix(in srgb,var(--ink) 86%,transparent)}
.jn .wrap{position:relative;z-index:1}

/* the banner: a grainy warm-and-violet card that opens from its centre as a growing circle,
   scrubbed by the scroll as the section comes up */
.jn-bg{position:absolute;inset:24px 18px;z-index:0;border-radius:18px;overflow:hidden;pointer-events:none;
  clip-path:circle(var(--jn-r,0px) at 50% 50%);will-change:clip-path}
.jn-bg .jn-fx{position:absolute;inset:0;
  background:radial-gradient(56% 46% at 50% 50%,#0e0e0f 52%,transparent 100%),linear-gradient(33deg,var(--accent-2) 0%,var(--accent) 12%,#0e0e0f 27%,#0e0e0f 73%,var(--accent) 88%,var(--accent-2) 100%);transform:scale(calc(1.18 - var(--jn-p,0) * .18))}

/* two equal doors in: matte cards, like the Our System panel. An icon, a heading and a line,
   one small visual of the same height in both, then the button with its fine print. */
.jn-doors{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:1000px;margin:64px auto 0}
.jd{position:relative;isolation:isolate;display:flex;flex-direction:column;padding:28px 28px 24px;border:1px solid color-mix(in srgb,var(--ink) 7%,transparent);border-radius:18px;overflow:hidden;background:linear-gradient(180deg,color-mix(in srgb,var(--surface) 42%,transparent) 0%,color-mix(in srgb,var(--bg) 34%,transparent) 100%);backdrop-filter:blur(6px) saturate(1.1);-webkit-backdrop-filter:blur(6px) saturate(1.1);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--ink) 8%,transparent),0 30px 60px -30px var(--bg);transition:border-color .4s}
.jd:hover{border-color:color-mix(in srgb,var(--ink) 13%,transparent)}
.jd::after{content:"";position:absolute;inset:0;z-index:-1;opacity:.45;mix-blend-mode:overlay;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}

.jd-ic{align-self:flex-start;display:grid;place-items:center;width:36px;height:36px;border-radius:10px;background:linear-gradient(165deg,color-mix(in srgb,var(--ink) 14%,transparent),color-mix(in srgb,var(--ink) 3%,transparent));box-shadow:inset 0 1px 0 color-mix(in srgb,var(--ink) 18%,transparent),inset 0 0 0 1px color-mix(in srgb,var(--ink) 6%,transparent)}
.jd-ic img{width:20px;height:20px}
.jd-ic svg{width:20px;height:20px;color:#fff}
.jd h3{margin-top:24px;font:500 22px/1.2 var(--sans);letter-spacing:-.025em;color:var(--ink)}
.jd-p{margin-top:8px;max-width:40ch;font-size:15px;line-height:1.5;color:var(--muted)}

/* the stage: same height on both cards so the hairlines and buttons line up */
.jd-stage{display:flex;align-items:center;min-height:48px;margin:28px 0 28px}

/* Make: a prompt box that types */
.jp{flex:1;display:flex;align-items:center;gap:10px;height:48px;padding:0 6px 0 14px;border:1px solid color-mix(in srgb,var(--ink) 9%,transparent);border-radius:12px;background:color-mix(in srgb,var(--bg) 35%,transparent);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--ink) 4%,transparent)}
.jp-t{flex:1;min-width:0;overflow:hidden;white-space:nowrap;font-size:14.5px;color:var(--ink)}
.jp-t b{display:inline-block;width:1.5px;height:16px;margin-left:2px;vertical-align:-3px;background:var(--ink);animation:jpc 1s steps(1) infinite}
@keyframes jpc{50%{opacity:0}}
.jp-go{display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:8px;background:var(--btn);color:var(--bg)}
.jp-go svg{width:14px;height:14px}
/* Watch: a few of the founders who built with it */
.jm-av{display:flex}
.jm-av img{width:36px;height:36px;border-radius:50%;background:var(--line);box-shadow:0 0 0 2px var(--surface)}
.jm-av img+img{margin-left:-10px}

.jd-go{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:auto;padding-top:20px;border-top:1px solid color-mix(in srgb,var(--ink) 6%,transparent)}
.jd-go .btn{height:42px;padding:0 18px;font-size:15px}
/* the second door stays quiet, so the download is the one call */
.jd-go .btn.ghost{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line-2)}
.jd-go .btn.ghost:hover{background:var(--surface-2)}
.jd-go .btn svg{width:16px;height:16px}
.jd-fine{font:400 10.5px/1.6 var(--mono);letter-spacing:.02em;text-align:right;color:var(--muted)}

@media (max-width:900px){
  .ks.jn{padding:112px 0 120px}
  .jn-bg{inset:16px 8px;border-radius:14px}
  .jn-doors{grid-template-columns:1fr;gap:12px;margin-top:48px}
  .jd{padding:22px 20px 20px}
}
@media (max-width:480px){
  .jd h3{font-size:20px}
  .jd-go{flex-direction:column;align-items:stretch;gap:12px}
  .jd-go .btn{justify-content:center;white-space:nowrap}
  .jd-fine{text-align:center}
}
@media (prefers-reduced-motion:reduce){.jp-t b{animation:none}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z" /></svg>
);

const discord = (
  <svg viewBox="0 0 24 24" fill="#5865F2" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.028C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.042-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.009c.12.099.246.198.373.292a.077.077 0 0 1-.007.128 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.029 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.332-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.332-.946 2.418-2.157 2.418z" /></svg>
);

export const chat = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /><path d="M9 11h.01M12 11h.01M15 11h.01" /></svg>
);

const arrow = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" /></svg>;

const PROMPTS = [
  "A quiet page for my invoicing tool",
  "A launch page for my habit tracker",
  "A home for my small design studio",
];
const MEMBERS = ["maya-lin", "theo-park", "ines-roy", "kofi-adu", "lena-voss"];

// Types each prompt out, holds it, then moves to the next.
// Runs only while the card is on screen (the page's motion gate), and holds still for reduced motion.
function usePromptLoop(ref: React.RefObject<HTMLElement | null>) {
  const [text, setText] = useState(PROMPTS[0]);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    // it opens on the first prompt, finished, then moves on to the next
    let p = 0, c = 0, phase: "type" | "hold" = "hold";
    const tick = () => {
      const full = PROMPTS[p];
      if (phase === "type") {
        c++; setText(full.slice(0, c));
        if (c >= full.length) phase = "hold";
        timer = setTimeout(tick, c >= full.length ? 2400 : 45);
      } else {
        p = (p + 1) % PROMPTS.length; c = 0; phase = "type";
        timer = setTimeout(tick, 200);
      }
    };
    const start = () => { if (!timer) timer = setTimeout(tick, 1600); };
    const stop = () => { clearTimeout(timer); timer = undefined; };
    const motion = (window as any).originkitMotion;
    const unwatch = motion?.watch(el, ({ active }: { active: boolean }) => (active ? start() : stop()));
    if (!motion) start();
    return () => { stop(); unwatch?.(); };
  }, [ref]);

  return text;
}

// Opens the banner as a circle from its centre while the section rises into view: closed when
// its top is near the bottom of the screen, fully open by the time it reaches the upper third.
// Reduced motion shows it open.
function useCircleReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = (p: number) => {
      const r = Math.hypot(el.offsetWidth / 2, el.offsetHeight / 2) * p;
      el.style.setProperty("--jn-r", `${p >= 1 ? r + 2 : r}px`);
      el.style.setProperty("--jn-p", String(p));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { set(1); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const t = Math.min(1, Math.max(0, (vh * 0.9 - top) / (vh * 0.65)));
      // ease out, so it opens quickly and settles
      set(1 - Math.pow(1 - t, 2.2));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
}

export default function Join() {
  const makeRef = useRef<HTMLDivElement>(null);
  const text = usePromptLoop(makeRef);
  const bgRef = useRef<HTMLDivElement>(null);
  useCircleReveal(bgRef);

  // The page runs many WebGL backgrounds, more than a browser keeps alive at once, so the
  // light is only mounted while this section is near the screen: it gets a fresh context each
  // time and gives it back when the visitor scrolls away.
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = bgRef.current;
    if (!el) return;
    const motion = (window as any).originkitMotion;
    if (motion?.watch) {
      const stop = motion.watch(el, ({ active }: { active: boolean }) => setLive(active));
      return () => stop?.();
    }
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="ks jn">
      <style>{css}</style>
      {/* OriginKit's dappled light: orange and peach drifting over deep ink blue, with its own grain;
          the cursor pulls light through it */}
      <div className="jn-bg" ref={bgRef} aria-hidden="true">
        <div className="jn-fx">
          {live && <DappleGradient
            background="#0e0e0f"
            halo="#fd5a1e"
            light="#ffad2f"
            speed={8}
            look={{ glow: 0.9, grain: 0.6, contrast: 1, softness: 1 }}
            dapples={{ spotSize: 10, density: 0.75, smallSpots: 0.45, stretch: 3 }}
            advanced={{ ambient: 0.36, cluster: 0.55, balance: 0.4 }}
            style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0, aspectRatio: "auto" }}
          />}
        </div>
      </div>
      <div className="wrap wide jn-hd">
        <span className="ks-tag">Begin today</span>
        <h2>Let&apos;s build the next generation<br /><em>of the web.</em></h2>
        <p>Download OriginKit and join a growing community of designers, developers and creators exploring what&apos;s possible.</p>
      </div>

      <div className="wrap wide">
        <div className="jn-doors">
          <div className="jd dl" ref={makeRef}>
            <span className="jd-ic">{apple}</span>
            <h3>Build your page in one sitting.</h3>
            <p className="jd-p">Say it in a sentence. Publish it in a click.</p>
            <div className="jd-stage">
              <div className="jp" aria-hidden="true">
                <span className="jp-t">{text}<b /></span>
                <span className="jp-go">{arrow}</span>
              </div>
            </div>
            <div className="jd-go">
              <a className="btn" href="#inbox-hero">{apple}Download for macOS</a>
              <span className="jd-fine">Free · Apple silicon</span>
            </div>
          </div>

          <div className="jd dc">
            <span className="jd-ic">{discord}</span>
            <h3>See a session from first word to live.</h3>
            <p className="jd-p">Follow one founder&apos;s page as it takes shape.</p>
            <div className="jd-stage">
              <span className="jm-av" aria-hidden="true">
                {MEMBERS.map((m) => <img key={m} src={`/avatars/${m}.svg`} alt="" width={36} height={36} />)}
              </span>
            </div>
            <div className="jd-go">
              <a className="btn ghost" href="#inbox-hero">{chat}Watch a session</a>
              <span className="jd-fine">Twelve minutes · No sign-up</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
