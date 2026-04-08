import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookies Policy | EstateForge",
  description: "How we use analytics and technical cookies to optimize your platform's user experience.",
};

const CookiesPage = () => {
  const policies = [
    {
      title: "Technical Necessity",
      content: "These cookies are required for fundamental platform functions, including high-speed caching and secure login sessions for the agency's lead management systems."
    },
    {
      title: "Performance Metrics",
      content: "We use analytics cookies to monitor CPM/CPC performance and listing engagement, allowing for data-driven adjustments to your digital strategy."
    },
    {
      title: "Opt-Out Engine",
      content: "Agencies have the option to configure analytic tracking levels within the platform's settings to maintain their desired level of technical privacy."
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-xs font-bold uppercase tracking-[0.4em] text-primary mb-8">Protocol</h1>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-16 leading-none">
            COOKIES <br />
            <span className="text-muted">POLICY.</span>
          </h2>

          <div className="space-y-16">
            {policies.map((policy, i) => (
              <div key={i} className="border-t border-border-grey pt-12">
                <h3 className="text-xl font-bold mb-6 uppercase tracking-widest">{policy.title}</h3>
                <p className="text-muted text-lg leading-relaxed">{policy.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-24 pt-12 border-t border-border-grey text-center text-xs text-muted/30 tracking-widest uppercase">
            EstateForge Digital Infrastructure - NCR Real Estate Standards
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiesPage;
