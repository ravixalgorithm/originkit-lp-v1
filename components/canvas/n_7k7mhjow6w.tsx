/* The "Image to Component: The Exact-Match Process" document, laid out as a page:
   white paper, black rules under each part, blue small-caps labels, tables and
   numbered step cards, as the PDF has them. The two comparison pictures are drawn
   as simple stand-ins in SVG. */

const css = `
.icd{--c-ink:#18181b;--c-ink-2:#3f3f46;--c-muted:#71717a;--c-line:#e4e4e7;--c-soft:#f4f4f5;--c-blue:#3b5bdb;--c-blue-soft:#eef2fb;
  background:#fff;color:var(--c-ink);font:400 16px/1.6 var(--sans);padding:88px 24px 120px}
.icd .doc{max-width:860px;margin:0 auto}
.icd h1{font:700 clamp(30px,4vw,40px)/1.15 var(--sans);letter-spacing:-.02em;margin:0 0 14px;color:var(--c-ink)}
.icd .sub{color:var(--c-muted);font-size:17px;margin:0 0 28px;max-width:62ch}
.icd .idea{background:var(--c-blue-soft);border-left:4px solid var(--c-blue);padding:18px 20px;margin:0 0 56px;color:var(--c-ink-2)}
.icd .idea b{color:var(--c-ink)}
.icd h2{font:700 24px/1.25 var(--sans);letter-spacing:-.01em;margin:64px 0 18px;padding-bottom:12px;border-bottom:2px solid var(--c-ink);color:var(--c-ink)}
.icd h3{font:700 13px/1.3 var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--c-blue);margin:40px 0 14px}
.icd p{margin:0 0 16px;color:var(--c-ink-2)}
.icd .figs{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:24px 0 8px}
.icd figure{margin:0}
.icd figure .pics{display:grid;border-radius:8px;overflow:hidden}
.icd figure .pics svg{display:block;width:100%;height:auto}
.icd figcaption{font-size:13px;color:var(--c-muted);margin-top:10px;line-height:1.5}
.icd .tbl{width:100%;border-collapse:collapse;font-size:15px}
.icd .tbl th{text-align:left;font:600 12px/1.3 var(--sans);letter-spacing:.05em;text-transform:uppercase;color:var(--c-muted);padding:10px 12px 10px 0;border-bottom:1px solid var(--c-line)}
.icd .tbl td{vertical-align:top;padding:14px 16px 14px 0;border-bottom:1px solid var(--c-line);color:var(--c-ink-2)}
.icd .tbl td:first-child{font-weight:600;color:var(--c-ink);width:24%}
.icd ul{margin:0;padding-left:20px;color:var(--c-ink-2);list-style:disc}
.icd .step ul{list-style:circle;margin:0 0 12px}
.icd li{margin:0 0 10px;display:list-item;padding:0}
.icd li::before{content:none!important;display:none!important}
.icd li b{color:var(--c-ink)}
.icd code{font:400 .88em/1 var(--mono);background:var(--c-soft);padding:2px 6px;border-radius:4px;color:var(--c-ink)}
.icd .steps{display:grid;gap:10px;counter-reset:s}
.icd .step{background:#f8f8f8;border-radius:8px;padding:18px 20px 18px 62px;position:relative}
.icd .step .n{position:absolute;left:18px;top:18px;width:28px;height:28px;border-radius:50%;background:var(--c-blue);color:#fff;font:700 14px/28px var(--sans);text-align:center}
.icd .step h4{display:flex;align-items:center;gap:10px;font:700 17px/1.4 var(--sans);margin:0 0 6px;color:var(--c-ink)}
.icd .step p,.icd .step li{font-size:15px}
.icd .step p:last-child{margin:0}
.icd .tag{font:700 10px/1 var(--sans);letter-spacing:.08em;padding:4px 8px;border-radius:999px}
.icd .tag.tools{background:#e6f4ea;color:#1e7a3a}
.icd .tag.new{background:#e8edfb;color:var(--c-blue)}
.icd .tag.agent{background:#fdefe3;color:#b45309}
.icd pre{background:var(--c-soft);border-radius:8px;padding:18px 20px;font:400 13.5px/1.75 var(--mono);color:var(--c-ink);overflow-x:auto;margin:0}
.icd .warn{background:#fdf2f2;border-left:4px solid #c92a2a;padding:16px 20px;margin:32px 0;color:var(--c-ink-2)}
.icd .warn b{color:var(--c-ink)}
.icd .foot{margin-top:40px;padding-top:16px;border-top:1px solid var(--c-line);font-size:13px;color:var(--c-muted)}
.icd .foot i{color:var(--c-ink-2)}
.icd .reveal{animation:icd-in .7s cubic-bezier(.2,.7,.2,1) both}
@keyframes icd-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media (max-width:720px){
  .icd{padding:56px 18px 80px}
  .icd .figs{grid-template-columns:1fr}
  .icd .tbl thead{display:none}
  .icd .tbl,.icd .tbl tbody,.icd .tbl tr,.icd .tbl td{display:block;width:100%!important}
  .icd .tbl tr{padding:12px 0;border-bottom:1px solid var(--c-line)}
  .icd .tbl td{border:0;padding:4px 0}
  .icd .step{padding-left:56px}
}
@media (prefers-reduced-motion:reduce){.icd .reveal{animation:none}}
`;

