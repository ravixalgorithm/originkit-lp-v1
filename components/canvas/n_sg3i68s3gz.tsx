"use client";

import { useEffect, useRef, useState } from "react";
import BuiltWallTop from "@/components/originkit/ui/built-wall/BuiltWallTop";

// Option D · Split-flap. "OriginKit" is a departures board: nine graphite tiles whose flaps
// fall through the alphabet and settle on the word, left to right. Hover a tile and it rattles
// through a run of letters on an ember face before landing back; the whole board leans toward
// the cursor in 3D. When it's left alone, a tile now and then reshuffles by itself.

const WORD = "OriginKit";
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const FLIP = 64; // ms per half-flap

const css = `
.sf{display:inline-flex;gap:.07em;font-size:.78em;letter-spacing:0;transform-style:preserve-3d;
  transition:transform .6s cubic-bezier(.2,.8,.2,1);opacity:0;translate:0 .1em;
  transition-property:transform,opacity,translate;transition-duration:.6s,1s,1.2s}
.sf.on{opacity:1;translate:0 0}
.sf-t{--face:#1a1918;--face2:#141312;--ink:#f1eee9;position:relative;width:.78em;height:1.06em;perspective:3.2em;flex:none;
  transition:transform .35s cubic-bezier(.3,1.5,.5,1);border-radius:.07em;
  box-shadow:0 .14em .3em -.12em rgba(0,0,0,.9),0 0 0 1px rgba(255,255,255,.07)}
.sf-t:hover{transform:translateY(-.05em) scale(1.05)}
.sf-t.hot{--face:#ff6a2b;--face2:#ea4f12;--ink:#1a0c05;box-shadow:0 .14em .5em -.1em rgba(253,90,30,.55),0 0 0 1px rgba(255,160,110,.4)}
.sf-h{position:absolute;left:0;right:0;height:50%;overflow:hidden;backface-visibility:hidden;transition:background-color .2s}
.sf-h span{position:absolute;left:0;right:0;height:200%;display:flex;align-items:center;justify-content:center;
  font:500 1em/1 var(--sans);color:var(--ink);transition:color .2s}
.sf-top{top:0;background:var(--face);border-radius:.07em .07em 0 0}
.sf-top span{top:0}
.sf-bot{bottom:0;background:var(--face2);border-radius:0 0 .07em .07em}
.sf-bot span{top:-100%}
.sf-ft{z-index:2;transform-origin:50% 100%;animation:sf-fall ${FLIP}ms ease-in forwards}
.sf-fb{z-index:2;transform-origin:50% 0;transform:rotateX(90deg);animation:sf-land ${FLIP}ms ease-out ${FLIP}ms forwards}
.sf-t::after{content:"";position:absolute;left:0;right:0;top:50%;height:.018em;min-height:1px;background:rgba(0,0,0,.65);z-index:3;transform:translateY(-50%)}
.sf-t::before{content:"";position:absolute;inset:0;z-index:4;border-radius:inherit;pointer-events:none;
  background:linear-gradient(180deg,rgba(255,255,255,.06),transparent 40%,transparent 60%,rgba(0,0,0,.18))}
@keyframes sf-fall{from{transform:rotateX(0)}to{transform:rotateX(-90deg);filter:brightness(.6)}}
@keyframes sf-land{from{transform:rotateX(90deg);filter:brightness(1.5)}to{transform:rotateX(0)}}
@media (max-width:900px){.sf{font-size:min(.78em,calc((100vw - 40px) / 7.7))}}
`;

type Play = { n: number; spins: number; hot: boolean; delay: number };

