"use client";

import React, { useRef } from "react";
import { Globe, BarChart, Smartphone, Server, Check, ArrowRight, Zap, Database, Cpu, ShieldCheck } from "lucide-react";
import Link from "next/link";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ServicesContent = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const services = [
    {
      title: "Layout Pack",
      price: "₹12,000",
      icon: <Smartphone className="w-8 h-8" />,
      image: "/images/services/strategy.png",
      accentBg: "group-hover:bg-primary",
      accentText: "text-primary",
      accentDot: "bg-primary",
      desc: "Ready-to-deploy architectural templates for rapid market entry.",
      features: [
        "Ready Template (1 hr deploy)",
        "5 Premium Layouts",
        "WhatsApp Integration",
        "Mobile Responsive",
        "Contact Form Engine",
      ],
    },
    {
      title: "Basic Custom",
      price: "₹25,000",
      icon: <Globe className="w-8 h-8" />,
      image: "/images/services/portal.png",
      accentBg: "group-hover:bg-primary",
      accentText: "text-primary",
      accentDot: "bg-primary",
      desc: "Tailored digital presence with custom layouts and core lead tracking.",
      features: [
        "Custom Architectural Site",
        "Search & Filter Engine",
        "Lead Form + Table",
        "SEO Clean-URLs",
        "3-4 Days Delivery",
      ],
    },
    {
      title: "Growth Engine",
      price: "₹45,000",
      icon: <BarChart className="w-8 h-8" />,
      image: "/images/services/crm.png",
      accentBg: "group-hover:bg-primary",
      accentText: "text-primary",
      accentDot: "bg-primary",
      isFeatured: true,
      badge: "Foundational Choice",
      desc: "The definitive real estate portal with full CRM and SEO dominance.",
      features: [
        "Pro Admin Panel",
        "Full CRM System",
        "Swiper + Gallery",
        "Amenities & RERA Focus",
        "5-6 Days Delivery",
      ],
    },
    {
      title: "Professional",
      price: "₹60,000",
      icon: <Zap className="w-8 h-8" />,
      image: "/images/services/infra.png",
      accentBg: "group-hover:bg-primary",
      accentText: "text-primary",
      accentDot: "bg-primary",
      desc: "Ultra-high performance with GSAP animations and comparison engines.",
      features: [
        "Everything in Growth",
        "GSAP Motion Design",
        "Property Compare Tool",
        "Blog Insights CMS",
        "PWA Transformation",
      ],
    },
    {
      title: "Business Elite",
      price: "₹75,000",
      icon: <Database className="w-8 h-8" />,
      image: "/images/services/crm.png",
      accentBg: "group-hover:bg-primary",
      accentText: "text-primary",
      accentDot: "bg-primary",
      desc: "Enterprise-grade Laravel architecture for intensive sales operations.",
      features: [
        "Laravel 11 Backend",
        "Redis Cache Layer",
        "Lead Auto-Assignment",
        "Agent Dashboard HUD",
        "Follow-up Calendar",
      ],
    },
    {
      title: "Enterprise API",
      price: "₹1,25,000",
      icon: <Cpu className="w-8 h-8" />,
      image: "/images/services/infra.png",
      accentBg: "group-hover:bg-dark-base",
      accentText: "text-dark-base",
      accentDot: "bg-dark-base",
      desc: "Decoupled Next.js architecture with full REST API and global scale.",
      features: [
        "Next.js Headless App",
        "Headless Laravel API",
        "Kanban Sales Pipeline",
        "WhatsApp API Direct",
        "REST API Ready",
      ],
    },
    {
      title: "Custom Architectural Strategy",
      price: "Bespoke Quote",
      icon: <ShieldCheck className="w-8 h-8" />,
      image: "/images/services/infra.png",
      accentBg: "group-hover:bg-primary",
      accentText: "text-primary",
      accentDot: "bg-primary",
      isCustom: true,
      desc: "Unique technical solutions for high-complexity agencies with non-standard scaling requirements.",
      features: [
        "Dedicated Technical Lead",
        "Custom API Connectors",
        "White-label Infrastructure",
        "24/7 Priority Ops",
        "Unlimited Revisions",
      ],
    },
  ];

  useGSAP(() => {
    // Hero Text Reveal
    const tl = gsap.timeline();
    tl.from(".reveal-text", {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: "power4.out",
    });

    // Cards Reveal
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: i * 0.1,
      });
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="bg-background pt-32 pb-40">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="max-w-4xl mb-32">
          <span className="reveal-text text-xs font-bold text-primary uppercase tracking-widest mb-6 block">Our Capabilities</span>
          <h1 className="reveal-text text-4xl md:text-7xl font-bold text-foreground tracking-tight leading-tight mb-8">
            Digital infrastructure for <br />
            <span className="text-primary">the next generation</span> of real estate.
          </h1>
          <p className="reveal-text text-xl md:text-2xl text-muted leading-relaxed max-w-3xl font-medium mb-12">
            Technical systems engineered specifically to position NCR's elite agencies as absolute market authorities.
          </p>
          <div className="reveal-text">
            <Link
              href="/contact"
              className="bg-primary text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-primary-hover shadow-xl shadow-primary/20 transition-all duration-300"
            >
              Request Strategic Audit
            </Link>
          </div>
        </div>

        {/* Services High-Impact Grid */}
        <div className="space-y-12">
          {services.filter(s => !s.isCustom).map((service: any, i: number) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="bg-white border border-border-grey p-10 md:p-20 rounded-[3rem] hover:shadow-2xl hover:shadow-primary/5 transition-all duration-700 group overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-16 h-16 bg-light-grey rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      {service.icon}
                    </div>
                    <div className="h-px w-20 bg-border-grey" />
                  </div>
                  
                  <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-8 tracking-tight">{service.title}</h3>
                  <p className="text-xl text-muted mb-12 leading-relaxed font-bold">
                    {service.desc}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 mb-12">
                    {service.features.map((feature: string, j: number) => (
                      <div key={j} className="flex items-center gap-3 text-sm font-bold text-foreground">
                        <Check className="w-4 h-4 text-primary" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-8 border-t border-border-grey pt-10">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-muted font-bold mb-1">Indicative Investment</div>
                      <div className="text-2xl font-bold text-foreground">{service.price}</div>
                    </div>
                    <Link
                      href="/contact"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-light-grey text-foreground px-8 py-4 rounded-full font-bold text-sm hover:bg-primary hover:text-white transition-all duration-300"
                    >
                      Inquire for Project
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 relative hidden lg:block overflow-hidden rounded-[2.5rem] border border-border-grey shadow-2xl">
                   <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
                   />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bespoke / Custom Transformation Section */}
        <div className="mt-20">
          <div className="bg-dark-base text-white p-12 md:p-24 rounded-[4rem] relative overflow-hidden group">
             <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                   <span className="text-xs font-bold uppercase tracking-widest text-primary mb-8 block">Custom Transformation</span>
                   <h3 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
                     Unique challenges <br />
                     demand <span className="text-white/40">bespoke architecture.</span>
                   </h3>
                   <p className="text-xl text-white/50 leading-relaxed font-medium mb-12 max-w-lg">
                     For high-complexity agencies requiring specialized integrations, white-label infrastructure, or deep architectural overhaul.
                   </p>
                   <Link
                    href="/contact"
                    className="bg-primary text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-primary-hover shadow-xl shadow-primary/20 transition-all duration-300"
                  >
                    Discuss Bespoke Project
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-6 opacity-40">
                   {[
                     "Architectural Strategy",
                     "Custom API Portals",
                     "Enterprise CRM Flow",
                     "Global Cloud Scaling",
                     "White-label Ops",
                     "Priority Engineering"
                   ].map((item, i) => (
                     <div key={i} className="flex items-center gap-3 text-sm font-bold tracking-tight">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_#C9A96E]" />
                        {item}
                     </div>
                   ))}
                </div>
             </div>
             {/* Decorative Background */}
             <div className="absolute top-1/2 right-0 -translate-y-1/2 p-20 opacity-[0.02] pointer-events-none group-hover:scale-110 transition-transform duration-1000">
               <img src="/logo-light.png" alt="" className="h-96 object-contain" />
             </div>
          </div>
        </div>
      </div>
      <WhatsAppButton />
    </div>
  );
};

export default ServicesContent;
