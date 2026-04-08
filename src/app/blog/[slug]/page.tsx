import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { client, urlFor } from "@/sanity/lib/client";
import { postBySlugQuery } from "@/lib/queries";
import { Calendar, User, Clock, ChevronRight, Share2, Globe, MessageSquare } from "lucide-react";
import PortableText from "@/components/content/PortableText";
import AuthorFooter from "@/components/blog/AuthorFooter";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const post = await client.fetch(postBySlugQuery, { slug: params.slug });
  if (!post) return { title: "Article Not Found | EstateForge" };

  return {
    title: `${post.title} | EstateForge Insights`,
    description: post.excerpt || `Technical deep-dive: ${post.title}`,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await client.fetch(postBySlugQuery, { slug: params.slug });

  if (!post) {
    notFound();
  }

  return (
    <article className="bg-background pt-32 pb-40 min-h-screen">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 mb-12 text-[10px] font-black uppercase tracking-[0.3em] text-muted/40 animate-in fade-in duration-500">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">Technical Insight</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content Column */}
          <div className="lg:col-span-8">
            <h1 className="text-4xl md:text-7xl font-black text-foreground tracking-tighter leading-[0.95] mb-12 uppercase animate-in fade-in slide-in-from-bottom-4 duration-700">
              {post.title}
            </h1>

            {/* Meta Stats */}
            <div className="flex flex-wrap items-center gap-10 mb-16 border-y border-light-grey py-8 border-opacity-50">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted">
                <Calendar className="w-3.5 h-3.5 text-primary" />
                {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted">
                <Clock className="w-3.5 h-3.5 text-primary" />
                7 Min Read
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted">
                <User className="w-3.5 h-3.5 text-primary" />
                {post.author?.name || "EstateForge Intelligence"}
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative aspect-[16/9] rounded-[3rem] overflow-hidden mb-16 shadow-2xl border border-border-grey group bg-light-grey">
              {post.mainImage && (
                <Image
                  src={urlFor(post.mainImage).url()}
                  alt={post.title}
                  fill
                  priority
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                />
              )}
            </div>

            {/* Content Body */}
            <div className="prose-container max-w-none prose prose-lg prose-slate">
              <div className="animate-in fade-in duration-1000 delay-300">
                <PortableText value={post.body} />
              </div>
              
              {/* Author Specific Component */}
              <AuthorFooter author={post.author} date={post.publishedAt} />

              {/* Social Share Section */}
              <div className="mt-16 pt-16 border-t border-light-grey flex flex-col sm:flex-row items-center justify-between gap-8 mb-10">
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground mb-1">Impact Vectors</h4>
                  <p className="text-xs text-muted font-medium">Distribute this technical insight across your network.</p>
                </div>
                <div className="flex items-center gap-4">
                  {[
                    { icon: <MessageSquare className="w-4 h-4" />, label: "WhatsApp" },
                    { icon: <Globe className="w-4 h-4" />, label: "Public" },
                    { icon: <Share2 className="w-4 h-4" />, label: "Network" },
                  ].map((btn, i) => (
                    <button
                      key={i}
                      data-cursor="view"
                      className="w-12 h-12 rounded-full border border-border-grey flex items-center justify-center text-muted hover:text-accent-gold hover:border-accent-gold hover:shadow-xl transition-all duration-300 bg-white"
                    >
                      {btn.icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            <div className="sticky top-32 space-y-12">
              <div className="bg-dark-base rounded-[3rem] p-10 text-white shadow-2xl border border-white/10 group overflow-hidden relative">
                <div className="relative z-10">
                  <h4 className="text-[10px] font-black text-accent-gold uppercase tracking-[0.4em] mb-8 border-l border-accent-gold pl-4">Strategic Vectors</h4>
                  <p className="text-sm text-white/50 leading-relaxed mb-10 font-medium">
                    Our infrastructure solutions are engineered to handle the specific scaling requirements of high-volume real estate agencies.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-primary-hover transition-all duration-300 shadow-xl shadow-primary/20"
                  >
                    Discuss Technical Strategy
                  </Link>
                </div>
                {/* Decorative background logo */}
                <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:scale-110 transition-transform duration-1000">
                   <img src="/logo-light.png" alt="" className="w-32 h-32 object-contain" />
                </div>
              </div>

              <div className="bg-light-grey rounded-[3rem] p-10 border border-border-grey">
                <h4 className="text-[10px] font-black text-foreground uppercase tracking-[0.4em] mb-8">Article Classification</h4>
                <div className="flex flex-wrap gap-2">
                  {post.categories?.map((cat: any) => (
                    <span key={cat.title} className="bg-white border border-border-grey text-[8px] font-black uppercase tracking-widest px-4 py-2 rounded-full text-muted">
                      {cat.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
