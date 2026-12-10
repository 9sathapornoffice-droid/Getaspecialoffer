import type { MetadataRoute } from "next";
import { companyData } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = companyData.websiteUrl.replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
