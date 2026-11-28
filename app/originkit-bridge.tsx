"use client";

// OriginKit Builder's link to this page while it runs in the builder's preview (`next dev` only; layout.tsx leaves it
// out of production builds). The builder asks for a lasting outline on the section it has selected, turns on a pick
// mode (its Select and Edit tools) in which any element inside a section is picked, Shift-click adding or taking off
// more, and in Edit a picked text typed over in place, asks about areas of the page, and moves between the site's
// pages. The builder manages this file.
//
// Builder → page: { source: "originkit-builder", type: "highlight", instanceId|null }
//                 | { …, type: "navigate", path } (a page's path: "/", "/about")
//                 | { …, type: "edit-mode", on, blocked, kind? } (blocked: { [instanceId]: why it can't be edited now };
//                   kind "select" picks only, "edit" (the default) also types text over on a double-click or Enter)
//                 | { …, type: "text-revert" } (puts back the text of the last edit the builder couldn't keep)
//                 | { …, type: "edit-picked" } (the Select bar's Edit text: the picked element's text becomes typeable)
//                 | { …, type: "deselect" } (lets go of the picked elements)
//                 | { …, type: "unpick", index } (lets go of one pick, by its place in the order picked, from 0)
//                 | { …, type: "pick-parent" } (the inspector's Select parent: the picked element's parent, inside its section)
//                 | { …, type: "style-preview", property, value } (the inspector's live preview of a change on the picked
//                   element: an inline style, value null to take one off; all of them go once its classes change, when the
//                   edit lands by HMR, or on "style-preview-clear")
//                 | { …, type: "style-preview-clear" }
//                 | { …, type: "area-query", id, rect } (an area dragged over the page, in its viewport px: which sections
//                   it overlaps, and how far the page is scrolled)
//                 | { …, type: "scroll-by", dx, dy } (the wheel over the builder's area layer, which covers this page)
//                 | { …, type: "area-mode", on } (Ask about an area on: the capture's library and fonts load ahead)
//                 | { …, type: "capture-area", id, rect, scale } (a PNG of the area drawn from the DOM, when the builder
//                   can't capture its window: app/originkit-capture.ts, a stub without modern-screenshot)
//                 | { …, type: "working", sections } (sections: { [instanceId]: what it says }: the sections a theme
//                   match is restyling, veiled so a half-restyled one isn't taken for the result)
//                 | { …, type: "scroll-to", y } (after the builder reloaded the frame: where the page was)
//                 | { …, type: "arrived", instanceIds, follow } (sections just put on the page: each is uncovered with a
//                   short reveal once it renders; follow: Claude is building, so the page scrolls to it unless the visitor
//                   scrolled in the last 4s)
//                 | { …, type: "scroll-to-section", instanceId } (the builder's page plan: bring that section into view)
//                 | { …, type: "motion-replay", instanceId, remount } (the Motion panel's Replay: the section's entrance
//                   again; remount when its motion is React's (motion's props), done by app/originkit-section.tsx)
//                 | { …, type: "slow-motion", on } (the Motion panel's 0.25×: the page's animations at a quarter speed)
//                 | { …, type: "motion-pause", paused, hold? } (no one is watching the preview: the page's frames, endless
//                   animations and videos hold until it's false; public/originkit-motion.js, the page's motion gate,
//                   which layout.tsx loads before the page's own code; hold, a Canvas frame's: its first seconds run a
//                   frame a second at most before it freezes)
//                 | { …, type: "clear-selection" } (the builder used the selected text: the page's selection goes)
//                 | { …, type: "replace-copy", text } (a rewrite picked for the selected words: written over them at once,
//                   only the text nodes' data changed, so React keeps its nodes; the code's edit follows by HMR)
//                 | { …, type: "copy-revert" } (the code couldn't take it: the words put back)
//                 | { …, type: "copy-settle" } (the code took it: the nodes the section's re-render leaves alone
//                   are put back, see watchCopy)
// Page → builder: { source: "originkit-site", type: "ready", path, design } (path: the page's path, on every load;
//                   design: the Canvas design the page draws (/originkit-canvas/<id>), null on any other page, Next's 404
//                   for a design the route doesn't know yet included)
//                 | { …, type: "navigated", path } (a client navigation to another path: a link, or "navigate")
//                 | { …, type: "board-zoom", x, y, deltaY, deltaMode, pinch } (a Canvas frame's page, its address's
//                   flag, only: a pinch or ⌘-scroll over it, which zooms the board around that point, in the page's
//                   viewport px, never this page; a plain scroll still scrolls the page)
//                 | { …, type: "scrolled", y } (where the page is scrolled, after it settles; kept for a reload)
//                 | { …, type: "in-view", instanceId } (the section under the line a third of the way down the
//                   viewport, or the nearest one; null with none; sent on load and whenever it changes as the page
//                   scrolls, resizes or its sections change: the builder's Outline marks it)
//                 | { …, type: "element-selected", instanceId, slug, tag, classes, text, src?, editable, rect, style }
//                   (edit mode's pick, again whenever its box, classes or text change; rect in the page's viewport px,
//                   style the computed { fontSize, fontWeight, textAlign }; computed the inspector's computed values by
//                   CSS property; parentable whether Select parent has a parent to go to; src the image's own, not
//                   next/image's URL; motion its computed transition-* and animation-* values; others the other picks
//                   of a Shift-click, in the order picked, each { instanceId, slug, tag, classes, text, src?, rect })
//                 | { …, type: "element-deselected" }
//                 | { …, type: "text-edit", instanceId, slug, tag, before, after, index, count } (a typed-over text, committed with
//                   Enter or by leaving it, whitespace-normalised; Escape puts the old text back and sends nothing)
//                 | { …, type: "edit-cancelled" } (Escape in edit mode, nothing being typed)
//                 | { …, type: "shift-down" } / { …, type: "shift-up" } (Shift pressed / let go in pick mode: the
//                   builder's Select bar lets a Shift-click through to the page while Shift is held)
//                 | { …, type: "area-info", id, instanceIds, scrollX, scrollY } (the answer to "area-query": the distinct
//                   data-section-ids whose boxes the area overlaps, top first)
//                 | { …, type: "area-shot", id, data } (the answer to "capture-area": a PNG data URL, or null)
//                 | { …, type: "shortcut", name } (pressed in the page, not in a field, Figma's keys: "ask-area" for C, an
//                   area; "palette" for ⌘K, its command menu; "toggle-sidebar" for ⌘B, its Files sidebar; "select" for V, its
//                   Select tool; "edit" for T, its Edit tool; "full-preview" for
//                   ⌘\, its full preview; "undo" for ⌘Z, which puts the copy popup's last change back, else the project's Undo; "redo" for ⌘⇧Z, the project's Redo; "escape" for
//                   Escape outside the Select tool, which leaves the full preview)
//                 | { …, type: "area-drawn", rect } (a drag over the page while the Select tool is on: an area, in the
//                   page's viewport px; the builder captures it and opens its prompt bar)
//                 | { …, type: "text-selected", instanceId, slug, tag, text, before, prefix, suffix, index, count, rect }
//                   (text selected in a section outside the Select tool, once the pointer or key lets go, and again as the
//                   page scrolls: text the selection, whitespace-normalised; before the text it sits in (its one text node,
//                   else the element holding it all), prefix and suffix that text's raw parts around the selection, index
//                   of count which of the section's texts reading `before` it is; rect in the page's viewport px)
//                 | { …, type: "text-deselected" } (that selection is gone)
//                 (and { …, type: "issues", count, broken, message? } from instrumentation-client.ts, which runs even when
//                 the page fails to load and this never mounts, and hides Next's dev overlay in the frame)
// A reload (the builder reloads once Claude's work has ended) keeps the scroll position: the page says where it is
// scrolled, and the builder sends that back once the reloaded page is ready.
// Escape inside the page lets go of the picked elements, then ends the pick mode here.
//
// ponytail: the builder's Select and Annotate modes are gone; app/originkit-annotate.tsx (Agentation) is still generated
// and Agentation still installed, but nothing here mounts it. Delete both server-side once Annotate is surely not back.

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import { captureArea, prepareCapture } from "./originkit-capture";

