import React from "react";

export default function Loading() {
  return (
    <div className="bg-background min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <div className="relative z-10 text-center animate-in fade-in duration-700">
        <div className="mb-12 relative flex items-center justify-center">
          {/* Custom Industrial Loader */}
          <div className="w-16 h-16 border-2 border-foreground/10 rounded-full flex items-center justify-center animate-spin duration-[3000ms]">
            <div className="w-2 h-2 bg-foreground rounded-full absolute top-0" />
          </div>
          <div className="absolute inset-0 w-16 h-16 rounded-full border border-foreground/5 animate-pulse scale-150" />
        </div>
        <div className="text-[10px] font-black text-muted uppercase tracking-[0.5em] animate-pulse">
          Forging Excellence
        </div>
      </div>
    </div>
  );
}

