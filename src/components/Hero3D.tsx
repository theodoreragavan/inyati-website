/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { inyatiCompanyInfo } from '../data/inyatiContent.ts';
import { generateWhatsAppUrl } from '../utils/whatsapp.ts';
import {
  MessageCircle,
  FileCheck2,
  ChevronDown,
  Sparkles,
  Layers,
  ArrowRight,
} from 'lucide-react';

interface Hero3DProps {
  onOpenConsultation?: () => void;
}

export default function Hero3D({ onOpenConsultation }: Hero3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Listen for consultation requests from inside the 3D sheet
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'OPEN_CONSULTATION') {
        if (onOpenConsultation) onOpenConsultation();
      }
    };
    window.addEventListener('message', handleMessage);

    // Synchronize parent scroll with the 3D construction timeline
    const handleScroll = () => {
      if (!containerRef.current || !iframeRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollable));
      setScrollProgress(progress);

      // Pass scroll position down to the 3D viewport window
      try {
        const iframeWin = iframeRef.current.contentWindow;
        if (iframeWin && iframeWin.document) {
          const iframeTrack = iframeWin.document.getElementById('track');
          if (iframeTrack) {
            const iframeMaxScroll = iframeTrack.offsetHeight - iframeWin.innerHeight;
            iframeWin.scrollTo(0, progress * iframeMaxScroll);
          }
        }
      } catch {
        // Cross-origin fallback handled gracefully
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('message', handleMessage);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [onOpenConsultation]);

  const scrollToServices = () => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    window.scrollTo({
      top: scrollTop + rect.height - 40,
      behavior: 'smooth',
    });
  };

  const directWhatsAppUrl = generateWhatsAppUrl({
    phone: inyatiCompanyInfo.whatsappNumber,
    notes: 'Hi Yathin, I explored the interactive 3D construction sequence on your website and would like to quote a turnkey project.',
  });

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[320vh] bg-[#f2efe7]"
      id="hero-3d-experience"
    >
      {/* Pinned Viewport Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Full-Bleed 3D Engine Frame */}
        <iframe
          ref={iframeRef}
          src="/hero-3d/index.html"
          title="Inyati Flat-to-3D Interactive Construction Engine"
          className="w-full h-full border-0 select-none"
          loading="eager"
        />

        {/* Minimal Float Controls for Direct Jump */}
        <div className="absolute right-4 bottom-4 z-20 flex items-center gap-2 pointer-events-auto">
          <button
            onClick={scrollToServices}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#1d1c19]/90 hover:bg-[#1d1c19] text-[#f2efe7] border border-[#1d1c19] text-[10.5px] font-mono font-bold uppercase tracking-wider shadow-lg transition-all hover:-translate-y-0.5"
            title="Scroll directly down to Trust, Services & Pricing"
          >
            <span>Skip to Services</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#e85d04]" />
          </button>
        </div>
      </div>
    </div>
  );
}
