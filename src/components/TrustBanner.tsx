/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { inyatiCompanyInfo } from '../data/inyatiContent.ts';
import {
  ShieldCheck,
  HardHat,
  BadgeCheck,
  Lock,
} from 'lucide-react';

export default function TrustBanner() {
  const pillars = [
    {
      icon: Lock,
      title: 'Fixed-Price Guarantee',
      badge: 'Zero Hidden Markups',
      description:
        'Transparent itemized Bill of Quantities. Once architectural plans are approved, our contract price is locked—no surprise variation escalations.',
    },
    {
      icon: BadgeCheck,
      logoSrc: '/assets/nhbrc_logo.jpg',
      title: 'NHBRC & PIRB Registered',
      badge: `NHBRC #${inyatiCompanyInfo.licensing.nhbrcRegNumber}`,
      description:
        `Registered with the National Home Builders Registration Council (Reg. No. ${inyatiCompanyInfo.licensing.nhbrcRegNumber}) and PIRB. All builds carry statutory structural warranties.`,
    },
    {
      icon: ShieldCheck,
      title: `${inyatiCompanyInfo.licensing.publicLiabilityAmount} OUTsurance Cover`,
      badge: 'Fully Insured Risk',
      description:
        'Comprehensive public liability and contractor all-risk policy underwritten by OUTsurance, protecting your property and investment from day one.',
    },
    {
      icon: HardHat,
      title: 'Direct Master Builder Line',
      badge: '20-Year Core Crew',
      description:
        'No sales reps or remote middlemen. You communicate directly with founder Yathin Maharaj and his permanent team of trusted artisans.',
    },
  ];

  return (
    <section className="bg-[#f6f4ee] py-16 px-4 sm:px-6 lg:px-8 border-y border-[#e5e0d8]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#eee9df] border border-[#dcd6ca] text-[#c25e19] text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#e85d04]" />
            <span>Honesty & Accountability First</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1d1c19] tracking-tight">
            The Inyati Standard of Trust
          </h2>
          <p className="mt-2 text-sm text-[#57534e] leading-relaxed">
            Building a home or commercial property is a major life investment. Here is our binding commitment to every client across the Western Cape, Gauteng, and Limpopo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={i}
                className="bg-[#fbf9f5] rounded-xl p-6 border border-[#e2dcd2] shadow-sm flex flex-col justify-between hover:border-[#e85d04]/60 transition-all hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    {'logoSrc' in pillar && pillar.logoSrc ? (
                      <div className="w-11 h-11 rounded-lg bg-white border border-[#ded7cb] p-1 flex items-center justify-center overflow-hidden">
                        <img
                          src={pillar.logoSrc}
                          alt="NHBRC Registered Builder Logo"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-[#f2ede4] border border-[#ded7cb] flex items-center justify-center text-[#e85d04]">
                        <Icon className="w-5 h-5" />
                      </div>
                    )}
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#f2ede4] text-[#c25e19] border border-[#ded7cb]">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#1d1c19] tracking-tight mb-2">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
