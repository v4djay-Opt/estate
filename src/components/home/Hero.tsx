"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

const Hero = () => {
  const container = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const projects = [
    { name: "Luxury Estate 1", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" },
    { name: "Luxury Estate 2", image: "https://images.unsplash.com/photo-1600607687940-c52fb0479997?auto=format&fit=crop&w=1200&q=80" },
    { name: "Luxury Estate 3", image: "https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&w=1200&q=80" },
    { name: "Luxury Estate 4", image: "https://images.unsplash.com/photo-1600585154526-990dcea464f9?auto=format&fit=crop&w=1200&q=80" }
  ];

  const duplicatedProjects = [...projects, ...projects, ...projects];

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Initial Headline Reveal
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(".hero-reveal", {
      x: -40,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15
    });

    // Parallax Rows Reveal - Optimized to trigger when Portfolio enters viewport
    gsap.to(row1Ref.current, {
      xPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: portfolioRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2
      }
    });

    gsap.to(row2Ref.current, {
      xPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: portfolioRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2
      }
    });

  }, { scope: container });

  return (
    <div ref={container} className="relative overflow-hidden">
      {/* 
          Maverin-Style Human Centric Hero
      */}
      <section className="relative h-screen flex items-center justify-center bg-black overflow-hidden">
        {/* Background Video with Neutral Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <video
            src="/images/hero-bg.mp4"
            autoPlay
            muted
            loop
            className="w-full h-full object-cover opacity-60"
          />
          {/* Neutral Dark Fade Overlay (No Blue) */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70 z-10" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-20 text-center">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="hero-reveal inline-flex items-center justify-center gap-4">
              <span className="text-xs md:text-sm font-bold text-white uppercase tracking-[0.4em] opacity-90 border-x border-primary/50 px-6 py-1">
                Elite Digital Presence
              </span>
            </div>

            <h1 className="hero-reveal text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
              Websites <br />
              <span className="text-primary italic">That Drive Revenue</span>
            </h1>

            <p className="hero-reveal text-lg md:text-xl text-white/80 font-medium max-w-2xl mx-auto leading-relaxed">
              We empower elite real estate agencies with speculative technical authority, 
              turning digital platforms into revenue-generating assets.
            </p>

            <div className="hero-reveal pt-8 flex flex-col md:flex-row items-center justify-center gap-6">
              <Link
                href="/services"
                className="inline-flex items-center gap-4 bg-primary text-white px-12 py-6 rounded-full font-bold text-lg hover:bg-primary-hover shadow-2xl shadow-primary/20 group transition-all duration-300"
              >
                Explore Services
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all">
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
              
              <Link
                href="/contact"
                className="text-white font-bold text-lg hover:text-primary transition-colors flex items-center gap-2 group"
              >
                Get a Free Audit
                <span className="w-8 h-[1px] bg-white group-hover:bg-primary group-hover:w-12 transition-all" />
              </Link>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20">
           <div className="flex flex-col items-center gap-4 animate-bounce opacity-50">
              <span className="text-[10px] text-white uppercase tracking-[0.4em]">Scroll</span>
              <div className="w-[1px] h-10 bg-gradient-to-b from-white to-transparent" />
           </div>
        </div>
      </section>

      {/* 
          Azuro-Style Portfolio Reveal (Scroll to Slide)
      */}
      <section ref={portfolioRef} className="relative py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-6 mb-16 text-left">
           <h2 className="text-sm font-black text-primary uppercase tracking-[0.3em] mb-4">Our Portfolio Showcase</h2>
           <p className="text-4xl md:text-5xl font-bold text-[#0F172A]">Engineered for Performance</p>
        </div>

        {/* Sliding Cards Container with Scoped Gradient Masks */}
        <div className="relative w-full">
          {/* Scoped Gradient Masks (Affecting only the slides) */}
          <div className="absolute top-0 left-0 h-full w-[15%] bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 right-0 h-full w-[15%] bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />

          <div className="space-y-12">
            {/* Row 1 */}
            <div 
              ref={row1Ref}
              className="flex gap-8 lg:gap-6"
              style={{ width: "max-content", transform: "translateX(0)" }}
            >
              {duplicatedProjects.map((p, i) => (
                <div 
                  key={i} 
                  className="w-[85vw] md:w-[50vw] lg:w-[22vw] bg-white rounded-[2rem] overflow-hidden border-[12px] border-white shadow-2xl transition-all duration-700 hover:-translate-y-2"
                >
                   <img src={p.image} alt={p.name} className="w-full h-full object-cover aspect-[3/2]" />
                </div>
              ))}
            </div>

            {/* Row 2 */}
            <div 
              ref={row2Ref}
              className="flex gap-8 lg:gap-6"
              style={{ width: "max-content", transform: "translateX(-20%)" }}
            >
              {[...duplicatedProjects].reverse().map((p, i) => (
                <div 
                  key={i} 
                  className="w-[85vw] md:w-[50vw] lg:w-[22vw] bg-white rounded-[2rem] overflow-hidden border-[12px] border-white shadow-2xl transition-all duration-700 hover:-translate-y-2"
                >
                   <img src={p.image} alt={p.name} className="w-full h-full object-cover aspect-[3/2]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
