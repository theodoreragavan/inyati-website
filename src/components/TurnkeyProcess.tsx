/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { inyatiProcessSteps } from '../data/inyatiContent.ts';
import {
  GitCommit,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from 'lucide-react';

interface TurnkeyProcessProps {
  onOpenConsultation?: () => void;
}

export default function TurnkeyProcess({ onOpenConsultation }: TurnkeyProcessProps) {
  return (
    <section id="process" className="py-20 bg-[#fbf9f5] relative border-b border-[#e5e0d8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#eee9df] border border-[#dcd6ca] text-[#c25e19] text-xs font-bold uppercase tracking-wider mb-3">
            <GitCommit className="w-3.5 h-3.5 text-[#e85d04]" />
            <span>The 5-Stage Turnkey Protocol</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1d1c19] tracking-tight">
            How We Build With Clarity & Transparency
          </h2>
          <p className="mt-2 text-sm text-[#57534e] leading-relaxed">
            Construction should never be unpredictable. We enforce a disciplined 5-stage protocol guaranteeing structural standards, fixed pricing, and weekly progress updates.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Vertical Connecting Line on desktop */}
          <div className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-px bg-[#ded7cb] -translate-x-1/2" />

          <div className="space-y-8">
            {inyatiProcessSteps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={step.stepNumber}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Step Card Content */}
                  <div className="w-full lg:w-1/2">
                    <div className="bg-[#f8f6f0] rounded-xl p-6 border border-[#e2dcd2] shadow-sm hover:border-[#e85d04]/60 transition-all">
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="lg:hidden flex items-center justify-center w-7 h-7 rounded-full bg-[#1d1c19] text-[#fbf9f5] font-bold text-xs">
                            0{step.stepNumber}
                          </span>
                          <span className="text-xs font-bold text-[#c25e19] uppercase tracking-wider">
                            Stage 0{step.stepNumber}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#57534e] bg-[#f2ede4] px-2.5 py-0.5 rounded border border-[#ded7cb]">
                          <Clock className="w-3 h-3 text-[#e85d04]" />
                          {step.durationEstimate}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-[#1d1c19] tracking-tight mb-2">
                        {step.title}
                      </h3>

                      <p className="text-xs text-[#57534e] leading-relaxed mb-4">
                        {step.description}
                      </p>

                      {/* Deliverables */}
                      <div className="pt-3 border-t border-[#ded7cb]">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#78716c] mb-2">
                          Stage Sign-Off Deliverables:
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {step.deliverables.map((item, dIdx) => (
                            <div key={dIdx} className="flex items-start gap-1.5 text-xs text-[#292524]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#e85d04] flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Center Node Badge on desktop */}
                  <div className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full bg-[#fbf9f5] border-2 border-[#e85d04] shadow-sm z-10 flex-shrink-0">
                    <span className="font-bold text-xs text-[#1d1c19]">
                      0{step.stepNumber}
                    </span>
                  </div>

                  {/* Empty counterpart space for alternating alignment */}
                  <div className="hidden lg:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
