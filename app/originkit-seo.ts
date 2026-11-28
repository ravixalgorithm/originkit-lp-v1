import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import type { Metadata } from "next";

// OriginKit Builder manages this file: what search engines and AI answers read of the site, from site.json and
// site-meta.json, for the route's metadata and JSON-LD, robots.txt, sitemap.xml, llms.txt and the generated icon.
// Everything needing an absolute address waits for the site's URL, ORIGINKIT_SITE_URL, which a publish sets for its
// build (https://<name>.orble.co) and an export writes to .env.production when the site was published; the preview has
// none, so it leaves those out.

export type SeoPage = {
  readonly id: string;
  readonly path: string;
  readonly title: string;
  readonly description?: string;
};
export type SeoSite = {
  readonly name: string;
  readonly tagline?: string;
  readonly pages: ReadonlyArray<SeoPage>;
};

const file = (name: string) => path.join(process.cwd(), name);
const readJson = (name: string): Record<string, unknown> => {
  try {
    const read = JSON.parse(readFileSync(file(name), "utf8")) as unknown;
    return typeof read === "object" && read !== null && !Array.isArray(read) ? (read as Record<string, unknown>) : {};
  } catch {
    return {};
  }
};
const readText = (name: string) => {
  try {
    return readFileSync(file(name), "utf8");
  } catch {
    return "";
  }
};

/** site.json, read from disk each time (the builder rewrites it while the preview runs). */
export const readSeoSite = (): SeoSite => {
  const site = readJson("site.json");
  return {
    name: typeof site.name === "string" ? site.name : "",
    ...(typeof site.tagline === "string" ? { tagline: site.tagline } : {}),
    pages: Array.isArray(site.pages) ? (site.pages as ReadonlyArray<SeoPage>) : [],
  };
};

/** The site's address (its origin, no trailing slash), or undefined when it has none: the preview, an unpublished export. */
export const siteUrl = (): string | undefined => {
  const raw = process.env.ORIGINKIT_SITE_URL?.trim() ?? "";
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin : undefined;
  } catch {
    return undefined;
  }
};

/**
 * A page's absolute address on the site, in the one form the canonical, og:url, sitemap, llms.txt and JSON-LD all use:
 * no trailing slash (the static host serves /about as about.html, and Next writes Home's canonical as the bare origin).
 */
export const pageUrl = (base: string, page: Pick<SeoPage, "path">) => (page.path === "/" ? base : `${base}${page.path}`);

/** Home's title is the site's name and its tagline, any other page's its title and the site's name (contracts' `pageHeadTitle`). */
export const pageTitle = (site: SeoSite, page: SeoPage) => {
  const tagline = site.tagline?.trim() ?? "";
  return page.path === "/" ? (tagline === "" ? site.name : `${site.name} — ${tagline}`) : `${page.title} – ${site.name}`;
};

/** The page's own description, else the one a build left in site-meta.json's "meta", else the tagline ("" when none). */
export const pageDescription = (site: SeoSite, page: SeoPage) => {
  const meta = readJson("site-meta.json").meta as { description?: unknown } | undefined;
  const built = typeof meta?.description === "string" ? meta.description.trim() : "";
  return page.description?.trim() || built || site.tagline?.trim() || "";
};

/** The site's mark: its own public/icon.svg when Claude drew one, else the builder's, made from its initial and accent. */
export const iconPath = () => (existsSync(file("public/icon.svg")) ? "/icon.svg" : "/originkit-icon.svg");

/** The site's apple-touch-icon (180×180 PNG): its own, or the one a publish drew from its icon; none in the preview. */
export const touchIconPath = () => (existsSync(file("public/apple-touch-icon.png")) ? "/apple-touch-icon.png" : undefined);

/** The link preview's picture: the site's own public/og.png or og.jpg (a publish captures og.jpg), 1200×630. */
export const ogImagePath = () => ["og.png", "og.jpg"].map((name) => `/${name}`).find((name) => existsSync(file(`public${name}`)));

/** The site's language (site-meta.json's html.lang), "en" when it says none. */
export const siteLanguage = () => {
  const html = readJson("site-meta.json").html as { lang?: unknown } | undefined;
  return typeof html?.lang === "string" && /^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/.test(html.lang) ? html.lang : "en";
};

/**
 * When the site last changed, for the sitemap: what a publish says (ORIGINKIT_SITE_UPDATED, the date its content was
 * first published, so an unchanged site's sitemap stays byte for byte the same), else when site.json last changed.
 */
export const siteChanged = () => {
  const published = new Date(process.env.ORIGINKIT_SITE_UPDATED ?? "");
  if (!Number.isNaN(published.getTime())) return published;
  try {
    return statSync(file("site.json")).mtime;
  } catch {
    return new Date();
  }
};

