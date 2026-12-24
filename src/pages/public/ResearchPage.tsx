// src/pages/public/ResearchPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Activity, MessageSquare, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';
import { LAB_INFO, RESEARCH_THEMES, LAB_WORKFLOW_STAGES } from '../../data/labData';
import { ResearchTheme } from '../../types';

const renderIcon = (icon: ResearchTheme['icon']) => {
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

export const ResearchPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          Research Themes
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Computational Neuroscience &amp; Neuroengineering
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {LAB_INFO.vision}
        </p>
      </div>

      {/* End-to-End Methodology Pipeline */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            End-to-End Workflow
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            From Human EEG Acquisition to Edge Neurotechnology
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {LAB_WORKFLOW_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
            >
              <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                Stage {stage.step}
              </span>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {stage.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {stage.description}
              </p>
              <ul className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                {stage.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Core Research Themes */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Focus Areas
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            Core Research Thrusts
          </h2>
        </div>

        <div className="space-y-6">
          {RESEARCH_THEMES.map((theme, idx) => (
            <div
              key={theme.id}
              className="p-7 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                    {renderIcon(theme.icon)}
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase text-slate-400">
                      Thrust 0{idx + 1}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {theme.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                  {theme.shortDesc}
                </p>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {theme.fullDesc}
                </p>

                <div className="pt-2 flex flex-wrap gap-2">
                  {theme.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Key Focus Points
                </h4>
                <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                  {theme.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex flex-col gap-2">
                  <Link
                    to="/projects"
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-xs font-semibold text-white transition-colors"
                  >
                    <span>Explore Related Projects</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/publications"
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
                  >
                    <span>View Publications</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
