// Split from the build's static page: this block's HTML as it was. Edit the markup in `html`; site-wide CSS is in app/site.css.
import { Beacon, Floor, ToolStrip } from "@/components/canvas/hero-art";
import WaveRibbons from "@/components/originkit/ui/wave-ribbons";

const props = {"className":"hero","id":"top"};

const html = `
  <div class="light" aria-hidden="true"></div>
  <svg class="leaves" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <g fill="#8a6440">
      <g class="b" filter="url(#soft)"><use href="#branch" transform="translate(1660 -60) scale(-1.5 1.5)"/></g>
      <g class="b" filter="url(#soft2)" opacity=".7"><use href="#branch" transform="translate(1560 -120) scale(-1.1 1.1) rotate(12)"/></g>
      <g class="b b2" filter="url(#soft)" opacity=".85"><use href="#branch" transform="translate(-80 -40) scale(1.25)"/></g>
    </g>
  </svg>

  <nav class="nav" aria-label="Main">
    <div class="wrap">
      <a class="brand" href="#top" aria-label="OriginKit home">
        <img src="/originkit-logo.svg" alt="" width="26" height="25" />
        OriginKit
      </a>
      <ul>
        <li><a href="#how">How it works</a></li>
        <li><a href="#edit">Editing</a></li>
        <li><a href="#faq">FAQ</a></li>
      </ul>
    </div>
  </nav>
`;

const copy = `
    <p class="lede">A macOS app for founders. Describe your company in a sentence and Claude designs the page beside you, live.</p>
    <a class="btn" href="#download">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
      Download for macOS
    </a>
    <p class="btn-note">For Mac with Apple silicon</p>
`;

