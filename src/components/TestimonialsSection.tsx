/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { inyatiCompanyInfo, inyatiTestimonials } from '../data/inyatiContent.ts';
import { generateWhatsAppUrl } from '../utils/whatsapp.ts';
import {
  Star,
  MessageCircle,
  MapPin,
  FileCheck2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface TestimonialsSectionProps {
  onOpenConsultation?: () => void;
}

export default function TestimonialsSection({ onOpenConsultation }: TestimonialsSectionProps) {
  const directWhatsAppUrl = generateWhatsAppUrl({
    phone: inyatiCompanyInfo.whatsappNumber,
    notes: 'Hi Yathin, I am looking to book a consultation and architectural plan review for our project.',
  });

  return (
    <section id="testimonials" className="py-20 bg-[#fbf9f5] relative border-b border-[#e5e0d8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Client Reviews Section */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#eee9df] border border-[#dcd6ca] text-[#c25e19] text-xs font-bold uppercase tracking-wider mb-2">
              <Star className="w-3 h-3 text-[#e85d04] fill-[#e85d04]" />
              <span>Verified Homeowner Feedback</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1d1c19] tracking-tight">
              Real Builds, Real Homeowners
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#57534e]">
              Signed completion feedback from verified homeowners across the Western Cape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {inyatiTestimonials.map((review) => (
              <div
                key={review.id}
                className="bg-[#f8f6f0] rounded-xl p-6 border border-[#ded7cb] shadow-sm flex flex-col justify-between hover:border-[#e85d04]/60 transition-all hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1 text-[#e85d04]">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[10px] font-medium text-[#78716c]">
                      {review.verifiedSource} · {review.date}
                    </span>
                  </div>
                  <p className="text-xs text-[#292524] italic leading-relaxed mb-6">
                    "{review.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-[#ded7cb]/80 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-[#1d1c19]">{review.clientName}</div>
                    <div className="text-[11px] text-[#78716c] flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#e85d04] flex-shrink-0" />
                      <span>{review.location}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#eee9df] text-[#57534e] text-right">
                    {review.projectType}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DEFINITIVE MASTER CLOSING CONSULTATION SECTION */}
        <div className="rounded-2xl bg-[#181714] text-[#fbf9f5] p-8 sm:p-12 border border-[#2d2b27] shadow-xl relative overflow-hidden">
          {/* Subtle architectural sheet grid accent */}
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#fbf9f5_1px,transparent_1px)] [background-size:16px_16px]" />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#24221d] border border-[#38352f] text-[#f37324] text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-[#e85d04]" />
              <span>Fixed-Price Turnkey Execution</span>
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#fbf9f5] tracking-tight leading-tight">
              Ready to Build With Complete Architectural Certainty?
            </h3>

            <p className="text-sm sm:text-base text-[#a8a29e] leading-relaxed max-w-2xl mx-auto">
              Send your municipal-approved architectural drawings or schedule an on-site feasibility inspection. Receive a transparent, itemized Bill of Quantities (BOQ) with guaranteed completion milestones.
            </p>

            {/* The TWO Intentional CTAs for the entire page */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              {onOpenConsultation && (
                <button
                  onClick={onOpenConsultation}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#e85d04] hover:bg-[#d04f02] text-white font-bold text-sm shadow-lg shadow-orange-950/20 transition-all hover:scale-[1.02]"
                >
                  <FileCheck2 className="w-4 h-4 text-white" />
                  <span>Book Site Consultation & Plan Review</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              )}

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#24221d] hover:bg-[#2d2b25] border border-[#38352f] text-[#fbf9f5] font-semibold text-sm transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#f37324]" />
                <span>Chat Direct on WhatsApp (+27 76 088 7418)</span>
              </a>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-[#78716c]">
              <span>✓ Fixed Price Guarantee</span>
              <span>•</span>
              <span>✓ PIRB Registered</span>
              <span>•</span>
              <span>✓ R5,000,000 OUTsurance Cover</span>
              <span>•</span>
              <span>✓ Direct Supervision</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
