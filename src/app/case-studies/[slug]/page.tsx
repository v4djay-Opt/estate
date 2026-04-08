import React from "react";
import { client, urlFor } from "@/sanity/lib/client";
import { caseStudyBySlugQuery } from "@/lib/queries";
import { groq } from "next-sanity";
import Image from "next/image";

import Link from "next/link";
import { ArrowLeft, Target, Cpu, TrendingUp, Sparkles, ArrowRight } from "lucide-react";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import CustomPortableText from "@/components/content/PortableText";
import { notFound } from "next/navigation";

import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  let project: any;
  try {
    project = await client.fetch(caseStudyBySlugQuery, { slug });
  } catch (err) {
    console.error("Sanity fetch error:", err);
  }
  
  // Fallback for simulation mode (where client returns null or [])
  const isProjectEmpty = !project || (Array.isArray(project) && project.length === 0);

  if (isProjectEmpty && slug === "luxury-ncr-transformation") {
    return {
      title: "Digital Ecosystem Transformation | EstateForge",
      description: "Explore how we scaled a Luxury NCR Agency through technical excellence."
    };
  }

  if (isProjectEmpty) return { title: "Project Not Found" };

  return {
    title: `${project.title} for ${project.client} | EstateForge`,
    description: project.problem || `Explore how we scaled ${project.client} through technical excellence.`,
    openGraph: {
      images: project.projectImage ? [urlFor(project.projectImage).url()] : [],
    },
  };
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  let project: any;
  try {
    project = await client.fetch(caseStudyBySlugQuery, { slug });
  } catch (err) {
    console.error("Sanity fetch error:", err);
  }

  // Fallback for simulation mode (where client returns null or [])
  const isProjectEmpty = !project || (Array.isArray(project) && project.length === 0);

  if (isProjectEmpty && slug === "luxury-ncr-transformation") {
    project = {
      title: "Digital Ecosystem Transformation",
      client: "Luxury NCR Agency",
      results: [
        { value: "40%", label: "Lead Conversion" },
        { value: "sub-2s", label: "Speed Index" },
        { value: "10x", label: "Pipeline Velocity" },
        { value: "0%", label: "Lead Leakage" }
      ],
      problem: "A high-end real estate agency in Gurugram was losing 60% of their digital leads due to fragmented CRM systems and slow-loading property portals.",
      solution: [
        {
          _type: "block",
          children: [{ _type: "span", text: "We engineered a custom Next.js infrastructure tied to a high-octane Laravel 11 backend. This unified their lead capture and automated 80% of the follow-up sequence, resulting in institutional-grade listing dominance." }]
        }
      ],
      mainImage: null,
      gallery: []
    };
  }

  if (!project || (Array.isArray(project) && project.length === 0)) {
    notFound();
  }

  return (
    <div className="bg-background pt-40 pb-24 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        {/* Navigation / Back */}
        <div className="mb-16">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-3 text-accent-gold font-black uppercase tracking-[0.3em] text-[10px] hover:text-foreground transition-colors group border-l-4 border-accent-gold pl-4"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Verification Index
          </Link>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
          <div>
            <div className="inline-flex items-center gap-2 text-accent-gold font-black text-[10px] uppercase tracking-[0.4em] mb-10 border-l-2 border-accent-gold pl-4">
              Technical Verification
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-foreground tracking-tighter leading-[0.9] mb-8 uppercase">
              {project.title}
            </h1>
            <div className="text-[10px] font-black text-muted uppercase tracking-[0.3em] mb-12 flex items-center gap-4">
               <span className="w-8 h-px bg-muted/20" />
               {project.client}
            </div>
            
            {/* Main Result Cards - High Contrast Industrial */}
            <div className="grid grid-cols-2 gap-px bg-border-grey border border-border-grey rounded-[2rem] overflow-hidden">
              {project.results?.map((res: any, i: number) => (
                <div key={i} className="p-10 bg-white hover:bg-light-grey transition-colors duration-500">
                  <div className="text-4xl md:text-6xl font-black text-foreground font-sans mb-3 tracking-tighter">{res.value}</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-muted font-black">{res.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          {project.mainImage && (
            <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden border border-border-grey shadow-sm bg-light-grey">
              <Image
                src={urlFor(project.mainImage).url()}
                alt={project.title}
                fill
                className="object-cover filter contrast-[1.05] grayscale hover:grayscale-0 transition-all duration-1000"
                priority
              />
              <div className="absolute inset-0 bg-primary/5 mix-blend-multiply pointer-events-none" />
            </div>
          )}
        </div>

        {/* Content Section: Challenge / Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 mb-32">
          <div className="lg:col-span-8 space-y-24">
            <section>
              <h2 className="text-[10px] font-black text-accent-gold uppercase tracking-[0.4em] mb-10 flex items-center gap-3">
                <Target className="w-4 h-4" /> The Challenge
              </h2>
              <div className="text-2xl md:text-3xl text-muted leading-relaxed font-medium italic border-l-8 border-light-grey pl-10">
                "{project.problem}"
              </div>
            </section>

            <section>
              <h2 className="text-[10px] font-black text-accent-gold uppercase tracking-[0.4em] mb-10 flex items-center gap-3">
                <Cpu className="w-4 h-4" /> Technical Architecture
              </h2>
              <div className="max-w-none">
                <CustomPortableText value={project.solution} />
              </div>
            </section>
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-4 space-y-12">
            <div className="bg-white border border-border-grey p-12 rounded-[3.5rem] relative overflow-hidden group shadow-sm">
              <div className="absolute top-0 right-0 w-24 h-24 bg-light-grey rounded-bl-[3.5rem]" />
              <h3 className="text-[10px] font-black text-accent-gold uppercase tracking-[0.4em] mb-12">Industrial Impact</h3>
              <div className="space-y-12">
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 flex items-center justify-center border border-border-grey rounded-full group-hover:bg-foreground group-hover:text-background transition-all duration-500">
                    <TrendingUp className="w-5 h-5 text-muted group-hover:text-background transition-colors" />
                  </div>
                  <div>
                    <div className="text-foreground font-black text-sm uppercase tracking-tighter mb-2">Market Acceleration</div>
                    <div className="text-muted text-xs leading-relaxed font-medium">Achieved technical dominance in the NCR luxury sector through precision data-infrastructure.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-dark-base text-white rounded-[3.5rem] p-12 relative overflow-hidden group shadow-xl">
              <div className="relative z-10">
                <h4 className="text-2xl md:text-3xl font-bold text-white mb-6 uppercase tracking-tighter leading-[0.9]">Replicate these <br /><span className="text-primary italic">Results?</span></h4>
                <p className="text-white/50 mb-10 text-sm leading-relaxed font-medium">Leverage our high-octane engineering logic to accelerate your agency's digital market share.</p>
                <Link
                  href="/contact"
                  className="bg-primary text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-primary-hover transition-all duration-500 flex items-center justify-center gap-3"
                >
                  Start Your Project <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              {/* Logo watermark */}
              <div className="absolute -bottom-10 -right-10 opacity-[0.05] rotate-12 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
                <img src="/logo-light.png" alt="" className="h-48" />
              </div>
            </div>
          </div>
        </div>

        {/* Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {project.gallery.map((img: any, i: number) => (
              <div key={i} className="relative aspect-video rounded-[3rem] overflow-hidden border border-foreground/5 bg-foreground/[0.02] group">
                <Image
                  src={urlFor(img).url()}
                  alt={`Project Insight ${i}`}
                  fill
                  className="object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/10 transition-colors pointer-events-none" />
              </div>
            ))}
          </div>
        )}
      </div>
      <WhatsAppButton />
    </div>
  );
}

export async function generateStaticParams() {
  const projects = await client.fetch(groq`*[_type == "caseStudy"]{ "slug": slug.current }`);
  return projects.map((project: any) => ({
    slug: project.slug,
  }));
}
