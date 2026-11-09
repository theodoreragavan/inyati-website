/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import HeritageSection from './components/HeritageSection.tsx';
import TrustBanner from './components/TrustBanner.tsx';
import BeforeAfterSlider from './components/BeforeAfterSlider.tsx';
import ServicesSection from './components/ServicesSection.tsx';
import TurnkeyProcess from './components/TurnkeyProcess.tsx';
import RegionalCoverage from './components/RegionalCoverage.tsx';
import PortfolioGallery from './components/PortfolioGallery.tsx';
import TestimonialsSection from './components/TestimonialsSection.tsx';
import Footer from './components/Footer.tsx';
import ConsultationModal from './components/ConsultationModal.tsx';
import { inyatiCompanyInfo } from './data/inyatiContent.ts';
import { generateWhatsAppUrl } from './utils/whatsapp.ts';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [defaultService, setDefaultService] = useState<string | undefined>(undefined);

  const handleOpenConsultation = (serviceName?: string) => {
    setDefaultService(serviceName);
    setIsModalOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsModalOpen(false);
    setDefaultService(undefined);
  };

  const floatingWhatsAppUrl = generateWhatsAppUrl({
    phone: inyatiCompanyInfo.whatsappNumber,
    notes: 'Hello Yathin! Reaching out from your website to discuss a construction project.',
  });

  return (
    <div className="min-h-screen bg-[#fbf9f5] text-[#1d1c19] selection:bg-[#e85d04]/20 selection:text-[#c25e19]">
      {/* 1. Header Navigation */}
      <Header onOpenConsultation={() => handleOpenConsultation()} />

      <main>
        {/* 2. Flat-to-3D Turnkey Construction Engine & Transition */}
        <Hero onOpenConsultation={() => handleOpenConsultation()} />

        {/* 3. The Inyati Heritage: Founder Lineage, Trade Grit & Personal Accountability */}
        <HeritageSection onOpenConsultation={() => handleOpenConsultation()} />

        {/* 4. Inyati Standard of Trust: Fixed Price, PIRB Registration, OUTsurance, Direct Founder Line */}
        <TrustBanner />

        {/* 5. Interactive Before & After Transformation Proof with Slider */}
        <BeforeAfterSlider onOpenConsultation={handleOpenConsultation} />

        {/* 6. Core Turnkey Construction Services & Deliverables */}
        <ServicesSection onOpenConsultation={handleOpenConsultation} />

        {/* 7. Disciplined 5-Stage Turnkey Protocol */}
        <TurnkeyProcess onOpenConsultation={() => handleOpenConsultation()} />

        {/* 8. Dual-Hub Operational Coverage (Cape Town & Gauteng) */}
        <RegionalCoverage />

        {/* 9. Completed Projects Portfolio */}
        <PortfolioGallery />

        {/* 10. Verified Client Testimonials & Master Closing Consultation */}
        <TestimonialsSection onOpenConsultation={() => handleOpenConsultation()} />
      </main>

      {/* 10. Comprehensive Architectural Footer */}
      <Footer />

      {/* 11. Consultation & Plan Review Modal */}
      <ConsultationModal
        isOpen={isModalOpen}
        onClose={handleCloseConsultation}
        defaultService={defaultService}
      />

      {/* 12. Quiet Floating WhatsApp Direct Action */}
      <div className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-40">
        <a
          href={floatingWhatsAppUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-full bg-[#181714] hover:bg-[#24221d] text-[#fbf9f5] border border-[#38352f] text-[11px] sm:text-xs font-semibold shadow-xl transition-all duration-300 hover:scale-105"
          title="Direct WhatsApp with Yathin Maharaj (+27 76 088 7418)"
        >
          <div className="relative flex items-center justify-center">
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#22c55e]" />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-[#22c55e] rounded-full animate-pulse" />
          </div>
          <span>WhatsApp Yathin</span>
        </a>
      </div>
    </div>
  );
}
