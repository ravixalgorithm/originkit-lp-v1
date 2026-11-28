"use client";

import BuiltWall from "@/components/originkit/ui/built-wall/BuiltWall";

// Option D · Glass plate. The headline sits on a frosted pane, a quiet Mac window (three dim
// lights in its corner) with the wall softly blurred through it. The pane settles in, then the
// letters clear from a blur one by one, then the line under them.

const HEADLINE = "Built with OriginKit.";

const css = `
.sd-pane{position:relative;padding:clamp(44px,5cqw,72px) clamp(36px,5.6cqw,88px) clamp(36px,4cqw,60px);border-radius:20px;
  background:linear-gradient(180deg,rgba(28,27,26,.55),rgba(14,14,14,.62));
  -webkit-backdrop-filter:blur(22px) saturate(1.1);backdrop-filter:blur(22px) saturate(1.1);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 0 0 1px rgba(255,255,255,.08),0 50px 100px -40px rgba(0,0,0,.9),0 0 80px -20px rgba(255,170,90,.12);
  opacity:0;transform:translateY(16px) scale(.965);transition:opacity 1s ease,transform 1.3s cubic-bezier(.16,1,.3,1)}
.sd-on .sd-pane{opacity:1;transform:none}
.sd-lights{position:absolute;top:16px;left:18px;display:flex;gap:7px}
.sd-lights i{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.14)}
.sd-lights i:first-child{background:rgba(255,173,110,.55)}
.sd-h{margin:0;font:500 clamp(40px,5.6cqw,88px)/1.02 var(--sans);letter-spacing:-.045em;color:#f1eee9;white-space:nowrap}
.sd-h span{display:inline-block;opacity:0;filter:blur(10px);transform:translateY(.12em)}
.sd-on .sd-h span{animation:sd-clear .9s cubic-bezier(.16,1,.3,1) forwards;animation-delay:calc(.55s + var(--i) * .035s)}
.sd-h .k{color:#ffcf96}
@keyframes sd-clear{to{opacity:1;filter:none;transform:none}}
.sd-pane .ww-sub{transition-delay:1.5s}
.sd-still .sd-pane,.sd-still .sd-h span{transition:none;animation:none;opacity:1;filter:none;transform:none}
@media (max-width:900px){.sd-h{font-size:clamp(28px,8vw,40px)}.sd-pane{padding:44px 22px 28px}}
`;

export default function WallGlass() {
  const chars = HEADLINE.split("");
  const k0 = HEADLINE.indexOf("OriginKit");
  return (
    <BuiltWall>
      {({ seen, still }) => (
        <div className={`${seen || still ? "sd-on" : ""}${still ? " sd-still" : ""}`}>
          <style>{css}</style>
          <div className="sd-pane">
            <div className="sd-lights" aria-hidden="true"><i /><i /><i /></div>
            <h2 className="sd-h" aria-label={HEADLINE}>
              {chars.map((c, i) => (
                <span key={i} aria-hidden="true" className={i >= k0 && i < k0 + 9 ? "k" : undefined} style={{ ["--i" as any]: i }}>
                  {c === " " ? " " : c}
                </span>
              ))}
            </h2>
            <p className={`ww-sub${seen || still ? " on" : ""}`}>Real pages, each made in one live session.</p>
          </div>
        </div>
      )}
    </BuiltWall>
  );
}
