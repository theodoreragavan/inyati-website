/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { inyatiTransformations } from '../data/inyatiContent.ts';
import {
  Sparkles,
  ArrowLeftRight,
  MapPin,
  Clock,
  CheckCircle2,
  FileText,
  Building,
  ShieldCheck,
} from 'lucide-react';

export function clampSliderPosition(value: number): number {
  return Math.min(100, Math.max(0, value));
}

interface BeforeAfterSliderProps {
  onOpenConsultation?: (defaultService?: string) => void;
}

export default function BeforeAfterSlider({ onOpenConsultation }: BeforeAfterSliderProps) {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [hasScrolledIntoView, setHasScrolledIntoView] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const activeProject = inyatiTransformations[activeProjectIndex] || inyatiTransformations[0];

  // Handle position update from clientX
  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = clampSliderPosition((x / rect.width) * 100);
    setSliderPosition(percentage);
  }, []);

  // Mouse event handlers
  const handleMouseDown = () => setIsDragging(true);
  const handleTouchStart = () => setIsDragging(true);

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging || !e.touches[0]) return;
      updatePosition(e.touches[0].clientX);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, updatePosition]);

  // Subtle entrance sweep animation once when scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasScrolledIntoView) {
          setHasScrolledIntoView(true);
          // Quick hint animation
          setSliderPosition(70);
          setTimeout(() => setSliderPosition(35), 400);
          setTimeout(() => setSliderPosition(50), 900);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, [hasScrolledIntoView]);

  return (
    <section
      ref={sectionRef}
      id="before-after"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#fbf9f5] border-b border-[#e5e0d8]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#eee9df] border border-[#dcd6ca] text-[#c25e19] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#e85d04]" />
            <span>Turnkey Structural Proof</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1d1c19] tracking-tight">
            Design Metamorphosis: Concept to Completion
          </h2>

          <p className="mt-2 text-sm text-[#57534e] leading-relaxed">
            Drag the interactive divider across actual completed Inyati job sites to view the structural evolution from raw site condition to completed architectural handover.
          </p>

          {/* Project Selection Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {inyatiTransformations.map((project, idx) => (
              <button
                key={project.id}
                onClick={() => {
                  setActiveProjectIndex(idx);
                  setSliderPosition(50);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  activeProjectIndex === idx
                    ? 'bg-[#1d1c19] text-[#fbf9f5] shadow-md'
                    : 'bg-[#f2ede4] hover:bg-[#e7dfd3] text-[#57534e] border border-[#ded7cb]'
                }`}
              >
                {project.category} · {project.location.split(',')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Master Comparison Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left/Center: Interactive Split Screen Canvas */}
          <div className="lg:col-span-8 bg-[#1a1916] rounded-xl overflow-hidden shadow-xl border border-[#2d2b27] relative select-none">
            {/* Interactive Image Frame */}
            <div
              ref={containerRef}
              className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden cursor-ew-resize group"
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
            >
              {/* After Image (Full background layer) */}
              <img
                src={activeProject.afterImage}
                alt={`${activeProject.title} completed transformation`}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />

              {/* "AFTER" Badge (Confined strictly to the After side of the slider) */}
              <div
                className="absolute inset-0 pointer-events-none overflow-hidden"
                style={{
                  clipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)`,
                  WebkitClipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)`,
                }}
              >
                <div
                  className="absolute top-4 right-4 z-10 px-3 py-1 rounded bg-[#1d1c19]/80 backdrop-blur-md border border-[#38352f] text-white text-[11px] font-bold tracking-wider uppercase transition-opacity duration-150"
                  style={{
                    opacity: sliderPosition > 75 ? Math.max(0, (90 - sliderPosition) / 15) : 1,
                  }}
                >
                  Completed Handover
                </div>
              </div>

              {/* Before Image (Clipped layer) */}
              <div
                className="absolute inset-0 overflow-hidden z-10"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={activeProject.beforeImage}
                  alt={`${activeProject.title} before construction`}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{
                    width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                    maxWidth: 'none',
                  }}
                  loading="lazy"
                />

                {/* "BEFORE" Badge (Confined strictly to the Before side of the slider) */}
                <div
                  className="absolute top-4 left-4 z-20 px-3 py-1 rounded bg-[#1d1c19]/80 backdrop-blur-md border border-[#38352f] text-[#d6d3d1] text-[11px] font-bold tracking-wider uppercase transition-opacity duration-150"
                  style={{
                    opacity: sliderPosition < 25 ? Math.max(0, (sliderPosition - 10) / 15) : 1,
                  }}
                >
                  Initial Site Condition
                </div>
              </div>

              {/* Vertical Drag Handle Divider */}
              <div
                className="absolute top-0 bottom-0 z-30 w-1 bg-white shadow-[0_0_12px_rgba(0,0,0,0.6)] cursor-ew-resize"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Thumb pill */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#1d1c19] border-2 border-white text-white flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110">
                  <ArrowLeftRight className="w-4 h-4 text-[#f37324]" />
                </div>
              </div>

              {/* Subtle Drag Prompt Hint at bottom */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 pointer-events-none px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white/90 text-[10px] font-medium tracking-wide">
                Drag slider left/right to compare
              </div>
            </div>

            {/* Stage Footer Bar */}
            <div className="bg-[#141311] px-5 py-3.5 border-t border-[#262420] flex items-center justify-between text-xs text-[#a8a29e]">
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2 h-2 rounded-full bg-[#e85d04]" />
                Real Inyati Construction Project Record
              </span>
              <span className="text-[11px] font-semibold text-[#d6d3d1]">
                {activeProject.location}
              </span>
            </div>
          </div>

          {/* Right Column: Architectural Specification Card */}
          <div className="lg:col-span-4 bg-[#f8f6f0] rounded-xl p-6 border border-[#e2dcd2] shadow-sm flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#c25e19] mb-2">
                <Building className="w-3.5 h-3.5 text-[#e85d04]" />
                <span>{activeProject.category} Transformation</span>
              </div>

              <h3 className="text-xl font-extrabold text-[#1d1c19] tracking-tight">
                {activeProject.title}
              </h3>
              <p className="text-xs text-[#57534e] mt-1">{activeProject.subtitle}</p>

              {/* Meta stats */}
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-[#fbf9f5] border border-[#ded7cb]">
                  <span className="text-[10px] text-[#78716c] uppercase font-semibold block">Location</span>
                  <span className="text-[#1d1c19] font-bold flex items-center gap-1 mt-0.5 truncate">
                    <MapPin className="w-3 h-3 text-[#e85d04] flex-shrink-0" />
                    {activeProject.location.split(',')[0]}
                  </span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#fbf9f5] border border-[#ded7cb]">
                  <span className="text-[10px] text-[#78716c] uppercase font-semibold block">Timeline</span>
                  <span className="text-[#1d1c19] font-bold flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 text-[#e85d04] flex-shrink-0" />
                    {activeProject.timeline}
                  </span>
                </div>
              </div>

              {/* Plans status callout */}
              <div className="mt-3 p-2.5 rounded-lg bg-[#eee9df] border border-[#dcd6ca] text-xs text-[#c25e19] flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 flex-shrink-0 text-[#e85d04]" />
                <span className="font-semibold">{activeProject.plansStatus}</span>
              </div>

              {/* Delivered Turnkey Scope */}
              <div className="mt-5 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#78716c] block">
                  Delivered Turnkey Scope:
                </span>
                {activeProject.keySpecs.map((spec, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#292524]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#e85d04] flex-shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quality & Accountability Stamp (Replaces pushy CTA buttons) */}
            <div className="mt-6 pt-4 border-t border-[#ded7cb]">
              <div className="flex items-center gap-2.5 text-xs text-[#57534e]">
                <ShieldCheck className="w-4 h-4 text-[#e85d04] flex-shrink-0" />
                <span className="leading-snug">
                  Statutory PIRB Certificate of Compliance & NHBRC structural warranty issued at handover.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
