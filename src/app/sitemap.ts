import type { MetadataRoute } from "next";
import { companyData, modelsData } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = companyData.websiteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/models", changeFrequency: "weekly", priority: 0.9 },
    { path: "/compare", changeFrequency: "monthly", priority: 0.7 },
    { path: "/calculator", changeFrequency: "monthly", priority: 0.8 },
    { path: "/promotions", changeFrequency: "weekly", priority: 0.9 },
    { path: "/register", changeFrequency: "monthly", priority: 0.9 },
    { path: "/service", changeFrequency: "monthly", priority: 0.8 },
    { path: "/service-booking", changeFrequency: "monthly", priority: 0.8 },
    { path: "/branches", changeFrequency: "monthly", priority: 0.85 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
    { path: "/cookies", changeFrequency: "yearly", priority: 0.3 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const modelEntries: MetadataRoute.Sitemap = modelsData.map((model) => ({
    url: `${baseUrl}/models/${model.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticEntries, ...modelEntries];
}
