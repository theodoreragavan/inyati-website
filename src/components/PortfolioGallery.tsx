/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { inyatiProjects } from '../data/inyatiContent.ts';
import {
  Briefcase,
  MapPin,
  Clock,
} from 'lucide-react';

const CATEGORIES = ['All', 'Residential', 'Commercial', 'Roofing', 'Finishes'] as const;

export default function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredProjects = inyatiProjects.filter((p) => {
    if (selectedCategory === 'All') return true;
    return p.category === selectedCategory;
  });

  return (
    <section id="portfolio" className="py-20 bg-[#fbf9f5] relative border-b border-[#e5e0d8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#eee9df] border border-[#dcd6ca] text-[#c25e19] text-xs font-bold uppercase tracking-wider mb-3">
              <Briefcase className="w-3.5 h-3.5 text-[#e85d04]" />
              <span>Completed Projects</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1d1c19] tracking-tight">
              Craftsmanship Across South Africa
            </h2>
            <p className="mt-2 text-sm text-[#57534e] max-w-2xl leading-relaxed">
              A curated selection of our turnkey builds, residential extensions, and commercial overhauls across the Western Cape, Gauteng (Centurion, Pretoria, Midrand), and Limpopo.
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex items-center gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                  selectedCategory === cat
                    ? 'bg-[#1d1c19] text-[#fbf9f5] border-[#1d1c19] shadow-sm'
                    : 'bg-[#f6f4ee] hover:bg-[#eee9df] text-[#57534e] border-[#ded7cb]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-[#f8f6f0] rounded-xl overflow-hidden border border-[#e2dcd2] shadow-sm hover:border-[#e85d04]/60 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Project Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#181714]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#181714]/80 backdrop-blur-sm text-white text-[11px] font-semibold border border-white/10">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs text-[#78716c] mb-2">
                    <span className="flex items-center gap-1 font-medium truncate">
                      <MapPin className="w-3 h-3 text-[#e85d04] flex-shrink-0" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1 flex-shrink-0">
                      <Clock className="w-3 h-3 text-[#e85d04]" />
                      {project.timeline}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#1d1c19] tracking-tight mb-2">
                    {project.title}
                  </h3>

                  <p className="text-xs text-[#57534e] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#ded7cb]">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2 py-0.5 rounded bg-[#fbf9f5] border border-[#ded7cb] text-[#57534e]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subdued footer verification */}
              <div className="px-5 py-3 border-t border-[#ded7cb] bg-[#fbf9f5] flex items-center justify-between text-[11px] text-[#78716c]">
                <span>Quality Sign-off:</span>
                <span className="font-semibold text-[#1d1c19]">Turnkey Inspected</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
