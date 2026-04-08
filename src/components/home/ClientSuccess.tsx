"use client";

import React from "react";
import { Quote } from "lucide-react";

const ClientSuccess = () => {
  const testimonials = [
    {
      quote: "EstateForge transformed our Gurugram listing velocity by 40% in just two quarters. Their technical precision is unmatched in the NCR market.",
      author: "Vikram Malhotra",
      role: "Managing Director, Vista Properties",
      stats: "40% Velocity Increase"
    },
    {
      quote: "The CRM automation they built for us has eliminated lead leakage entirely. We are now converting high-ticket clients with absolute data-driven accuracy.",
      author: "Ananya Sharma",
      role: "Founder, Skyline Estates",
      stats: "0% Lead Leakage"
    },
    {
      quote: "AI-driven lead routing has decreased our acquisition costs by 22%. It's the technical edge every elite Delhi NCR agency needs.",
      author: "Rohan Mehra",
      role: "Founder, Mehra Premier Realty",
      stats: "22% CPL Reduction"
    },
    {
      quote: "Our infrastructure now supports 1M+ impressions monthly for our Sector 150 projects. Scalability is no longer a bottleneck.",
      author: "Sanjay Gupta",
      role: "CEO, Gupta Group",
      stats: "1M+ Monthly Reach"
    },
    {
      quote: "PWA integration has revolutionized our client touchpoints on mobile. We've seen a 3x growth in sustained mobile engagement.",
      author: "Arjun Bakshi",
      role: "Managing Partner, Bakshi Luxury",
      stats: "3x Mobile Growth"
    },
    {
      quote: "The dynamic architectural ledger has redefined our agency's authority in Gurgaon. Highly recommended for growth-stage portfolios.",
      author: "Kavita Rao",
      role: "Director, Rao & Sons",
      stats: "Authority Scaled"
    }
  ];

  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-40 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col mb-24">
          <div className="max-w-4xl">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6 block border-l-2 border-primary pl-4">Client Impact</span>
            <h3 className="text-4xl md:text-7xl font-bold text-foreground leading-[1.1] tracking-tight">
              Success stories from <br />
              <span className="text-muted/40 italic">the front lines of real estate.</span>
            </h3>
          </div>
        </div>
      </div>

      {/* Full-Width Seamless Permanent Infinite Slider */}
      <div className="relative mt-8 w-full overflow-hidden bg-white">
        {/* Edge Overlays */}
        <div className="absolute top-0 left-0 h-full w-[10%] md:w-[20%] bg-gradient-to-r from-white via-white/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 right-0 h-full w-[10%] md:w-[20%] bg-gradient-to-l from-white via-white/80 to-transparent z-20 pointer-events-none" />

        <div 
          className="flex gap-8 py-10 animate-marquee-permanent"
          style={{ width: "max-content" }}
        >
          {duplicatedTestimonials.map((item, i) => (
            <div
              key={i}
              data-cursor="view"
              className="w-[75vw] md:w-[40vw] lg:w-[26vw] bg-light-grey border border-border-grey p-8 md:p-10 rounded-[3.5rem] relative group hover:bg-white hover:shadow-2xl hover:shadow-primary/10 transition-all duration-700"
            >
              <Quote className="absolute top-8 right-10 w-12 h-12 text-primary opacity-5 group-hover:opacity-10 transition-opacity duration-700" />
              
              {/* Institutional Stats Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary rounded-full border border-primary shadow-xl mb-10 shadow-primary/20">
                <span className="text-[9px] font-black text-white uppercase tracking-widest">
                  {item.stats}
                </span>
              </div>
              
              <p className="text-lg md:text-xl text-foreground font-medium leading-relaxed mb-12 tracking-tight">
                "{item.quote}"
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-black text-lg shadow-lg shadow-primary/20">
                  {item.author.charAt(0)}
                </div>
                <div>
                  <div className="text-lg font-bold text-foreground tracking-tight">{item.author}</div>
                  <div className="text-[9px] text-muted font-black uppercase tracking-[0.2em] mt-1 pr-1 border-r border-border-grey inline-block leading-none">{item.role.split(',')[0]}</div>
                  <div className="text-[8px] text-muted font-bold uppercase tracking-widest ml-1 inline-block opacity-40 leading-none">{item.role.split(',')[1]}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .animate-marquee-permanent {
          animation: marquee-permanent 80s linear infinite;
        }
        @keyframes marquee-permanent {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default ClientSuccess;
