"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X, ArrowRight } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine if scrolled enough for style change
      setIsScrolled(currentScrollY > 20);

      // Determine scroll direction for visibility
      if (currentScrollY > 150) { // Only hide after passing hero
        if (currentScrollY > lastScrollY && !isMobileMenuOpen) {
          setIsVisible(false); // Scrolling down - hide
        } else {
          setIsVisible(true); // Scrolling up - show
        }
      } else {
        setIsVisible(true); // Always visible at top
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      document.documentElement.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      document.documentElement.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Blog", href: "/blog" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 transform ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      } ${isScrolled
          ? "bg-transparent backdrop-blur-md border-b border-white/10 py-4 shadow-2xl shadow-black/5"
          : "bg-transparent py-8"
        }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Desktop Layout: 3-Column Grid */}
        <nav className="hidden lg:grid grid-cols-3 items-center">
          {/* Logo (Left) */}
          <div className="flex justify-start">
            <Link href="/" className="flex items-center group transition-transform duration-300 hover:scale-105">
              <img 
                src="/logo.png" 
                alt="EstateForge" 
                className={`w-auto object-contain transition-all duration-500 ${
                  isScrolled ? "h-8" : "h-11"
                }`}
              />
            </Link>
          </div>

          {/* Desktop Navigation (Center) */}
          <div className="flex justify-center items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[13px] font-bold uppercase tracking-widest transition-all duration-300 relative group ${
                  isScrolled ? "text-foreground/80" : "text-white/90"
                } hover:text-primary`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Actions (Right) */}
          <div className="flex justify-end items-center gap-4">
            <Link
              href="/contact"
              className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 group shadow-lg ${
                isScrolled 
                  ? "bg-primary text-white hover:bg-primary-hover shadow-primary/20" 
                  : "bg-white text-foreground hover:bg-white/90 shadow-white/10"
              }`}
            >
              Get Started
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </nav>

        {/* Mobile/Tablet Layout: Flex Between */}
        <nav className="lg:hidden flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <img 
              src="/logo.png" 
              alt="EstateForge" 
              className={`w-auto object-contain transition-all duration-500 ${
                isScrolled ? "h-8" : "h-10"
              }`}
            />
          </Link>

          <button
            className={`p-2 rounded-full transition-colors ${
              isScrolled ? "text-foreground hover:bg-foreground/5" : "text-white hover:bg-white/10"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>
    </header>

    {/* Mobile Menu Overlay */}
    <div
      className={`lg:hidden fixed inset-0 z-[60] bg-white w-full h-full min-h-screen transition-all duration-500 ease-in-out transform ${
        isMobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 invisible"
      }`}
    >
      <div className="flex flex-col h-full w-full p-8 pt-20 relative z-[70] bg-white">
        <button
          className="absolute top-6 right-6 p-2 text-foreground hover:bg-foreground/5 rounded-full z-[80]"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X className="w-8 h-8" />
        </button>
        
        <div className="flex-1 flex flex-col gap-6 relative z-10 w-full overflow-y-auto hide-scrollbar py-10">
          {navLinks.map((link, i) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-4xl font-bold text-foreground hover:text-primary transition-all duration-300 block py-2 border-b border-border-grey"
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex-shrink-0 mt-6 pb-12 relative z-10">
          <Link
            href="/contact"
            className="flex items-center justify-center gap-4 bg-primary text-white w-full py-5 rounded-full font-bold text-xl shadow-xl shadow-primary/20 hover:scale-105 transition-all duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Get Started
            <ArrowRight className="w-6 h-6" />
          </Link>
          <div className="mt-8 flex justify-center items-center gap-4 text-muted text-[11px] font-medium tracking-wider">
            <span className="w-12 h-px bg-border-grey" />
            Elite Property Tech Solutions
            <span className="w-12 h-px bg-border-grey" />
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 right-0 p-12 opacity-[0.03] pointer-events-none z-0">
        <img src="/logo.png" alt="" className="h-48 object-contain" />
      </div>
    </div>
    </>
  );
};

export default Header;
