/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { inyatiRegionalHubs, inyatiCompanyInfo } from '../data/inyatiContent.ts';
import {
  MapPin,
  CheckCircle,
  Truck,
  Building,
  Navigation,
} from 'lucide-react';

export default function RegionalCoverage() {
  const [activeTab, setActiveTab] = useState(0);
  const currentHub = inyatiRegionalHubs[activeTab] || inyatiRegionalHubs[0];

  return (
    <section id="coverage" className="py-20 bg-[#f6f4ee] relative border-b border-[#e5e0d8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#eee9df] border border-[#dcd6ca] text-[#c25e19] text-xs font-bold uppercase tracking-wider mb-3">
            <Navigation className="w-3.5 h-3.5 text-[#e85d04]" />
            <span>Dual Operational Hubs</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1d1c19] tracking-tight">
            Active Construction in Cape Town & Gauteng
          </h2>
          <p className="mt-2 text-sm text-[#57534e] leading-relaxed">
            Inyati maintains permanent operational crews in both the Western Cape and Johannesburg, with full logistics extending into Limpopo and the Eastern Cape.
          </p>

          {/* Regional Hub Selector Tabs */}
          <div className="mt-8 flex justify-center gap-2 flex-wrap">
            {inyatiRegionalHubs.map((hub, idx) => (
              <button
                key={hub.region}
                onClick={() => setActiveTab(idx)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all border flex items-center gap-1.5 ${
                  activeTab === idx
                    ? 'bg-[#1d1c19] text-[#fbf9f5] border-[#1d1c19] shadow-md'
                    : 'bg-[#fbf9f5] hover:bg-[#f2ede4] text-[#57534e] border-[#ded7cb]'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 text-[#e85d04]" />
                <span>{hub.region}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Hub Deep-Dive Card */}
        <div className="bg-[#fbf9f5] border border-[#e2dcd2] rounded-xl p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Operational Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold text-[#c25e19] uppercase tracking-wider">
                <Truck className="w-4 h-4 text-[#e85d04]" />
                <span>Regional Command & Logistics</span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1d1c19] tracking-tight">
                  {currentHub.primaryHub}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#57534e] leading-relaxed">
                  {currentHub.coverageDescription}
                </p>
              </div>

              {/* Key Suburbs Served Tag Grid */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#78716c]">
                  Active Sites & Key Suburbs:
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentHub.suburbs.map((suburb) => (
                    <span
                      key={suburb}
                      className="px-2.5 py-1 rounded text-xs font-medium bg-[#f6f4ee] border border-[#ded7cb] text-[#292524] flex items-center gap-1.5"
                    >
                      <MapPin className="w-3 h-3 text-[#e85d04]" />
                      <span>{suburb}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Site Supervision Protocol */}
              <div className="pt-2 flex items-center gap-2 text-xs text-[#57534e]">
                <CheckCircle className="w-4 h-4 text-[#e85d04] flex-shrink-0" />
                <span>Permanent on-site foreman + weekly milestone inspection by Yathin Maharaj.</span>
              </div>
            </div>

            {/* Right Column: Physical Address & Credential Highlight */}
            <div className="lg:col-span-5 bg-[#f8f6f0] border border-[#ded7cb] rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-[#ded7cb]">
                <div className="w-9 h-9 rounded-lg bg-[#eee9df] border border-[#dcd6ca] flex items-center justify-center text-[#e85d04]">
                  <Building className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1d1c19]">Inyati Registered Office</div>
                  <div className="text-[11px] text-[#78716c]">Direct Client Consultation</div>
                </div>
              </div>

              <div className="text-xs text-[#44403c] space-y-1">
                <div className="font-bold text-[#1d1c19]">{inyatiCompanyInfo.physicalAddress.complex}</div>
                <div>{inyatiCompanyInfo.physicalAddress.street}</div>
                <div>{inyatiCompanyInfo.physicalAddress.estate}</div>
                <div>{inyatiCompanyInfo.physicalAddress.region}, {inyatiCompanyInfo.physicalAddress.country}</div>
              </div>

              <div className="pt-3 border-t border-[#ded7cb] space-y-2 text-xs">
                <div className="flex items-center justify-between text-[#57534e]">
                  <span>PIRB Certified:</span>
                  <span className="font-semibold text-[#1d1c19]">Active Registration</span>
                </div>
                <div className="flex items-center justify-between text-[#57534e]">
                  <span>Public Liability:</span>
                  <span className="font-semibold text-[#1d1c19]">{inyatiCompanyInfo.licensing.publicLiabilityAmount} OUTsurance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
