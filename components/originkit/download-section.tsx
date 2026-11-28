// Split from the build's static page: this block's HTML as it was. Edit the markup in `html`; site-wide CSS is in app/site.css.
import RibbonGlow from "@/components/originkit/ui/ribbon-glow";

const props = {"className":"close","id":"download"};

const html = `
  <svg class="leaves" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <g fill="#8a6440">
      <g class="b" filter="url(#soft)"><use href="#branch" transform="translate(-60 300) scale(1.4)"/></g>
      <g class="b b2" filter="url(#soft)" opacity=".8"><use href="#branch" transform="translate(1680 260) scale(-1.3 1.3)"/></g>
    </g>
  </svg>
  <div class="inner wrap">
    <h2>Have a page by this evening.</h2>
    <p class="sub">Open the app, write one sentence, and stay for the length of a coffee.</p>
    <a class="btn" href="#download">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
      Download for macOS
    </a>
    <p class="btn-note">For Mac with Apple silicon</p>
  </div>
  <footer>
    <div class="wrap wide">
      <span>© 2026 OriginKit</span>
      <nav aria-label="Footer"><a href="#how">How it works</a><a href="#edit">Editing</a><a href="#faq">FAQ</a><a href="mailto:hello@originkit.example">Contact</a><a href="/credits.html">Photo credits</a></nav>
    </div>
  </footer>
`;

export default function DownloadSectionSection() {
  return (
    <section {...props}>
      {/* Ribbons of the flame's orange light, low on the dark; they swirl around
          the pointer. Faded into the page at the top and behind the copy on the left. */}
      <div className="light" aria-hidden="true" style={{ background: "var(--bg)" }}>
        <RibbonGlow
          background="#111112"
          color1="#fd3801"
          color2="#ff7a1a"
          speed={30}
          size={120}
          angle={-160}
          hover={70}
          reach={320}
          style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0, opacity: 0.4 }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg,#111112 0%,rgba(17,17,18,0) 45%),radial-gradient(45% 55% at 50% 42%,rgba(17,17,18,.85) 0%,rgba(17,17,18,.4) 60%,rgba(17,17,18,0) 100%)",
          }}
        />
      </div>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />
    </section>
  );
}
