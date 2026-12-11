/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { inyatiRegionalHubs, inyatiCompanyInfo } from '../data/inyatiContent.ts';
import {
  MapPin,
  CheckCircle,
  Truck,
  Building,
  Navigation,
} from 'lucide-react';

export default function RegionalCoverage() {
  return (
    <section id="coverage" className="py-20 bg-[#f6f4ee] relative border-b border-[#e5e0d8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#eee9df] border border-[#dcd6ca] text-[#c25e19] text-xs font-bold uppercase tracking-wider mb-3">
            <Navigation className="w-3.5 h-3.5 text-[#e85d04]" />
            <span>National Operational Footprint</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1d1c19] tracking-tight">
            Active Construction Across Western Cape, Gauteng &amp; Limpopo
          </h2>
          <p className="mt-2 text-sm text-[#57534e] leading-relaxed">
            Inyati maintains permanent operational crews serving the Western Cape alongside dedicated teams active across{' '}
            <strong className="text-[#1d1c19]">Centurion, Pretoria, Midrand, and Limpopo Province</strong>.
          </p>
        </div>

        {/* Both Operational Hubs Side-by-Side (No hidden tabs) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {inyatiRegionalHubs.map((hub) => (
            <div
              key={hub.region}
              className="bg-[#fbf9f5] border border-[#e2dcd2] rounded-xl p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#c25e19] uppercase tracking-wider">
                    <Truck className="w-4 h-4 text-[#e85d04]" />
                    <span>{hub.region}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded bg-[#eee9df] border border-[#dcd6ca] text-[10px] font-bold uppercase tracking-wider text-[#1d1c19]">
                    {hub.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#1d1c19] tracking-tight">
                    {hub.primaryHub}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#57534e] leading-relaxed">
                    {hub.teamFocus}
                  </p>
                </div>

                {/* Key Suburbs & Provinces Served */}
                <div className="space-y-2 pt-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#78716c]">
                    Active Areas &amp; Corridors Served:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {hub.suburbs.map((suburb) => (
                      <span
                        key={suburb}
                        className="px-2.5 py-1 rounded text-xs font-medium bg-[#f6f4ee] border border-[#ded7cb] text-[#292524] flex items-center gap-1.5"
                      >
                        <MapPin className="w-3 h-3 text-[#e85d04] flex-shrink-0" />
                        <span>{suburb}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Site Supervision Protocol */}
              <div className="pt-4 border-t border-[#ded7cb]/70 flex items-center gap-2 text-xs text-[#57534e]">
                <CheckCircle className="w-4 h-4 text-[#e85d04] flex-shrink-0" />
                <span>Permanent on-site foreman + direct supervision by Yathin Maharaj.</span>
              </div>
            </div>
          ))}
        </div>

        {/* Registered Office & Credential Summary Bar */}
        <div className="bg-[#fbf9f5] border border-[#e2dcd2] rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#eee9df] border border-[#dcd6ca] flex items-center justify-center text-[#e85d04] flex-shrink-0">
              <Building className="w-5 h-5" />
            </div>
            <div className="text-xs text-[#44403c]">
              <div className="font-bold text-[#1d1c19] text-sm">
                Inyati Registered Office — {inyatiCompanyInfo.physicalAddress.complex}
              </div>
              <div className="mt-0.5 text-[#57534e]">
                {inyatiCompanyInfo.physicalAddress.street}, {inyatiCompanyInfo.physicalAddress.estate}, {inyatiCompanyInfo.physicalAddress.region}, {inyatiCompanyInfo.physicalAddress.country}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs pt-4 md:pt-0 border-t md:border-t-0 border-[#ded7cb]">
            <div>
              <span className="text-[#78716c] block text-[10px] uppercase font-bold tracking-wider">PIRB Certified</span>
              <span className="font-semibold text-[#1d1c19]">Active Registration</span>
            </div>
            <div>
              <span className="text-[#78716c] block text-[10px] uppercase font-bold tracking-wider">Public Liability</span>
              <span className="font-semibold text-[#1d1c19]">{inyatiCompanyInfo.licensing.publicLiabilityAmount} OUTsurance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
