import type { MetadataRoute } from "next";

import { articlePath, PUBLISHED } from "../lib/articles.ts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = PUBLISHED.map(articlePath);
  return ["/", "/articles/", ...articles, "/eddy/", "/get-involved/", "/privacy/", "/terms/"].map((path) => ({
    url: `https://coralreefventures.com${path}`,
  }));
}
