import React from "react";
import { PortableText, PortableTextComponents } from "@portabletext/react";
import { urlFor } from "@/sanity/lib/client";
import Image from "next/image";

const components: PortableTextComponents = {
  types: {
    image: ({ value }: any) => {
      return (
        <div className="relative w-full aspect-video my-20 rounded-[3.5rem] overflow-hidden border border-foreground/5 shadow-sm bg-foreground/[0.02]">
          <Image
            src={urlFor(value).url()}
            alt="Content Graphic"
            fill
            className="object-cover filter grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </div>
      );
    },
  },
  block: {
    h2: ({ children }: any) => (
      <h2 className="text-4xl md:text-5xl font-black text-foreground mt-24 mb-10 tracking-tighter uppercase leading-[0.9]">
        <span className="text-accent-gold mr-4">//</span>
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-2xl md:text-3xl font-black text-foreground mt-16 mb-8 tracking-tighter uppercase">
        {children}
      </h3>
    ),
    normal: ({ children }: any) => (
      <p className="text-xl text-muted leading-relaxed mb-8 font-medium">
        {children}
      </p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="bg-foreground/[0.02] border-l-8 border-accent-gold p-12 my-16 rounded-r-[3rem] italic text-2xl text-foreground font-black tracking-tight leading-snug">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-none space-y-6 mb-12 text-muted pl-2">
        {children}
      </ul>
    ),
    listItem: ({ children }: any) => (
      <li className="flex items-start gap-4 text-lg font-medium leading-relaxed">
        <span className="mt-2.5 w-2 h-2 rounded-full bg-accent-gold shrink-0" />
        {children}
      </li>
    ),
  },
  marks: {
    strong: ({ children }: any) => <strong className="font-black text-foreground uppercase tracking-tight">{children}</strong>,
    em: ({ children }: any) => <em className="italic text-accent-gold font-bold">{children}</em>,
    link: ({ children, value }: any) => {
      const rel = !value.href.startsWith("/") ? "noreferrer noopener" : undefined;
      return (
        <a
          href={value.href}
          rel={rel}
          className="text-foreground font-black underline decoration-accent-gold decoration-4 underline-offset-8 hover:text-accent-gold transition-all"
        >
          {children}
        </a>
      );
    },
  },
};

export default function CustomPortableText({ value }: { value: any[] }) {
  return (
    <div className="max-w-none prose prose-slate">
      <PortableText value={value} components={components} />
    </div>
  );
}