/* Stand-ins for the document's pictures: a blue keycap with a glass cap and a smiley, and a chrome flower. */
function Keycap({ bg, glass = 0.55 }: { bg: string; glass?: number }) {
  return (
    <svg viewBox="0 0 200 170" aria-hidden="true">
      <rect width="200" height="170" fill={bg} />
      <rect x="52" y="70" width="96" height="62" rx="18" fill="#1d6fe0" />
      <rect x="52" y="60" width="96" height="60" rx="18" fill="#3f8cf2" />
      <rect x="62" y="34" width="76" height="62" rx="16" fill={`rgba(235,242,255,${glass})`} stroke="rgba(255,255,255,.8)" />
      <rect x="74" y="44" width="52" height="40" rx="10" fill="#fff" opacity=".9" />
      <circle cx="91" cy="60" r="2.6" fill="#1b2a4a" />
      <circle cx="109" cy="60" r="2.6" fill="#1b2a4a" />
      <path d="M92 69q8 6 16 0" stroke="#1b2a4a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Bloom({ bg, soft }: { bg: string; soft?: boolean }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <svg viewBox="0 0 200 170" aria-hidden="true">
      <defs>
        <radialGradient id={`ch${soft ? "s" : "h"}`} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#fafafa" />
          <stop offset=".55" stopColor={soft ? "#c9c9cc" : "#a7a7ab"} />
          <stop offset="1" stopColor={soft ? "#8e8e92" : "#4b4b50"} />
        </radialGradient>
      </defs>
      <rect width="200" height="170" fill={bg} />
      <g transform="translate(100 85)">
        {petals.map((a) => (
          <ellipse key={a} cx="0" cy="-34" rx="26" ry="34" transform={`rotate(${a})`} fill={`url(#ch${soft ? "s" : "h"})`} stroke={soft ? "#9a9a9e" : "#2f2f33"} strokeWidth={soft ? 1 : 2.4} />
        ))}
        <circle r="17" fill={`url(#ch${soft ? "s" : "h"})`} stroke={soft ? "#9a9a9e" : "#2f2f33"} strokeWidth={soft ? 1 : 2.4} />
        <circle r="8" fill={bg === "#000" ? "#000" : "#2a2a2e"} />
      </g>
    </svg>
  );
}

const MISSED = [
  ["Let a script tune the numbers", "It tuned numbers on a weak construction (boxes for a soft keycap). Numbers can't fix a wrong shape.", "Builds the real construction first, and changes the construction when 5 rounds bring no gain."],
  ["Scored with pixel measures", "Pixel scores prefer blur, so they frosted the glass and softened rims. The eye disagreed several times.", "Judges by eye on close-ups and edge overlays; scores only advise."],
  ["Skipped the study step", "No written timeline, proportions or light notes before building.", 'Studies the reference and writes "What it is" before any code.'],
  ["Short runs (25–45 min, few structural rounds)", "Stopped before the shape was right.", "15–35 rounds, uses the full time budget, keeps the best and reverts anything worse."],
  ["Started materials from scratch", "Glass and chrome were reinvented each time.", "Starts from a published component whose material already works (glass cube, chrome)."],
];

const LIBRARY = [
  ["Film every component", "4 s at 1200×800 (the eval tool already does this), plus a scripted pointer pass: hover, move, press, leave.", "Shows idle motion and how it answers the pointer."],
  ["Measure the films", "The builder's existing motion measurement: pattern, loop period, bursts and rests, easing curves, moving area; tilt, settle time, press depth and overshoot from the pointer pass.", "Real numbers, not descriptions."],
  ["Read the code", "Spring stiffness and damping, easing functions, loop periods, pointer strength.", "Ties each number to the code that makes it."],
  ["Write a motion card", "One Claude call per component, seeing the film, the numbers and the code.", "A short, searchable record of good motion."],
  ["Index the cards", "Look fingerprint (Apple Vision) plus subject, material and motion tags.", "Finds similar components for any new image."],
];

