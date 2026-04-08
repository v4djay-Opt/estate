"use client";

import React, { useRef, useMemo } from "react";
import {
  Cpu, Zap, Shield, Globe, Terminal,
  Code, Database, Layout, Cloud,
  Triangle, Wind, Atom, ShieldCheck,
  Cpu as NodeIcon, Server
} from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

const TechStack = () => {
  const container = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  const tech = useMemo(() => [
    { name: "React", icon: <Atom className="w-5 h-5" /> },
    { name: "Next.js", icon: <Cpu className="w-5 h-5" /> },
    { name: "Tailwind CSS", icon: <Wind className="w-5 h-5" /> },
    { name: "PHP", icon: <Code className="w-5 h-5" /> },
    { name: "Node.js", icon: <Zap className="w-5 h-5" /> },
    { name: "MySQL", icon: <Database className="w-5 h-5" /> },
    { name: "WordPress", icon: <Layout className="w-5 h-5" /> },
    { name: "Sanity CMS", icon: <Shield className="w-5 h-5" /> },
    { name: "Vercel", icon: <Triangle className="w-5 h-5" /> },
    { name: "AWS", icon: <Cloud className="w-5 h-5" /> },
    { name: "Cloudflare", icon: <ShieldCheck className="w-5 h-5" /> },
    { name: "REST APIs", icon: <Terminal className="w-5 h-5" /> },
    { name: "GSAP Physics", icon: <Zap className="w-5 h-5" /> },
    { name: "AWS Edge", icon: <Globe className="w-5 h-5" /> },
    { name: "Custom AI", icon: <Server className="w-5 h-5" /> },
  ], []);

  useGSAP(() => {
    if (!marqueeRef.current) return;

    // 1. Entrance animation for the branding text
    gsap.from(".tech-branding-left", {
      opacity: 0,
      x: -30,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top bottom-=100px",
      }
    });

    // 2. Infinite Scroll Marquee
    // We use a small timeout to ensure icons/layout are settled
    let marqueeTween: gsap.core.Tween;
    const handleEnter = () => marqueeTween?.pause();
    const handleLeave = () => marqueeTween?.play();

    const timer = setTimeout(() => {
      if (!marqueeRef.current) return;
      const marqueeWidth = marqueeRef.current.scrollWidth / 2;
      
      marqueeTween = gsap.to(marqueeRef.current, {
        x: -marqueeWidth,
        duration: 25, 
        ease: "none",
        repeat: -1,
      });

      marqueeRef.current.addEventListener("mouseenter", handleEnter);
      marqueeRef.current.addEventListener("mouseleave", handleLeave);
    }, 100);

    return () => {
      clearTimeout(timer);
      marqueeRef.current?.removeEventListener("mouseenter", handleEnter);
      marqueeRef.current?.removeEventListener("mouseleave", handleLeave);
      marqueeTween?.kill();
    };
  }, { scope: container });

  return (
    <section ref={container} className="py-24 bg-light-grey border-y border-border-grey overflow-hidden relative selection:bg-primary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
          
          {/* Static Branding (25%) */}
          <div className="tech-branding-left lg:w-[25%] flex flex-col gap-3 relative z-10">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary block">Engineered for Performance</span>
            <h4 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight leading-[1.1]">
              Our Elite <span className="text-muted">Technology Architecture</span>.
            </h4>
          </div>

          {/* Spacer (15%) - Desktop Only */}
          <div className="hidden lg:block lg:w-[15%]" aria-hidden="true" />

          {/* Marquee Slider (60%) */}
          <div className="lg:w-[60%] relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] py-4">
            <div 
              ref={marqueeRef}
              className="flex flex-nowrap gap-6 whitespace-nowrap w-fit px-8"
            >
              {/* First set */}
              {tech.map((item, i) => (
                <div 
                  key={`t1-${i}`} 
                  className="flex items-center gap-3 bg-white px-5 py-2.5 rounded-full border border-border-grey transition-all duration-500 hover:border-primary group hover:shadow-md hover:shadow-primary/5 cursor-default grayscale hover:grayscale-0 flex-shrink-0"
                >
                  <div className="text-foreground/40 group-hover:text-primary transition-colors duration-500 flex-shrink-0">
                     {item.icon}
                  </div>
                  <span className="text-xs font-bold text-foreground/60 group-hover:text-foreground tracking-tight whitespace-nowrap uppercase">
                     {item.name}
                  </span>
                </div>
              ))}
              
              {/* Duplicate set for looping */}
              {tech.map((item, i) => (
                <div 
                  key={`t2-${i}`} 
                  className="flex items-center gap-3 bg-white px-5 py-2.5 rounded-full border border-border-grey transition-all duration-500 hover:border-primary group hover:shadow-md hover:shadow-primary/5 cursor-default grayscale hover:grayscale-0 flex-shrink-0"
                >
                  <div className="text-foreground/40 group-hover:text-primary transition-colors duration-500 flex-shrink-0">
                     {item.icon}
                  </div>
                  <span className="text-xs font-bold text-foreground/60 group-hover:text-foreground tracking-tight whitespace-nowrap uppercase">
                     {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TechStack;
