import type { Metadata } from "next";
import ContactContent from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Book a Technical Audit | EstateForge",
  description: "Schedule a high-intensity technical consultation for your real estate agency. Gurugram HO / Zoom availability.",
};

export default function ContactPage() {
  return <ContactContent />;
}

