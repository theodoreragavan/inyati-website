/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import FlatTo3DCanvas from './FlatTo3DCanvas.tsx';
import { calculateScrollProgress, lerp, getScrollPhase, ScrollPhaseInfo } from '../utils/scrollLerp.ts';
import { inyatiCompanyInfo } from '../data/inyatiContent.ts';
import { generateWhatsAppUrl } from '../utils/whatsapp.ts';
import {
  MessageCircle,
  FileCheck2,
  ShieldCheck,
  ChevronDown,
  ArrowRight,
  Compass,
  Layers,
  Info,
  X,
} from 'lucide-react';

interface HeroScrollStageProps {
  onOpenConsultation?: () => void;
}

export default function HeroScrollStage({ onOpenConsultation }: HeroScrollStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [phaseInfo, setPhaseInfo] = useState<ScrollPhaseInfo>(getScrollPhase(0));
  const [showMobileStory, setShowMobileStory] = useState(false);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const progress = calculateScrollProgress(rect.top, rect.height, window.innerHeight);
      targetProgressRef.current = progress;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Smooth lerp loop for 60fps cinematic fluidity
    const updateLoop = () => {
      const diff = targetProgressRef.current - currentProgressRef.current;
      if (Math.abs(diff) > 0.0005) {
        currentProgressRef.current = lerp(currentProgressRef.current, targetProgressRef.current, 0.09);
        const p = Math.max(0, Math.min(1, currentProgressRef.current));
        setScrollProgress(p);
        setPhaseInfo(getScrollPhase(p));
      }
      animFrameRef.current = requestAnimationFrame(updateLoop);
    };

    animFrameRef.current = requestAnimationFrame(updateLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  // Jump to specific phase on click and immediately update target progress
  const jumpToPhase = (target: number) => {
    targetProgressRef.current = target;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const containerTop = rect.top + scrollTop;
    const scrollDistance = rect.height - window.innerHeight;
    const targetY = containerTop + target * scrollDistance;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const directWhatsAppUrl = generateWhatsAppUrl({
    phone: inyatiCompanyInfo.whatsappNumber,
    notes: `Hi Yathin, I explored the 3D Hillside Model on your site (at phase: ${phaseInfo.title}) and would like to quote a turnkey build.`,
  });

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[280vh] bg-[#0a0e17]"
      id="hero-experience"
    >
      {/* Pinned Fullscreen Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* Full-Bleed Three.js Hillside House Model */}
        <div className="absolute inset-0 z-0">
          <FlatTo3DCanvas
            scrollProgress={scrollProgress}
            hideDock={true}
            className="w-full h-full"
            onOpenConsultation={onOpenConsultation}
          />
        </div>

        {/* Top Vignette Overlay for Crisp Readability */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0a0e17]/90 via-[#0a0e17]/40 to-transparent pointer-events-none z-10" />

        {/* Bottom Vignette Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0a0e17]/95 via-[#0a0e17]/60 to-transparent pointer-events-none z-10" />

        {/* --- TOP ARCHITECTURAL HUD OVERLAYS --- */}
        <div className="relative z-20 pt-3 sm:pt-6 px-3 sm:px-8 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-4 pointer-events-none">
          {/* Mobile Sleek Floating Bar (<640px) */}
          <div className="sm:hidden pointer-events-auto flex items-center justify-between gap-2 bg-[#0d131f]/95 border border-slate-700/90 rounded-full px-3.5 py-1.5 shadow-xl text-xs w-full max-w-sm">
            <div className="flex items-center gap-2 truncate">
              <span className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
              <span className="font-bold text-white text-[11px] truncate">
                P{phaseInfo.phaseNumber}: {phaseInfo.title}
              </span>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className="font-mono text-amber-400 text-[10px] font-bold tabular-nums">
                {Math.round(scrollProgress * 100)}%
              </span>
              <button
                onClick={() => setShowMobileStory(!showMobileStory)}
                className="p-1 rounded-full bg-slate-800 text-slate-200 hover:text-white"
                title="Story Details"
              >
                {showMobileStory ? <X className="w-3.5 h-3.5" /> : <Info className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Mobile Full Story Drawer Modal */}
          {showMobileStory && (
            <div className="sm:hidden pointer-events-auto fixed inset-x-4 top-16 z-50 p-4 rounded-2xl bg-[#0d131f]/98 border border-slate-700 shadow-2xl text-xs space-y-2.5">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-wider">
                    Phase {phaseInfo.phaseNumber} / 03
                  </span>
                </div>
                <button
                  onClick={() => setShowMobileStory(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h2 className="text-base font-black text-white tracking-tight">
                {phaseInfo.title}
              </h2>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {phaseInfo.description}
              </p>
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
                <span className="text-slate-300 flex items-center gap-1">
                  <Layers className="w-3 h-3 text-amber-400" />
                  <span>{phaseInfo.keyFeature}</span>
                </span>
                <span className="font-mono text-amber-400 font-bold tabular-nums">
                  {Math.round(scrollProgress * 100)}%
                </span>
              </div>
            </div>
          )}

          {/* Tablet & Desktop: Atelier Story Narrative Card (>=640px) */}
          <div className="pointer-events-auto hidden sm:block bg-[#0d131f]/94 border border-slate-700/90 rounded-2xl p-4 sm:p-5 shadow-2xl max-w-md transition-all duration-200">
            <div className="flex items-center justify-between gap-3 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Phase {phaseInfo.phaseNumber} / 03
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-300">
                {phaseInfo.scaleLabel}
              </span>
            </div>

            <div className="mt-2.5">
              <h2 className="text-lg sm:text-xl font-black text-white tracking-tight flex items-center gap-2">
                <span>{phaseInfo.title}</span>
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {phaseInfo.description}
              </p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
              <span className="text-slate-300 flex items-center gap-1.5 font-medium">
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                <span>{phaseInfo.keyFeature}</span>
              </span>
              <span className="font-mono text-amber-400 font-bold tabular-nums">
                {Math.round(scrollProgress * 100)}%
              </span>
            </div>
          </div>

          {/* Right: Quick Trust Signals & WhatsApp Action */}
          <div className="pointer-events-auto hidden md:flex flex-col items-end gap-2.5">
            <div className="bg-[#0d131f]/94 border border-slate-700/90 rounded-2xl p-3 shadow-xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-white">Inyati Turnkey Construction</div>
                <div className="text-[11px] text-slate-300">PIRB Registered · OUTsurance Covered</div>
              </div>
            </div>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition-transform duration-150 hover:scale-105 border border-emerald-400/40 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Chat Direct with Yathin</span>
            </a>
          </div>
        </div>

        {/* --- RIGHT SIDEBAR: SCRUB MILESTONE DOTS --- */}
        <div className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-3 bg-[#0d131f]/92 border border-slate-800 rounded-full py-4 px-2 shadow-xl">
          <button
            onClick={() => jumpToPhase(0.05)}
            className={`w-3.5 h-3.5 rounded-full transition-all flex items-center justify-center ${
              phaseInfo.phaseId === 'draft'
                ? 'bg-amber-400 scale-125 ring-4 ring-amber-400/25'
                : 'bg-slate-700 hover:bg-slate-500'
            }`}
            title="Phase 01: The Draft (1:100 Model)"
          />
          <div className="w-0.5 h-6 bg-slate-800" />
          <button
            onClick={() => jumpToPhase(0.5)}
            className={`w-3.5 h-3.5 rounded-full transition-all flex items-center justify-center ${
              phaseInfo.phaseId === 'structural'
                ? 'bg-amber-400 scale-125 ring-4 ring-amber-400/25'
                : 'bg-slate-700 hover:bg-slate-500'
            }`}
            title="Phase 02: Structural Core & Amber Scan"
          />
          <div className="w-0.5 h-6 bg-slate-800" />
          <button
            onClick={() => jumpToPhase(0.95)}
            className={`w-3.5 h-3.5 rounded-full transition-all flex items-center justify-center ${
              phaseInfo.phaseId === 'turnkey'
                ? 'bg-emerald-400 scale-125 ring-4 ring-emerald-400/25'
                : 'bg-slate-700 hover:bg-slate-500'
            }`}
            title="Phase 03: Turnkey Handover (1:1 Reality)"
          />
        </div>

        {/* --- BOTTOM PROMPT & CONVERSION ACTION (HIGH CONTRAST FOR MOBILE & TABLET) --- */}
        <div className="relative z-20 pb-7 sm:pb-8 px-3 sm:px-8 max-w-4xl mx-auto w-full text-center pointer-events-none">
          {/* Quick 3-Phase Stepper enclosed in high-contrast dark dock so buttons never wash out over white 3D card */}
          <div className="pointer-events-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 mb-3 bg-[#0d131f]/95 border border-slate-700/90 p-1.5 rounded-2xl shadow-2xl">
            <button
              onClick={() => jumpToPhase(0.05)}
              className={`min-h-[38px] px-3 sm:px-4 py-1.5 rounded-xl text-[11px] sm:text-xs font-mono border transition-colors whitespace-nowrap shrink-0 ${
                phaseInfo.phaseId === 'draft'
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-black shadow-md'
                  : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:text-white hover:bg-slate-800'
              }`}
            >
              1: 1:100 Model
            </button>
            <button
              onClick={() => jumpToPhase(0.5)}
              className={`min-h-[38px] px-3 sm:px-4 py-1.5 rounded-xl text-[11px] sm:text-xs font-mono border transition-colors whitespace-nowrap shrink-0 ${
                phaseInfo.phaseId === 'structural'
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-black shadow-md'
                  : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:text-white hover:bg-slate-800'
              }`}
            >
              2: Amber Turn
            </button>
            <button
              onClick={() => jumpToPhase(0.95)}
              className={`min-h-[38px] px-3 sm:px-4 py-1.5 rounded-xl text-[11px] sm:text-xs font-mono border transition-colors whitespace-nowrap shrink-0 ${
                phaseInfo.phaseId === 'turnkey'
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black shadow-md'
                  : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:text-white hover:bg-slate-800'
              }`}
            >
              3: 1:1 Walk-In
            </button>
          </div>

          <div className="pointer-events-auto flex flex-col sm:inline-flex sm:flex-row items-center justify-center gap-2 sm:gap-3 bg-[#0d131f]/95 border border-slate-700/90 p-2.5 sm:p-3 rounded-2xl shadow-2xl w-full sm:w-auto max-w-[calc(100vw-2rem)] sm:max-w-none mx-auto">
            <div className="px-2 sm:px-3 py-1 flex items-center gap-2 text-xs text-slate-300">
              <Compass className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span className="text-left sm:text-center text-[11px] sm:text-xs">
                {scrollProgress < 0.85 ? (
                  <>
                    <strong className="text-white">Scroll or tap stages</strong> to transform 1:100 model into turnkey home
                  </>
                ) : (
                  <>
                    <strong className="text-amber-300">Ready to build?</strong> Handover & turnkey ready.
                  </>
                )}
              </span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-md whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>WhatsApp Yathin</span>
              </a>

              {onOpenConsultation && (
                <button
                  onClick={onOpenConsultation}
                  className="flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-colors shadow-md whitespace-nowrap shrink-0"
                >
                  <FileCheck2 className="w-3.5 h-3.5 text-slate-950" />
                  <span>Book Consult</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Subtle Scroll Hint */}
          {scrollProgress < 0.85 && (
            <div className="mt-2.5 flex items-center justify-center gap-1.5 text-slate-300 text-xs font-medium pointer-events-none">
              <span>Scroll down to build</span>
              <ChevronDown className="w-3.5 h-3.5 text-amber-400" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
