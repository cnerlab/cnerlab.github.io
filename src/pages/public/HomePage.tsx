// src/pages/public/HomePage.tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Brain,
  Cpu,
  Activity,
  MessageSquare,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Mail,
  Github,
  Globe,
  CheckCircle2,
  Quote,
  Award,
  FlaskConical,
  ExternalLink,
} from 'lucide-react';
import {
  LAB_INFO,
  LAB_GALLERY,
  RESEARCH_THEMES,
  LAB_PROJECTS,
  LAB_FACILITIES,
  PUBLICATIONS_DATA,
} from '../../data/labData';
import { BibtexModal } from '../../components/common/BibtexModal';
import { Publication, ResearchTheme } from '../../types';

const renderThemeIcon = (icon: ResearchTheme['icon']) => {
  switch (icon) {
    case 'Brain':
      return <Brain className="w-6 h-6" />;
    case 'Activity':
      return <Activity className="w-6 h-6" />;
    case 'MessageSquare':
      return <MessageSquare className="w-6 h-6" />;
    case 'Cpu':
      return <Cpu className="w-6 h-6" />;
  }
};

export const HomePage: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedPub, setSelectedPub] = useState<Publication | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % LAB_GALLERY.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentPhoto = LAB_GALLERY[activeSlide];

  return (
    <div className="space-y-20 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-20 bg-gradient-to-b from-sky-50/70 via-white to-slate-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-100/90 dark:bg-sky-950 text-sky-800 dark:text-sky-300 text-xs font-semibold tracking-wide border border-sky-200 dark:border-sky-800">
                <MapPin className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                <span>Room A220 • Dept. of ECE • BMSIT&amp;M, Bengaluru</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Computational Neuroscience &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-400 dark:to-indigo-400">
                  Engineering Research Lab
                </span>
              </h1>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Investigating brain activity, cognitive processes, and electroencephalography (EEG)
                signals through advanced signal processing, deep learning, and embedded hardware
                development to build next-generation brain–computer interfaces and diagnostic tools.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/research"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm shadow-md shadow-sky-600/20 transition-all"
                >
                  <Brain className="w-4 h-4" />
                  <span>Explore Research</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/facilities"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm border border-slate-200 dark:border-slate-700 transition-all"
                >
                  <FlaskConical className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <span>Lab Facilities</span>
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm border border-slate-200 dark:border-slate-700 transition-all"
                >
                  <span>Projects &amp; Topics</span>
                </Link>
              </div>

              {/* Verified Key Facts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <div className="text-xl font-bold text-slate-900 dark:text-white">Est. 2024</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Dept. of ECE, BMSIT</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-sky-600 dark:text-sky-400">16 / 32-Ch</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">OpenBCI &amp; Mitsar EEG</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-indigo-600 dark:text-indigo-400">₹40 Lakhs</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">VGST Research Grant</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">Room A220</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">EEG &amp; Edge AI Lab</div>
                </div>
              </div>
            </div>

            {/* Right Real Lab Photo Carousel */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
                <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden">
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.title}
                    className="w-full h-full object-cover transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />

                  {/* Prev / Next Controls */}
                  <button
                    onClick={() =>
                      setActiveSlide((prev) => (prev - 1 + LAB_GALLERY.length) % LAB_GALLERY.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white backdrop-blur-sm transition-colors"
                    aria-label="Previous lab photo"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveSlide((prev) => (prev + 1) % LAB_GALLERY.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white backdrop-blur-sm transition-colors"
                    aria-label="Next lab photo"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Caption Overlay */}
                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
                    <div className="text-sm font-bold">{currentPhoto.title}</div>
                    <p className="text-xs text-slate-200 mt-0.5 line-clamp-2">
                      {currentPhoto.caption}
                    </p>
                  </div>
                </div>

                {/* Slide Indicators */}
                <div className="px-5 py-3 flex items-center justify-between bg-slate-50 dark:bg-slate-900/90 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5">
                    {LAB_GALLERY.map((photo, idx) => (
                      <button
                        key={photo.id}
                        onClick={() => setActiveSlide(idx)}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeSlide
                            ? 'w-7 bg-sky-600 dark:bg-sky-400'
                            : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                        }`}
                        aria-label={`View photo ${idx + 1}: ${photo.title}`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {activeSlide + 1} / {LAB_GALLERY.length} • CNERLab Gallery
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About & Core Objectives */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                About the Laboratory
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                From Neural Signals to Real-Time Neurotechnology
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {LAB_INFO.aboutSummary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Fundamental Research
                </h3>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  {LAB_INFO.fundamentalResearch.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Applied Research
                </h3>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  {LAB_INFO.appliedResearch.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Contact & Location Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Contact &amp; Location
                </h3>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                  Room A220
                </span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Lab Head &amp; Principal Investigator
                  </div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5">
                    Dr. Saneesh Cleatus T
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Laboratory Address
                  </div>
                  <div className="mt-0.5 leading-relaxed">
                    {LAB_INFO.addressLines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href={`mailto:${LAB_INFO.email}`}
                    className="inline-flex items-center gap-2 text-sky-600 dark:text-sky-400 hover:underline font-medium"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{LAB_INFO.email}</span>
                  </a>
                  <a
                    href={LAB_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                  >
                    <Github className="w-4 h-4 shrink-0" />
                    <span>github.com/cnerlab</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                  <a
                    href={LAB_INFO.collegeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                  >
                    <Globe className="w-4 h-4 shrink-0" />
                    <span>bmsit.ac.in</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </div>
              </div>
            </div>

            {/* Core Objectives Compact Box */}
            <div className="p-6 rounded-3xl bg-slate-900 text-slate-200 border border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-white">Core Objectives</h3>
              <ol className="space-y-2 text-xs text-slate-300 list-decimal list-inside leading-relaxed">
                {LAB_INFO.coreObjectives.map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Core Research Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Research Domains
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Core Research Pillars
            </h2>
          </div>
          <Link
            to="/research"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 dark:text-sky-400 hover:underline"
          >
            <span>View Research Details</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESEARCH_THEMES.map((theme) => (
            <div
              key={theme.id}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-sky-300 dark:hover:border-sky-800 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                  {renderThemeIcon(theme.icon)}
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                  {theme.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {theme.shortDesc}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
                {theme.tags.slice(0, 3).map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Facilities Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Infrastructure
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Key Laboratory Facilities
            </h2>
          </div>
          <Link
            to="/facilities"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 dark:text-sky-400 hover:underline"
          >
            <span>Explore All Facilities</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LAB_FACILITIES.slice(0, 3).map((fac) => (
            <Link
              key={fac.id}
              to="/facilities"
              className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={fac.imageUrl}
                  alt={fac.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 space-y-2 flex-grow">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  {fac.category}
                </span>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {fac.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {fac.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Funded Highlight & Publications Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Funded / Active Research Spotlight */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Sponsored Research
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                Projects &amp; Grants
              </h2>
            </div>
            <Link
              to="/projects"
              className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
            >
              <span>All Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-4">
            {LAB_PROJECTS.slice(0, 2).map((proj) => (
              <div
                key={proj.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2"
              >
                {(proj.status || proj.amount) && (
                  <div className="flex flex-wrap items-center gap-2">
                    {proj.status && (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                          proj.status === 'Funded'
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                            : 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300'
                        }`}
                      >
                        {proj.status}
                      </span>
                    )}
                    {proj.amount && (
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
                        {proj.amount}
                      </span>
                    )}
                  </div>
                )}
                <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                  {proj.title}
                </h3>
                {proj.funder && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">{proj.funder}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Selected Publications */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Scholarly Output
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                Selected Publications
              </h2>
            </div>
            <Link
              to="/publications"
              className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
            >
              <span>All Publications</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-4">
            {PUBLICATIONS_DATA.map((pub) => (
              <div
                key={pub.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                    {pub.venueShort} • {pub.year}
                  </span>
                  <button
                    onClick={() => setSelectedPub(pub)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    <Quote className="w-3 h-3 text-sky-500" />
                    <span>BibTeX</span>
                  </button>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                  {pub.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {pub.authors.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Support & Grant Recognition */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-6">
            <Award className="w-4 h-4" />
            <span>Institutional Home &amp; Funding Support</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/95 border border-slate-200 flex items-center justify-center min-h-[180px]">
              <img
                src="/images/logo-bmsit.png"
                alt="BMS Institute of Technology and Management"
                className="max-h-24 w-auto object-contain"
              />
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/95 border border-slate-200 flex items-center justify-center min-h-[180px]">
              <img
                src="/images/vgst-grant.png"
                alt="VGST KSTePS Grant for Research Excellence, Government of Karnataka"
                className="max-h-40 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <BibtexModal publication={selectedPub} onClose={() => setSelectedPub(null)} />
    </div>
  );
};