const SECTION = "[data-section-id]";

// The page's motion gate (public/originkit-motion.js, loaded by layout.tsx before anything else): the builder's
// motion-pause goes to it, and the bridge's own drawing and timers use the browser's frames and timers, which never wait
// on it (paused, the gate freezes the page's frames and timers). A layout from before the gate has none: frames and
// timers are the browser's and the pause does nothing.
type MotionGate = {
  readonly setPaused: (paused: boolean, hold?: boolean) => void;
  /** The page's address asked for it to start paused (a Canvas frame's): what it goes back to when the bridge goes. */
  readonly startPaused?: boolean;
  readonly native: {
    readonly request: (callback: FrameRequestCallback) => number;
    readonly cancel: (id: number) => void;
    readonly setTimeout?: (callback: () => void, ms?: number) => number;
    readonly clearTimeout?: (id: number) => void;
  };
};
const motionGate = () => (window as { originkitMotion?: MotionGate }).originkitMotion;
const nativeFrames = () =>
  motionGate()?.native ?? { request: (callback: FrameRequestCallback) => requestAnimationFrame(callback), cancel: (id: number) => cancelAnimationFrame(id) };
const later = (callback: () => void, ms?: number) => (motionGate()?.native.setTimeout ?? window.setTimeout)(callback, ms);
const cancelLater = (id: number) => (motionGate()?.native.clearTimeout ?? window.clearTimeout)(id);
// A page path as site.json has them; anything else from the builder is ignored.
const PAGE_PATH = /^\/([a-z0-9]+(-[a-z0-9]+)*)?$/;
// Drawn over the founder's own colours, so it brings its own: an indigo line with a white-on-indigo tag.
const LINE = "#6366f1";
const BLOCKED_LINE = "#71717a";

type Box = { readonly frame: HTMLDivElement; readonly tag: HTMLDivElement };

const makeBox = (): Box => {
  const frame = document.createElement("div");
  frame.setAttribute("data-originkit-overlay", "");
  Object.assign(frame.style, {
    position: "fixed",
    zIndex: "2147483646",
    pointerEvents: "none",
    boxSizing: "border-box",
    border: `2px solid ${LINE}`,
    display: "none",
  });
  const tag = document.createElement("div");
  Object.assign(tag.style, {
    position: "absolute",
    left: "-2px",
    top: "-2px",
    padding: "2px 6px",
    background: LINE,
    color: "#ffffff",
    font: "500 11px/14px ui-sans-serif, system-ui, sans-serif",
    letterSpacing: "0",
    borderRadius: "0 0 4px 0",
    whiteSpace: "nowrap",
  });
  frame.append(tag);
  document.body.append(frame);
  return { frame, tag };
};

const place = (box: Box, element: Element | null, label: string, line: string = LINE) => {
  if (element === null || !element.isConnected) {
    box.frame.style.display = "none";
    return;
  }
  const rect = element.getBoundingClientRect();
  Object.assign(box.frame.style, {
    display: "block",
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    borderColor: line,
  });
  box.tag.textContent = label;
  box.tag.style.display = label === "" ? "none" : "block";
  box.tag.style.background = line;
};

type Veil = { readonly frame: HTMLDivElement; readonly pill: HTMLDivElement };

const VEIL_STYLE_ID = "originkit-veil-style";
// A press that moves this far is a drag (an area in the Select tool), not a click.
const DRAG_PX = 6;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A neutral wash over a section with a light band sweeping across it (still under reduced motion) and a pill saying
 * what's happening to it; it follows the section like the outlines. Neutral greys and white, so it reads on any theme.
 */
const makeVeil = (): Veil => {
  if (document.getElementById(VEIL_STYLE_ID) === null) {
    const style = document.createElement("style");
    style.id = VEIL_STYLE_ID;
    style.textContent =
      "@keyframes originkit-veil-dot{0%,100%{opacity:.35}50%{opacity:1}}" +
      "@keyframes originkit-veil-sweep{0%{background-position:130% 0}100%{background-position:-30% 0}}" +
      "@media (prefers-reduced-motion:reduce){[data-originkit-veil-dot],[data-originkit-veil-sweep]{animation:none!important}}";
    document.head.append(style);
  }
  const frame = document.createElement("div");
  frame.setAttribute("data-originkit-overlay", "");
  frame.setAttribute("data-originkit-veil", "");
  Object.assign(frame.style, {
    position: "fixed",
    zIndex: "2147483645",
    pointerEvents: "none",
    overflow: "hidden",
    background: "rgba(128, 128, 128, 0.16)",
    backdropFilter: "blur(2px) saturate(0.6)",
    display: "none",
  });
  const sweep = document.createElement("div");
  sweep.setAttribute("data-originkit-veil-sweep", "");
  Object.assign(sweep.style, {
    position: "absolute",
    inset: "0",
    background: "linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.3) 50%, transparent 65%)",
    backgroundSize: "250% 100%",
    animation: "originkit-veil-sweep 1.6s cubic-bezier(0.22, 1, 0.36, 1) infinite",
  });
  const pill = document.createElement("div");
  Object.assign(pill.style, {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    // Big for a page: the builder draws the frame scaled down (58% for a laptop page in a small window).
    padding: "10px 20px",
    background: "rgba(24, 24, 27, 0.88)",
    color: "#fafafa",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    font: "500 20px/24px ui-sans-serif, system-ui, sans-serif",
    letterSpacing: "0",
    borderRadius: "999px",
    whiteSpace: "nowrap",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.28)",
  });
  const dot = document.createElement("span");
  dot.setAttribute("data-originkit-veil-dot", "");
  Object.assign(dot.style, {
    width: "10px",
    height: "10px",
    borderRadius: "999px",
    background: "#fafafa",
    animation: "originkit-veil-dot 1.2s ease-in-out infinite",
  });
  const text = document.createElement("span");
  pill.append(dot, text);
  frame.append(sweep, pill);
  document.body.append(frame);
  return { frame, pill };
};

const placeVeil = (veil: Veil, element: Element | null, label: string) => {
  if (element === null || !element.isConnected) {
    veil.frame.style.display = "none";
    return;
  }
  // Coming into sight (after its section's reveal, or once the section renders), it fades in.
  if (veil.frame.style.display === "none" && !reducedMotion()) veil.frame.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
  const rect = element.getBoundingClientRect();
  Object.assign(veil.frame.style, {
    display: "block",
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
  });
  // The pill stays in sight while the section scrolls past, within the section.
  const top = Math.min(Math.max(24, 24 - rect.top), Math.max(24, rect.height - 68));
  veil.pill.style.top = `${top}px`;
  const text = veil.pill.lastChild;
  if (text !== null && text.textContent !== label) text.textContent = label;
};

// A section's reveal: how long the wipe takes, and how long it waits for a followed section's scroll to land.
const REVEAL_MS = 520;
const FOLLOW_SETTLE_MS = 360;
// How long a section the builder said arrived is waited for (HMR brings it a moment after site.json changes).
const ARRIVAL_WAIT_MS = 10_000;
// A visitor who scrolled this recently isn't scrolled to a new section.
const OWN_SCROLL_MS = 4000;

/** A section that just arrived, waiting to render, covered, or being uncovered. */
type Arrival = { follow: boolean; until: number; cover?: HTMLDivElement; startAt?: number; started?: boolean };

/** The page's own background, for a cover that reads as the section not drawn yet. */
const pageBackground = () => {
  for (const element of [document.body, document.documentElement]) {
    const colour = window.getComputedStyle(element).backgroundColor;
    if (colour !== "" && colour !== "transparent" && colour !== "rgba(0, 0, 0, 0)") return colour;
  }
  return "#ffffff";
};

