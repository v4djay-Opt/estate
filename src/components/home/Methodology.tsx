"use client";

import React, { useRef } from "react";
import { Search, PenTool, Rocket, ArrowRight } from "lucide-react";
import Link from "next/link";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

const Methodology = () => {
  const container = useRef(null);

  const steps = [
    {
      id: "01",
      title: "Discovery",
      desc: "Deep research into your agency's unique market position and audience behavior.",
      icon: <Search className="w-6 h-6" />,
    },
    {
      id: "02",
      title: "Architecture",
      desc: "Engineering a scalable technical foundation using Next.js and high-performance cloud infrastructure.",
      icon: <PenTool className="w-6 h-6" />,
    },
    {
      id: "03",
      title: "Deployment",
      desc: "High-octane launch followed by rapid iteration cycles to dominate the local search landscape.",
      icon: <Rocket className="w-6 h-6" />,
    },
  ];

  useGSAP(() => {
    gsap.from(".method-step", {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.3,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".method-grid",
        start: "top 85%", // More forgiving trigger
      },
    });

    ScrollTrigger.refresh();
  }, { scope: container });

  return (
    <section ref={container} className="relative py-40 overflow-hidden bg-white">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mb-24">
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-6 block">Execution Framework</span>
          <h3 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
            A proven methodology <br />
            <span className="text-muted text-3xl md:text-5xl font-medium">to market dominance.</span>
          </h3>
        </div>

        <div className="method-grid grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-border-grey -translate-y-1/2 hidden md:block z-0" />
          
          {steps.map((step, i) => (
            <div key={i} className="method-step group relative z-10">
              <div className="bg-white border border-border-grey p-10 rounded-[2.5rem] hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 group-hover:-translate-y-2">
                <div className="flex items-center justify-between mb-8">
                   <div className="w-14 h-14 bg-light-grey rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                     {step.icon}
                   </div>
                   <span className="text-4xl font-bold text-foreground/5 group-hover:text-primary/10 transition-colors duration-500">
                     {step.id}
                   </span>
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-4 tracking-tight">{step.title}</h4>
                <p className="text-muted leading-relaxed font-medium mb-8">
                  {step.desc}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-foreground group-hover:text-primary transition-colors"
                >
                  Explore Phase <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 flex justify-center">
          <Link
            href="/contact"
            className="bg-primary text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-primary-hover shadow-xl shadow-primary/20 transition-all duration-300"
          >
            Start Your Transformation
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
