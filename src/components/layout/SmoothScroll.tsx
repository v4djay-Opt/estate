"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { ReactNode, useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname();
  const lenis = useLenis();

  // Refresh ScrollTrigger on route change
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [pathname]);

  useEffect(() => {
    if (!lenis) return;
    
    // Sync ScrollTrigger with Lenis scroll updates
    lenis.on("scroll", ScrollTrigger.update);

    // Initial setup for the route
    ScrollTrigger.clearScrollMemory("manual");
    
    // Targeted refreshes to catch dynamic layout shifts (images, fonts, etc.)
    const refresh = () => ScrollTrigger.refresh();
    
    const timers = [
      setTimeout(refresh, 500),  // Wait for initial JS/React settled
      setTimeout(refresh, 1500), // Catch most images/fonts
    ];

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      timers.forEach(clearTimeout);
    };
  }, [lenis, pathname]);

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
