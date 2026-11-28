// How it works: four large cards, each showing a real example page made in OriginKit
// (a coffee bar, a florist, a bakery, a kayak guide), with photographs from Wikimedia Commons.
// Site-wide CSS is in app/site.css (the "how it works" block).
const props = { className: "sec", id: "how" };

const icon = (d: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const clip = icon('<path d="m21 11-8.6 8.6a5 5 0 0 1-7-7L14 4a3.3 3.3 0 0 1 4.7 4.7l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4L15.5 7"/>');
const gear = icon('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.1 14H3a2 2 0 0 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9.7 3.1V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7h.1a2 2 0 0 1 0 4z"/>');
const send = icon('<path d="M12 19V5M6 11l6-6 6 6"/>');
// The app's own message box: add, components, model picker, mic.
const plus = icon('<path d="M12 5v14M5 12h14"/>');
const gridAdd = icon('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M17 14v6M14 17h6"/>');
const chev = icon('<path d="m6 9 6 6 6-6"/>');
const mic = icon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>');
void [clip, gear, send];
const star = `<svg class="st" viewBox="0 0 256 257" aria-hidden="true"><path fill="#D97757" d="m50.228 170.321 50.357-28.257.843-2.463-.843-1.361h-2.462l-8.426-.518-28.775-.778-24.952-1.037-24.175-1.296-6.092-1.297L0 125.796l.583-3.759 5.12-3.434 7.324.648 16.202 1.101 24.304 1.685 17.629 1.037 26.118 2.722h4.148l.583-1.685-1.426-1.037-1.101-1.037-25.147-17.045-27.22-18.017-14.258-10.37-7.713-5.25-3.888-4.925-1.685-10.758 7-7.713 9.397.649 2.398.648 9.527 7.323 20.35 15.75L94.817 91.9l3.889 3.24 1.555-1.102.195-.777-1.75-2.917-14.453-26.118-15.425-26.572-6.87-11.018-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42 0 82.05 1.426l4.472 3.888 6.61 15.101 10.694 23.786 16.591 32.34 4.861 9.592 2.592 8.879.973 2.722h1.685v-1.556l1.36-18.211 2.528-22.36 2.463-28.776.843-8.1 4.018-9.722 7.971-5.25 6.222 2.981 5.12 7.324-.713 4.73-3.046 19.768-5.962 30.98-3.889 20.739h2.268l2.593-2.593 10.499-13.934 17.628-22.036 7.778-8.749 9.073-9.657 5.833-4.601h11.018l8.1 12.055-3.628 12.443-11.342 14.388-9.398 12.184-13.48 18.147-8.426 14.518.778 1.166 2.01-.194 30.46-6.481 16.462-2.982 19.637-3.37 8.88 4.148.971 4.213-3.5 8.62-20.998 5.184-24.628 4.926-36.682 8.685-.454.324.519.648 16.526 1.555 7.065.389h17.304l32.21 2.398 8.426 5.574 5.055 6.805-.843 5.184-12.962 6.611-17.498-4.148-40.83-9.721-14-3.5h-1.944v1.167l11.666 11.406 21.387 19.314 26.767 24.887 1.36 6.157-3.434 4.86-3.63-.518-23.526-17.693-9.073-7.972-20.545-17.304h-1.36v1.814l4.73 6.935 25.017 37.59 1.296 11.536-1.814 3.76-6.481 2.268-7.13-1.297-14.647-20.544-15.1-23.138-12.185-20.739-1.49.843-7.194 77.448-3.37 3.953-7.778 2.981-6.48-4.925-3.436-7.972 3.435-15.749 4.148-20.544 3.37-16.333 3.046-20.285 1.815-6.74-.13-.454-1.49.194-15.295 20.999-23.267 31.433-18.406 19.702-4.407 1.75-7.648-3.954.713-7.064 4.277-6.286 25.47-32.405 15.36-20.092 9.917-11.6-.065-1.686h-.583L44.07 198.125l-12.055 1.555-5.185-4.86.648-7.972 2.463-2.593 20.35-13.999-.064.065Z"/></svg>`;
const ptr = `<svg class="ptr" viewBox="0 0 18 22" aria-hidden="true"><path d="M2 1.5v17l4.6-4.2 2.9 6.4 2.6-1.2-2.9-6.2H15z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg>`;

const img = (src: string, alt: string, pos = "50% 50%") =>
  `<img src="/examples/${src}" alt="${alt}" loading="lazy" decoding="async" style="object-position:${pos}" />`;

// A small example page for the "watch it appear" wall.
const tile = (name: string, line: string, src: string, alt: string, pos: string, i: number) => `
  <div class="hw-tile" style="--i:${i}">
    <div class="t-nav"><b>${name}</b><span><i></i><i></i><i></i></span></div>
    <div class="t-img">${img(src, alt, pos)}</div>
    <div class="t-h">${line}</div>
    <i class="t-ln"></i><i class="t-ln s"></i>
  </div>`;

const html = `
    <div class="wrap head">
      <p class="eyebrow">How it works</p>
      <h2>One sentence in, one page out.</h2>
      <p class="sub">A single sitting, start to finish. You stay in the conversation; the page grows beside it.</p>
    </div>
    <div class="wrap wide">
      <div class="hw-grid">

        <article class="hw-card">
          <div class="hw-vis v1" aria-hidden="true">
            <div class="win">
              <div class="chrome"><span class="d"><i></i><i></i><i></i></span><span class="url">ferro.coffee</span></div>
              <div class="pg">
                <div class="p-nav"><b>Ferro</b><span>Coffee · Roastery · Visit</span></div>
                <div class="p-hero">
                  <div>
                    <span class="k">Porto · Roasted on Mondays</span>
                    <div class="p-h">Roasted on Monday, poured all week.</div>
                    <span class="p-b">See the menu</span>
                  </div>
                  <div class="p-img">${img("photo-m61713028-960.jpg", "", "60% 50%")}</div>
                </div>
              </div>
            </div>
            <div class="prompt">
              <p>A coffee bar in Porto that roasts its own beans every Monday<span class="caret"></span></p>
              <div class="row">${plus}${gridAdd}<span class="model">${star}Default<span class="lvl">Medium</span>${chev}</span><span class="go">${mic}</span></div>
            </div>
          </div>
          <div class="hw-txt">
            <span class="n">01</span>
            <h3>Describe it</h3>
            <p>Tell Claude what your company does, the way you would tell a friend. One sentence is enough to start.</p>
          </div>
        </article>

        <article class="hw-card">
          <div class="hw-vis v2" aria-hidden="true">
            <div class="wall">
              ${tile("Stem &amp; Field", "Flowers cut this morning, wrapped to order.", "photo-m138226685-1200.webp", "", "45% 50%", 0)}
              ${tile("Ferro", "Roasted on Monday, poured all week.", "photo-m147143963-960.jpg", "", "40% 50%", 1)}
              ${tile("Reine Kayak", "Paddle under the Lofoten peaks.", "photo-c391-960.jpg", "", "50% 40%", 2)}
              ${tile("Forno Nero", "Rye from a wood oven, before seven.", "photo-m33603672-1200.webp", "", "50% 60%", 3)}
              ${tile("Stem &amp; Field", "Proteas, leucadendron, dried grasses.", "photo-m183016636-1200.webp", "", "40% 40%", 4)}
              ${tile("Ferro", "Espresso, filter and a short menu.", "photo-m61713028-960.jpg", "", "60% 50%", 5)}
            </div>
            <div class="build">
              <div class="who">${star}Claude</div>
              <p>Building a bright, fresh page for Stem &amp; Field.</p>
              <ul><li style="--d:0">Navigation</li><li style="--d:1">Hero and photograph</li><li style="--d:2">Bouquets and prices</li><li style="--d:3">Visit and hours</li></ul>
            </div>
          </div>
          <div class="hw-txt">
            <span class="n">02</span>
            <h3>Watch it appear</h3>
            <p>The page is designed and built in the preview, section by section, with real copy and a look that fits you.</p>
          </div>
        </article>

        <article class="hw-card">
          <div class="hw-vis v3" aria-hidden="true">
            <div class="win">
              <div class="chrome"><span class="d"><i></i><i></i><i></i></span><span class="url">fornonero.bakery</span></div>
              <div class="pg">
                <div class="p-nav"><b>Forno Nero</b><span>Breads · Orders · Hours</span></div>
                <div class="p-hero">
                  <div>
                    <span class="k">Bakery · Since 1998</span>
                    <div class="p-h picked">Rye from a wood oven, every morning before seven.</div>
                    <span class="p-b">Order for Saturday</span>
                  </div>
                  <div class="p-img">${img("photo-m33603672-1200.webp", "", "50% 60%")}</div>
                </div>
              </div>
            </div>
            ${ptr}
            <div class="ask">
              <span class="chip"><span class="thumb">Rye from a wood oven, every morning</span>Headline</span>
              <div class="a-in">Warmer, and a little shorter<span class="caret"></span></div>
              <div class="a-row">${plus}${gridAdd}<span class="model">${star}Default<span class="lvl">Medium</span>${chev}</span><span class="go">${send}</span></div>
            </div>
          </div>
          <div class="hw-txt">
            <span class="n">03</span>
            <h3>Point at a change</h3>
            <p>Click any headline, photo or section and say what you want different. Claude changes just that part.</p>
          </div>
        </article>

        <article class="hw-card">
          <div class="hw-vis v4" aria-hidden="true">
            ${img("photo-c391-960.jpg", "", "50% 40%")}
            <div class="v4-in">
              <div class="v4-top"><b>Reine Kayak</b><span class="live"><i></i>reine-kayak.originkit.site</span></div>
              <div class="v4-h">Paddle under the Lofoten peaks.</div>
              <p>Small-group kayak trips from Reine, May to September.</p>
              <div class="v4-b"><span class="w">Book a trip</span><span class="g">See routes</span></div>
              <div class="v4-cards">
                <div><span class="ph">${img("photo-c391-500.jpg", "", "20% 70%")}</span><b>Reine loop</b><small>3 hours · Easy</small></div>
                <div><span class="ph">${img("photo-c391-500.jpg", "", "85% 60%")}</span><b>Fishing cabins</b><small>Half day · Easy</small></div>
                <div><span class="ph">${img("photo-c391-500.jpg", "", "60% 15%")}</span><b>Under the peaks</b><small>Full day · Steady</small></div>
              </div>
            </div>
          </div>
          <div class="hw-txt">
            <span class="n">04</span>
            <h3>Publish</h3>
            <p>One click puts it on a live URL you can send to anyone today.</p>
          </div>
        </article>

      </div>
    </div>
  `;

export default function HowSectionSection() {
  return <section {...props} dangerouslySetInnerHTML={{ __html: html }} />;
}
