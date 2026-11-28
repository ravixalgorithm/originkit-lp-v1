"use client";

import { useState } from "react";

// FAQ: an accordion of rounded cards in the page's narrow column, one open at a time.
// Styles are in app/site.css (the "faq" block).
const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "What do I need to use OriginKit?",
    a: "A Mac with Apple silicon and an OriginKit account. Claude does the building through your own Claude Code or ChatGPT plan, so you sign in once in the app and there's no separate AI bill from us.",
  },
  {
    q: "Do I need to know how to code?",
    a: "No. You describe your company in a sentence or two and watch the page get built. To change something, click it in the preview and say what you want, or just type over the text.",
  },
  {
    q: "Can I start from scratch, or do I have to use templates?",
    a: "Either. Claude can design every section from your brief, or pull sections and components from the OriginKit library. You can also paste a site you like or link a Figma frame, and it'll take the ideas without copying the brand.",
  },
  {
    q: "Do I own the code?",
    a: "Yes. Your site is a normal Next.js project with React and Tailwind. You can export it to a folder or push it to your own GitHub repository at any time, and nothing in it depends on OriginKit.",
  },
  {
    q: "How do I put my site live?",
    a: "Press Publish, pick a name, and your site is on a live link in under a minute. Publish again whenever you change something; only the files that changed are uploaded.",
  },
  {
    q: "What if Claude makes a change I don't like?",
    a: "Every change is saved as a version. You can see exactly what changed, undo the last change, or go back to any earlier version with one click.",
  },
  {
    q: "Can my site collect sign-ups or messages?",
    a: "Yes. Ask for a waitlist, contact or booking form and it's connected for real. Entries show up in the app, where you can search, sort and export them, or send them to another tool with a webhook.",
  },
  {
    q: "Can I see who visits my site?",
    a: "Yes. Analytics are built in: visitors, pages, referrers, countries and devices. It uses no cookies and keeps no IP addresses, so you don't need a cookie banner.",
  },
  {
    q: "Can I work on a project from another Mac?",
    a: "Yes. Projects are saved to your OriginKit account, with their full history, so you can open them on any Mac you sign in on.",
  },
  {
    q: "Is OriginKit in beta?",
    a: "It's in early access. It updates itself in place, and new features land every week. If something breaks, tell us and we'll fix it fast.",
  },
  {
    q: "Have another question?",
    a: (
      <>
        Write to us at <a href="mailto:hello@originkit.example">hello@originkit.example</a> and a real person will answer.
      </>
    ),
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="sec" id="faq">
      <div className="wrap faq-wrap">
        <div className="head">
          <p className="eyebrow">FAQ</p>
          <h2>Your questions, explained</h2>
        </div>
        <div className="faq">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`faq-item${isOpen ? " on" : ""}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{f.q}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                </h3>
                <div className="faq-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
