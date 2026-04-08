import type { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import { allPostsQuery } from "@/lib/queries";
import BlogContent from "@/components/blog/BlogContent";

export const metadata: Metadata = {
  title: "Industry Insights & Tech Strategics | EstateForge",
  description: "Technical guides, AI strategies, and market trends for Delhi NCR real estate agencies.",
};

export const revalidate = 3600; // 1 hour

export default async function BlogPage() {
  let posts: any[] = [];
  try {
    posts = await client.fetch(allPostsQuery);
  } catch (err) {
    console.error("Sanity fetch error:", err);
  }

  if (!posts || posts.length === 0) {
    posts = [
      {
        title: "The Architecture of Scale",
        slug: { current: "architecture-of-scale" },
        publishedAt: new Date().toISOString(),
        excerpt: "Analyzing the technical infrastructure required for luxury real estate agencies to dominate the NCR market.",
        mainImage: null,
        categories: [{ title: "Infrastructure" }]
      },
      {
        title: "AI Lead Routing: From 60% Leakage to 0%",
        slug: { current: "ai-lead-routing-strategy" },
        publishedAt: new Date().toISOString(),
        excerpt: "How we implemented automated lead scoring and instant WhatsApp triggers to eliminate database decay.",
        mainImage: null,
        categories: [{ title: "Automation" }]
      },
      {
        title: "SEO for Gurugram Luxury Real Estate",
        slug: { current: "seo-gurugram-luxury" },
        publishedAt: new Date().toISOString(),
        excerpt: "A deep dive into high-intent keyword mapping for Delhi NCR's most exclusive residential sectors.",
        mainImage: null,
        categories: [{ title: "SEO" }]
      }
    ];
  }

  return <BlogContent posts={posts} />;
}

