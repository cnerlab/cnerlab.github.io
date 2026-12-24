// src/pages/public/PublicationsPage.tsx
import React, { useState, useMemo } from 'react';
import { Search, Quote, ExternalLink, GraduationCap } from 'lucide-react';
import { PUBLICATIONS_DATA, LAB_INFO } from '../../data/labData';
import { Publication } from '../../types';
import { BibtexModal } from '../../components/common/BibtexModal';

export const PublicationsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [activeBibtexPub, setActiveBibtexPub] = useState<Publication | null>(null);

  const years = useMemo(() => {
    const ySet = new Set(PUBLICATIONS_DATA.map((p) => p.year));
    return Array.from(ySet).sort((a, b) => b - a);
  }, []);

  const filteredPublications = useMemo(() => {
    return PUBLICATIONS_DATA.filter((pub) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        pub.title.toLowerCase().includes(q) ||
        pub.authors.some((a) => a.toLowerCase().includes(q)) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.tags.some((t) => t.toLowerCase().includes(q));

      const matchesType = selectedType === 'ALL' || pub.type === selectedType;
      const matchesYear = selectedYear === 'ALL' || pub.year.toString() === selectedYear;

      return matchesSearch && matchesType && matchesYear;
    }).sort((a, b) => b.year - a.year);
  }, [searchQuery, selectedType, selectedYear]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4 max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Scholarly Archive
          </span>
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Publications
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Peer-reviewed journal articles and conference proceedings in computational neuroscience,
            EEG signal processing, and deep learning for time-series modeling.
          </p>
        </div>

        <a
          href={LAB_INFO.scholarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 shadow-sm w-fit shrink-0 transition-colors"
        >
          <GraduationCap className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          <span>Full Google Scholar Profile</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-60" />
        </a>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by title, author, venue, or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs">
            {['ALL', 'Journal', 'Conference', 'Preprint'].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  selectedType === type
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {type === 'ALL' ? 'All Types' : type}
              </button>
            ))}
          </div>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            aria-label="Filter publications by year"
            className="px-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border-none text-slate-700 dark:text-slate-300 font-medium focus:ring-2 focus:ring-sky-500"
          >
            <option value="ALL">All Years</option>
            {years.map((y) => (
              <option key={y} value={y.toString()}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Publications List */}
      <div className="space-y-4">
        {filteredPublications.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-sm">
            No publications found matching your filter criteria.
          </div>
        ) : (
          filteredPublications.map((pub) => (
            <div
              key={pub.id}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-sky-400/60 transition-all flex flex-col md:flex-row items-start justify-between gap-6"
            >
              <div className="space-y-2 max-w-4xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider ${
                      pub.type === 'Journal'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                        : pub.type === 'Conference'
                        ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300'
                        : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {pub.venueShort} • {pub.type} • {pub.year}
                  </span>
                  {pub.doi && (
                    <span className="text-[11px] font-mono text-slate-400">DOI: {pub.doi}</span>
                  )}
                </div>

                <h2 className="font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100 leading-snug">
                  {pub.title}
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
                  {pub.authors.join(', ')}
                </p>

                <p className="text-xs italic text-slate-500 dark:text-slate-400">{pub.venue}</p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {pub.tags.map((t, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                <button
                  onClick={() => setActiveBibtexPub(pub)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors"
                >
                  <Quote className="w-3.5 h-3.5 text-sky-500" />
                  <span>BibTeX</span>
                </button>

                {(pub.doi || pub.url) && (
                  <a
                    href={pub.doi ? `https://doi.org/${pub.doi}` : pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 dark:hover:bg-sky-900 text-sky-700 dark:text-sky-300 text-xs font-semibold transition-colors"
                  >
                    <span>View Record</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <BibtexModal publication={activeBibtexPub} onClose={() => setActiveBibtexPub(null)} />
    </div>
  );
};
