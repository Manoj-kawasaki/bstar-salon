import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const now = new Date();

  const coreRoutes: { path: string; priority: number }[] = [
    { path: "", priority: 1.0 },
    { path: "/services-and-prices", priority: 0.95 },
    { path: "/services", priority: 0.95 },
    { path: "/book", priority: 0.95 },
    { path: "/services/hair", priority: 0.9 },
    { path: "/services/skin", priority: 0.9 },
    { path: "/services/makeup", priority: 0.9 },
    { path: "/services/grooming", priority: 0.9 },
    { path: "/services/nails", priority: 0.9 },
    { path: "/services/bridal", priority: 0.9 },
    { path: "/products", priority: 0.85 },
    { path: "/gallery", priority: 0.85 },
    { path: "/reviews", priority: 0.85 },
    { path: "/about", priority: 0.8 },
    { path: "/contact", priority: 0.85 },
    { path: "/salons/battarahalli", priority: 0.85 },
    { path: "/salons/tc-palya", priority: 0.85 },
  ];

  return coreRoutes.map((entry) => ({
    url: `${baseUrl}${entry.path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: entry.priority,
  }));
}
