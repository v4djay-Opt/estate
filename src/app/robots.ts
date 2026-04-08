import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/studio", "/api/"], // Protecting Sanity Studio and Internal APIs
    },
    sitemap: "https://estateforge.com/sitemap.xml", // Replace with your production URL
  };
}
