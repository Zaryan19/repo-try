import React, { useState, useRef } from 'react';
import { PERSONAL_CONFIG } from '@/data/config';
import { useToast } from '@/context/ToastContext';
import { Copy, Check, Send, ArrowUpRight, MessageSquare } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export const Contact: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const cardGroupRef = useRef<HTMLDivElement | null>(null);

  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      // Kinetic Scale & Depth Reveal for display headline
      gsap.fromTo(
        headlineRef.current,
        {
          scale: 0.88,
          y: 60,
          letterSpacing: '0.04em',
          opacity: 0.7,
        },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            end: 'top 35%',
            scrub: 1,
          },
          scale: 1,
          y: 0,
          letterSpacing: '-0.02em',
          opacity: 1,
          ease: 'power2.out',
        }
      );

      // Smooth slide-up for contact cards
      gsap.fromTo(
        cardGroupRef.current,
        {
          y: 50,
          opacity: 0.8,
        },
        {
          scrollTrigger: {
            trigger: cardGroupRef.current,
            start: 'top 90%',
            end: 'top 60%',
            scrub: 1,
          },
          y: 0,
          opacity: 1,
          ease: 'power2.out',
        }
      );

      ScrollTrigger.refresh();
    },
    { scope: containerRef }
  );

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_CONFIG.email);
    setCopied(true);
    showToast('Copied email to clipboard! 📋', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please provide a message';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long';
    }
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      showToast('Please fix the form errors before sending.', 'error');
      return;
    }

    setIsSubmitting(true);

    // Simulate front-end only submission (NO backend required)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast('Message sent successfully! I will reply shortly. 🚀', 'success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1200);
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-24 md:py-36 relative z-10 border-t border-[#E2DDD2]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Kinetic Giant Display Headline */}
        <div className="mb-16 text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD2] text-xs font-mono text-[#57534E] shadow-sm">
            <MessageSquare className="w-3.5 h-3.5 text-[#111111]" />
            <span>Direct Inquiries</span>
          </div>
          <h2
            ref={headlineRef}
            className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#111111] leading-[1.05] uppercase will-change-transform"
          >
            Let's Work Together
          </h2>
          <p className="text-sm md:text-base text-[#57534E] max-w-xl mx-auto leading-relaxed">
            Have a project in mind, need technical leadership, or want to discuss high-craft engineering? Drop a line or copy my direct email.
          </p>
        </div>

        {/* 2-Column Split: Direct Email / Info & Contact Form */}
        <div
          ref={cardGroupRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto will-change-transform"
        >
          {/* Left Column: Direct Callout & Quick Copy */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 p-8 rounded-3xl bg-white border border-[#E2DDD2] shadow-[0_15px_40px_rgba(17,17,17,0.05)]">
            <div className="space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#8C827A] block font-semibold">
                Direct Contact
              </span>

              {/* Copy Email Box */}
              <div className="p-4 rounded-2xl bg-[#F5F2EB] border border-[#E2DDD2] space-y-3">
                <span className="text-xs text-[#57534E] font-mono">Click to copy email address:</span>
                <div className="flex items-center justify-between gap-3 bg-white p-3 rounded-xl border border-[#E2DDD2]">
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#111111] truncate">
                    {PERSONAL_CONFIG.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="cursor-can-hover p-2 rounded-lg bg-[#F5F2EB] border border-[#E2DDD2] hover:border-[#111111]/30 text-[#111111] transition-colors shrink-0 [&>*]:pointer-events-none"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600 pointer-events-none" /> : <Copy className="w-4 h-4 pointer-events-none" />}
                  </button>
                </div>
              </div>

              {/* Quick Details */}
              <div className="space-y-3 text-xs sm:text-sm text-[#57534E]">
                <div className="flex items-center justify-between py-2 border-b border-[#E2DDD2]">
                  <span>Location</span>
                  <span className="font-semibold text-[#111111]">{PERSONAL_CONFIG.location}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#E2DDD2]">
                  <span>Timezone</span>
                  <span className="font-semibold text-[#111111]">{PERSONAL_CONFIG.bentoStats.timezone}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span>Typical Response</span>
                  <span className="font-semibold text-emerald-600">&lt; 12 Hours</span>
                </div>
              </div>
            </div>

            {/* Social handles list */}
            <div className="pt-4 border-t border-[#E2DDD2] space-y-2">
              <span className="text-xs font-mono text-[#8C827A]">Profiles:</span>
              <div className="flex flex-wrap gap-2">
                {Object.entries(PERSONAL_CONFIG.socials).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="cursor-can-hover px-3 py-1.5 rounded-lg bg-[#F5F2EB] border border-[#E2DDD2] text-xs font-mono capitalize hover:border-[#111111]/40 text-[#111111] transition-colors flex items-center gap-1 [&>*]:pointer-events-none"
                  >
                    <span className="pointer-events-none">{platform}</span>
                    <ArrowUpRight className="w-3 h-3 text-[#8C827A] pointer-events-none" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Clean Frontend-Only Contact Form in Pure White */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-white border border-[#E2DDD2] shadow-[0_15px_40px_rgba(17,17,17,0.05)]">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-xs font-mono text-[#57534E]">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  data-no-custom-cursor="true"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  placeholder="Ada Lovelace"
                  className="w-full px-4 py-3 rounded-xl bg-[#F5F2EB]/50 border border-[#E2DDD2] focus:border-[#111111] focus:outline-none text-[#111111] placeholder:text-[#8C827A]/60 transition-colors"
                />
                {errors.name && <span className="text-[11px] text-rose-500 font-mono">{errors.name}</span>}
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-mono text-[#57534E]">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  data-no-custom-cursor="true"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  placeholder="ada@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#F5F2EB]/50 border border-[#E2DDD2] focus:border-[#111111] focus:outline-none text-[#111111] placeholder:text-[#8C827A]/60 transition-colors"
                />
                {errors.email && <span className="text-[11px] text-rose-500 font-mono">{errors.email}</span>}
              </div>

              {/* Your Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-mono text-[#57534E]">
                  Your Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  data-no-custom-cursor="true"
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: '' });
                  }}
                  placeholder="Tell me about your product, timeline, or engineering goals..."
                  className="w-full px-4 py-3 rounded-xl bg-[#F5F2EB]/50 border border-[#E2DDD2] focus:border-[#111111] focus:outline-none text-[#111111] placeholder:text-[#8C827A]/60 transition-colors resize-none"
                />
                {errors.message && <span className="text-[11px] text-rose-500 font-mono">{errors.message}</span>}
              </div>

              {/* Micro-copy from DESIGN.md */}
              <p className="text-[11px] text-[#8C827A]">
                I'll never share your data with anyone else. Pinky promise!
              </p>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="cursor-can-hover w-full py-3.5 px-6 rounded-xl bg-[#111111] text-[#F5F2EB] font-semibold text-sm hover:opacity-90 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 [&>*]:pointer-events-none"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-[#F5F2EB] border-t-transparent rounded-full animate-spin" />
                    Sending Message...
                  </span>
                ) : isSubmitted ? (
                  <span className="flex items-center gap-2 text-emerald-600 font-bold">
                    <Check className="w-4 h-4" /> Message Sent!
                  </span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