// The app's own icons, drawn small for the mockup of the OriginKit window.
const svg = (d: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ic = {
  chev: svg('<path d="m6 9 6 6 6-6"/>'),
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>`,
  export: svg('<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>'),
  logo: `<img class="logo" src="/originkit-logo.svg" alt="" width="22" height="21" />`,
  sections: svg('<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/>'),
  comps: svg('<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>'),
  db: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18"/>'),
  stats: svg('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 16v-3M12 16V8M16 16v-6"/>'),
  plug: svg('<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>'),
  file: svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'),
  desk: svg('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
  tab: svg('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M11 17h2"/>'),
  mob: svg('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17h2"/>'),
  pen: svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),
  ask: svg('<path d="M4 4l7 17 2.5-7.5L21 11z"/>'),
  cols: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16"/>'),
  expand: svg('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),
  refresh: svg('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'),
  ext: svg('<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  list: svg('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 9h8M8 13h8M8 17h5"/>'),
  grid: svg('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M17 14v6M14 17h6"/>'),
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  // Claude's mark, svgl's claude-ai-icon.
  star: `<svg class="st" viewBox="0 0 256 257" aria-hidden="true"><path fill="#D97757" d="m50.228 170.321 50.357-28.257.843-2.463-.843-1.361h-2.462l-8.426-.518-28.775-.778-24.952-1.037-24.175-1.296-6.092-1.297L0 125.796l.583-3.759 5.12-3.434 7.324.648 16.202 1.101 24.304 1.685 17.629 1.037 26.118 2.722h4.148l.583-1.685-1.426-1.037-1.101-1.037-25.147-17.045-27.22-18.017-14.258-10.37-7.713-5.25-3.888-4.925-1.685-10.758 7-7.713 9.397.649 2.398.648 9.527 7.323 20.35 15.75L94.817 91.9l3.889 3.24 1.555-1.102.195-.777-1.75-2.917-14.453-26.118-15.425-26.572-6.87-11.018-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42 0 82.05 1.426l4.472 3.888 6.61 15.101 10.694 23.786 16.591 32.34 4.861 9.592 2.592 8.879.973 2.722h1.685v-1.556l1.36-18.211 2.528-22.36 2.463-28.776.843-8.1 4.018-9.722 7.971-5.25 6.222 2.981 5.12 7.324-.713 4.73-3.046 19.768-5.962 30.98-3.889 20.739h2.268l2.593-2.593 10.499-13.934 17.628-22.036 7.778-8.749 9.073-9.657 5.833-4.601h11.018l8.1 12.055-3.628 12.443-11.342 14.388-9.398 12.184-13.48 18.147-8.426 14.518.778 1.166 2.01-.194 30.46-6.481 16.462-2.982 19.637-3.37 8.88 4.148.971 4.213-3.5 8.62-20.998 5.184-24.628 4.926-36.682 8.685-.454.324.519.648 16.526 1.555 7.065.389h17.304l32.21 2.398 8.426 5.574 5.055 6.805-.843 5.184-12.962 6.611-17.498-4.148-40.83-9.721-14-3.5h-1.944v1.167l11.666 11.406 21.387 19.314 26.767 24.887 1.36 6.157-3.434 4.86-3.63-.518-23.526-17.693-9.073-7.972-20.545-17.304h-1.36v1.814l4.73 6.935 25.017 37.59 1.296 11.536-1.814 3.76-6.481 2.268-7.13-1.297-14.647-20.544-15.1-23.138-12.185-20.739-1.49.843-7.194 77.448-3.37 3.953-7.778 2.981-6.48-4.925-3.436-7.972 3.435-15.749 4.148-20.544 3.37-16.333 3.046-20.285 1.815-6.74-.13-.454-1.49.194-15.295 20.999-23.267 31.433-18.406 19.702-4.407 1.75-7.648-3.954.713-7.064 4.277-6.286 25.47-32.405 15.36-20.092 9.917-11.6-.065-1.686h-.583L44.07 198.125l-12.055 1.555-5.185-4.86.648-7.972 2.463-2.593 20.35-13.999-.064.065Z"/></svg>`,
};

const stage = `
  <div class="stage" aria-label="The OriginKit app building a page">
    <div class="wrap">
      <div class="fit" id="fit">
        <div class="fit-in" id="fitIn">
          <div class="app" id="app">
            <div class="cursor" id="cur"><svg viewBox="0 0 18 22"><path d="M2 1.5v17l4.6-4.2 2.9 6.4 2.6-1.2-2.9-6.2H15z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg></div>
            <div class="bar">
              <div class="dots"><i></i><i></i><i></i></div>
              <div class="proj">Lumen Ceramics ${ic.chev}</div>
              <div class="bar-r">
                <div class="livepill" id="urlbar"><b></b>lumen.originkit.site</div>
                <span class="pill">${ic.github}Connect GitHub</span>
                <span class="pill">${ic.export}Export</span>
                <div class="pub" id="pub"><span id="pubTxt">Publish</span></div>
              </div>
            </div>
            <div class="body">
              <div class="rail">${ic.logo}${ic.sections}${ic.comps}${ic.db}${ic.stats}<span class="plug">${ic.plug}</span></div>
              <div class="main">
              <div class="tools">
                <span class="pg-sel">${ic.file}Home ${ic.chev}</span>
                <div class="seg"><span class="on">${ic.desk}Desktop</span><span>${ic.tab}Tablet</span><span>${ic.mob}Mobile</span></div>
                <div class="modes"><span>${ic.pen}Edit <kbd>V</kbd></span><span>${ic.ask}Ask <kbd>⌘</kbd><kbd>K</kbd></span></div>
                <div class="ticons">${ic.cols}${ic.expand}${ic.refresh}${ic.ext}</div>
              </div>
              <div class="canvas" id="canvas">
                <div class="site">
                  <div class="s-nav blk" data-b="1"><b>Lumen</b><span>Cups · Studio · Visit</span></div>
                  <div class="s-hero">
                    <div class="blk" data-b="2">
                      <h4 id="hl"><span class="base">Cups made slowly, by hand in Lisbon</span><span class="alt">Slow cups for slow mornings</span></h4>
                      <p>Stoneware from a two-person studio in Alfama. Each piece thrown, glazed and fired here.</p>
                      <span class="s-btn">Shop the cups</span>
                    </div>
                    <div class="s-img blk" data-b="3"></div>
                  </div>
                  <div class="s-cards blk" data-b="4">
                    <div><em></em><u></u><u></u><u></u></div>
                    <div><em></em><u></u><u></u><u></u></div>
                    <div><em></em><u></u><u></u><u></u></div>
                  </div>
                </div>
                <div class="sel" id="sel"></div>
              </div>
              </div>
              <aside class="chat">
                <div class="chat-h"><span class="tab">Company: Lumen Ceramics</span>${ic.plus}<span class="end">${ic.list}</span></div>
                <div class="msgs" id="msgs">
                  <div class="m u" data-m="1">A ceramics studio in Lisbon that sells handmade cups.</div>
                  <div class="m a" data-m="2">
                    <div class="who">${ic.star}Claude</div>
                    Building a warm, quiet page around the work itself.
                    <ul class="steps" id="steps"><li>Navigation</li><li>Hero and headline</li><li>Studio photograph</li><li>Collection</li></ul>
                  </div>
                  <div class="m u" data-m="3">Make the headline shorter.</div>
                  <div class="m a" data-m="4"><div class="who">${ic.star}Claude</div>Done. “Slow cups for slow mornings.”</div>
                </div>
                <div class="compose" id="compose"><span id="typed"></span><span class="caret"></span><span class="ph" id="ph">Describe a change to the page</span><div class="row">${ic.plus}${ic.grid}<span class="model">${ic.star}Default High ${ic.chev}</span><span class="mic">${ic.mic}</span></div></div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="hero-fade" aria-hidden="true"></div>
`;

const contents = { display: "contents" } as const;

/* Dunes: the moving ribbons turn graphite and silver and sweep like the
   reference's dunes behind the copy; the lit OriginKit tile sits at the horizon,
   the tools row follows, then the app window. */
const css = `
.hv-c{background:var(--bg)}
.hv-c .light,.hv-c .leaves,.hv-c .hero-fade{display:none}
.hv-c .hero-bg.dunes{opacity:.85;-webkit-mask-image:linear-gradient(180deg,#000 0%,#000 45%,transparent 70%);mask-image:linear-gradient(180deg,#000 0%,#000 45%,transparent 70%)}
.hv-c .hero-copy{text-align:center;padding-top:150px;max-width:760px;pointer-events:none}
.hv-c .hero-copy a{pointer-events:auto}
.hv-c h1{font:400 clamp(40px,5.4vw,68px)/1.02 var(--serif);letter-spacing:-.01em}
.hv-c h1 em{color:var(--ink-2)}
.hv-c .lede{margin:18px auto 28px}
.hv-c .btn{border-radius:999px}
.hv-c .beacon-row{position:relative;z-index:2;margin:88px 0 110px}
.hv-c .stage{margin-top:72px}
.hv-c .stage::before{display:none}
`;

export default function TopSectionSection() {
  return (
    <header {...props} className="hero hv-c">
      <style>{css}</style>
      <div style={contents} dangerouslySetInnerHTML={{ __html: html }} />
      <Floor top="40%" />
      {/* Hairline ribbons in the closing glow's amber-gold, low and slow behind the copy;
          they sweep under the button and dive behind the app window. */}
      <div className="hero-bg dunes" aria-hidden="true">
        <WaveRibbons
          background="#111112"
          baseColor="#3a3a3e"
          accentColor="#e9e7e3"
          speed={32}
          hover={120}
          style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0 }}
          advanced={{
            r1Y: 40, r2Y: 46, r3Y: 36,
            r1Amp: 14, r2Amp: 9, r3Amp: 12,
            r1Thick: 14, r2Thick: 8, r3Thick: 24,
            r2Gain: 70, r3Gain: 35,
            curl: 4, fill: 12, seed: 0, humps: 100,
            edgeFade: 60, envFloor: 20, exposure: 80, hoverLift: 5,
            lineAlpha: 40, lineWidth: 110, swaySpeed: 52, twistBias: 30,
            crestDrift: 6, glowRadius: 6, twistSpeed: 40, envPeriodMs: 4500,
          }}
        />
      </div>
      <div className="hero-copy wrap">
        <h1>
          Your landing page,
          <br />
          <em>built while you watch.</em>
        </h1>
        <div style={contents} dangerouslySetInnerHTML={{ __html: copy }} />
      </div>
      <div className="beacon-row">
        <Beacon glow="233,231,227" />
      </div>
      <ToolStrip />
      <div style={contents} dangerouslySetInnerHTML={{ __html: stage }} />
    </header>
  );
}
