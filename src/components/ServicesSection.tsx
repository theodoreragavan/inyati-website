/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { inyatiServices } from '../data/inyatiContent.ts';
import {
  Home,
  Building2,
  Compass,
  ShieldAlert,
  Hammer,
  CheckCircle2,
  Layers,
  Wrench,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Home: <Home className="w-5 h-5 text-[#e85d04]" />,
  Building2: <Building2 className="w-5 h-5 text-[#e85d04]" />,
  Compass: <Compass className="w-5 h-5 text-[#e85d04]" />,
  ShieldAlert: <ShieldAlert className="w-5 h-5 text-[#e85d04]" />,
  Hammer: <Hammer className="w-5 h-5 text-[#e85d04]" />,
  Wrench: <Wrench className="w-5 h-5 text-[#e85d04]" />,
};

interface ServicesSectionProps {
  onOpenConsultation?: (defaultService?: string) => void;
}

export default function ServicesSection({ onOpenConsultation }: ServicesSectionProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(inyatiServices[0].id);

  return (
    <section id="services" className="py-20 bg-[#f6f4ee] relative border-b border-[#e5e0d8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#eee9df] border border-[#dcd6ca] text-[#c25e19] text-xs font-bold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5 text-[#e85d04]" />
            <span>Core Capabilities & Scope</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1d1c19] tracking-tight">
            Turnkey Construction & Maintenance
          </h2>
          <p className="mt-2 text-sm text-[#57534e] leading-relaxed">
            From initial excavation and engineered foundation slabs to structural face-brick masonry, timber roof trusses, and certified handover.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {inyatiServices.map((service) => {
            const isSelected = service.id === selectedServiceId;

            return (
              <div
                key={service.id}
                onClick={() => setSelectedServiceId(service.id)}
                className={`cursor-pointer rounded-xl p-6 transition-all border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#fbf9f5] border-[#e85d04] shadow-md -translate-y-1'
                    : 'bg-[#fbf9f5] border-[#e2dcd2] hover:border-[#e85d04]/60 shadow-sm'
                }`}
              >
                <div>
                  {/* Card Header Icon & Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#f2ede4] border border-[#ded7cb] flex items-center justify-center">
                      {ICON_MAP[service.iconName] || <Hammer className="w-5 h-5 text-[#e85d04]" />}
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#f2ede4] text-[#c25e19] border border-[#ded7cb]">
                      Turnkey Scope
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#1d1c19] tracking-tight mb-1">
                    {service.title}
                  </h3>
                  <div className="text-xs font-semibold text-[#c25e19] mb-3">
                    {service.subtitle}
                  </div>
                  <p className="text-xs text-[#57534e] leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Scope Deliverables Checklist */}
                  <div className="space-y-2 pt-4 border-t border-[#ded7cb]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#78716c]">
                      Scope of Deliverables:
                    </div>
                    {service.scope.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#292524]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#e85d04] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subdued Quality Indicator (Clean, non-pushy) */}
                <div className="pt-4 mt-5 border-t border-[#ded7cb] flex items-center justify-between text-[11px] text-[#78716c]">
                  <span>Contract Specification</span>
                  <span className="font-semibold text-[#1d1c19]">Fixed BOQ Standard</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
