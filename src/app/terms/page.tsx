import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | EstateForge",
  description: "Guidelines and protocols for the technical partnership between EstateForge and your agency.",
};

const TermsPage = () => {
  const terms = [
    {
      title: "Service Scope",
      content: "EstateForge provides technical infrastructure, CRM automation, and performance marketing optimization specifically for real estate agencies in Gurugram & Delhi NCR."
    },
    {
      title: "Intellectual Property",
      content: "All codebase, CRM structures, and digital strategies developed remain the property of the commissioning agency, while the core infrastructure frameworks are licensed for use."
    },
    {
      title: "Platform Usage",
      content: "Users are required to adhere to the designated technical protocols to ensure the high-performance integrity of the 'Optimax' system."
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-xs font-bold uppercase tracking-[0.4em] text-primary mb-8">Protocol</h1>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-16 leading-none">
            TERMS OF <br />
            <span className="text-muted">SERVICE.</span>
          </h2>

          <div className="space-y-16">
            {terms.map((term, i) => (
              <div key={i} className="border-t border-border-grey pt-12">
                <h3 className="text-xl font-bold mb-6 uppercase tracking-widest">{term.title}</h3>
                <p className="text-muted text-lg leading-relaxed">{term.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-24 pt-12 border-t border-border-grey">
            <p className="text-muted text-sm italic">
              Governing Law: Jurisdictions within the Territory of India (NCT of Delhi/Haryana).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
