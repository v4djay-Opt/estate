"use client";

import React, { useRef } from "react";
import { ArrowRight, Trophy, Target, Shield } from "lucide-react";
import Link from "next/link";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutContent = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const values = [
    {
      title: "Luxury Precision",
      desc: "Delivering digital solutions that match the prestige of Gurugram's elite real estate sector.",
      icon: <Trophy className="w-6 h-6" />,
    },
    {
      title: "Data-Driven Growth",
      desc: "Every design choice and technical feature is measured by its ability to generate high-value leads.",
      icon: <Target className="w-6 h-6" />,
    },
    {
      title: "Agency Scalability",
      desc: "Our tech stacks are designed to grow with your team, from solo agency to market giant.",
      icon: <Shield className="w-6 h-6" />,
    },
  ];

  const stats = [
    { label: "Partner Agencies", value: "50+" },
    { label: "Successful Portals", value: "120+" },
    { label: "Lead Growth", value: "240%" },
    { label: "Expert Developers", value: "12" },
  ];

  useGSAP(() => {
    gsap.from(".reveal-item", {
      scrollTrigger: {
        trigger: ".reveal-item",
        start: "top 90%",
      },
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
    });

    gsap.from(".stat-card", {
      scrollTrigger: {
        trigger: ".stat-grid",
        start: "top 85%",
      },
      scale: 0.9,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out",
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="bg-background pt-32 pb-40 min-h-screen">
      <div className="container mx-auto px-4 md:px-6 text-foreground">
        {/* Institutional Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-40">
          <div className="lg:col-span-7 reveal-item">
            <span className="text-xs font-bold text-primary uppercase tracking-widest mb-6 block border-l-2 border-primary pl-4">Our Philosophy</span>
            <h1 className="text-4xl md:text-7xl font-bold text-foreground tracking-tight leading-tight mb-8">
              Engineering the <br />
              <span className="text-primary italic">future of real estate.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted leading-relaxed mb-12 font-medium max-w-2xl">
              Founded in Delhi NCR, EstateForge was built on a simple observation: elite agencies were being held back by mediocre technical infrastructure.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link
                href="/services"
                className="bg-primary text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-primary-hover shadow-xl shadow-primary/20 transition-all duration-300"
              >
                Our Strategic Pillars
              </Link>
              <Link
                href="/services"
                className="text-foreground text-lg font-bold hover:text-primary transition-colors flex items-center gap-2"
              >
                Explore Services
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          <div className="lg:col-span-5 reveal-item relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-border-grey shadow-2xl relative group">
              <img 
                src="/images/about/hq.jpg" 
                alt="EstateForge Headquarters" 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay group-hover:bg-transparent transition-colors" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] aspect-square bg-primary/5 rounded-full blur-[100px] -z-10" />
          </div>
        </div>

        {/* Stats Row */}
        <div className="stat-grid grid grid-cols-2 lg:grid-cols-4 gap-px bg-border-grey border border-border-grey mb-40 overflow-hidden rounded-[2.5rem]">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card bg-white p-12 text-center group">
              <div className="text-4xl md:text-6xl font-bold text-foreground mb-3 tracking-tight group-hover:text-primary transition-colors duration-500">{stat.value}</div>
              <div className="text-[11px] uppercase tracking-widest text-muted font-bold">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mission & Values */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 mb-40">
          <div className="lg:col-span-6 reveal-item">
            <span className="text-xs font-bold uppercase tracking-widest text-primary mb-6 block">Our Mission</span>
            <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-10 tracking-tight leading-tight">
              An unwavering commitment <br />
              to <span className="text-primary">technical integrity.</span>
            </h3>
            <div className="space-y-8">
              <p className="text-lg text-muted leading-relaxed font-medium">
                Gurugram and Delhi NCR represent one of the most competitive luxury environments globally. Our mission is to ensure your agency has the technical ammunition needed to dominate.
              </p>
              <p className="text-lg text-muted leading-relaxed font-medium">
                We empower real estate leaders to transition from passive web presence to automated digital sales engines that convert opportunity into equity.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 gap-6">
            {values.map((value, i) => (
              <div key={i} className="bg-light-grey p-10 rounded-[2.5rem] border border-border-grey group hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500">
                <div className="flex items-start gap-8">
                  <div className="w-14 h-14 shrink-0 flex items-center justify-center bg-white border border-border-grey text-primary rounded-2xl group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                    {value.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground mb-3 tracking-tight">{value.title}</h4>
                    <p className="text-muted text-sm leading-relaxed font-medium">{value.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="bg-dark-base text-white p-12 md:p-24 rounded-[4rem] relative overflow-hidden group">
          <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
             <h3 className="text-3xl md:text-6xl font-bold leading-tight mb-10">
               Building the future of <br />
               <span className="text-white/40">institutional sales tech.</span>
             </h3>
             <Link
                href="/contact"
                className="bg-primary text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-primary-hover shadow-xl shadow-primary/20 transition-all duration-300"
              >
                Request Consultation
              </Link>
          </div>
          <div className="absolute top-1/2 right-0 -translate-y-1/2 p-20 opacity-[0.02] pointer-events-none group-hover:scale-110 transition-transform duration-1000">
            <img src="/logo-light.png" alt="" className="h-64 object-contain" />
          </div>
        </div>
      </div>
      <WhatsAppButton />
    </div>
  );
};

export default AboutContent;
