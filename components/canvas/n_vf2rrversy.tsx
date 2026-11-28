"use client";

import type { CSSProperties } from "react";
import TagStage, { pillCss, TAG } from "@/components/originkit/ui/hero-tag/stage";

// Hero tag D · sunrise: the dot is a small sun. It rises out of the pill's bottom edge, deep ember
// turning to soft amber; its light floods the pill from left to right and wakes each word as it
// reaches it, while thin rays flare out for a moment. It holds through the day, then sets: the light
// draws back into it, the words dim, and a little later it rises again.
const css = `
${pillCss}
.td{border:1px solid rgba(255,255,255,.1);animation:td-edge 8s ease-in-out infinite}
.td .tg-dot{opacity:0}
.td-sky{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none}
.td-flood{position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,190,120,.42),rgba(253,90,30,.22) 45%,rgba(253,90,30,.06) 85%,transparent);
  clip-path:inset(0 100% 0 0);animation:td-flood 8s cubic-bezier(.5,0,.2,1) infinite}
.td-sun{position:absolute;left:10px;top:50%;width:6px;height:6px;margin-top:-3px;border-radius:50%;background:#ffcf8a;
  animation:td-sun 8s cubic-bezier(.4,0,.2,1) infinite}
.td-rays{position:absolute;z-index:-1;left:13px;top:50%;width:110px;height:110px;margin:-55px 0 0 -55px;pointer-events:none;
  background:repeating-conic-gradient(from 0deg,rgba(255,207,138,.55) 0 1.4deg,transparent 1.4deg 12deg);
  -webkit-mask:radial-gradient(circle,transparent 9px,#000 12px,rgba(0,0,0,.4) 30px,transparent 55px);mask:radial-gradient(circle,transparent 9px,#000 12px,rgba(0,0,0,.4) 30px,transparent 55px);
  opacity:0;animation:td-rays 8s ease-out infinite}
.td .tg-l{color:rgba(255,255,255,.28);animation:td-lit 8s linear infinite;animation-delay:calc(var(--i) * 48ms)}
@keyframes td-sun{
  0%,6%{transform:translateY(14px) scale(.8);background:#7c2105;box-shadow:0 0 0 0 rgba(255,207,138,0),0 0 4px #7c2105}
  18%{transform:translateY(0) scale(1.5);background:#ff8b18;box-shadow:0 0 0 4px rgba(253,90,30,.25),0 0 18px #fd5a1e}
  28%,80%{transform:translateY(0) scale(1);background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
  92%,100%{transform:translateY(14px) scale(.8);background:#7c2105;box-shadow:0 0 0 0 rgba(255,207,138,0),0 0 4px #7c2105}}
@keyframes td-flood{0%,14%{clip-path:inset(0 100% 0 0);opacity:1}36%{clip-path:inset(0 0 0 0);opacity:1}60%,78%{clip-path:inset(0 0 0 0);opacity:.35}92%,100%{clip-path:inset(0 100% 0 0);opacity:.35}}
@keyframes td-rays{0%,16%{opacity:0;transform:rotate(0) scale(.6)}24%{opacity:.9;transform:rotate(12deg) scale(1)}44%{opacity:0;transform:rotate(30deg) scale(1.15)}100%{opacity:0}}
@keyframes td-lit{0%,17%{color:rgba(255,255,255,.28);text-shadow:none}
  23%{color:#ffcf8a;text-shadow:0 0 10px rgba(253,90,30,.7)}29%,80%{color:#fff;text-shadow:none}93%,100%{color:rgba(255,255,255,.28);text-shadow:none}}
@keyframes td-edge{0%,14%,94%,100%{border-color:rgba(255,255,255,.08)}30%{border-color:rgba(255,207,138,.4)}70%{border-color:rgba(255,255,255,.18)}}
@media (prefers-reduced-motion:reduce){.td,.td *{animation:none!important}.td .tg-dot{opacity:1}.td-sun,.td-rays{display:none}.td .tg-l{color:#fff}}
`;

export default function Design() {
  return (
    <TagStage caption="D · sunrise">
      <style>{css}</style>
      <span className="tg td">
        <span className="td-rays" aria-hidden="true" />
        <span className="td-sky" aria-hidden="true"><span className="td-flood" /><span className="td-sun" /></span>
        <span className="tg-dot" />
        <span aria-label={TAG} style={{ position: "relative" }}>
          {TAG.split("").map((ch, i) => (
            <span key={i} className="tg-l" aria-hidden="true" style={{ "--i": i } as CSSProperties}>{ch}</span>
          ))}
        </span>
      </span>
    </TagStage>
  );
}
