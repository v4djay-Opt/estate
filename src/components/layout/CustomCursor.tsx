"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;

    if (!cursor || !cursorDot) return;

    // Movement tracking
    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power3.out",
      });
      gsap.to(cursorDot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power3.out",
      });
    };

    // Interaction handling
    const onMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const cursorType = target.getAttribute("data-cursor");

      if (cursorType) {
        gsap.to(cursor, {
          scale: 3,
          backgroundColor: "rgba(176, 139, 87, 0.1)",
          borderColor: "rgba(176, 139, 87, 0.4)",
          duration: 0.3,
        });
        
        if (cursorType === "view") {
          setLabel("VIEW");
        } else if (cursorType === "send") {
          setLabel("SEND");
        }
      }
    };

    const onMouseLeave = () => {
      gsap.to(cursor, {
        scale: 1,
        backgroundColor: "transparent",
        borderColor: "rgba(0, 0, 0, 0.2)",
        duration: 0.3,
      });
      setLabel("");
    };

    window.addEventListener("mousemove", onMouseMove);
    
    // Select all interactive elements that should trigger the cursor
    const interactiveElements = document.querySelectorAll('[data-cursor]');
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", onMouseEnter as any);
      el.addEventListener("mouseleave", onMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnter as any);
        el.removeEventListener("mouseleave", onMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-10 h-10 border border-black/20 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center transition-opacity duration-300"
        style={{ mixBlendMode: "difference" }}
      >
        {label && (
          <span className="text-[6px] font-black tracking-widest text-white animate-in fade-in duration-300">
            {label}
          </span>
        )}
      </div>
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-accent-gold rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:block"
      />
    </>
  );
};

export default CustomCursor;
