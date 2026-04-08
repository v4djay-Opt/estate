"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

const Blueprint = () => {
  const container = useRef(null);

  useGSAP(() => {
    gsap.from(".blueprint-text", {
      y: 100,
      opacity: 0,
      duration: 1.5,
      stagger: 0.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%", // More forgiving trigger
      },
    });

    ScrollTrigger.refresh();
  }, { scope: container });

  return (
    <section ref={container} className="relative py-40 overflow-hidden bg-dark-base text-white">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[url('/logo-light.png')] bg-repeat bg-[length:200px_auto]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center lg:text-left">
          <span className="blueprint-text text-xs font-bold uppercase tracking-widest text-primary mb-10 block">
            The NCR Strategy
          </span>
          
          <h3 className="blueprint-text text-4xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-12">
            Helping Gurugram's elite <br />
            agencies <span className="text-white/40">dominate the skyline.</span>
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-12">
              <p className="blueprint-text text-xl md:text-2xl text-white/60 leading-relaxed font-medium max-w-4xl mx-auto lg:mx-0">
                We don't just build websites. We engineer the digital infrastructure required to position your agency as the absolute authority in the local luxury market.
              </p>
            </div>
            
            <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-12 pt-10">
              <div className="blueprint-text p-10 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-3xl group hover:border-primary transition-all duration-500">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-primary mb-6">
                  <span>Market Share Acceleration</span>
                  <span className="text-white group-hover:text-primary transition-colors">+35% YoY</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-[75%] h-full bg-primary shadow-[0_0_15px_rgba(201,169,110,0.5)] transition-all duration-1000" />
                </div>
              </div>

              <div className="blueprint-text flex items-center justify-center lg:justify-end">
                <Link
                  href="/contact"
                  className="w-full lg:w-auto inline-flex items-center justify-center gap-4 bg-primary text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-primary-hover shadow-xl shadow-primary/20 transition-all duration-300"
                >
                  Request Strategic Roadmap
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blueprint;
