"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Globe, ArrowRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Company: [
      { name: "About Us", href: "/about" },
      { name: "Our Services", href: "/services" },
      { name: "Case Studies", href: "/case-studies" },
      { name: "Contact Center", href: "/contact" },
    ],
    Intelligence: [
      { name: "Technical Blog", href: "/blog" },
      { name: "Architecture of Scale", href: "/blog/architecture-of-scale" },
      { name: "Market Dynamics", href: "/blog" },
      { name: "Engineering Logic", href: "/services" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
    ],
  };

  return (
    <footer className="bg-dark-base text-white border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-8 transition-transform duration-300 hover:scale-105">
              <img 
                src="/logo-light.png" 
                alt="EstateForge" 
                className="h-9 md:h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-white/60 text-base leading-relaxed max-w-sm mb-10 font-medium">
              We engineer the digital architecture that allows India's most successful real estate agencies to scale with precision.
            </p>
            <div className="flex items-center gap-5">
              {[Globe, Mail].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="group flex items-center justify-center w-10 h-10 rounded-full border border-white/10 text-white/40 hover:text-primary hover:border-primary transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-8">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-xs font-bold mb-8 uppercase tracking-widest text-primary">{title}</h4>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-white/50 hover:text-white transition-all duration-300 text-sm font-medium"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {/* Intelligence Section with Newsletter */}
            <div className="col-span-1 lg:col-span-1">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-8 border-l border-accent-gold pl-4">Intelligence</h4>
              <p className="text-xs text-white/50 mb-6 leading-relaxed font-medium">
                Subscribe to our monthly technical ledger for NCR real estate insights.
              </p>
              <form className="relative group" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Agency Email"
                  data-cursor="view"
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-full text-xs font-bold text-white placeholder:text-white/20 focus:outline-none focus:border-primary transition-all"
                />
                <button 
                  type="submit"
                  data-cursor="send"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center hover:bg-white hover:text-primary-dark transition-all duration-300"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold mb-8 uppercase tracking-widest text-primary">Get in Touch</h4>
            <ul className="space-y-6">
              <li className="flex flex-col gap-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/30">Location</span>
                <span className="text-sm font-semibold text-white">Sector 44, Gurugram, India</span>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/30">Inquiries</span>
                <span className="text-sm font-semibold text-white">hello@estateforge.com</span>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/30">Presence</span>
                <span className="text-sm font-semibold text-white">+91 11-4XXX-XXXX</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-[11px] font-medium tracking-wide">
            © {currentYear} EstateForge. All rights reserved. Built for the industry elite.
          </p>
          <div className="flex items-center gap-8">
            <Link href="/privacy" className="text-white/20 hover:text-white transition-colors text-[11px] font-medium tracking-wide">Privacy</Link>
            <Link href="/terms" className="text-white/20 hover:text-white transition-colors text-[11px] font-medium tracking-wide">Terms</Link>
          </div>
        </div>
      </div>
    </footer>

  );
};

export default Footer;

