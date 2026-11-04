/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { inyatiCompanyInfo, inyatiTestimonials } from '../data/inyatiContent.ts';
import { generateWhatsAppUrl } from '../utils/whatsapp.ts';
import {
  Award,
  Star,
  MessageCircle,
  Phone,
  BadgeCheck,
  MapPin,
  FileCheck2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface AboutSectionProps {
  onOpenConsultation?: () => void;
}

export default function AboutSection({ onOpenConsultation }: AboutSectionProps) {
  const directCallUrl = `tel:${inyatiCompanyInfo.phone}`;
  const directWhatsAppUrl = generateWhatsAppUrl({
    phone: inyatiCompanyInfo.whatsappNumber,
    notes: 'Hi Yathin, I read your story on the Inyati site and would like to speak directly regarding a construction project.',
  });

  return (
    <section id="about" className="py-20 bg-[#fbf9f5] relative border-b border-[#e5e0d8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Founder Story & Brand Lineage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Left Column: Authentic Portrait & Heritage Stamp */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-[#d6cbba] shadow-lg bg-[#f2ede4]">
              <img
                src="https://images.unsplash.com/photo-1541888946425-d0fbb18615f8?auto=format&fit=crop&w=1000&q=80"
                alt="Inyati Master Builder On Site"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181714] via-[#181714]/40 to-transparent" />

              {/* Floating Credentials Pill */}
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-lg bg-[#181714]/90 backdrop-blur-md border border-[#2d2b27] text-white space-y-1">
                <div className="flex items-center gap-2">
                  <BadgeCheck className="w-4 h-4 text-[#f37324]" />
                  <span className="text-xs font-bold text-white">Yathin Maharaj</span>
                </div>
                <div className="text-[11px] text-[#f37324]">
                  Managing Director & Master Builder
                </div>
                <div className="text-[10px] text-[#a8a29e]">
                  Established Inyati in 2008 · 20 Years JHB Contracting
                </div>
              </div>
            </div>

            {/* Experience badge */}
            <div className="absolute -top-3 -right-3 bg-[#e85d04] text-white p-3.5 rounded-lg shadow-lg font-bold text-center border-2 border-white">
              <span className="text-xl block leading-none font-extrabold">16+</span>
              <span className="text-[9px] uppercase tracking-wider">Years Built</span>
            </div>
          </div>

          {/* Right Column: Founder Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#eee9df] border border-[#dcd6ca] text-[#c25e19] text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-[#e85d04]" />
              <span>The Inyati Heritage</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1d1c19] tracking-tight leading-snug">
              Trade Lineage, Structural Grit, and Personal Accountability
            </h2>

            <div className="text-sm text-[#44403c] space-y-3.5 leading-relaxed">
              <p>
                Inyati was founded by <strong className="text-[#1d1c19]">Yathin Maharaj</strong>, whose roots in the South African construction industry started in Durban. Learning under his father—who supplied structural waterproofing to hardware merchants across Durban—Yathin was taught the trade from the foundation up: how to seal roofs against severe weather, how to price materials honestly, and the timeless importance of keeping your word on site.
              </p>
              <p>
                In 2008, Yathin started contracting independently in Johannesburg. Over two decades, he built a permanent, highly disciplined crew executing residential new builds, foundation-to-roof projects, and commercial overhauls across Sandton, Midrand, Centurion, and Limpopo.
              </p>
              <p>
                Today, based in <strong className="text-[#1d1c19]">Burgundy Estate, Western Cape</strong> with active operations across Gauteng, Inyati delivers complete turnkey peace of mind. When you build with Inyati, you don't deal with sales reps—you speak directly with Yathin on site.
              </p>
            </div>

            {/* Core Credential Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-lg bg-[#f8f6f0] border border-[#ded7cb]">
                <span className="font-bold text-[#1d1c19] block text-xs mb-1">
                  PIRB Registered Contractor
                </span>
                <span className="text-[11px] text-[#57534e]">
                  Certified plumbing installation and Certificate of Compliance (COC) for insurance sign-off.
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-[#f8f6f0] border border-[#ded7cb]">
                <span className="font-bold text-[#1d1c19] block text-xs mb-1">
                  R5,000,000 OUTsurance Cover
                </span>
                <span className="text-[11px] text-[#57534e]">
                  Full public liability insurance protecting client premises and surrounding properties.
                </span>
              </div>
            </div>

            {/* Direct Contact Phone */}
            <div className="pt-2 flex items-center gap-4 text-xs">
              <a
                href={directCallUrl}
                className="inline-flex items-center gap-1.5 font-semibold text-[#1d1c19] hover:text-[#e85d04] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#e85d04]" />
                <span>Call Directly: {inyatiCompanyInfo.phoneFormatted}</span>
              </a>
              <span className="text-[#a8a29e]">·</span>
              <span className="text-[#57534e]">Burgundy Estate & Gauteng Operational Hubs</span>
            </div>
          </div>
        </div>

        {/* Client Reviews Section */}
        <div className="border-t border-[#ded7cb] pt-16 mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#eee9df] border border-[#dcd6ca] text-[#c25e19] text-xs font-bold uppercase tracking-wider mb-2">
              <Star className="w-3 h-3 text-[#e85d04] fill-[#e85d04]" />
              <span>Verified Homeowner Feedback</span>
            </div>
            <h3 className="text-2xl font-bold text-[#1d1c19] tracking-tight">
              Real Builds, Real Homeowners
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#57534e]">
              Feedback from private clients and commercial managers across Gauteng and the Western Cape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {inyatiTestimonials.map((review) => (
              <div
                key={review.id}
                className="bg-[#f8f6f0] rounded-xl p-6 border border-[#ded7cb] shadow-sm flex flex-col justify-between hover:border-[#e85d04]/60 transition-all"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#e85d04] mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-[#292524] italic leading-relaxed mb-6">
                    "{review.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-[#ded7cb]/80 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-[#1d1c19]">{review.clientName}</div>
                    <div className="text-[11px] text-[#78716c] flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#e85d04]" />
                      <span>{review.location}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#eee9df] text-[#57534e]">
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
