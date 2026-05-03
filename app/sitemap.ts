import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://WouldAPeasant.com";
  const now = new Date();

  const routes = ["", "/privacy", "/disclaimer"].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.65,
  }));

  return routes;
}
