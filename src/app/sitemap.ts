import { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://estateforge.com"; // Replace with your production URL

  // 1. Static Routes
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/services",
    "/contact",
    "/blog",
    "/case-studies",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  // 2. Dynamic Blog Routes
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = await client.fetch(groq`*[_type == "post"]{ "slug": slug.current, _updatedAt }`);
    blogRoutes = posts.map((post: any) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post._updatedAt),
      changeFrequency: "monthly",
      priority: 0.6,
    }));
  } catch (err) {
    console.error("Sitemap Blog fetch error:", err);
  }

  // 3. Dynamic Case Study Routes
  let caseStudyRoutes: MetadataRoute.Sitemap = [];
  try {
    const projects = await client.fetch(groq`*[_type == "caseStudy"]{ "slug": slug.current, _updatedAt }`);
    caseStudyRoutes = projects.map((project: any) => ({
      url: `${baseUrl}/case-studies/${project.slug}`,
      lastModified: new Date(project._updatedAt),
      changeFrequency: "monthly",
      priority: 0.7,
    }));
  } catch (err) {
    console.error("Sitemap Case Studies fetch error:", err);
  }

  return [...staticRoutes, ...blogRoutes, ...caseStudyRoutes];
}
