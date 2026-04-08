import type { Metadata } from "next";
import ServicesContent from "@/components/services/ServicesContent";

export const metadata: Metadata = {
  title: "Precision Real Estate Tech Services | EstateForge",
  description: "From custom property portals to AI-driven CRM automation. Explore our results-centric services for real estate agencies.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}

