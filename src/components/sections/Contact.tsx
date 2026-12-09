import React, { useState, useRef } from 'react';
import { PERSONAL_CONFIG } from '@/data/config';
import { useToast } from '@/context/ToastContext';
import { Copy, Check, ArrowUpRight, MessageCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export const Contact: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      gsap.fromTo(
        headlineRef.current,
        {
          scale: 0.9,
          y: 45,
          opacity: 0.75,
        },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            end: 'top 40%',
            scrub: 1,
          },
          scale: 1,
          y: 0,
          opacity: 1,
          ease: 'power2.out',
        }
      );

      gsap.fromTo(
        cardRef.current,
        {
          y: 40,
          opacity: 0.85,
        },
        {
          scrollTrigger: {
            trigger: cardRef.current,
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
    showToast('Copied email to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const whatsappUrl = `https://wa.me/${PERSONAL_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    PERSONAL_CONFIG.whatsappPrefillMessage
  )}`;

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-24 md:py-36 relative z-10 border-t border-[#E2DDD2]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* 1. Header Block */}
        <div className="mb-14 text-center max-w-3xl mx-auto space-y-4">
          <h2
            ref={headlineRef}
            className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-[#111111] leading-[1.05] uppercase will-change-transform"
          >
            LET'S WORK TOGETHER
          </h2>
          <p className="text-sm md:text-base text-[#57534E] max-w-xl mx-auto leading-relaxed">
            Have a project in mind, want to discuss an opportunity, or just want to connect? Feel free to reach out.
          </p>
        </div>

        {/* 2. Direct Contact Card */}
        <div
          ref={cardRef}
          className="max-w-4xl mx-auto rounded-3xl bg-white border border-[#E2DDD2] shadow-[0_15px_40px_rgba(17,17,17,0.05)] p-7 sm:p-10 space-y-8 will-change-transform"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[#8C827A] block font-semibold">
            DIRECT CONTACT
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* EMAIL ADDRESS */}
            <div className="p-6 rounded-2xl bg-[#F5F2EB] border border-[#E2DDD2] flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8C827A] block">
                  EMAIL ADDRESS
                </span>
                <p className="font-display font-bold text-lg sm:text-xl text-[#111111] break-all">
                  {PERSONAL_CONFIG.email}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="cursor-can-hover px-4 py-2.5 rounded-xl bg-white border border-[#E2DDD2] hover:border-[#111111]/40 text-[#111111] font-semibold text-xs sm:text-sm flex items-center gap-2 transition-colors [&>*]:pointer-events-none"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600 pointer-events-none" />
                      <span className="pointer-events-none">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 pointer-events-none" />
                      <span className="pointer-events-none">Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PERSONAL_CONFIG.email}`}
                  className="cursor-can-hover px-4 py-2.5 rounded-xl bg-[#111111] text-[#F5F2EB] font-semibold text-xs sm:text-sm hover:opacity-90 transition-opacity flex items-center gap-1.5 [&>*]:pointer-events-none"
                >
                  <span className="pointer-events-none">Send Email</span>
                  <ArrowUpRight className="w-4 h-4 pointer-events-none" />
                </a>
              </div>
            </div>

            {/* WHATSAPP */}
            <div className="p-6 rounded-2xl bg-[#F5F2EB] border border-[#E2DDD2] flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8C827A] block">
                  WHATSAPP
                </span>
                <p className="font-display font-bold text-lg sm:text-xl text-[#111111]">
                  {PERSONAL_CONFIG.whatsappDisplay}
                </p>
              </div>

              <div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-can-hover inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-[#F5F2EB] font-semibold text-xs sm:text-sm hover:opacity-90 transition-opacity [&>*]:pointer-events-none"
                >
                  <MessageCircle className="w-4 h-4 pointer-events-none" />
                  <span className="pointer-events-none">Chat on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 pointer-events-none" />
                </a>
              </div>
            </div>
          </div>

          {/* 3. Metadata & Social Footer Row */}
          <div className="pt-6 border-t border-[#E2DDD2] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-[#57534E]">
              <span>Location:</span>
              <span className="font-semibold text-[#111111]">{PERSONAL_CONFIG.location}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#8C827A]">
                PROFILES
              </span>
              <a
                href={PERSONAL_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-can-hover font-medium text-[#111111] hover:underline underline-offset-4 inline-flex items-center gap-1 [&>*]:pointer-events-none"
              >
                <span className="pointer-events-none">GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#57534E] pointer-events-none" />
              </a>
              <span className="text-[#8C827A]">·</span>
              <a
                href={PERSONAL_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-can-hover font-medium text-[#111111] hover:underline underline-offset-4 inline-flex items-center gap-1 [&>*]:pointer-events-none"
              >
                <span className="pointer-events-none">LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#57534E] pointer-events-none" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