function Tile({ target, play, onHover, still }: { target: string; play: Play | null; onHover: () => void; still: boolean }) {
  const [cur, setCur] = useState(still ? target : " ");
  const [next, setNext] = useState(cur);
  const [flip, setFlip] = useState(0); // >0 while a flap is moving; also its key
  const [hot, setHot] = useState(false);
  const busy = useRef(false);
  const curRef = useRef(cur);

  // reduced motion: no shuffle, the letter is simply there
  useEffect(() => { if (still) { setCur(target); setNext(target); } }, [still, target]);

  useEffect(() => {
    if (!play || still) return;
    let gone = false;
    const timers: number[] = [];
    const seq = Array.from({ length: play.spins }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).concat(target);
    busy.current = true;
    const step = (i: number) => {
      if (gone) return;
      if (i >= seq.length) { busy.current = false; setHot(false); return; }
      setNext(seq[i]);
      setFlip((f) => f + 1);
      timers.push(window.setTimeout(() => {
        if (gone) return;
        curRef.current = seq[i];
        setCur(seq[i]);
        setFlip(0);
        timers.push(window.setTimeout(() => step(i + 1), 8));
      }, FLIP * 2));
    };
    timers.push(window.setTimeout(() => { if (!gone) { setHot(play.hot); step(0); } }, play.delay));
    return () => { gone = true; timers.forEach(clearTimeout); busy.current = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play?.n]);

  const showTop = flip ? next : cur;
  return (
    <span className={`sf-t${hot ? " hot" : ""}`} onPointerEnter={() => { if (!busy.current) onHover(); }}>
      <span className="sf-h sf-top"><span>{showTop}</span></span>
      <span className="sf-h sf-bot"><span>{cur}</span></span>
      {flip > 0 && (
        <>
          <span key={`a${flip}`} className="sf-h sf-top sf-ft"><span>{cur}</span></span>
          <span key={`b${flip}`} className="sf-h sf-bot sf-fb"><span>{next}</span></span>
        </>
      )}
    </span>
  );
}

function SplitFlap({ live, seen, still }: { live: boolean; seen: boolean; still: boolean }) {
  const board = useRef<HTMLSpanElement>(null);
  const [plays, setPlays] = useState<(Play | null)[]>(() => WORD.split("").map(() => null));
  const started = useRef(false);
  const counter = useRef(0);
  const lastTouch = useRef(0);

  const fire = (i: number, spins: number, hot: boolean, delay = 0) =>
    setPlays((p) => p.map((x, j) => (j === i ? { n: ++counter.current, spins, hot, delay } : x)));

  // the arrival: every tile shuffles, settling left to right
  useEffect(() => {
    if (!seen || still || started.current) return;
    started.current = true;
    setPlays(WORD.split("").map((_, i) => ({ n: ++counter.current, spins: 7 + i * 2, hot: false, delay: 250 + i * 60 })));
  }, [seen, still]);

  // a tile now and then reshuffles on its own, and the board leans toward the cursor
  useEffect(() => {
    const el = board.current;
    if (!el || !live) return;
    const host = el.closest("section") ?? el;
    const idle = window.setInterval(() => {
      if (performance.now() - lastTouch.current < 2500) return;
      fire(Math.floor(Math.random() * WORD.length), 5 + Math.floor(Math.random() * 4), true);
    }, 3200);
    const move = (e: PointerEvent) => {
      lastTouch.current = performance.now();
      const b = el.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / (b.width / 1.2)));
      const y = Math.max(-1, Math.min(1, (e.clientY - (b.top + b.height / 2)) / (b.height * 3)));
      el.style.transform = `perspective(1400px) rotateX(${(-y * 14).toFixed(2)}deg) rotateY(${(x * 16).toFixed(2)}deg)`;
    };
    const leave = () => { el.style.transform = ""; };
    host.addEventListener("pointermove", move as any);
    host.addEventListener("pointerleave", leave);
    return () => {
      clearInterval(idle);
      host.removeEventListener("pointermove", move as any);
      host.removeEventListener("pointerleave", leave);
      el.style.transform = "";
    };
  }, [live]);

  return (
    <span ref={board} className={`sf${seen || still ? " on" : ""}`} aria-hidden="true">
      <style>{css}</style>
      {WORD.split("").map((ch, i) => (
        <Tile key={i} target={ch} still={still} play={plays[i]} onHover={() => { if (live) fire(i, 6, true); }} />
      ))}
    </span>
  );
}

export default function WallSplitFlap() {
  return <BuiltWallTop mark={(s) => <SplitFlap {...s} />} />;
}
