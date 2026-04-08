"use client";

import React from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/client";

interface AuthorFooterProps {
  author: any;
  date: string;
}

const AuthorFooter = ({ author, date }: AuthorFooterProps) => {
  if (!author) return null;

  return (
    <div className="mt-20 pt-16 border-t border-light-grey animate-in fade-in duration-1000">
      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Author Image */}
        <div className="relative w-24 h-24 rounded-full overflow-hidden border border-border-grey shadow-xl">
          {author.image ? (
            <Image
              src={urlFor(author.image).url()}
              alt={author.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-light-grey flex items-center justify-center font-black text-muted text-2xl">
              {author.name?.charAt(0)}
            </div>
          )}
        </div>

        {/* Author Content */}
        <div className="flex-1 text-center md:text-left">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] text-accent-gold mb-2">Author Architecture</div>
          <h4 className="text-2xl font-black text-foreground mb-4 uppercase tracking-tighter">{author.name}</h4>
          <p className="text-sm text-muted leading-relaxed font-medium max-w-xl mb-6">
            {author.bio?.[0]?.children?.[0]?.text || "Technical lead specializing in real estate infrastructure and high-velocity digital systems for the NCR market."}
          </p>
          <div className="text-[10px] font-black uppercase tracking-widest text-muted/40">
            Published on {new Date(date).toLocaleDateString("en-IN", { month: "long", day: "numeric", year: "numeric" })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorFooter;
