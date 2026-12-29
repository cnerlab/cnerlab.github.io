// src/pages/public/ProjectsPage.tsx
import React, { useState } from 'react';
import { Award, Users, Mail, BookOpen, Globe } from 'lucide-react';
import { LAB_PROJECTS, STUDENT_TOPICS, LAB_INFO } from '../../data/labData';
import { StudentTopic } from '../../types';

const TRACKS: Array<'ALL' | StudentTopic['track']> = [
  'ALL',
  'BCI MI-ErrP',
  'Rare Event Detection',
  'Brain-to-Text',
];

export const ProjectsPage: React.FC = () => {
  const [selectedTrack, setSelectedTrack] = useState<'ALL' | StudentTopic['track']>('ALL');

  const filteredTopics =
    selectedTrack === 'ALL'
      ? STUDENT_TOPICS
      : STUDENT_TOPICS.filter((t) => t.track === selectedTrack);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          Sponsored Research &amp; Student Initiatives
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Projects, Grants &amp; Student Research Topics
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Externally funded grants, collaborative research proposals, and structured capstone/research
          problem statements led by CNERLab@BMSIT.
        </p>
      </div>

      {/* Funded Grants & Submitted Proposals */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Grants &amp; Research Proposals
          </h2>
        </div>

        <div className="space-y-5">
          {LAB_PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                <div className="space-y-2">
                  {(proj.status || proj.amount || proj.year) && (
                    <div className="flex flex-wrap items-center gap-2">
                      {proj.status && (
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider ${
                            proj.status === 'Funded'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                              : 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300'
                          }`}
                        >
                          {proj.status}
                        </span>
                      )}
                      {proj.amount && (
                        <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/50">
                          {proj.amount}
                        </span>
                      )}
                      {proj.year && (
                        <span className="text-[11px] font-mono text-slate-400">{proj.year}</span>
                      )}
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {proj.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {proj.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Funding Agency / Program
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {proj.funder}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-sky-500" />
                    <span>Investigators</span>
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                    {proj.investigators.join(', ')}
                  </div>
                  {proj.collaborators && proj.collaborators.length > 0 && (
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-1.5 pt-1">
                      <Globe className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                      <span>Collaborators: {proj.collaborators.join('; ')}</span>
                    </div>
                  )}
                </div>
              </div>

              {proj.tags && proj.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Open Student Research Problem Statements */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              <BookOpen className="w-4 h-4" />
              <span>Student Research &amp; Capstone Tracks</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Open Student Project Problem Statements
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              Structured research modules available for BMSIT&amp;M undergraduate, postgraduate, and
              visiting student researchers.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 w-fit">
            {TRACKS.map((track) => (
              <button
                key={track}
                onClick={() => setSelectedTrack(track)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedTrack === track
                    ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {track === 'ALL' ? `All (${STUDENT_TOPICS.length})` : track}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTopics.map((topic) => (
            <div
              key={topic.code}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-sky-300 dark:hover:border-sky-800 transition-colors space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                  {topic.code}
                </span>
                <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  {topic.track}
                </span>
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                {topic.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {topic.summary}
              </p>
            </div>
          ))}
        </div>

        {/* Interested Students CTA */}
        <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-sky-900 to-indigo-950 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-bold">
              Interested in Working on a CNERLab Research Project?
            </h3>
            <p className="text-xs sm:text-sm text-sky-100 max-w-2xl">
              Students interested in EEG signal processing, deep learning, BCI, or embedded
              neurotechnology can reach out with their area of interest and preferred problem
              statement code.
            </p>
          </div>
          <a
            href={`mailto:${LAB_INFO.email}?subject=Student%20Research%20Project%20Inquiry%20-%20CNERLab`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs sm:text-sm shrink-0 shadow transition-colors"
          >
            <Mail className="w-4 h-4 text-sky-700" />
            <span>Email {LAB_INFO.email}</span>
          </a>
        </div>
      </section>
    </div>
  );
};