const ORDER = [
  ["1", "Motion library: film, pointer pass, measure, motion cards for every published component. First a test batch of ~20 for review.", "2–3 days", "~3–4 h of filming once; ~800 short Claude calls"],
  ["2", "Catalog look search (Vision fingerprints of every component's still frame)", "1 day", "~30 min"],
  ["3", "Still playbook and still.sh (overlays, part overlap, marks, OKLCH) inside the hand-build agent", "2 days", "—"],
  ["4", "Motion description from cards, and the check against its numbers", "1–2 days", "—"],
  ["5", 'A "Describe motion" step in Maker and Telegram that you can edit', "1 day", "—"],
];

const MOTION_CARD = `subject: glossy 3D object, single, centred      material: glass over plastic
idle:    bob 6.0 s period, ±2.5% of height; sway ±4°, ease in-out sine
hover:   tilts toward pointer up to 12°, spring 120/16, settles in 0.45 s
press:   sinks 6% in 80 ms; springs back, one 8% overshoot, settles in 0.5 s
leave:   returns to rest in 0.6 s, no overshoot
light:   key light follows pointer, eased, never bounces
code:    lean = spring(120,16) · travel = spring(520,22) · bob = sin(t·2π/6)`;

type Tag = "tools" | "new" | "agent";
const tagLabel: Record<Tag, string> = { tools: "TOOLS", new: "NEW", agent: "AGENT" };

function Step({ n, title, tag, children }: { n: number; title: string; tag?: Tag; children: React.ReactNode }) {
  return (
    <div className="step reveal" style={{ animationDelay: `${n * 0.04}s` }}>
      <span className="n">{n}</span>
      <h4>
        {title}
        {tag && <span className={`tag ${tag}`}>{tagLabel[tag]}</span>}
      </h4>
      {children}
    </div>
  );
}

