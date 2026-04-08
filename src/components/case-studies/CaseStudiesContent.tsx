"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/client";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface CaseStudiesContentProps {
  caseStudies: any[];
}

const CaseStudiesContent = ({ caseStudies }: CaseStudiesContentProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  // Get unique categories
  const categories = ["All", ...Array.from(new Set(caseStudies.flatMap(project => 
    project.categories?.map((cat: any) => cat.title) || []
  )))];

  const filteredProjects = activeCategory === "All" 
    ? caseStudies 
    : caseStudies.filter(project => 
        project.categories?.some((cat: any) => cat.title === activeCategory)
      );

  useGSAP(() => {
    // Grid entrance
    gsap.from(".reveal-item", {
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".project-grid",
        start: "top 90%",
      },
    });
  }, { scope: containerRef });

  // Filtering animation
  useEffect(() => {
    gsap.fromTo(".reveal-item", 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, stagger: 0.05, duration: 0.5, ease: "power2.out" }
    );
  }, [activeCategory]);

  return (
    <div ref={containerRef} className="bg-background pt-32 pb-40 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header Section */}
        <div className="max-w-4xl mb-24">
          <span className="text-[10px] font-black text-accent-gold uppercase tracking-[0.4em] mb-8 block border-l-2 border-accent-gold pl-4">Success Verification</span>
          <h1 className="text-5xl md:text-8xl font-black text-foreground tracking-tighter leading-[0.9] mb-10 uppercase">
            Measurable results for <br />
            <span className="text-muted/40 text-4xl md:text-6xl font-medium lowercase italic">elite real estate agencies.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted leading-relaxed max-w-3xl font-medium">
            Strategic technical deployments resulting in documented revenue growth and operational velocity.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-20 flex flex-wrap gap-4 border-b border-light-grey pb-8">
           {categories.map((cat: any) => (
             <button
               key={cat}
               onClick={() => setActiveCategory(cat)}
               data-cursor="view"
               className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 border ${
                 activeCategory === cat 
                 ? "bg-dark-base text-white border-dark-base shadow-xl" 
                 : "bg-white text-muted/60 border-border-grey hover:border-accent-gold hover:text-accent-gold"
               }`}
             >
               {cat}
             </button>
           ))}
        </div>

        {/* Project Grid */}
        <div className="project-grid grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredProjects.map((project: any) => (
            <Link
              key={project.slug.current}
              href={`/case-studies/${project.slug.current}`}
              data-cursor="view"
              className="reveal-item group flex flex-col bg-white border border-border-grey rounded-[3rem] overflow-hidden hover:shadow-2xl transition-all duration-700 h-full"
            >
              {/* Image Section */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/20 to-transparent z-10" />
                <Image
                  src={urlFor(project.mainImage).url()}
                  alt={project.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                />
                {/* Result Badge */}
                {project.results?.[0] && (
                  <div className="absolute top-8 left-8 bg-primary text-white font-black text-xs px-6 py-2 rounded-full z-20 shadow-xl">
                    {project.results[0].value} {project.results[0].label}
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="p-10 md:p-14 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-accent-gold text-[10px] font-black uppercase tracking-[0.3em] mb-6 border-b border-light-grey pb-4">
                  {project.client} <span className="text-muted/20">/</span> Case Study
                </div>
                <h3 className="text-3xl md:text-5xl font-black text-foreground mb-8 tracking-tighter leading-[0.9] group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                {/* Visual result overview */}
                <div className="grid grid-cols-2 gap-6 mt-auto border-t border-light-grey pt-8">
                  {project.results?.slice(0, 2).map((res: any, idx: number) => (
                    <div key={idx}>
                      <div className="text-lg font-black text-foreground font-sans tracking-tighter">{res.value}</div>
                      <div className="text-[8px] uppercase tracking-widest text-muted font-black">{res.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 flex items-center justify-between group/btn">
                  <span className="text-sm font-bold text-foreground group-hover/btn:text-primary transition-colors">
                    View Execution Detail
                  </span>
                  <div className="w-12 h-12 rounded-full bg-light-grey flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:text-white transition-all duration-500">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CaseStudiesContent;
