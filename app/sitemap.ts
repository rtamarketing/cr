import type { MetadataRoute } from "next";

const SITE = "https://www.creativerd.com";

const ROUTES: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, freq: "monthly" },
  { path: "/about", priority: 0.9, freq: "monthly" },
  { path: "/services", priority: 0.9, freq: "monthly" },
  { path: "/services/kitchen-renovations", priority: 0.85, freq: "monthly" },
  { path: "/services/first-floor", priority: 0.85, freq: "monthly" },
  { path: "/services/home-additions", priority: 0.85, freq: "monthly" },
  { path: "/services/basement", priority: 0.8, freq: "monthly" },
  { path: "/services/roofing", priority: 0.8, freq: "monthly" },
  { path: "/service-area", priority: 0.85, freq: "monthly" },
  { path: "/service-area/cherry-hill", priority: 0.8, freq: "monthly" },
  { path: "/service-area/voorhees", priority: 0.75, freq: "monthly" },
  { path: "/service-area/moorestown", priority: 0.75, freq: "monthly" },
  { path: "/service-area/marlton", priority: 0.75, freq: "monthly" },
  { path: "/service-area/mt-laurel", priority: 0.75, freq: "monthly" },
  { path: "/portfolio", priority: 0.85, freq: "monthly" },
  { path: "/process", priority: 0.85, freq: "monthly" },
  { path: "/testimonials", priority: 0.8, freq: "monthly" },
  { path: "/journal", priority: 0.6, freq: "weekly" },
  { path: "/contact", priority: 0.9, freq: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map(({ path, priority, freq }) => ({
    url: `${SITE}${path}`,
    lastModified,
    changeFrequency: freq,
    priority,
  }));
}