/** A cover in the page's background over a section, with a soft grey edge along its top that the wipe carries down. */
const makeCover = (): HTMLDivElement => {
  const cover = document.createElement("div");
  cover.setAttribute("data-originkit-overlay", "");
  cover.setAttribute("data-originkit-reveal", "");
  Object.assign(cover.style, {
    position: "fixed",
    zIndex: "2147483644",
    pointerEvents: "none",
    overflow: "hidden",
    background: pageBackground(),
  });
  const edge = document.createElement("div");
  Object.assign(edge.style, {
    position: "absolute",
    left: "0",
    right: "0",
    top: "0",
    height: "56px",
    borderTop: "1px solid rgba(128, 128, 128, 0.45)",
    background: "linear-gradient(to bottom, rgba(128, 128, 128, 0.2), rgba(128, 128, 128, 0))",
  });
  cover.append(edge);
  document.body.append(cover);
  return cover;
};

/** Uncovers the section top to bottom: the cover's top inset runs to 100% and its edge rides down with it. */
const wipe = (cover: HTMLDivElement, done: () => void) => {
  const height = cover.getBoundingClientRect().height;
  const timing = { duration: REVEAL_MS, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" as const };
  cover.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(100% 0 0 0)" }], timing).finished.then(done, done);
  cover.firstElementChild?.animate([{ transform: "translateY(0)" }, { transform: `translateY(${height}px)` }], timing);
};

const post = (message: Record<string, unknown>) =>
  // The builder's own origin is file:// (opaque) in the app, so no target origin can name it; nothing here is secret.
  window.parent.postMessage({ source: "originkit-site", ...message }, "*");

const asRecord = (value: unknown): Record<string, unknown> =>
  typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};

