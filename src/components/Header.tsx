import React, { useState, useEffect } from 'react';
import { inyatiCompanyInfo } from '../data/inyatiContent.ts';
import {
  Phone,
  Menu,
  X,
  ShieldCheck,
  ArrowRight,
  MapPin
} from 'lucide-react';

interface HeaderProps {
  onOpenConsultation?: () => void;
}

export default function Header({ onOpenConsultation }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Master Builder', href: '#about' },
    { label: 'Turnkey Services', href: '#services' },
    { label: 'Before & After', href: '#before-after' },
    { label: '5-Stage Protocol', href: '#process' },
    { label: 'Regional Hubs', href: '#coverage' },
    { label: 'Portfolio', href: '#portfolio' },
  ];

  return (
    <>
      {/* Top Architectural Utility Bar */}
      <div className="bg-[#141311] border-b border-[#262420] text-[#a8a29e] text-[11px] sm:text-xs py-1.5 px-4 sm:px-6 lg:px-8 relative z-50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
          <div className="flex items-center gap-3 overflow-x-auto text-[#d6d3d1]">
            <span className="flex items-center gap-1.5 text-[#f37324] font-medium tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-[#e85d04]" />
              PIRB Registered & OUTsurance Covered
            </span>
            <span className="text-[#44403c] hidden md:inline">•</span>
            <span className="text-[#a8a29e] hidden md:inline flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#78716c]" />
              Dual Hubs: Western Cape & Gauteng
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#d6d3d1]">
            <a
              href={`tel:${inyatiCompanyInfo.phone}`}
              className="flex items-center gap-1.5 hover:text-[#f37324] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#f37324]" />
              <span className="font-semibold">{inyatiCompanyInfo.phoneFormatted}</span>
            </a>
            <span className="text-[#38352f]">|</span>
            <span className="text-[#a8a29e] text-[11px]">
              Est. 2008 · 16+ Yrs Excellence
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#181714]/95 backdrop-blur-md border-b border-[#2a2823] py-3 shadow-lg'
            : 'bg-[#1a1916]/90 backdrop-blur-sm border-b border-[#262420] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#f37324]/50 shadow-md group-hover:scale-105 transition-transform bg-[#181714] flex items-center justify-center flex-shrink-0">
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
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg text-[#fbf9f5] tracking-tight leading-none">
                  INYATI
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#f37324]/15 text-[#f37324] border border-[#f37324]/30">
                  Turnkey
                </span>
              </div>
              <span className="text-[11px] text-[#a8a29e] block tracking-tight">
                Construction & Maintenance (Pty) Ltd
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-[#d6d3d1]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#f37324] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#f37324] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Single Focused Action */}
          <div className="hidden sm:flex items-center gap-4">
            {onOpenConsultation && (
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#e85d04] hover:bg-[#d04f02] text-white text-xs font-bold transition-all shadow-md hover:scale-[1.02]"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-[#24221d] border border-[#33312b] text-[#d6d3d1] hover:text-white"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#181714] border-b border-[#2a2823] px-4 pt-3 pb-6 space-y-4">
            <div className="grid grid-cols-2 gap-2 text-xs">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2.5 rounded-lg bg-[#201e1a] border border-[#2d2b25] text-[#d6d3d1] hover:text-[#f37324] font-medium"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-[#2a2823]">
              {onOpenConsultation && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#e85d04] hover:bg-[#d04f02] text-white text-xs font-bold shadow-md"
                >
                  Book Site Consultation & Plan Review
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
