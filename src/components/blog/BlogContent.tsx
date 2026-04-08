"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/client";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, ArrowRight, Search } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface BlogContentProps {
  posts: any[];
}

const BlogContent = ({ posts }: BlogContentProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (post.excerpt && post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  useGSAP(() => {
    gsap.from(".reveal-item", {
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".blog-grid",
        start: "top 90%",
      },
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="bg-background pt-32 pb-40 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header Section */}
        <div className="max-w-4xl mb-24">
          <span className="text-[10px] font-black text-accent-gold uppercase tracking-[0.4em] mb-8 block border-l-2 border-accent-gold pl-4">Knowledge Ledger</span>
          <h1 className="text-5xl md:text-8xl font-black text-foreground tracking-tighter leading-[0.9] mb-10 uppercase">
            Technical insights for <br />
            <span className="text-muted/40 text-4xl md:text-6xl font-medium lowercase italic">real estate innovators.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted leading-relaxed max-w-3xl font-medium">
            Technical strategies, AI automation frameworks, and market trends specifically for the NCR luxury market.
          </p>
        </div>

        {/* Live Search Bar */}
        <div className="mb-20 max-w-2xl relative group">
          <input
            type="text"
            placeholder="Search technical insights..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-cursor="view"
            className="w-full bg-white border border-border-grey px-10 py-6 rounded-full text-lg font-bold text-foreground placeholder:text-muted/30 focus:outline-none focus:border-primary transition-all shadow-sm group-hover:shadow-xl group-hover:shadow-primary/5"
          />
          <div className="absolute right-8 top-1/2 -translate-y-1/2 text-muted/20 group-hover:text-primary transition-colors">
            <Search className="w-6 h-6" />
          </div>
        </div>

        {/* Article Grid */}
        {filteredPosts.length > 0 ? (
          <div className="blog-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredPosts.map((post: any) => (
              <Link
                key={post.slug.current}
                href={`/blog/${post.slug.current}`}
                data-cursor="view"
                className="reveal-item group flex flex-col bg-white border border-border-grey rounded-[3rem] overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-700 h-full"
              >
                {/* Image Section */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/20 to-transparent z-10" />
                  {post.mainImage ? (
                    <Image
                      src={urlFor(post.mainImage).url()}
                      alt={post.title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-light-grey flex items-center justify-center p-8">
                       <img src={`/images/home/project-${(Math.floor(Math.random() * 4) + 1)}.jpg`} alt="" className="w-full h-full object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-1000" />
                    </div>
                  )}
                  {/* Category Badge */}
                  {post.categories && post.categories[0] && (
                    <div className="absolute top-6 left-6 bg-primary text-white font-bold text-[10px] uppercase tracking-widest px-5 py-2 rounded-full z-20 shadow-xl">
                      {post.categories[0].title}
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-10 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-muted text-[10px] font-bold uppercase tracking-widest mb-6 border-b border-light-grey pb-4">
                    <Calendar className="w-3 h-3 text-primary" />
                    {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-6 tracking-tight leading-snug group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed font-bold line-clamp-3 mb-10">
                    {post.excerpt || "Strategic analysis of high-impact real estate technical architecture and automation."}
                  </p>
                  
                  <div className="mt-auto flex items-center justify-between group/btn">
                    <span className="text-sm font-bold text-foreground group-hover/btn:text-primary transition-colors uppercase tracking-widest">
                      Technical Article
                    </span>
                    <div className="w-10 h-10 rounded-full bg-light-grey flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:text-white transition-all duration-500">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-40 text-center animate-in fade-in duration-700">
            <h3 className="text-3xl font-bold text-foreground mb-4 uppercase tracking-tighter">No technical insights found</h3>
            <p className="text-muted max-w-sm mx-auto font-medium">Try broadening your technical parameters or search for general architecture items.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogContent;
