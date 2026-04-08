"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, ArrowRight, MessageSquare, Calendar, Globe, Sparkles, CheckCircle2, Loader2, AlertCircle, ChevronDown } from "lucide-react";
import Link from "next/link";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

const ContactContent = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      label: "Direct Email",
      value: "hello@estateforge.com",
      icon: <Mail className="w-5 h-5 text-primary" />,
    },
    {
      label: "Call or SMS",
      value: "+91 98765 43210",
      icon: <Phone className="w-5 h-5 text-primary" />,
    },
    {
      label: "Gurugram HO",
      value: "Sector 44, Haryana 122003",
      icon: <MapPin className="w-5 h-5 text-primary" />,
    },
  ];

  return (
    <div className="bg-background pt-32 pb-40 min-h-screen relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header Section */}
        <div className="max-w-4xl mb-32">
          <span className="text-[10px] font-black text-accent-gold uppercase tracking-[0.4em] mb-8 block border-l-2 border-accent-gold pl-4">Contact Gateway</span>
          <h1 className="text-5xl md:text-8xl font-black text-foreground tracking-tighter leading-[0.9] mb-10 uppercase">
            Ready to build your <br />
            <span className="text-muted/40 text-4xl md:text-6xl font-medium lowercase italic">digital empire?</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted leading-relaxed max-w-2xl font-medium">
            Schedule a high-intensity technical consultation to refine your agency’s sales architecture. No sales pitch, only pure technical expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* High-Conversion Form Segment */}
          <div className="lg:col-span-8">
            <div className="bg-white border border-border-grey p-10 md:p-20 rounded-[3.5rem] shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-light-grey rounded-bl-[3.5rem]" />
              
              {isSuccess ? (
                /* Success State - Institutional */
                <div className="text-center py-20 animate-in fade-in zoom-in duration-700">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-light-grey border border-border-grey mb-10">
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6 tracking-tight uppercase">Audit Received</h3>
                  <p className="text-muted mb-12 max-w-sm mx-auto font-medium text-lg">
                    Thank you, {formState.name.split(" ")[0]}. Our technical leads will review your request and contact you within 24 hours.
                  </p>
                  <Link
                    href="/"
                    className="bg-dark-base text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    Return to Hub
                  </Link>
                </div>
              ) : (
                /* Interactive Form State */
                <div className="w-full relative z-10">
                  <div className="flex items-center gap-4 mb-16">
                     <span className="text-[10px] font-black text-accent-gold uppercase tracking-[0.4em] border-b border-accent-gold/20 pb-2">Architecture Brief</span>
                  </div>
                  
                  {error && (
                    <div className="mb-10 p-6 bg-red-50 border border-red-100 rounded-[2rem] flex items-center gap-4 text-red-600 font-bold text-sm">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-2 block">Full Identity</label>
                        <input
                          type="text"
                          placeholder="Proprietor or Director Name"
                          required
                          disabled={isSubmitting}
                          className="w-full bg-transparent border-b border-border-grey py-6 text-xl font-bold text-foreground placeholder:text-muted/30 focus:outline-none focus:border-primary transition-all disabled:opacity-50"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-2 block">Business Email</label>
                        <input
                          type="email"
                          placeholder="e.g. director@youragency.com"
                          required
                          disabled={isSubmitting}
                          className="w-full bg-transparent border-b border-border-grey py-6 text-xl font-bold text-foreground placeholder:text-muted/30 focus:outline-none focus:border-primary transition-all disabled:opacity-50"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-2 block">Primary Focus Vector</label>
                      <div className="relative">
                        <select
                          className="w-full bg-transparent border-b border-border-grey py-6 text-xl font-bold text-foreground appearance-none cursor-pointer focus:outline-none focus:border-primary transition-all disabled:opacity-50"
                          value={formState.service}
                          onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                          disabled={isSubmitting}
                          required
                        >
                          <option value="" disabled className="text-muted">Select Service Pillar</option>
                          <option value="web" className="text-foreground">Custom Property Portal</option>
                          <option value="crm" className="text-foreground">CRM & Automation Flow</option>
                          <option value="strategy" className="text-foreground">Full Architectural Overhaul</option>
                          <option value="infrastructure" className="text-foreground">Cloud Reliability Scaling</option>
                        </select>
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                           <ChevronDown className="w-5 h-5 text-primary opacity-40" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-2 block">Strategic Context</label>
                      <textarea
                        rows={3}
                        placeholder="Current technical gaps or growth objectives..."
                        disabled={isSubmitting}
                        className="w-full bg-transparent border-b border-border-grey py-6 text-xl font-bold text-foreground placeholder:text-muted/30 focus:outline-none focus:border-primary transition-all resize-none disabled:opacity-50"
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-dark-base text-white font-bold py-8 rounded-full text-xl flex items-center justify-center gap-4 transition-all duration-300 hover:bg-primary hover:text-white shadow-xl disabled:opacity-75 disabled:cursor-not-allowed group"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-6 h-6 animate-spin" />
                          Processing Audit...
                        </>
                      ) : (
                        <>
                          Initiate Technical Audit
                          <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>

          {/* Institutional Contact Vectors */}
          <div className="lg:col-span-4 space-y-10">
            {/* Direct Contact Stack */}
            <div className="bg-white border border-border-grey p-12 rounded-[3.5rem] relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 w-24 h-24 bg-light-grey rounded-bl-[3.5rem]" />
              <h3 className="text-[10px] font-black text-accent-gold uppercase tracking-[0.4em] mb-12">Direct Connections</h3>
              <div className="space-y-10">
                {contactMethods.map((method, i) => (
                  <div key={i} className="flex items-start gap-6 group">
                    <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-light-grey border border-border-grey text-primary rounded-2xl group-hover:bg-dark-base group-hover:text-white transition-all duration-500 shadow-sm">
                      {method.icon}
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-1.5">{method.label}</div>
                      <div className="text-lg text-foreground font-black tracking-tighter leading-none">{method.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability / High Signal Section */}
            <div className="bg-dark-base text-white p-12 rounded-[3.5rem] relative overflow-hidden group shadow-xl">
              <div className="relative z-10">
                <div className="flex items-center gap-3 text-primary font-bold text-[10px] uppercase tracking-[0.4em] mb-10">
                  <Calendar className="w-4 h-4" />
                  Instant Scheduling
                </div>
                <h4 className="text-3xl font-bold text-white mb-6 tracking-tighter leading-[0.9] uppercase">Virtual <br /> Strategy <br />Session</h4>
                <p className="text-white/40 mb-10 text-sm leading-relaxed font-medium">
                  Direct 20-minute consultation for a technical assessment of your digital ecosystem.
                </p>
                <Link
                  href="/services"
                  className="bg-primary text-white px-10 py-5 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-primary-hover transition-all duration-300 block text-center shadow-lg shadow-primary/10"
                >
                  View Open Slots
                </Link>
              </div>
              {/* Abstract decorative accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[100px] -z-0" />
            </div>

            {/* Global Authority Signifiers */}
            <div className="flex flex-col gap-6 pt-10 border-t border-border-grey">
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-muted/60">
                <Globe className="w-4 h-4 text-primary" /> Global Sales Standards
              </div>
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-muted/60">
                <Sparkles className="w-4 h-4 text-primary" /> NCR Operational Presence
              </div>
            </div>
          </div>
        </div>
      </div>
      <WhatsAppButton />
    </div>
  );
};

export default ContactContent;
