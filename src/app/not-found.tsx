import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-background min-h-screen flex items-center justify-center relative overflow-hidden text-center px-4">
      {/* Industrial Decorative Elements */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none overflow-hidden">
        <div className="text-[30vw] font-black tracking-tighter text-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          404
        </div>
      </div>
      
      <div className="relative z-10 max-w-2xl">
        <div className="inline-flex items-center gap-4 text-muted font-bold text-[10px] uppercase tracking-[0.4em] mb-12">
          Technical Error
        </div>
        
        <h1 className="text-6xl md:text-9xl font-black text-foreground tracking-tighter mb-12 uppercase leading-[0.9]">
          Path Not <br />
          <span className="text-muted">Forged</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted mb-16 leading-relaxed font-black italic max-w-lg mx-auto">
          The technical destination you are seeking has not been engineered yet.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-12">
          <Link
            href="/"
            className="group flex items-center gap-6"
          >
            <div className="w-16 h-16 flex items-center justify-center border border-foreground/10 rounded-full group-hover:bg-foreground group-hover:text-background transition-all duration-500">
              <Home className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-black uppercase tracking-[0.3em]">Home Base</span>
          </Link>
          <Link
            href="/contact"
            className="group flex items-center gap-6"
          >
            <span className="text-[11px] font-black uppercase tracking-[0.3em] border-b-2 border-foreground/20 group-hover:border-foreground transition-all">
              Inquire Directly
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

