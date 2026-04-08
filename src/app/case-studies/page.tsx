import type { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import { allCaseStudiesQuery } from "@/lib/queries";
import CaseStudiesContent from "@/components/case-studies/CaseStudiesContent";

export const metadata: Metadata = {
  title: "Proven Results & Transformation | EstateForge",
  description: "Deep dives into how we've scaled Delhi NCR real estate agencies through technical excellence.",
};

export const revalidate = 3600; // 1 hour

export default async function CaseStudiesPage() {
  let projects: any[] = [];
  try {
    projects = await client.fetch(allCaseStudiesQuery);
  } catch (err) {
    console.error("Sanity fetch error:", err);
  }

  if (!projects || projects.length === 0) {
    projects = [
      {
        title: "Digital Infrastructure for Luxury Re-Sales",
        client: "Varanasi Realty Group",
        slug: { current: "luxury-resale-infrastructure" },
        isFeatured: true,
        results: [
          { value: "+320%", label: "Lead Pipeline" },
          { value: "sub-1.4s", label: "Speed Index" }
        ],
        mainImage: null
      },
      {
        title: "Portfolio Portal for High-Value Listings",
        client: "NCR Estatemasters",
        slug: { current: "ncr-estatemasters-portal" },
        isFeatured: false,
        results: [
          { value: "48%", label: "Engagement" },
          { value: "12x", label: "Velocity" }
        ],
        mainImage: null
      },
      {
        title: "AI Automation for Commercial Agencies",
        client: "Delhi Hub Commercial",
        slug: { current: "delhi-hub-ai-automation" },
        isFeatured: false,
        results: [
          { value: "0%", label: "Lead Leakage" },
          { value: "80%", label: "Auto-Sequencing" }
        ],
        mainImage: null
      }
    ];
  }

  return <CaseStudiesContent projects={projects} />;
}

