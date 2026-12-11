/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Hero3D from './Hero3D.tsx';
import {
  ShieldCheck,
  Award,
  MapPin,
  ChevronDown,
} from 'lucide-react';

interface HeroProps {
  onOpenConsultation?: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-[#f8f6f0]">
      {/* 1. Main 3D Scroll-Driven Inyati Construction Engine */}
      <Hero3D onOpenConsultation={onOpenConsultation} />

      {/* 2. Transition Bridge: Master Builder Trust & Architectural Credential */}
      <div className="relative z-10 bg-[#fbf9f5] text-[#1d1c19] py-12 px-4 sm:px-6 lg:px-8 border-t border-[#e5e0d8] shadow-sm">
        <div className="max-w-4xl mx-auto">
          {/* Architectural Trust Ribbon */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-semibold text-[#57534e] mb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#f2ede4] border border-[#ded7cb] text-[#292524]">
              <Award className="w-3.5 h-3.5 text-[#e85d04]" />
              <span>16+ Years Experience · Est. 2008</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#f2ede4] border border-[#ded7cb] text-[#292524]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#e85d04]" />
              <span>PIRB Registered & OUTsurance Covered</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#f2ede4] border border-[#ded7cb] text-[#292524]">
              <MapPin className="w-3.5 h-3.5 text-[#e85d04]" />
              <span>Western Cape · Gauteng (PTA/Midrand/Centurion) · Limpopo</span>
            </span>
          </div>

          <div className="text-center space-y-3">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1d1c19] tracking-tight leading-snug">
              Turnkey Architectural Construction —{' '}
              <span className="text-[#e85d04]">Foundation to Handover</span>
            </h1>

            <p className="text-sm sm:text-base text-[#57534e] max-w-2xl mx-auto leading-relaxed">
              <span className="font-semibold text-[#1d1c19]">"You dream it. We build it."</span> Complete structural execution from architectural blueprint modeling to certified handover. Fixed-price contracts, dedicated on-site supervision, and direct communication with founder Yathin Maharaj.
            </p>

            {/* Subtle exploration link */}
            <div className="pt-3 flex items-center justify-center">
              <button
                onClick={scrollToServices}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d1c19] hover:text-[#e85d04] transition-colors py-2 px-3 rounded hover:bg-[#f2ede4]"
              >
                <span>Explore Capabilities & Scope</span>
                <ChevronDown className="w-4 h-4 text-[#e85d04]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
