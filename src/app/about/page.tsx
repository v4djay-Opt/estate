import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "Our Mission & Story | EstateForge",
  description: "Founded on the technical observation that elite real estate agencies were using outdated tools. We build the future of real estate sales infrastructure.",
};

export default function AboutPage() {
  return <AboutContent />;
}

