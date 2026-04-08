import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | EstateForge",
  description: "Our commitment to protecting your agency's data and privacy.",
};

const PrivacyPage = () => {
  const sections = [
    {
      title: "Data Collection",
      content: "We collect information necessary to provide specialized real estate technical services, including contact details and agency metrics required for performance optimization."
    },
    {
      title: "Utilization",
      content: "Your data is used exclusively to enhance infrastructure performance, lead conversion accuracy, and individualized CRM automation strategies."
    },
    {
      title: "Protection",
      content: "EstateForge employs enterprise-grade encryption and secure cloud-native protocols to ensure that agency intellectual property and client leads are protected at the highest tier."
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-xs font-bold uppercase tracking-[0.4em] text-primary mb-8">Protocol</h1>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-16 leading-none">
            PRIVACY <br />
            <span className="text-muted">POLICY.</span>
          </h2>

          <div className="space-y-16">
            {sections.map((section, i) => (
              <div key={i} className="border-t border-border-grey pt-12">
                <h3 className="text-xl font-bold mb-6 uppercase tracking-widest">{section.title}</h3>
                <p className="text-muted text-lg leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-24 pt-12 border-t border-border-grey">
            <p className="text-muted text-sm">
              Last Updated: April 2026
              <br />
              Contact: legal@estateforge.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