export default function Design() {
  return (
    <article className="icd">
      <style>{css}</style>
      <div className="doc">
        <header className="reveal">
          <h1>Image to Component: The Exact-Match Process</h1>
          <p className="sub">
            How the builder should turn a still image into a component that matches it exactly, with animation learned from our 800+
            published components. 25 November 2026.
          </p>
          <div className="idea">
            <b>The idea:</b> build the look the way our approved hand builds were made: study, build the real construction, measure every
            round, keep the best. Take the animation from data: 800+ published components already show what good motion looks like, so we
            measure them once and describe new motion with real numbers.
          </div>
        </header>

        <section>
          <h2>1. Where we are</h2>
          <p>
            Video references already work well: the hand-build agent studies the clip, films its render under it and goes round after round.
            Still images don't match yet. The last two image builds were judged wrong on shape, material and colour.
          </p>
          <div className="figs">
            <figure>
              <div className="pics" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
                <Keycap bg="#a9cdf2" glass={0.45} />
                <Keycap bg="#000" glass={0.8} />
                <Keycap bg="#000" glass={0.65} />
              </div>
              <figcaption>Glass Keycap: the image (left), two builds (middle, right). Shape and glass still off.</figcaption>
            </figure>
            <figure>
              <div className="pics" style={{ gridTemplateColumns: "1fr 1fr" }}>
                <Bloom bg="#f1f1ec" />
                <Bloom bg="#000" soft />
              </div>
              <figcaption>Chrome Bloom: the image (left), the build (right). Rims and faces softer than the image.</figcaption>
            </figure>
          </div>

          <h3>Why the still builds missed</h3>
          <table className="tbl">
            <thead>
              <tr>
                <th>What we did</th>
                <th>What went wrong</th>
                <th>What the hand build does instead</th>
              </tr>
            </thead>
            <tbody>
              {MISSED.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={i}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <h3>What the research settled</h3>
          <ul>
            <li>
              <b>Glass:</b> three.js glass shows nothing on a transparent canvas. Use an opaque renderer, Neutral colour correction, and keep
              anything behind the glass (smiley, block) in the opaque pass.
            </li>
            <li>
              <b>Judging:</b> vision models miss most small differences (they find 9–41% of them), so shape and colour must be measured: edge
              overlays, overlap per part, OKLCH per part.
            </li>
            <li>
              <b>Loop design:</b> several versions per round with "keep the best" beats one long chain of edits; the agent chooses the
              construction and a script tunes numbers inside it.
            </li>
            <li>
              <b>Kling and image-to-video:</b> it cannot fix the look (it invents hidden sides, glass and chrome drift, small text blurs). At
              most it can suggest motion, which our catalog can do better and for free.
            </li>
          </ul>
        </section>

        <section>
          <h2>2. The process</h2>
          <div className="steps">
            <Step n={1} title="Measure the image" tag="tools">
              <p>No guessing. Produce a reference sheet:</p>
              <ul>
                <li>a mask for each part (split by colour, or by SAM 3 when colour isn't enough);</li>
                <li>marked points: corners and tips, about two minutes per image (on the keycap, these fixed the pose);</li>
                <li>colour of each part in OKLCH, read on lit faces, highlights excluded;</li>
                <li>highlight positions, which give the studio light layout;</li>
                <li>the edge map of the image.</li>
              </ul>
            </Step>
            <Step n={2} title="Find the closest published components" tag="new">
              <p>
                Search the catalog by look (Apple Vision image similarity between the image and each component's still frame) and by subject
                and material words. The agent gets the source code of the top 3–5, so glass, chrome and lit 3D start from code that already
                works.
              </p>
            </Step>
            <Step n={3} title="Hand-build the rest frame" tag="agent">
              <p>The hand-build (replica) agent at max effort, with a still-image playbook:</p>
              <ul>
                <li>study, then build the real construction;</li>
                <li>
                  <code>still.sh</code> each round: the render next to the image, edge overlays, overlap per part, distance to the marks, OKLCH
                  per part;
                </li>
                <li>
                  <code>fit.sh</code> tunes numbers only inside the construction the agent chose, and only accepts changes that pass the shape
                  and colour checks;
                </li>
                <li>keep the best, revert anything worse, change the construction after 5 flat rounds;</li>
                <li>the eye decides; scores advise.</li>
              </ul>
              <p>It doesn't move on until the still frame passes the checks and the side-by-side.</p>
            </Step>
            <Step n={4} title="Describe the motion from our catalog" tag="new">
              <p>
                Find the 5–8 most similar published components and read their motion cards (section 3). Write the animation description from
                them with real numbers. You can edit it, or just say "build".
              </p>
            </Step>
            <Step n={5} title="Build the motion on top" tag="agent">
              <p>
                The motion is added on top of the finished rest frame: <code>pose = rest + idle + pointer + press</code>, each zero at rest, so
                the first frame is exactly the image. Shapes may spring; light and colour never bounce.
              </p>
            </Step>
            <Step n={6} title="Check the motion by numbers" tag="tools">
              <p>
                Film the build with a scripted pointer (hover, move, press, leave), measure it, and compare with the description's numbers:
                loop period, tilt angle, settle time, press depth, overshoot.
              </p>
            </Step>
            <Step n={7} title="Ship and learn">
              <p>
                House-rule checks, the video to Telegram, filed in the rail. A green mark turns the build into a new motion card and a new
                example; a red mark with your note becomes a playbook rule.
              </p>
            </Step>
          </div>
        </section>

        <section>
          <h2>3. The motion library from our 800+ components</h2>
          <p>
            Each published component already shows a motion someone approved. Measured once, they become a library the builder can describe
            new motion from, with numbers instead of guesses.
          </p>
          <h3>Built once</h3>
          <table className="tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>How</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              {LIBRARY.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={i}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Example motion card</h3>
          <pre>{MOTION_CARD}</pre>

          <h3>Used at build time</h3>
          <ul>
            <li>Find the 5–8 closest cards by look and subject.</li>
            <li>Combine them into one description with numbers, matched to the new object's size and material.</li>
            <li>Show it for editing (Maker, Telegram), then build it and check the build against it.</li>
          </ul>
        </section>

        <section>
          <h2>4. Build order</h2>
          <table className="tbl">
            <thead>
              <tr>
                <th>#</th>
                <th>What</th>
                <th>Effort</th>
                <th>Machine time</th>
              </tr>
            </thead>
            <tbody>
              {ORDER.map((r) => (
                <tr key={r[0]}>
                  <td style={{ width: "6%" }}>{r[0]}</td>
                  <td style={{ fontWeight: 400, color: "var(--c-ink-2)" }}>{r[1]}</td>
                  <td style={{ fontWeight: 400, color: "var(--c-ink-2)", width: "14%" }}>{r[2]}</td>
                  <td style={{ fontWeight: 400, color: "var(--c-ink-2)", width: "28%" }}>{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>How we'll know it works</h3>
          <ul>
            <li>
              <b>Testing rule:</b> each stage is judged on the disc and card-assembly clips. Take a still frame from each, build it, and compare
              with the real clip: the look by eye and by the shape and colour checks, the motion by its measured numbers.
            </li>
            <li>
              <b>Success:</b> your green marks on still builds, rest frames that pass the part and colour checks, and motion within the
              description's numbers.
            </li>
          </ul>

          <div className="warn">
            <b>Before starting:</b> the builder server needs a restart (Ctrl-C, then <code>pnpm dev</code> in its Terminal tab). Filming the
            catalog and the hand-build agent both run through it.
          </div>

          <p className="foot">
            Based on the builder's hand-build playbook and three research reports in <code>data/research/reports/</code>:{" "}
            <i>Image to component flow</i>, <i>Still image build fidelity</i>, and <i>Kling image to video for builder</i>.
          </p>
        </section>
      </div>
    </article>
  );
}
