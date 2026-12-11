/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { inyatiCompanyInfo } from '../data/inyatiContent.ts';
import { generateWhatsAppUrl } from '../utils/whatsapp.ts';
import {
  Award,
  Phone,
  BadgeCheck,
  ShieldCheck,
  MessageCircle,
  FileCheck2,
} from 'lucide-react';

interface HeritageSectionProps {
  onOpenConsultation?: () => void;
}

export default function HeritageSection({ onOpenConsultation }: HeritageSectionProps) {
  const directCallUrl = `tel:${inyatiCompanyInfo.phone}`;
  const directWhatsAppUrl = generateWhatsAppUrl({
    phone: inyatiCompanyInfo.whatsappNumber,
    notes: 'Hi Yathin, I read your heritage story on the Inyati website and would like to discuss an upcoming construction project.',
  });

  return (
    <section id="about" className="py-20 bg-[#fbf9f5] relative border-b border-[#e5e0d8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Founder Story & Brand Lineage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Authentic Portrait & Heritage Stamp */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-[#d6cbba] shadow-lg bg-[#f2ede4]">
              <img
                src="/assets/yathin_maharaj.jpg?v=2"
                alt="Yathin Maharaj - Managing Director & Master Builder"
                className="w-full h-full object-cover object-top"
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
                In 2008, Yathin started contracting independently in Johannesburg. Over two decades, he built a permanent, highly disciplined crew executing residential new builds, foundation-to-roof projects, and commercial overhauls across <strong className="text-[#1d1c19]">Sandton, Midrand, Centurion, Pretoria, and Limpopo Province</strong>.
              </p>
              <p>
                Today, based in <strong className="text-[#1d1c19]">Burgundy Estate, Western Cape</strong> with active construction operations across <strong className="text-[#1d1c19]">Gauteng (Midrand, Centurion, Pretoria) and Limpopo Province</strong>, Inyati delivers complete turnkey peace of mind. When you build with Inyati, you don't deal with sales reps—you speak directly with Yathin on site.
              </p>
            </div>

            {/* Core Credential Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="sm:col-span-2 p-3.5 rounded-lg bg-[#f8f6f0] border border-[#ded7cb] flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-md bg-white border border-[#ded7cb] p-1 flex-shrink-0 flex items-center justify-center shadow-xs">
                  <img
                    src="/assets/nhbrc_logo.jpg"
                    alt="NHBRC Registered - National Home Builders Registration Council"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-0.5">
                    <span className="font-bold text-[#1d1c19] text-xs">
                      NHBRC Registered Home Builder
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#eee9df] border border-[#dcd6ca] text-[#c25e19]">
                      Reg. No. {inyatiCompanyInfo.licensing.nhbrcRegNumber}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#57534e] block">
                    Enrolled with the National Home Builders Registration Council for full structural integrity and statutory homeowner warranties.
                  </span>
                </div>
              </div>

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

            {/* Direct Contact & Action Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
              <a
                href={directCallUrl}
                className="inline-flex items-center gap-1.5 font-semibold text-[#1d1c19] hover:text-[#e85d04] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#e85d04]" />
                <span>Call Directly: {inyatiCompanyInfo.phoneFormatted}</span>
              </a>
              <span className="text-[#a8a29e] hidden sm:inline">·</span>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#1d1c19] hover:text-[#22c55e] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#22c55e]" />
                <span>WhatsApp Yathin</span>
              </a>
              <span className="text-[#a8a29e] hidden sm:inline">·</span>
              <span className="text-[#57534e]">Western Cape · Centurion · Pretoria · Midrand · Limpopo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
