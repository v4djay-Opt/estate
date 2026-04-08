import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import BentoGrid from "@/components/home/BentoGrid";
import Methodology from "@/components/home/Methodology";
import ClientSuccess from "@/components/home/ClientSuccess";
import Blueprint from "@/components/home/Blueprint";
import TechStack from "@/components/home/TechStack";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { ArrowRight, Zap, Target, Shield, Cpu } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fluid Motion Agency | EstateForge",
  description: "High-end digital infrastructure for the next generation of real estate agencies in Gurugram & Delhi NCR.",
};

export default function Home() {
  const valueProps = [
    {
      title: "PERFORMANCE",
      desc: "Sub-2s load times across all devices to maximize retention.",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      title: "PRECISION",
      desc: "Data-driven SEO strategies for NCR's luxury market segments.",
      icon: <Target className="w-6 h-6" />,
    },
    {
      title: "SECURITY",
      desc: "Enterprise-grade infrastructure that grows with your agency.",
      icon: <Shield className="w-6 h-6" />,
    },
    {
      title: "INTELLIGENCE",
      desc: "Automated listing descriptions and smart lead scoring.",
      icon: <Cpu className="w-6 h-6" />,
    },
  ];

  return (
    <div className="bg-background text-foreground selection:bg-foreground selection:text-background">
      <Hero />
      <TechStack />
      <BentoGrid />
      <Blueprint />
      <Methodology />
      <ClientSuccess />

      {/* Value Proposition Section - Sophisticated Contrast */}
      <section className="py-32 bg-dark-base text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-12 mb-20 text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-primary mb-6 block">Our Infrastructure</span>
              <h3 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-8">
                Digital systems engineered <br /> 
                <span className="text-white/40">for global scale.</span>
              </h3>
              <p className="text-xl text-white/50 max-w-2xl leading-relaxed font-medium mx-auto lg:mx-0">
                We bridge the gap between luxury real estate and technical excellence.
              </p>
            </div>
            
            <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {valueProps.map((prop, i) => (
                <div key={i} className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-primary transition-all duration-500">
                  <div className="mb-6 text-primary group-hover:scale-110 transition-transform duration-500">
                    {prop.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-4 tracking-tight">{prop.title}</h4>
                  <p className="text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors duration-500 font-medium">
                    {prop.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section - Clean & Persistent */}
      <section className="py-40 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-4xl md:text-7xl font-bold text-foreground tracking-tight mb-12 leading-tight">
              Ready to elevate your <br />
              <span className="text-muted">agency's results?</span>
            </h3>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/contact"
                className="bg-primary text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-primary-hover shadow-xl shadow-primary/20 transition-all duration-300"
              >
                Start Your Project
              </Link>
              
              <Link
                href="/case-studies"
                className="text-foreground text-lg font-bold hover:text-primary transition-colors flex items-center gap-2"
              >
                View Case Studies
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
}

