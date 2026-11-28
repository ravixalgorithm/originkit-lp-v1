// The closing call. One wide banner with Join's dappled light; a glass tag, the headline and its line centred on it; then two glass doors in:
// download the app, or watch a session first.

import SilkReveal from "@/components/originkit/ui/join-silk/reveal";
import SilkBlaze from "@/components/originkit/ui/join-silk/blaze";
import DownloadButton from "@/components/originkit/ui/join-silk/download-button";

const css = `
.ks.sk{padding:164px 0 136px}
.sk-in{position:relative;z-index:1}

/* the banner: the silk fills the section edge to edge, like Join's, and opens from its centre
   as a growing circle, scrubbed by the scroll as the section comes up */
.sk-bg{position:absolute;inset:24px 18px;z-index:0;isolation:isolate;overflow:hidden;border-radius:18px;pointer-events:none;background:#0e0e0f;
  clip-path:circle(var(--sk-r,0px) at 50% 50%);will-change:clip-path}
/* Join's banner, the same: a dark centre with orange and amber in the far corners, under the dappled light */
.sk-zoom{position:absolute;inset:0;transform:scale(calc(1.18 - var(--sk-p,0) * .18));
  background:radial-gradient(56% 46% at 50% 50%,#0e0e0f 52%,transparent 100%),linear-gradient(33deg,var(--accent-2) 0%,var(--accent) 12%,#0e0e0f 27%,#0e0e0f 73%,var(--accent) 88%,var(--accent-2) 100%)}
.sk-blaze{position:absolute;inset:0}
.sk-mesh{display:block;width:100%;height:100%;opacity:0;transition:opacity 1s ease}
.sk-mesh.on{opacity:1}

/* the silk: two wide blurred layers of diagonal light drifting against each other */
.sk-silk{position:absolute;inset:-35% -25%;pointer-events:none;filter:blur(28px);will-change:transform}
.sk-silk.a{background:linear-gradient(118deg,#0d0a09 6%,#3b1407 15%,#c2410c 22%,#fd5a1e 27%,#ffb877 31%,#e5590f 35%,#2a1008 46%,#140b08 52%,#4a1a08 60%,#f06a24 68%,#ffd3a6 72%,#ff8a3d 76%,#3a1508 86%,#0d0a09 94%);
  animation:skA 22s ease-in-out infinite alternate}
.sk-silk.b{opacity:.55;mix-blend-mode:screen;background:linear-gradient(124deg,transparent 18%,rgba(255,200,150,.55) 26%,transparent 34%,transparent 58%,rgba(255,173,47,.45) 66%,transparent 74%);
  animation:skB 28s ease-in-out infinite alternate}
@keyframes skA{from{transform:translate3d(-4%,2%,0) rotate(0deg)}to{transform:translate3d(5%,-3%,0) rotate(3deg)}}
@keyframes skB{from{transform:translate3d(6%,-2%,0)}to{transform:translate3d(-6%,3%,0)}}
.sk-arcs{position:absolute;inset:0;z-index:-1;width:100%;height:100%;pointer-events:none}

.sk-hd{display:flex;flex-direction:column;align-items:center;text-align:center}
/* the heading follows Join's: same tag, headline and line */
/* the banner is dark at its centre, so its heading reads in warm white on every screen */
.sk .ks-tag{border-color:rgba(255,246,239,.3);background:rgba(14,14,15,.45);color:#fff6ef}
.sk .ks-tag::before{box-shadow:none}
.sk-hd h2{font:600 clamp(40px,6.4vw,88px)/.98 var(--sans);letter-spacing:-.06em;color:#fff6ef;max-width:18ch;text-shadow:0 2px 24px rgba(14,14,15,.55)}
.sk-hd h2 em{font-style:normal}
.sk-hd p{max-width:62ch;text-wrap:balance;margin-top:24px;font-size:17px;line-height:1.5;color:rgba(255,246,239,.86);text-shadow:0 1px 14px rgba(14,14,15,.7)}

/* the doors: one warm paper ticket, torn in two halves by a perforated line, notched where it folds */
.sk-doors{--nt:15px;position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);max-width:1000px;margin:72px auto 0;
  background:#f6efe7;color:#1a1310;border-radius:18px;
  box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 40px 80px -36px rgba(0,0,0,.9);
  -webkit-mask:radial-gradient(circle var(--nt) at 50% 0,#0000 97%,#000) top/100% 51% no-repeat,radial-gradient(circle var(--nt) at 50% 100%,#0000 97%,#000) bottom/100% 51% no-repeat;
          mask:radial-gradient(circle var(--nt) at 50% 0,#0000 97%,#000) top/100% 51% no-repeat,radial-gradient(circle var(--nt) at 50% 100%,#0000 97%,#000) bottom/100% 51% no-repeat}
.sk-doors::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:.5;mix-blend-mode:multiply;
  background:radial-gradient(80% 60% at 0% 0%,rgba(255,173,47,.18),transparent 60%),radial-gradient(70% 70% at 100% 100%,rgba(253,90,30,.12),transparent 60%)}
.sk-card{position:relative;display:flex;flex-direction:column;min-width:0;padding:36px 40px 32px}
.sk-card+.sk-card::before{content:"";position:absolute;left:0;top:28px;bottom:28px;border-left:2px dashed rgba(26,19,16,.2)}
.sk-top{display:flex;align-items:flex-start;justify-content:space-between}
.sk-num{display:block;font:400 64px/.8 var(--serif);letter-spacing:-.02em;color:var(--accent)}
.sk-n{display:block;margin-top:12px;font:500 11px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:#6b5548}
/* the two marks sized by eye, not by box: the narrow apple larger, the wide Discord mark smaller,
   so both read the same weight, centred on one line and flush to the card's left edge */
.sk-ic{display:flex;align-items:center;height:48px;color:#1a1310}
.sk-ic svg{width:48px;height:48px}
.sk-ic.ap svg{width:48px;height:48px;margin-left:-9px}
.sk-ic.dc svg{width:38px;height:38px}
.sk-ic img{width:22px;height:auto;display:block}
.sk-card h3{margin-top:32px;font:600 26px/1.15 var(--sans);letter-spacing:-.03em;color:#1a1310;max-width:16ch}
.sk-card>p{margin-top:10px;font-size:16px;line-height:1.5;color:#5a4639}

.sk-stage{display:flex;align-items:center;min-height:52px;margin:28px 0}
.sk-box{flex:1;display:flex;align-items:center;gap:10px;min-width:0;height:52px;padding:0 6px 0 16px;border-radius:10px;
  background:#fffaf5;border:1px solid rgba(26,19,16,.14);box-shadow:inset 0 1px 2px rgba(26,19,16,.06)}
.sk-say{flex:1;min-width:0;overflow:hidden;white-space:nowrap;font-size:15px;color:#1a1310}
.sk-say b{display:inline-block;width:1.5px;height:16px;margin-left:2px;vertical-align:-3px;background:var(--accent);animation:skc 1s steps(1) infinite}
@keyframes skc{50%{opacity:0}}
.sk-go{display:grid;place-items:center;flex:none;width:38px;height:38px;border-radius:8px;background:#1a1310;color:#fff6ef}
.sk-go svg{width:14px;height:14px}
.sk-av{display:flex;align-items:center;gap:14px}
.sk-av span{display:flex}
.sk-av img{width:40px;height:40px;border-radius:50%;object-fit:cover;background:#e8ddd2;box-shadow:0 0 0 3px #f6efe7}
.sk-av img+img{margin-left:-11px}

.sk-foot{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:auto;padding-top:22px;border-top:1px solid rgba(26,19,16,.12)}
.sk-card>p{margin-bottom:36px}
.sk-foot .btn{height:44px;padding:0 20px;font-size:15px;background:#1a1310;color:#fff6ef}
.sk-foot .btn:hover{background:#3a2a22}
.sk-foot .btn:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.sk-foot .btn.ghost{background:#5865f2;color:#fff;box-shadow:none}
.sk-foot .btn.ghost:hover{background:#4752c4}
.sk-foot .btn.ghost svg{fill:#fff;width:18px;height:18px}
.sk-fine{font:400 13px/1.5 var(--sans);letter-spacing:-.005em;text-align:right;color:#6b5548}

@media (max-width:900px){
  .ks.sk{padding:112px 0 120px}
  .sk-bg{inset:16px 8px;border-radius:14px}
  .sk-doors{grid-template-columns:minmax(0,1fr);margin-top:48px;
    -webkit-mask:radial-gradient(circle var(--nt) at 0 50%,#0000 97%,#000) left/51% 100% no-repeat,radial-gradient(circle var(--nt) at 100% 50%,#0000 97%,#000) right/51% 100% no-repeat;
            mask:radial-gradient(circle var(--nt) at 0 50%,#0000 97%,#000) left/51% 100% no-repeat,radial-gradient(circle var(--nt) at 100% 50%,#0000 97%,#000) right/51% 100% no-repeat}
  .sk-card{padding:28px 24px 24px}
  .sk-card+.sk-card::before{left:24px;right:24px;top:0;bottom:auto;border-left:0;border-top:2px dashed rgba(26,19,16,.2)}
}
@media (max-width:480px){
  .sk-num{font-size:52px}
  .sk-card h3{font-size:22px}
  .sk-foot{flex-direction:column;align-items:stretch;gap:12px}
  .sk-foot .btn{justify-content:center}
  .sk-fine{text-align:center}
}
/* where the browser can tie an animation to the scroll, it opens the banner itself: no script on scroll */
@supports (animation-timeline:view()){
  @media (prefers-reduced-motion:no-preference){
    .sk-bg{will-change:auto;animation:sk-open cubic-bezier(.3,.75,.45,1) both;animation-timeline:view();animation-range:cover 10vh cover 75vh}
    .sk-zoom{animation:sk-zoom cubic-bezier(.3,.75,.45,1) both;animation-timeline:view();animation-range:cover 10vh cover 75vh}
    @keyframes sk-open{from{clip-path:circle(0 at 50% 50%)}to{clip-path:circle(72% at 50% 50%)}}
    @keyframes sk-zoom{from{transform:scale(1.18)}to{transform:none}}
  }
}
@media (prefers-reduced-motion:reduce){.sk-silk,.sk-say b{animation:none}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z" /></svg>
);
const discord = (
  <svg viewBox="0 0 24 24" fill="#5865F2" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.028C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.042-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.009c.12.099.246.198.373.292a.077.077 0 0 1-.007.128 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.029 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.332-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.332-.946 2.418-2.157 2.418z" /></svg>
);
export default function JoinSilk() {
  return (
    <section className="ks sk" aria-labelledby="sk-h">
      <style>{css}</style>
      <SilkReveal className="sk-bg">
        <div className="sk-zoom">
          <SilkBlaze />
        </div>
      </SilkReveal>

      <div className="wrap wide sk-in">
          <div className="sk-hd">
            <span className="ks-tag">Begin today</span>
            <h2 id="sk-h">Let&apos;s build the next generation<br /><em>of the web.</em></h2>
            <p>Download OriginKit and join a growing community of designers, developers and creators exploring what&apos;s possible.</p>
          </div>

          <div className="sk-doors">
            <div className="sk-card">
              <div className="sk-top">
                <span className="sk-ic ap">{apple}</span>
              </div>
              <h3>Build your page in one sitting.</h3>
              <p>Say it in a sentence. Publish it in a click.</p>
              <div className="sk-foot">
                <DownloadButton>{apple}Download for macOS</DownloadButton>
                <span className="sk-fine">Free · Apple silicon</span>
              </div>
            </div>

            <div className="sk-card">
              <div className="sk-top">
                <span className="sk-ic dc">{discord}</span>
              </div>
              <h3>Join us for<br />every release.</h3>
              <p>New builds and updates, from our team.</p>
              <div className="sk-foot">
                <a className="btn ghost" href="https://discord.gg/FWd9TpWfE2" target="_blank" rel="noopener">{discord}Join Discord</a>
                <span className="sk-fine">Hear first what ships next</span>
              </div>
            </div>
          </div>
      </div>
    </section>
  );
}
