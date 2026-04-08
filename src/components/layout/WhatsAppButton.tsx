"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  phoneNumber = "91XXXXXXXXXX",
  message = "Hello EstateForge! I'm interested in elevating my real estate digital presence.",
}) => {
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 md:bottom-12 md:right-12 z-[100] group"
      aria-label="Chat on WhatsApp"
    >
      <div className="relative">
        {/* Subtle Backdrop Aura */}
        <div className="absolute inset-0 rounded-full bg-foreground/5 scale-0 group-hover:scale-150 transition-transform duration-700 blur-xl" />

        {/* Button Surface */}
        <div className="relative bg-foreground text-background p-3.5 md:p-5 rounded-full shadow-2xl transition-all duration-500 ease-out group-hover:scale-110 active:scale-95 flex items-center justify-center border border-white/10">
          <MessageCircle className="w-4 h-4 md:w-6 md:h-6 fill-background" />

          {/* Minimalist Tooltip */}
          <div className="absolute bottom-full mb-6 right-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-4 group-hover:translate-y-0 transition-all duration-500 whitespace-nowrap bg-foreground text-background text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-full pointer-events-none">
            Establish Contact
          </div>
        </div>
      </div>
    </Link>
  );
};


export default WhatsAppButton;
