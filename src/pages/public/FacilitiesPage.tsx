// src/pages/public/FacilitiesPage.tsx
import React, { useState } from 'react';
import { MapPin, CheckCircle2 } from 'lucide-react';
import { LAB_FACILITIES } from '../../data/labData';
import { FacilityItem } from '../../types';

const CATEGORIES: Array<'ALL' | FacilityItem['category']> = [
  'ALL',
  'EEG Acquisition',
  'Lab Space',
  'Computing',
  'Hardware & Edge AI',
];

const ADDITIONAL_INSTRUMENTS = [
  {
    name: 'Dell Precision GPU Workstation',
    caption: 'High-performance workstation for deep learning & signal processing.',
    image: '/images/equip-workstation-1.jpg',
  },
  {
    name: 'Digilent Analog Discovery Studio',
    caption: 'Portable mixed-signal instrumentation for analog & sensor front-end validation.',
    image: '/images/equip-analog-discovery.jpg',
  },
  {
    name: 'Arduino Edge Control',
    caption: 'Low-power embedded control platform for real-time edge hardware prototyping.',
    image: '/images/equip-arduino-edge.jpg',
  },
];

export const FacilitiesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | FacilityItem['category']>('ALL');

  const filteredFacilities =
    selectedCategory === 'ALL'
      ? LAB_FACILITIES
      : LAB_FACILITIES.filter((f) => f.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          Infrastructure &amp; Instrumentation
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Laboratory Facilities &amp; Equipment
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Located in Room A220 (Department of ECE, BMSIT&amp;M), CNERLab houses clinical- and
          research-grade EEG systems, GPU computing workstations, an SMD electronics prototyping
          bench, and modern edge-AI development kits.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl w-fit border border-slate-200 dark:border-slate-800">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedCategory === cat
                ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {cat === 'ALL' ? 'All Facilities' : cat}
          </button>
        ))}
      </div>

      {/* Main Facilities List */}
      <div className="space-y-7">
        {filteredFacilities.map((facility) => (
          <div
            key={facility.id}
            className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-5 rounded-2xl overflow-hidden aspect-[16/11] border border-slate-200 dark:border-slate-800 relative group bg-slate-100 dark:bg-slate-800">
              <img
                src={facility.imageUrl}
                alt={facility.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-mono flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-sky-400" />
                <span>{facility.location}</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  {facility.category}
                </span>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {facility.name}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {facility.description}
              </p>

              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Capabilities &amp; Highlights
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {facility.specs.map((spec, sIdx) => (
                    <div
                      key={sIdx}
                      className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-100 dark:border-slate-700/80 flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Instruments Gallery */}
      <section className="space-y-6 pt-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Supporting Hardware
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            Additional Workstations &amp; Test Instruments
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ADDITIONAL_INSTRUMENTS.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm"
            >
              <div className="aspect-[16/10] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-1.5">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{item.name}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