// A section's name from its slug, as the builder says it: "hero-05" → "Hero 05", "faq-01" → "FAQ 01".
const nameOf = (slug: string) =>
  slug
    .split("-")
    .map((word) => (/^(faq|cta|ui|api|seo)$/.test(word) ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(" ");

const normalize = (text: string) => text.replace(/\s+/g, " ").trim();

/** Text whose words are all its own (no child elements), so it can be typed over as plain text. */
const isTextLeaf = (element: Element) => element.children.length === 0 && normalize(element.textContent ?? "") !== "";

type Pickable = HTMLElement | SVGElement;

/**
 * The element pick mode takes at a point, as Agentation does: the innermost one under the pointer inside a section,
 * never the section's own wrapper. A drawing's parts (path, g…) are its <svg> as a whole.
 */
const elementAt = (target: EventTarget | null): Pickable | null => {
  if (!(target instanceof Element)) return null;
  const element = target instanceof SVGElement ? (target.closest("svg") ?? target) : target;
  if (!(element instanceof HTMLElement || element instanceof SVGElement)) return null;
  if (element.matches(SECTION) || element.closest(SECTION) === null) return null;
  return element;
};

/** An image's src as the section's code has it: next/image serves `/_next/image?url=<src>&w=…`. */
const sourceSrc = (image: HTMLImageElement) => {
  const raw = image.getAttribute("src") ?? "";
  try {
    const url = new URL(raw, window.location.href);
    if (url.pathname === "/_next/image") return url.searchParams.get("url") ?? raw;
  } catch {
    // Not a URL the page can read; the attribute as it is.
  }
  return raw;
};

/**
 * Which of the section's texts reading the same as `element` it is, counted from the top (1-based), and how many there
 * are: Claude needs it to change the right one when the code can't say.
 */
const occurrenceOf = (element: Element, text: string) => {
  const same = [...(element.closest(SECTION)?.querySelectorAll("*") ?? [])].filter(
    (candidate) => isTextLeaf(candidate) && normalize(candidate.textContent ?? "") === text,
  );
  return { index: Math.max(1, same.indexOf(element) + 1), count: Math.max(1, same.length) };
};

/** Which of the section's text nodes reading the same as `node` it is, from the top (1-based), and how many there are. */
const textOccurrence = (node: Node, text: string) => {
  const walker = document.createTreeWalker(node.parentElement?.closest(SECTION) ?? document.body, NodeFilter.SHOW_TEXT);
  const same: Array<Node> = [];
  for (let each = walker.nextNode(); each !== null; each = walker.nextNode()) if (normalize(each.textContent ?? "") === text) same.push(each);
  return { index: Math.max(1, same.indexOf(node) + 1), count: Math.max(1, same.length) };
};

const edgesOf = (text: string) => ({ lead: /^\s*/.exec(text)?.[0] ?? "", trail: /\s*$/.exec(text)?.[0] ?? "" });

/** The text nodes `range` covers, each with the part of it the range holds, in the page's order. */
const coveredTexts = (range: Range) => {
  const root = range.commonAncestorContainer;
  const nodes: Array<Text> = [];
  if (root instanceof Text) nodes.push(root);
  else {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) if (node instanceof Text && range.intersectsNode(node)) nodes.push(node);
  }
  return nodes.map((node) => ({
    node,
    start: node === range.startContainer ? range.startOffset : 0,
    end: node === range.endContainer ? range.endOffset : node.data.length,
  }));
};

/** Those of them whose part shows something (not the whitespace between elements). */
const shownTexts = (range: Range) => coveredTexts(range).filter(({ node, start, end }) => node.data.slice(start, end).trim() !== "");

/**
 * The range cut down to the text it shows: a triple-click's end lands in the next block (and a drag's past a line's
 * end may), which would make the text it sits in the whole section's.
 */
const trimmedRange = (range: Range) => {
  const shown = shownTexts(range);
  const first = shown[0];
  const last = shown.at(-1);
  if (first === undefined || last === undefined) return null;
  const cut = document.createRange();
  cut.setStart(first.node, first.start);
  cut.setEnd(last.node, last.end);
  return cut;
};

const LETTER = /[\p{L}\p{N}\p{M}]/u;

/** Whether `data[at]` is part of a word: a letter, a digit, or an apostrophe between two letters ("don't"). */
const inWord = (data: string, at: number) =>
  LETTER.test(data.charAt(at)) || (/['’]/.test(data.charAt(at)) && LETTER.test(data.charAt(at - 1)) && LETTER.test(data.charAt(at + 1)));

/**
 * The range grown to whole words: an edge inside a word ("revi|ewer") moves to the word's own edge, so a rewrite never
 * leaves half of one behind ("reviewer" + "ewer"). Within the edge's text node; null when it already holds whole words.
 */
const wholeWords = (range: Range) => {
  const { startContainer: head, endContainer: tail } = range;
  let start = range.startOffset;
  let end = range.endOffset;
  if (head instanceof Text) while (start > 0 && inWord(head.data, start - 1) && inWord(head.data, start)) start -= 1;
  if (tail instanceof Text) while (end < tail.data.length && inWord(tail.data, end - 1) && inWord(tail.data, end)) end += 1;
  if (start === range.startOffset && end === range.endOffset) return null;
  const grown = range.cloneRange();
  grown.setStart(head, start);
  grown.setEnd(tail, end);
  return grown;
};

/**
 * Writes `text` over what `range` holds by changing its text nodes' data only (the first takes the text, the rest lose
 * their part), so the page's structure and React's own nodes stay; answers what it changed, to put back.
 */
const writeOver = (range: Range, text: string) => {
  const { lead, trail } = edgesOf(range.toString());
  return coveredTexts(range).map(({ node, start, end }, at) => {
    const before = node.data;
    const after = before.slice(0, start) + (at === 0 ? `${lead}${text}${trail}` : "") + before.slice(end);
    node.data = after;
    return { node, before, after };
  });
};

/**
 * A rewrite written over the page's words (`writeOver`), watched from then on. `revert`: the code couldn't take it, the
 * words go back. `settle`: the code has it; the section's re-render (Fast Refresh, usually done before the edit's answer
 * arrives) sets every text node whose value in the code changed and leaves alone one whose value didn't (a word's
 * trailing space where a component splits a prop's string into a span a word), which `writeOver` may have emptied: that
 * one is put back. React's write queues a mutation record even when the value is the same, so a node it wrote is never
 * taken for one it left. With no re-render ten seconds on (nothing changed in the code), the rest is put back.
 */
const watchCopy = (written: ReadonlyArray<{ readonly node: Text; readonly before: string; readonly after: string }>) => {
  const section = written[0]?.node.parentElement?.closest(SECTION) ?? null;
  const touched = new Set<Node>();
  let rendered = false;
  let saved = false;
  let timer = 0;
  const putBack = (all: boolean) => {
    observer.disconnect();
    cancelLater(timer);
    for (const { node, before, after } of written) if (node.isConnected && (all || !touched.has(node)) && node.data === after) node.data = before;
  };
  const observer = new MutationObserver((records) => {
    for (const record of records) touched.add(record.target);
    // A render that reached the written words (rewrote or removed one of them), or anything else in the section's tree.
    rendered ||= records.some((record) => record.type === "childList" || written.some(({ node }) => node === record.target));
    if (rendered && saved) putBack(false);
  });
  if (section !== null) observer.observe(section, { subtree: true, characterData: true, childList: true });
  return {
    revert: () => putBack(true),
    settle: () => {
      if (saved) return;
      saved = true;
      if (rendered) putBack(false);
      else timer = later(() => putBack(false), 10_000);
    },
  };
};

/**
 * The page's text selection as the builder takes it (`text-selected`) and the range it was read from (trimmed to its
 * text), or null: none, or not in one section's copy.
 */
const selectedCopy = () => {
  const selection = window.getSelection();
  if (selection === null || selection.isCollapsed || selection.rangeCount === 0) return null;
  const trimmed = trimmedRange(selection.getRangeAt(0));
  if (trimmed === null) return null;
  // Half a word selected is the whole word.
  const grown = wholeWords(trimmed);
  const range = grown ?? trimmed;
  const text = normalize(range.toString());
  const common = range.commonAncestorContainer;
  const element = common instanceof Element ? common : common.parentElement;
  if (text === "" || text.length > 2000 || element === null || element.closest(SECTION) === null) return null;
  if (element.closest("input, textarea, select, [contenteditable]") !== null) return null;
  // What it sits in: its one text node (so the code's own string is found), else the element holding all of it.
  const unit: Node = common.nodeType === Node.TEXT_NODE ? common : element;
  const before = normalize(unit.textContent ?? "");
  if (before.length > 4000) return null;
  const head = document.createRange();
  head.selectNodeContents(unit);
  head.setEnd(range.startContainer, range.startOffset);
  const tail = document.createRange();
  tail.selectNodeContents(unit);
  tail.setStart(range.endContainer, range.endOffset);
  const box = range.getBoundingClientRect();
  // Spaces at the selection's edges (a double-click's trailing one) stay around whatever replaces it.
  const { lead, trail } = edgesOf(range.toString());
  // Across text nodes (a headline's accent word in its own <span>), each is its own place in the code: its text, the
  // parts of it around the selection (the first holding the edges' spaces, where the new words go), and which of the
  // section's texts reading it it is.
  const shown = shownTexts(range);
  const pieces =
    shown.length < 2
      ? undefined
      : shown.map(({ node, start, end }, at) => {
          const own = normalize(node.data);
          return {
            before: own,
            head: node.data.slice(0, start) + (at === 0 ? lead : ""),
            tail: (at === 0 ? trail : "") + node.data.slice(end),
            ...textOccurrence(node, own),
          };
        });
  return {
    range,
    grown: grown !== null,
    message: {
      type: "text-selected",
      ...sectionOf(element),
      tag: element.tagName.toLowerCase(),
      text,
      before,
      prefix: head.toString() + lead,
      suffix: trail + tail.toString(),
      ...(unit === element ? occurrenceOf(element, before) : textOccurrence(unit, before)),
      ...(pieces === undefined ? {} : { pieces }),
      rect: { x: box.x, y: box.y, width: box.width, height: box.height },
    },
  };
};

const sectionOf = (element: Element) => {
  const section = element.closest(SECTION);
  return {
    instanceId: section?.getAttribute("data-section-id") ?? "",
    slug: section?.getAttribute("data-section-slug") ?? "",
  };
};

// The computed values the builder's inspector shows for the picked element.
const INSPECTED = [
  "padding-top",
  "padding-right",
  "padding-bottom",
  "padding-left",
  "margin-top",
  "margin-right",
  "margin-bottom",
  "margin-left",
  "row-gap",
  "width",
  "max-width",
  "height",
  "display",
  "flex-direction",
  "align-items",
  "justify-content",
  "flex-wrap",
  "grid-template-columns",
  "border-top-left-radius",
  "border-top-width",
  "border-top-color",
  "background-color",
  "opacity",
  "box-shadow",
  "font-size",
  "font-weight",
  "line-height",
  "letter-spacing",
  "color",
  "text-align",
  "text-transform",
];

/** The element's parent the inspector's Select parent goes to: inside its section, never the section's own wrapper. */
const parentOf = (element: Pickable) => {
  const parent = element.parentElement;
  return parent !== null && !parent.matches(SECTION) && parent.closest(SECTION) !== null ? parent : null;
};

/** What the builder is told of each pick: its section, what it is, its words or picture, its box. */
const briefOf = (element: Pickable) => {
  const rect = element.getBoundingClientRect();
  return {
    ...sectionOf(element),
    tag: element.tagName.toLowerCase(),
    classes: [...element.classList],
    text: normalize(element.textContent ?? "").slice(0, 500),
    ...(element instanceof HTMLImageElement ? { src: sourceSrc(element) } : {}),
    rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
  };
};

/** The last pick in full (the Select bar sits by it, the inspector reads it), with the others in brief. */
const describe = (element: Pickable, others: ReadonlyArray<Pickable>) => {
  const style = window.getComputedStyle(element);
  return {
    type: "element-selected",
    ...briefOf(element),
    editable: element instanceof HTMLElement && isTextLeaf(element),
    style: {
      fontSize: Number.parseFloat(style.fontSize) || 16,
      fontWeight: Number(style.fontWeight) || 400,
      textAlign: style.textAlign,
    },
    motion: {
      transitionProperty: style.transitionProperty,
      transitionDuration: style.transitionDuration,
      transitionDelay: style.transitionDelay,
      transitionTimingFunction: style.transitionTimingFunction,
      animationName: style.animationName,
      animationDuration: style.animationDuration,
      animationDelay: style.animationDelay,
      animationTimingFunction: style.animationTimingFunction,
      animationIterationCount: style.animationIterationCount,
    },
    computed: Object.fromEntries(INSPECTED.map((property) => [property, style.getPropertyValue(property)])),
    parentable: parentOf(element) !== null,
    ...(others.length === 0 ? {} : { others: others.map(briefOf) }),
  };
};

// Classes scripts add as an element scrolls into view; the Motion panel's Replay takes them off and puts them back.
const REVEAL_CLASS = /^(?:in-?view|is-in-?view|is-visible|visible|revealed|is-revealed|is-shown|aos-animate|animated)$/;

/**
 * Plays a section's entrance again (the Motion panel's Replay). Motion that React drives (motion's initial / animate /
 * whileInView) only plays again from a fresh mount, which app/originkit-section.tsx does on `originkit-replay`. The
 * rest restarts in place: CSS animations by taking their name off and back (finished ones too), Web Animations by
 * cancel and play, and classes a script added on scroll (`in-view`…) off without a transition and back, so the
 * transition they start runs again. A remount isn't used for those: it would drop the classes a page script added.
 */
const replaySection = (instanceId: string, remount: boolean) => {
  const section = document.querySelector(`[data-section-id="${CSS.escape(instanceId)}"]`);
  if (!(section instanceof HTMLElement)) return;
  section.scrollIntoView({ block: "nearest", behavior: "instant" });
  if (remount) {
    window.dispatchEvent(new CustomEvent("originkit-replay", { detail: instanceId }));
    return;
  }
  const elements = [section, ...section.querySelectorAll<HTMLElement>("*")];
  const animated = elements.filter((element) => window.getComputedStyle(element).animationName !== "none").map((element) => ({ element, name: element.style.animationName }));
  const revealed = elements.flatMap((element) => {
    const names = [...element.classList].filter((name) => REVEAL_CLASS.test(name));
    return names.length === 0 ? [] : [{ element, names, transition: element.style.transition }];
  });
  for (const { element } of animated) element.style.animationName = "none";
  for (const { element, names } of revealed) {
    element.style.transition = "none";
    element.classList.remove(...names);
  }
  void section.offsetHeight;
  for (const { element, name } of animated) element.style.animationName = name;
  for (const { element, names, transition } of revealed) {
    element.style.transition = transition;
    element.classList.add(...names);
  }
  for (const animation of section.getAnimations({ subtree: true })) {
    if (animation instanceof CSSAnimation || animation instanceof CSSTransition) continue;
    animation.cancel();
    animation.play();
  }
};

/**
 * The Motion panel's slow motion: every animation `document.getAnimations()` lists runs at a quarter of its rate (CSS
 * animations and transitions, Web Animations, and those of motion's animations it runs on Web Animations: opacity,
 * filter, clip-path and some transforms), each new one as it starts, until it's off. What it can't slow: animation
 * stepped from script each frame, which is most of motion's (its springs, and x / y / scale, run on its own frame loop),
 * GSAP, requestAnimationFrame loops, canvas and WebGL, video, smooth scrolling and changes timed with setTimeout.
 */
const SLOW_RATE = 0.25;
const slowRates = new Map<Animation, number>();
let slowFrame = 0;
const slowDown = () => {
  for (const animation of document.getAnimations()) {
    if (slowRates.has(animation)) continue;
    slowRates.set(animation, animation.playbackRate);
    animation.playbackRate *= SLOW_RATE;
  }
  for (const animation of slowRates.keys()) if (animation.playState === "finished" || animation.playState === "idle") slowRates.delete(animation);
  slowFrame = nativeFrames().request(slowDown);
};
const setSlowMotion = (on: boolean) => {
  nativeFrames().cancel(slowFrame);
  if (on) {
    slowDown();
    return;
  }
  for (const [animation, rate] of slowRates) animation.playbackRate = rate;
  slowRates.clear();
};

/**
 * A text being typed over: its element, its text when it started, and React's own text nodes with their values, which
 * go back in place when it ends (the browser may swap them for new ones while typing; React keeps updating its own).
 */
type Typing = {
  readonly occurrence: { readonly index: number; readonly count: number };
  readonly element: HTMLElement;
  readonly before: string;
  readonly nodes: ReadonlyArray<ChildNode>;
  readonly values: ReadonlyArray<string | null>;
};

const putBack = (typing: Typing, text: string | undefined) => {
  typing.nodes.forEach((node, index) => {
    node.nodeValue = text === undefined ? (typing.values[index] ?? null) : index === 0 ? text : "";
  });
  typing.element.replaceChildren(...typing.nodes);
};

// layout.tsx still passes the site's name, which only Agentation used.
export function OriginkitBridge(_props: { readonly appName: string }) {
  const router = useRouter();
  // The listener below is set up once; it reaches the router through this.
  const navigate = useRef<(path: string) => void>(() => {});
  useEffect(() => {
    navigate.current = (path) => router.push(path);
  }, [router]);
  const pathname = usePathname();
  // The path "ready" said; a later one is a client navigation.
  const announced = useRef<string | null>(null);

  useEffect(() => {
    if (window.parent === window || announced.current === null || announced.current === pathname) return;
    announced.current = pathname;
    post({ type: "navigated", path: pathname });
  }, [pathname]);

  useEffect(() => {
    if (window.parent === window) return;

    const selected = makeBox();
    const editHover = makeBox();
    const editSelected = makeBox();
    // The hovered element is a thin solid line (the picked one 2px): dashed edges are the Ask tool's area alone.
    editHover.frame.style.borderWidth = "1px";
    // The other picks' outlines, numbered as the builder's ask numbers them; made as more are picked.
    const otherBoxes: Array<Box> = [];
    let highlightId: string | null = null;
    let editing = false;
    // Edit (the default) types text over; Select only picks.
    let typable = true;
    let blocked: Readonly<Record<string, string>> = {};
    let editHovered: Pickable | null = null;
    // The last element picked, and with Shift-click the others, in the order they were picked.
    let picked: Pickable | null = null;
    let others: Array<Pickable> = [];
    let lastPicked = "";
    let typing: Typing | null = null;
    // The inspector's live previews on the picked element: each property's own inline value before, and the classes
    // they were made over (once those change, the edit has landed and the previews go).
    const previews = new Map<string, { readonly value: string; readonly priority: string }>();
    let previewedClasses = "";
    // The last text sent to the builder, which puts it back when the change can't be kept.
    let committed: Typing | null = null;
    let working: Readonly<Record<string, string>> = {};
    let scrollTimer = 0;
    // The section the builder was last told is in view, and the frame that checks it again.
    let inView: string | null | undefined = undefined;
    let inViewFrame = 0;
    const reportInView = () => {
      const line = window.innerHeight / 3;
      let found: string | null = null;
      let nearest = Number.POSITIVE_INFINITY;
      for (const section of document.querySelectorAll<HTMLElement>(SECTION)) {
        const box = section.getBoundingClientRect();
        if (box.height === 0) continue;
        const distance = box.top > line ? box.top - line : box.bottom < line ? line - box.bottom : 0;
        if (distance < nearest) {
          nearest = distance;
          found = section.dataset.sectionId ?? null;
        }
        if (distance === 0) break;
      }
      if (found === inView) return;
      inView = found;
      post({ type: "in-view", instanceId: found });
    };
    const checkInView = () => {
      if (inViewFrame !== 0) return;
      inViewFrame = nativeFrames().request(() => {
        inViewFrame = 0;
        reportInView();
      });
    };
    let holdTimer = 0;
    const veils = new Map<string, Veil>();
    const arrivals = new Map<string, Arrival>();
    let ownScrollAt = 0;
    let frame = 0;
    // A press in the Select tool, and whether it became a drag.
    let press: { readonly x: number; readonly y: number } | null = null;
    let dragging = false;
    let skipClick = false;
    // Copy selected outside the Select tool, told to the builder (which offers rewrites of it) until it goes.
    let copyShown = false;
    let copyFrame = 0;
    // The selection last told, for a rewrite picked for it, and what the last rewrite changed, to put back.
    let copyRange: Range | null = null;
    let copyWatch: ReturnType<typeof watchCopy> | null = null;
    // `snap`: a pointer's selection grown to whole words shows grown (a key's doesn't, so Shift + Left still shrinks it).
    const reportCopy = (snap = false) => {
      if (editing) return;
      const copy = selectedCopy();
      if (copy === null) {
        if (copyShown) post({ type: "text-deselected" });
        copyShown = false;
        return;
      }
      if (snap && copy.grown) {
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(copy.range.cloneRange());
      }
      copyShown = true;
      copyRange = copy.range;
      post(copy.message);
    };
    // A selection that collapsed (a click elsewhere, its text replaced) is gone at once; a new one waits for the
    // pointer or key to let go, so a drag isn't told at every step.
    const onSelectionChange = () => {
      if (copyShown && (window.getSelection()?.isCollapsed ?? true)) reportCopy();
    };
    const onCopyEnd = (event: Event) => {
      if (!editing) later(() => reportCopy(event.type === "pointerup"), 0);
    };
    const dragBox = makeBox();
    Object.assign(dragBox.frame.style, {
      border: "1px solid rgba(255, 255, 255, 0.9)",
      boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.4), 0 0 0 100vmax rgba(0, 0, 0, 0.28)",
    });
    dragBox.tag.style.display = "none";

    const highlighted = () =>
      highlightId === null ? null : document.querySelector(`[data-section-id="${CSS.escape(highlightId)}"]`);
    // Only Edit changes a section by hand: Select's asks go to Claude, which waits its turn.
    const blockedReason = (element: Element) => (typable ? blocked[sectionOf(element).instanceId] : undefined);

    const hoverLabel = (element: Pickable) => {
      const reason = blockedReason(element);
      if (reason !== undefined) return reason;
      if (element instanceof HTMLImageElement) return "Image";
      return typable && element instanceof HTMLElement && isTextLeaf(element) ? "Double-click to edit" : element.tagName.toLowerCase();
    };
    const isPicked = (element: Pickable | null) => element !== null && (element === picked || others.includes(element));

    /** Tells the builder about the picks whenever what it shows of them changes; or that they're gone. */
    const reportPicked = () => {
      if (picked === null) return;
      others = others.filter((element) => element.isConnected);
      if (!picked.isConnected) picked = others.pop() ?? null;
      if (picked === null) {
        lastPicked = "";
        post({ type: "element-deselected" });
        return;
      }
      const message = describe(picked, others);
      const key = JSON.stringify(message);
      if (key === lastPicked) return;
      lastPicked = key;
      post(message);
    };

    // Sections move with scrolling, resizing and HMR, so the outlines follow every frame while one shows.
    const tick = () => {
      place(selected, highlighted(), nameOf(highlighted()?.getAttribute("data-section-slug") ?? ""));
      const target = editing && !isPicked(editHovered) ? editHovered : null;
      place(editHover, target, target === null ? "" : hoverLabel(target), target !== null && blockedReason(target) !== undefined ? BLOCKED_LINE : LINE);
      const lineOf = (element: Pickable | null) => (element !== null && blockedReason(element) !== undefined ? BLOCKED_LINE : LINE);
      // Several picks are numbered in the order picked, the last one last.
      place(editSelected, editing ? picked : null, others.length === 0 ? "" : String(others.length + 1), lineOf(picked));
      others.forEach((element, index) => {
        const box = otherBoxes[index] ?? makeBox();
        otherBoxes[index] = box;
        place(box, editing ? element : null, String(index + 1), lineOf(element));
      });
      for (const box of otherBoxes.slice(others.length)) box.frame.style.display = "none";
      // An edit landed (its classes changed by HMR): the previews made over the old classes go.
      if (previews.size > 0 && picked !== null && (picked.getAttribute("class") ?? "") !== previewedClasses) clearPreviews();
      if (editing) reportPicked();
      for (const [id, veil] of veils) {
        const label = working[id];
        if (label === undefined) {
          veil.frame.remove();
          veils.delete(id);
          continue;
        }
        // A section being revealed shows plainly first: its veil waits until the reveal is done.
        placeVeil(veil, arrivals.has(id) ? null : document.querySelector(`[data-section-id="${CSS.escape(id)}"]`), label);
      }
      for (const [id, arrival] of arrivals) {
        const element = document.querySelector(`[data-section-id="${CSS.escape(id)}"]`);
        if (element === null) {
          if (Date.now() > arrival.until) {
            arrival.cover?.remove();
            arrivals.delete(id);
          }
          continue;
        }
        if (arrival.cover === undefined) {
          // Covered as soon as it renders, so it never flashes before its reveal.
          arrival.cover = makeCover();
          const follow = arrival.follow && Date.now() - ownScrollAt > OWN_SCROLL_MS;
          if (follow) element.scrollIntoView({ behavior: "smooth", block: "start" });
          arrival.startAt = Date.now() + (follow ? FOLLOW_SETTLE_MS : 60);
        }
        const rect = element.getBoundingClientRect();
        Object.assign(arrival.cover.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
        if (arrival.started !== true && Date.now() >= (arrival.startAt ?? 0)) {
          arrival.started = true;
          const cover = arrival.cover;
          wipe(cover, () => {
            cover.remove();
            arrivals.delete(id);
          });
        }
      }
      frame =
        editing || highlightId !== null || veils.size > 0 || arrivals.size > 0 ? nativeFrames().request(tick) : 0;
    };
    const redraw = () => {
      if (frame === 0) frame = nativeFrames().request(tick);
    };

    const clearPreviews = () => {
      if (picked !== null) {
        for (const [property, before] of previews) picked.style.setProperty(property, before.value, before.priority);
        if (picked.getAttribute("style") === "") picked.removeAttribute("style");
      }
      previews.clear();
    };

    const preview = (property: string, value: string | null) => {
      if (picked === null) return;
      if (previews.size === 0) previewedClasses = picked.getAttribute("class") ?? "";
      if (!previews.has(property)) {
        previews.set(property, { value: picked.style.getPropertyValue(property), priority: picked.style.getPropertyPriority(property) });
      }
      if (value === null) {
        const before = previews.get(property);
        picked.style.setProperty(property, before?.value ?? "", before?.priority ?? "");
        previews.delete(property);
      } else {
        picked.style.setProperty(property, value, "important");
      }
      reportPicked();
    };

    /** A plain click: this element alone is picked (null: none is). */
    const pick = (element: Pickable | null) => {
      if (element === picked && others.length === 0) return;
      clearPreviews();
      picked = element;
      others = [];
      lastPicked = "";
      if (element === null) post({ type: "element-deselected" });
      else reportPicked();
      redraw();
    };
    /** A Shift-click: the element joins the picks, or leaves them when it's one already. */
    const togglePick = (element: Pickable) => {
      clearPreviews();
      if (element === picked) picked = others.pop() ?? null;
      else if (others.includes(element)) others = others.filter((other) => other !== element);
      else {
        if (picked !== null) others.push(picked);
        picked = element;
      }
      lastPicked = "";
      if (picked === null) post({ type: "element-deselected" });
      else reportPicked();
      redraw();
    };

    /** One pick let go (its tag taken off the Select bar), by its place in the order picked: the rest stay, renumbered. */
    const unpick = (index: number) => {
      const all = picked === null ? others : [...others, picked];
      const gone = all[index];
      if (gone === undefined) return;
      togglePick(gone);
    };

    const onTypingBlur = () => endTyping(true);

    /** Ends typing: Enter or leaving keeps the text and sends it; Escape (`keep` false) puts the old text back. */
    const endTyping = (keep: boolean) => {
      const current = typing;
      if (current === null) return;
      typing = null;
      current.element.removeEventListener("blur", onTypingBlur);
      current.element.removeAttribute("contenteditable");
      const after = normalize(current.element.textContent ?? "");
      if (!keep || after === "" || after === current.before) {
        putBack(current, undefined);
        return;
      }
      putBack(current, after);
      committed = current;
      post({
        type: "text-edit",
        ...sectionOf(current.element),
        tag: current.element.tagName.toLowerCase(),
        before: current.before,
        after,
        ...current.occurrence,
      });
    };

    const startTyping = (element: Pickable) => {
      if (!typable || !(element instanceof HTMLElement) || !isTextLeaf(element) || blockedReason(element) !== undefined) return;
      endTyping(true);
      pick(element);
      const nodes = [...element.childNodes];
      const before = normalize(element.textContent ?? "");
      typing = { element, before, occurrence: occurrenceOf(element, before), nodes, values: nodes.map((node) => node.nodeValue) };
      element.contentEditable = "plaintext-only";
      element.spellcheck = false;
      element.addEventListener("blur", onTypingBlur);
      element.focus();
      const range = document.createRange();
      range.selectNodeContents(element);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    };

    const setEditing = (on: boolean) => {
      // The Select tool picks elements: a selection made before it goes.
      if (on && copyShown) {
        copyShown = false;
        window.getSelection()?.removeAllRanges();
        post({ type: "text-deselected" });
      }
      if (!on) {
        endTyping(false);
        editHovered = null;
        press = null;
        dragging = false;
        dragBox.frame.style.display = "none";
        pick(null);
      }
      editing = on;
      redraw();
    };

    const onMessage = (event: MessageEvent) => {
      if (event.source !== window.parent) return;
      const data: unknown = event.data;
      if (typeof data !== "object" || data === null || !("source" in data) || data.source !== "originkit-builder") return;
      if (!("type" in data)) return;
      if (data.type === "edit-mode" && "on" in data && typeof data.on === "boolean") {
        const reasons = "blocked" in data ? asRecord(data.blocked) : {};
        blocked = Object.fromEntries(Object.entries(reasons).filter((entry): entry is [string, string] => typeof entry[1] === "string"));
        typable = !("kind" in data && data.kind === "select");
        if (!typable) endTyping(true);
        if (data.on !== editing) setEditing(data.on);
        // A section that just became blocked can't be typed in any more.
        if (typing !== null && blockedReason(typing.element) !== undefined) endTyping(false);
      }
      if (data.type === "edit-picked" && editing && picked !== null && others.length === 0) startTyping(picked);
      if (data.type === "deselect") pick(null);
      if (data.type === "unpick" && "index" in data && typeof data.index === "number") unpick(data.index);
      if (data.type === "clear-selection") window.getSelection()?.removeAllRanges();
      if (data.type === "replace-copy" && "text" in data && typeof data.text === "string" && copyRange !== null) {
        copyWatch?.settle();
        copyWatch = copyRange.startContainer.isConnected ? watchCopy(writeOver(copyRange, data.text.slice(0, 2000))) : null;
        copyRange = null;
        window.getSelection()?.removeAllRanges();
      }
      if (data.type === "copy-revert") {
        copyWatch?.revert();
        copyWatch = null;
      }
      if (data.type === "copy-settle") {
        copyWatch?.settle();
        copyWatch = null;
      }
      if (data.type === "pick-parent" && editing && picked !== null) {
        const parent = parentOf(picked);
        if (parent !== null) pick(parent);
      }
      if (
        data.type === "style-preview" &&
        "property" in data &&
        typeof data.property === "string" &&
        /^[a-z][a-z-]*$/.test(data.property) &&
        "value" in data &&
        (data.value === null || (typeof data.value === "string" && data.value.length <= 200))
      ) {
        preview(data.property, data.value);
      }
      if (data.type === "style-preview-clear") {
        clearPreviews();
        reportPicked();
      }
      if (data.type === "text-revert" && committed !== null) {
        putBack(committed, undefined);
        committed = null;
      }
      if (data.type === "navigate" && "path" in data && typeof data.path === "string" && PAGE_PATH.test(data.path)) {
        if (data.path !== window.location.pathname) navigate.current(data.path);
      }
      if (data.type === "area-query" && "rect" in data) {
        const rect = asRecord(data.rect);
        const [x, y, width, height] = [rect.x, rect.y, rect.width, rect.height];
        if (![x, y, width, height].every((value) => typeof value === "number" && Number.isFinite(value))) return;
        const [left, top, w, h] = [x, y, width, height] as [number, number, number, number];
        const instanceIds: Array<string> = [];
        for (const section of document.querySelectorAll(SECTION)) {
          const box = section.getBoundingClientRect();
          const id = section.getAttribute("data-section-id");
          const overlaps = box.right > left && box.left < left + w && box.bottom > top && box.top < top + h;
          if (overlaps && id !== null && !instanceIds.includes(id)) instanceIds.push(id);
        }
        post({ type: "area-info", id: "id" in data ? data.id : null, instanceIds, scrollX: window.scrollX, scrollY: window.scrollY });
      }
      if (data.type === "area-mode" && "on" in data && data.on === true) prepareCapture?.();
      if (data.type === "capture-area" && "rect" in data) {
        const id = "id" in data ? data.id : null;
        const rect = asRecord(data.rect);
        const scale = "scale" in data && typeof data.scale === "number" && data.scale > 0 && data.scale <= 4 ? data.scale : 1;
        const [x, y, width, height] = [rect.x, rect.y, rect.width, rect.height];
        if (captureArea === undefined || ![x, y, width, height].every((value) => typeof value === "number" && Number.isFinite(value))) {
          post({ type: "area-shot", id, data: null });
          return;
        }
        captureArea({ x: x as number, y: y as number, width: width as number, height: height as number }, scale).then(
          (url) => post({ type: "area-shot", id, data: url }),
          () => post({ type: "area-shot", id, data: null }),
        );
      }
      if (data.type === "scroll-by" && "dx" in data && "dy" in data && typeof data.dx === "number" && typeof data.dy === "number") {
        window.scrollBy({ left: data.dx, top: data.dy, behavior: "instant" });
      }
      if (data.type === "highlight" && "instanceId" in data) {
        highlightId = typeof data.instanceId === "string" ? data.instanceId : null;
        redraw();
      }
      if (data.type === "scroll-to" && "y" in data && typeof data.y === "number" && data.y > 0) holdScroll(data.y);
      if (data.type === "working" && "sections" in data) {
        working = Object.fromEntries(
          Object.entries(asRecord(data.sections)).filter((entry): entry is [string, string] => typeof entry[1] === "string"),
        );
        for (const id of Object.keys(working)) if (!veils.has(id)) veils.set(id, makeVeil());
        redraw();
      }
      if (data.type === "arrived" && "instanceIds" in data && Array.isArray(data.instanceIds)) {
        const follow = "follow" in data && data.follow === true;
        for (const id of data.instanceIds) {
          if (typeof id !== "string" || arrivals.has(id)) continue;
          // Reduced motion: no reveal, only the scroll to it, at once.
          if (reducedMotion()) {
            if (follow && Date.now() - ownScrollAt > OWN_SCROLL_MS) {
              later(() => document.querySelector(`[data-section-id="${CSS.escape(id)}"]`)?.scrollIntoView({ block: "start" }), 300);
            }
            continue;
          }
          arrivals.set(id, { follow, until: Date.now() + ARRIVAL_WAIT_MS });
        }
        redraw();
      }
      if (data.type === "motion-replay" && "instanceId" in data && typeof data.instanceId === "string") {
        replaySection(data.instanceId, "remount" in data && data.remount === true);
      }
      if (data.type === "slow-motion" && "on" in data && typeof data.on === "boolean") setSlowMotion(data.on);
      if (data.type === "motion-pause" && "paused" in data && typeof data.paused === "boolean") {
        motionGate()?.setPaused(data.paused, "hold" in data && data.hold === true);
      }
      if (data.type === "scroll-to-section" && "instanceId" in data && typeof data.instanceId === "string") {
        const element = document.querySelector(`[data-section-id="${CSS.escape(data.instanceId)}"]`);
        element?.scrollIntoView({ behavior: reducedMotion() ? "instant" : "smooth", block: "start" });
      }
    };
    // The visitor's own scrolling, so a section arriving doesn't pull the page away from where they are reading.
    const onOwnScroll = () => {
      ownScrollAt = Date.now();
    };

    // Where the page is, once scrolling stops, for the builder to bring back after a reload.
    const onScroll = () => {
      // A selection the builder shows a popup by moves with the page.
      if (copyShown && copyFrame === 0) {
        copyFrame = nativeFrames().request(() => {
          copyFrame = 0;
          reportCopy();
        });
      }
      checkInView();
      cancelLater(scrollTimer);
      scrollTimer = later(() => post({ type: "scrolled", y: Math.round(window.scrollY) }), 150);
    };
    // Sections and images still lay out, and Next scrolls a fresh page to its top as it hydrates: the place is held
    // for a moment, until the visitor scrolls themselves.
    const holdScroll = (y: number) => {
      const until = Date.now() + 1500;
      let held = true;
      const letGo = () => {
        held = false;
      };
      for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) window.addEventListener(type, letGo, { passive: true, once: true });
      const hold = () => {
        if (!held || Date.now() > until) return;
        if (Math.abs(window.scrollY - y) > 2) window.scrollTo({ top: y, behavior: "instant" });
        holdTimer = later(hold, 50);
      };
      hold();
    };

    const inTyping = (target: EventTarget | null) => typing !== null && target instanceof Node && typing.element.contains(target);

    const onPointerMove = (event: PointerEvent) => {
      if (editing && press !== null && !dragging && Math.hypot(event.clientX - press.x, event.clientY - press.y) >= DRAG_PX) {
        dragging = true;
        editHovered = null;
      }
      if (dragging && press !== null) {
        const x = Math.max(0, Math.min(event.clientX, window.innerWidth));
        const y = Math.max(0, Math.min(event.clientY, window.innerHeight));
        Object.assign(dragBox.frame.style, {
          display: "block",
          left: `${Math.min(press.x, x)}px`,
          top: `${Math.min(press.y, y)}px`,
          width: `${Math.abs(x - press.x)}px`,
          height: `${Math.abs(y - press.y)}px`,
        });
        redraw();
        return;
      }
      if (editing) {
        editHovered = inTyping(event.target) ? null : elementAt(event.target);
        redraw();
      }
    };
    // A drag in the Select tool ends: the area goes to the builder, and the click it makes doesn't pick.
    const endDrag = (event: PointerEvent) => {
      if (event.type !== "pointerup") return;
      if (dragging && press !== null) {
        const x = Math.max(0, Math.min(event.clientX, window.innerWidth));
        const y = Math.max(0, Math.min(event.clientY, window.innerHeight));
        post({
          type: "area-drawn",
          rect: { x: Math.min(press.x, x), y: Math.min(press.y, y), width: Math.abs(x - press.x), height: Math.abs(y - press.y) },
        });
        dragBox.frame.style.display = "none";
        skipClick = true;
      }
      dragging = false;
      press = null;
    };

    // Capture on window runs before the page's own handlers, so a link or button inside a section doesn't act.
    const swallow = (event: Event) => {
      if (!editing || inTyping(event.target)) return;
      event.preventDefault();
      event.stopPropagation();
      if (event.type === "pointerdown" && event instanceof PointerEvent && event.button === 0) press = { x: event.clientX, y: event.clientY };
      if (event instanceof PointerEvent) endDrag(event);
    };
    const onClick = (event: MouseEvent) => {
      if (!editing || inTyping(event.target)) return;
      swallow(event);
      if (skipClick) {
        skipClick = false;
        return;
      }
      endTyping(true);
      const element = elementAt(event.target);
      // Shift-click adds to the picks or takes one off; a plain click (or one on nothing) starts over.
      if (event.shiftKey && element !== null) togglePick(element);
      else pick(element);
    };
    const onDoubleClick = (event: MouseEvent) => {
      if (!editing || inTyping(event.target)) return;
      swallow(event);
      const element = elementAt(event.target);
      if (element !== null && !event.shiftKey) startTyping(element);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Shift") {
        if (editing && !event.repeat) post({ type: "shift-down" });
        return;
      }
      // ⌘K (Ctrl+K off a Mac): the builder's command menu; ⌘B its Files sidebar. The app can't hear them while this
      // page has the keyboard. Not while typing in a field.
      const target = event.target instanceof HTMLElement ? event.target : null;
      const typingIn = target !== null && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      const command = (event.metaKey || event.ctrlKey) && !event.altKey && !typingIn;
      if (command && event.code === "KeyK" && !event.shiftKey) {
        event.preventDefault();
        post({ type: "shortcut", name: "palette" });
        return;
      }
      if (command && event.code === "KeyB" && !event.shiftKey) {
        event.preventDefault();
        post({ type: "shortcut", name: "toggle-sidebar" });
        return;
      }
      // ⌘\ (Figma's Show / Hide UI): the builder's full preview.
      if (command && event.code === "Backslash" && !event.shiftKey) {
        event.preventDefault();
        post({ type: "shortcut", name: "full-preview" });
        return;
      }
      // ⌘Z / ⌘⇧Z by the letter, as the system's undo is: the builder's Undo (the copy popup's last change first) and
      // Redo. Never in a field of the page or text being typed over, whose own undo it is.
      if (command && event.key.toLowerCase() === "z" && !event.altKey && !typingIn && typing === null) {
        event.preventDefault();
        post({ type: "shortcut", name: event.shiftKey ? "redo" : "undo" });
        return;
      }
      if (event.code === "KeyV" && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey && !typingIn && typing === null) {
        event.preventDefault();
        post({ type: "shortcut", name: "select" });
        return;
      }
      if (event.code === "KeyT" && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey && !typingIn && typing === null) {
        event.preventDefault();
        post({ type: "shortcut", name: "edit" });
        return;
      }
      // C: the builder's Ask about an area (Figma's Comment, beside V and T; ⌘K is its command menu).
      if (event.code === "KeyC" && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey && !typingIn && typing === null) {
        event.preventDefault();
        post({ type: "shortcut", name: "ask-area" });
        return;
      }
      if (editing && typing !== null) {
        if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
          event.preventDefault();
          endTyping(true);
        } else if (event.key === "Escape") {
          event.preventDefault();
          endTyping(false);
        }
        return;
      }
      if (editing && event.key === "Enter" && picked !== null && others.length === 0) {
        event.preventDefault();
        startTyping(picked);
        return;
      }
      if (event.key !== "Escape") return;
      // Outside the Select tool Escape is the builder's: it leaves the full preview.
      if (!editing) {
        if (!typingIn) post({ type: "shortcut", name: "escape" });
        return;
      }
      event.preventDefault();
      // First the picked elements (the builder's bar closes with them), then the tool.
      if (picked !== null) {
        pick(null);
        return;
      }
      setEditing(false);
      post({ type: "edit-cancelled" });
    };

    const onShiftUp = (event: KeyboardEvent) => {
      if (editing && event.key === "Shift") post({ type: "shift-up" });
    };

    window.addEventListener("message", onMessage);
    window.addEventListener("pointermove", onPointerMove, true);
    window.addEventListener("click", onClick, true);
    window.addEventListener("dblclick", onDoubleClick, true);
    for (const type of ["pointerdown", "mousedown", "pointerup", "mouseup", "submit"]) {
      window.addEventListener(type, swallow, true);
    }
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("keyup", onShiftUp, true);
    window.addEventListener("pointerup", onCopyEnd);
    window.addEventListener("keyup", onCopyEnd);
    document.addEventListener("selectionchange", onSelectionChange);
    window.addEventListener("scroll", onScroll, { passive: true });
    for (const type of ["wheel", "touchmove"]) window.addEventListener(type, onOwnScroll, { passive: true });
    // On the Canvas (the frame's address starts its motion paused), a pinch (a trackpad's wheel with ctrlKey) or ⌘-scroll
    // is the board's zoom, as it is over the board: passed on with where it was, and never this page's own zoom.
    const onCanvas = new URLSearchParams(window.location.search).get("originkit-motion") === "paused";
    const onBoardZoom = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      post({ type: "board-zoom", x: event.clientX, y: event.clientY, deltaY: event.deltaY, deltaMode: event.deltaMode, pinch: event.ctrlKey });
    };
    if (onCanvas) window.addEventListener("wheel", onBoardZoom, { passive: false });
    announced.current = window.location.pathname;
    post({ type: "ready", path: window.location.pathname, design: document.querySelector("[data-canvas-design]")?.getAttribute("data-canvas-design") ?? null });
    // Which section is in view: now, and again as the page resizes or its sections change (arrive, move, go).
    reportInView();
    window.addEventListener("resize", checkInView);
    const sectionsWatch = new MutationObserver(checkInView);
    sectionsWatch.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("resize", checkInView);
      sectionsWatch.disconnect();
      if (inViewFrame !== 0) nativeFrames().cancel(inViewFrame);
      window.removeEventListener("message", onMessage);
      window.removeEventListener("pointermove", onPointerMove, true);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("dblclick", onDoubleClick, true);
      for (const type of ["pointerdown", "mousedown", "pointerup", "mouseup", "submit"]) {
        window.removeEventListener(type, swallow, true);
      }
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("keyup", onShiftUp, true);
      window.removeEventListener("pointerup", onCopyEnd);
      window.removeEventListener("keyup", onCopyEnd);
      document.removeEventListener("selectionchange", onSelectionChange);
      nativeFrames().cancel(copyFrame);
      window.removeEventListener("scroll", onScroll);
      for (const type of ["wheel", "touchmove"]) window.removeEventListener(type, onOwnScroll);
      window.removeEventListener("wheel", onBoardZoom);
      cancelLater(scrollTimer);
      cancelLater(holdTimer);
      endTyping(false);
      setSlowMotion(false);
      nativeFrames().cancel(frame);
      // As the page started: a Canvas frame's stays paused (React's dev remount runs this and mounts again at once).
      motionGate()?.setPaused(motionGate()?.startPaused === true, motionGate()?.startPaused === true);
      for (const box of [selected, editHover, editSelected, dragBox, ...otherBoxes]) box.frame.remove();
      for (const veil of veils.values()) veil.frame.remove();
      for (const arrival of arrivals.values()) arrival.cover?.remove();
    };
  }, []);
  return null;
}
