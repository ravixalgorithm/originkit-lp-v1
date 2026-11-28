// Split from the build's static page: this block's HTML as it was. Edit the markup in `html`; site-wide CSS is in app/site.css.
const html = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="soft2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
    <ellipse id="lf" cx="0" cy="0" rx="34" ry="12"/>
    <g id="branch">
      <path d="M0 0 C 120 60 240 140 420 300" stroke="#6b4a2b" stroke-width="5" fill="none"/>
      <use href="#lf" transform="translate(60 22) rotate(-20)"/><use href="#lf" transform="translate(80 58) rotate(70)"/>
      <use href="#lf" transform="translate(140 60) rotate(-10)"/><use href="#lf" transform="translate(150 104) rotate(80)"/>
      <use href="#lf" transform="translate(220 108) rotate(0)"/><use href="#lf" transform="translate(226 152) rotate(75)"/>
      <use href="#lf" transform="translate(300 168) rotate(15)"/><use href="#lf" transform="translate(300 214) rotate(70)"/>
      <use href="#lf" transform="translate(370 240) rotate(25)"/><use href="#lf" transform="translate(372 286) rotate(65)"/>
      <use href="#lf" transform="translate(430 310) rotate(45)"/>
    </g>
  </defs>
</svg>`;

export default function SvgSection() {
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />;
}
