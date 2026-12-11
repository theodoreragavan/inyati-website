import React from 'react';
import { inyatiCompanyInfo } from '../data/inyatiContent.ts';
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  ArrowUp,
} from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141311] text-[#a8a29e] border-t border-[#262420] relative z-20">
      {/* Main Footer Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#f37324]/50 shadow-md bg-[#181714] flex items-center justify-center flex-shrink-0">
                <img
                  src="/assets/inyati_logo.jpg"
                  alt="Inyati Turnkey Construction & Maintenance"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/hero-3d/assets/inyati_logo.jpg';
                  }}
                />
              </div>
              <div>
                <span className="font-extrabold text-[#fbf9f5] text-base block tracking-tight">
                  INYATI
                </span>
                <span className="text-[10px] text-[#f37324] font-semibold">
                  Turnkey Construction & Maintenance
                </span>
              </div>
            </div>

            <p className="text-xs text-[#a8a29e] leading-relaxed">
              <span className="text-[#fbf9f5] font-semibold">"You dream it. We build it."</span> Master turnkey construction, foundation-to-roof residential builds, commercial overhauls, and architectural finishes across South Africa.
            </p>

            <div className="text-[11px] text-[#78716c] space-y-0.5">
              <div>Legal Entity: Inyati Turnkey Construction and Maintenance (Pty) Ltd</div>
              <div>Established: 2008 · Managing Director: Yathin Maharaj</div>
            </div>
          </div>

          {/* Col 2: Contact Coordinates */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#fbf9f5]">Direct Coordinates</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href={`tel:${inyatiCompanyInfo.phone}`}
                  className="flex items-center gap-2 hover:text-[#f37324] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#e85d04] flex-shrink-0" />
                  <span>{inyatiCompanyInfo.phoneFormatted}</span>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${inyatiCompanyInfo.email}`}
                  className="flex items-center gap-2 hover:text-[#f37324] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#e85d04] flex-shrink-0" />
                  <span className="truncate">{inyatiCompanyInfo.email}</span>
                </a>
              </li>

              <li className="flex items-start gap-2 text-[#a8a29e]">
                <MapPin className="w-3.5 h-3.5 text-[#e85d04] flex-shrink-0 mt-0.5" />
                <span>
                  {inyatiCompanyInfo.physicalAddress.complex}, {inyatiCompanyInfo.physicalAddress.street}, {inyatiCompanyInfo.physicalAddress.estate}, {inyatiCompanyInfo.physicalAddress.region}
                </span>
              </li>
            </ul>

            <div className="pt-2 border-t border-[#262420]/80 text-[11px] text-[#78716c] leading-relaxed">
              <span className="text-[#d6d3d1] font-semibold block mb-0.5">Active Construction Areas:</span>
              Western Cape, Centurion, Pretoria, Midrand &amp; Limpopo Province
            </div>
          </div>

          {/* Col 3: Licenses & Assurance */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#fbf9f5]">Licensing & Standards</h4>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#1c1b18] border border-[#2d2b27]">
                <div className="flex items-center gap-1.5 text-[#f37324] font-semibold text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  PIRB Registered
                </div>
                <div className="text-[10px] text-[#78716c] mt-0.5">
                  Plumbing Industry Registration Board (CoC Certified)
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[#1c1b18] border border-[#2d2b27] flex items-center gap-2.5">
                <div className="w-9 h-9 rounded bg-white p-0.5 flex-shrink-0 flex items-center justify-center overflow-hidden">
                  <img
                    src="/assets/nhbrc_logo.jpg"
                    alt="NHBRC Registered Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[#f37324] font-semibold text-[11px] leading-tight">
                    NHBRC Registered · #{inyatiCompanyInfo.licensing.nhbrcRegNumber}
                  </div>
                  <div className="text-[10px] text-[#78716c] mt-0.5 leading-snug">
                    National Home Builders Registration Council
                  </div>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[#1c1b18] border border-[#2d2b27]">
                <div className="flex items-center gap-1.5 text-[#f37324] font-semibold text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  OUTsurance Protected
                </div>
                <div className="text-[10px] text-[#78716c] mt-0.5">
                  Full Commercial Public Liability & All-Risk Cover
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Working Hours & Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#fbf9f5]">Site & Office Hours</h4>
            <div className="space-y-2 text-xs text-[#a8a29e]">
              <div className="flex items-center justify-between">
                <span>Mon – Fri:</span>
                <span className="text-[#fbf9f5] font-semibold">{inyatiCompanyInfo.workingHours.weekdays}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Saturday:</span>
                <span className="text-[#fbf9f5] font-semibold">{inyatiCompanyInfo.workingHours.saturday}</span>
              </div>
              <div className="text-[11px] text-[#78716c] pt-1">
                Sunday: {inyatiCompanyInfo.workingHours.sunday}
              </div>
            </div>

            <div className="pt-3 border-t border-[#262420] flex items-center justify-between">
              <span className="text-[11px] text-[#78716c]">Back to top</span>
              <button
                onClick={scrollToTop}
                className="p-2 rounded-lg bg-[#1c1b18] hover:bg-[#2d2b27] border border-[#2d2b27] text-[#f37324] transition-colors"
                title="Scroll to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal Copyright */}
        <div className="mt-12 pt-8 border-t border-[#262420] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78716c]">
          <div>
            © {new Date().getFullYear()} Inyati Turnkey Construction and Maintenance (Pty) Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>SANS 10400 Compliant</span>
            <span>•</span>
            <span>Western Cape · Gauteng · Limpopo</span>
            <span>•</span>
            <span>South Africa</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
