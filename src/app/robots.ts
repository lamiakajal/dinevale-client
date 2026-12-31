import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

// private pages stay out of search results
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/dashboard",
          "/cart",
          "/checkout",
          "/orders",
          "/reservations",
          "/favorites",
          "/profile",
          "/notifications",
          "/payment",
          "/sign-in",
          "/sign-up",
          "/api/",
        ],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
