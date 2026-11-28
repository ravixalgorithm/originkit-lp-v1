import type { MetadataRoute } from "next";

import { siteUrl } from "./originkit-seo";

// OriginKit Builder manages this file: robots.txt lets every crawler in and, once the site has its address, points to
// the sitemap. Written once by a static build.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = siteUrl();
  return { rules: { userAgent: "*", allow: "/" }, ...(base === undefined ? {} : { sitemap: `${base}/sitemap.xml` }) };
}
