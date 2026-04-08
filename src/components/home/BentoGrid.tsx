"use client";

import React, { useRef } from "react";
import { Globe, BarChart, Smartphone, Server, ArrowRight } from "lucide-react";
import Link from "next/link";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

const BentoGrid = () => {

  const sectionRef = useRef(null);
  const triggerRef = useRef(null);

  const services = [
    {
      title: "Web & Portals",
      desc: "High-performance property portals with advanced search and indexable URLs.",
      icon: <Globe className="w-8 h-8 text-foreground" />,
      tag: "Development",
      image: "/images/expertise_web_portal_1775300212360.png",
    },
    {
      title: "CRM Integration",
      desc: "Automated lead tracking and agent workflows to capture every opportunity.",
      icon: <BarChart className="w-8 h-8 text-foreground" />,
      tag: "Automation",
      image: "/images/expertise_crm_automation_1775300227481.png",
    },
    {
      title: "Content Engine",
      desc: "AI-assisted content creation for blog and social presence.",
      icon: <Smartphone className="w-8 h-8 text-foreground" />,
      tag: "AI / Marketing",
      image: "/images/expertise_content_engine_1775300246842.png",
    },
    {
      title: "Cloud Services",
      desc: "Ultra-fast hosting and 24/7 technical monitoring for zero downtime.",
      icon: <Server className="w-8 h-8 text-foreground" />,
      tag: "Infrastructure",
      image: "/images/expertise_cloud_infra_1775300265704.png",
    },
  ];

  useGSAP(() => {
    // Safety check: Ensure ScrollTrigger is registered
    gsap.registerPlugin(ScrollTrigger);

    // Staggered entrance for cards using fromTo for stability
    gsap.fromTo(".service-card", 
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top bottom-=100px",
          toggleActions: "play none none none",
        },
      }
    );

    // Refresh after a small delay to catch late layout shifts
    setTimeout(() => ScrollTrigger.refresh(), 1000);
  }, { scope: triggerRef });

  return (
    <section ref={triggerRef} className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Heading */}
        <div className="max-w-4xl mb-24">
          <span className="text-[10px] font-black text-accent-gold uppercase tracking-[0.4em] mb-8 block border-l-2 border-accent-gold pl-4">Institutional Expertise</span>
          <h3 className="text-5xl md:text-8xl font-black text-foreground tracking-tighter leading-[0.9] mb-10 uppercase">
            Digital solutions for the <br />
            <span className="text-muted/40 text-4xl md:text-6xl font-medium lowercase italic">next generation.</span>
          </h3>
          <p className="text-xl md:text-2xl text-muted leading-relaxed max-w-3xl font-medium">
            We provide a complete ecosystem of tools designed specifically for Gurugram and Delhi NCR's luxury agencies.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <div 
              key={i} 
              data-cursor="view"
              className="service-card group p-10 rounded-[2.5rem] bg-light-grey border border-border-grey hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 cursor-default relative overflow-hidden"
            >
              {/* Background Mockup Image (Subtle) */}
              <div className="absolute bottom-0 right-0 w-1/2 h-1/2 opacity-0 group-hover:opacity-10 translate-y-10 group-hover:translate-y-0 transition-all duration-700 pointer-events-none">
                <img 
                  src={service.image} 
                  alt="" 
                  className="w-full h-full object-cover rounded-tl-2xl border-t border-l border-border-grey"
                />
              </div>

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white border border-border-grey flex items-center justify-center text-primary mb-10 group-hover:scale-110 transition-transform duration-500 shadow-sm">
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-4 tracking-tight leading-tight">
                  {service.title}
                </h4>
                <p className="text-muted text-base leading-relaxed mb-8 font-medium">
                  {service.desc}
                </p>
                <Link
                  href="/services"
                  data-cursor="view"
                  className="inline-flex items-center gap-2 text-sm font-bold text-foreground group-hover:text-primary transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Portfolio CTA */}
        <div className="mt-24 p-12 md:p-20 rounded-[3rem] bg-dark-base text-white relative overflow-hidden group">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h4 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                Ready to transform your <br /> agency's digital footprint?
              </h4>
              <p className="text-white/60 text-lg font-medium max-w-md">
                Join 50+ elite agencies who have scaled using our technical infrastructure.
              </p>
            </div>
            <div className="flex justify-start lg:justify-end">
              <Link
                href="/contact"
                className="bg-primary text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-primary-hover shadow-xl shadow-primary/20 transition-all duration-300"
              >
                Request Architecture Brief
              </Link>
            </div>
          </div>
          {/* Decorative Logo */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 p-20 opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform duration-1000">
            <img src="/logo-light.png" alt="" className="h-64 object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;

