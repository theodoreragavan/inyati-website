/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { inyatiCompanyInfo, inyatiServices } from '../data/inyatiContent.ts';
import { generateWhatsAppUrl } from '../utils/whatsapp.ts';
import {
  X,
  MessageCircle,
  MapPin,
  User,
  Phone,
  CheckCircle2,
  HardHat,
} from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function ConsultationModal({
  isOpen,
  onClose,
  defaultService,
}: ConsultationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [service, setService] = useState(defaultService || inyatiServices[0].title);
  const [hasPlans, setHasPlans] = useState<'yes' | 'no' | 'consultation'>('yes');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const url = generateWhatsAppUrl({
      phone: inyatiCompanyInfo.whatsappNumber,
      clientName: name,
      service: service,
      location: location,
      hasPlans: hasPlans === 'yes',
      notes: notes,
    });

    // Launch WhatsApp
    window.open(url, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#181714] border border-[#2d2b27] rounded-xl shadow-2xl overflow-hidden my-8 text-[#fbf9f5]">
        {/* Top Header */}
        <div className="p-6 bg-[#141311] border-b border-[#262420] flex items-start justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-semibold bg-[#24221d] text-[#f37324] border border-[#38352f] uppercase tracking-wider">
              <HardHat className="w-3.5 h-3.5 text-[#e85d04]" />
              <span>Direct Master Builder Intake</span>
            </div>
            <h3 className="text-xl font-extrabold text-[#fbf9f5] mt-2">
              Book Site Consultation & Plan Review
            </h3>
            <p className="text-xs text-[#a8a29e] mt-1">
              Connect directly with Yathin Maharaj for fixed-price quotes, architectural advice, and site inspections.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#201e1a] hover:bg-[#2a2823] text-[#a8a29e] hover:text-[#fbf9f5] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#e85d04]/20 border border-[#e85d04] text-[#e85d04] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-bold text-[#fbf9f5]">Opening WhatsApp Chat...</h4>
            <p className="text-xs text-[#a8a29e] max-w-md mx-auto leading-relaxed">
              Your inquiry has been formulated. Yathin will review your project details and respond promptly.
            </p>
            <div className="pt-4 flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-5 py-2.5 rounded-lg bg-[#24221d] hover:bg-[#2d2b27] text-[#fbf9f5] text-xs font-semibold border border-[#38352f]"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#d6d3d1] mb-1">
                  Your Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-2.5 text-[#78716c]" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Michael Smith"
                    className="w-full pl-9 pr-3 py-2 bg-[#141311] border border-[#2d2b27] rounded-lg text-xs text-[#fbf9f5] placeholder-[#78716c] focus:outline-none focus:border-[#e85d04]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#d6d3d1] mb-1">
                  Phone / WhatsApp Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-2.5 text-[#78716c]" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 082 123 4567"
                    className="w-full pl-9 pr-3 py-2 bg-[#141311] border border-[#2d2b27] rounded-lg text-xs text-[#fbf9f5] placeholder-[#78716c] focus:outline-none focus:border-[#e85d04]"
                  />
                </div>
              </div>
            </div>

            {/* Location & Service */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#d6d3d1] mb-1">
                  Project Location / Suburb *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 absolute left-3 top-2.5 text-[#78716c]" />
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Burgundy Estate, Centurion, Pretoria, Midrand, Limpopo..."
                    className="w-full pl-9 pr-3 py-2 bg-[#141311] border border-[#2d2b27] rounded-lg text-xs text-[#fbf9f5] placeholder-[#78716c] focus:outline-none focus:border-[#e85d04]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#d6d3d1] mb-1">
                  Build Scope
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3 py-2 bg-[#141311] border border-[#2d2b27] rounded-lg text-xs text-[#fbf9f5] focus:outline-none focus:border-[#e85d04]"
                >
                  {inyatiServices.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Commercial Overhaul">Commercial Renovation</option>
                  <option value="Roofing / Waterproofing Repair">Roofing & Waterproofing</option>
                  <option value="General Turnkey Construction">General Turnkey Project</option>
                </select>
              </div>
            </div>

            {/* Building Plans Status */}
            <div>
              <label className="block text-xs font-semibold text-[#d6d3d1] mb-1">
                Do you currently have approved building plans?
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setHasPlans('yes')}
                  className={`py-2 px-2.5 rounded-lg text-xs font-medium border text-center transition-all ${
                    hasPlans === 'yes'
                      ? 'bg-[#e85d04]/20 border-[#e85d04] text-[#f37324]'
                      : 'bg-[#141311] border-[#2d2b27] text-[#a8a29e] hover:border-[#38352f]'
                  }`}
                >
                  Yes, have plans
                </button>
                <button
                  type="button"
                  onClick={() => setHasPlans('no')}
                  className={`py-2 px-2.5 rounded-lg text-xs font-medium border text-center transition-all ${
                    hasPlans === 'no'
                      ? 'bg-[#e85d04]/20 border-[#e85d04] text-[#f37324]'
                      : 'bg-[#141311] border-[#2d2b27] text-[#a8a29e] hover:border-[#38352f]'
                  }`}
                >
                  Need architect
                </button>
                <button
                  type="button"
                  onClick={() => setHasPlans('consultation')}
                  className={`py-2 px-2.5 rounded-lg text-xs font-medium border text-center transition-all ${
                    hasPlans === 'consultation'
                      ? 'bg-[#e85d04]/20 border-[#e85d04] text-[#f37324]'
                      : 'bg-[#141311] border-[#2d2b27] text-[#a8a29e] hover:border-[#38352f]'
                  }`}
                >
                  Site consult only
                </button>
              </div>
            </div>

            {/* Project Notes */}
            <div>
              <label className="block text-xs font-semibold text-[#d6d3d1] mb-1">
                Brief Scope / Specific Requirements
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Double-storey residential build on a 500m² stand. Planning to break ground next month."
                className="w-full px-3 py-2 bg-[#141311] border border-[#2d2b27] rounded-lg text-xs text-[#fbf9f5] placeholder-[#78716c] focus:outline-none focus:border-[#e85d04]"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#e85d04] hover:bg-[#d04f02] text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.01]"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>Submit & Chat on WhatsApp with Yathin</span>
              </button>
              <p className="text-[10px] text-[#78716c] text-center mt-2">
                Generates a pre-formatted WhatsApp message for instant response. No obligation.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