/** A page's metadata: title and description, then, with the site's address, its canonical URL, Open Graph and Twitter card. */
export const pageMetadata = (site: SeoSite, page: SeoPage): Metadata => {
  const title = pageTitle(site, page);
  const description = pageDescription(site, page);
  const base = siteUrl();
  const image = ogImagePath();
  const touch = touchIconPath();
  const images = image === undefined ? undefined : [{ url: image, width: 1200, height: 630, alt: site.name }];
  const shared = { title, ...(description === "" ? {} : { description }) };
  return {
    ...shared,
    icons: {
      icon: [{ url: iconPath(), type: "image/svg+xml" }],
      ...(touch === undefined ? {} : { apple: [{ url: touch, sizes: "180x180", type: "image/png" }] }),
    },
    ...(base === undefined
      ? {}
      : {
          metadataBase: new URL(base),
          alternates: { canonical: pageUrl(base, page) },
          openGraph: {
            ...shared,
            url: pageUrl(base, page),
            siteName: site.name,
            type: "website",
            locale: siteLanguage().replace("-", "_"),
            ...(images === undefined ? {} : { images }),
          },
          twitter: { card: images === undefined ? "summary" : "summary_large_image", ...shared, ...(images === undefined ? {} : { images }) },
        }),
  };
};

/**
 * The page's JSON-LD: on Home the site as a WebSite and its owner as an Organization (name, address, logo, description),
 * then whatever site-meta.json's "jsonLd" holds for this page's path (Claude's: a LocalBusiness with its hours, a
 * FAQPage, a Product), each an object with an "@type".
 */
export const pageJsonLd = (site: SeoSite, page: SeoPage): ReadonlyArray<Record<string, unknown>> => {
  const base = siteUrl();
  const description = pageDescription(site, page);
  const own = (readJson("site-meta.json").jsonLd ?? {}) as Record<string, unknown>;
  const extra = (Array.isArray(own[page.path]) ? (own[page.path] as ReadonlyArray<unknown>) : []).filter(
    (each): each is Record<string, unknown> => typeof each === "object" && each !== null && !Array.isArray(each) && "@type" in each,
  );
  const at = base === undefined ? {} : { url: pageUrl(base, { path: "/" }) };
  const home =
    page.path !== "/"
      ? []
      : [
          { "@context": "https://schema.org", "@type": "WebSite", name: site.name, ...at, ...(description === "" ? {} : { description }) },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.name,
            ...at,
            ...(base === undefined ? {} : { logo: `${base}${iconPath()}` }),
            ...(description === "" ? {} : { description }),
          },
        ];
  return [...home, ...extra.map((each) => ({ "@context": "https://schema.org", ...each }))];
};

/** JSON for a <script type="application/ld+json">: "<" escaped, so no value can close the script. */
export const jsonLdScript = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

/** llms.txt (llmstxt.org): the site's name, what it is, and each page with its address and description, in Markdown. */
export const llmsText = (site: SeoSite) => {
  const base = siteUrl() ?? "";
  const home = site.pages.find((page) => page.path === "/");
  const summary = home === undefined ? site.tagline?.trim() ?? "" : pageDescription(site, home);
  return [
    `# ${site.name}`,
    ...(summary === "" ? [] : ["", `> ${summary}`]),
    "",
    "## Pages",
    "",
    ...site.pages.map((page) => {
      const description = pageDescription(site, page);
      return `- [${page.title}](${base === "" ? page.path : pageUrl(base, page)})${description === "" ? "" : `: ${description}`}`;
    }),
    "",
  ].join("\n");
};

const SAFE_COLOR = /^(#[0-9a-fA-F]{3,8}|(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch)\([0-9a-zA-Z.,%\s/+-]+\))$/;

/** The site's accent: a colour variable app/site.css names accent, brand or primary, else the legacy theme's, else ink. */
export const accentColor = () => {
  for (const css of [readText("app/site.css"), readText("app/theme.css")]) {
    for (const match of css.matchAll(/--[\w-]*(?:accent|brand|primary)[\w-]*\s*:\s*([^;}{]+)[;}]/gi)) {
      const value = match[1]!.trim();
      if (SAFE_COLOR.test(value) && !/foreground|text|contrast/i.test(match[0].split(":")[0]!)) return value;
    }
  }
  return "#18181b";
};

/** Dark text on a light hex accent, white otherwise. */
const inkOn = (color: string) => {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color)?.[1];
  if (hex === undefined) return "#ffffff";
  const full = hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex;
  const [r, g, b] = [0, 2, 4].map((at) => Number.parseInt(full.slice(at, at + 2), 16) / 255);
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! > 0.6 ? "#111111" : "#ffffff";
};

const escapeXml = (text: string) => text.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** The builder's icon for a site without its own mark: its initial on its accent, a rounded square. */
export const iconSvg = (site: SeoSite) => {
  const initial = escapeXml([...(site.name.trim() || "•")][0]!.toUpperCase());
  const accent = accentColor();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${accent}"/><text x="32" y="32" dy=".35em" text-anchor="middle" font-family="system-ui,-apple-system,Segoe UI,Helvetica,Arial,sans-serif" font-size="36" font-weight="700" fill="${inkOn(accent)}">${initial}</text></svg>`;
};
