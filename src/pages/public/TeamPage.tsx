// src/pages/public/TeamPage.tsx
import React, { useState, useMemo } from 'react';
import { Mail, Github, Linkedin, GraduationCap, Globe, Users } from 'lucide-react';
import { TEAM_MEMBERS, COLLABORATORS, LAB_INFO } from '../../data/labData';

const getInitials = (name: string) =>
  name
    .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.)\s*/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

export const TeamPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Show only categories that currently have populated members
  const availableCategories = useMemo(() => {
    const present = Array.from(new Set(TEAM_MEMBERS.map((m) => m.category)));
    return present.length > 1 ? ['ALL', ...present] : [];
  }, []);

  const filteredMembers =
    selectedCategory === 'ALL'
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          People
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Leadership, Team &amp; Collaborators
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Faculty leads, researchers, and academic collaborators advancing computational neuroscience
          and neuroengineering at CNERLab@BMSIT.
        </p>
      </div>

      {/* Dynamic Category Filter (appears automatically as more categories are added) */}
      {availableCategories.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl w-fit border border-slate-200 dark:border-slate-800">
          {availableCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat === 'ALL' ? 'All Members' : cat}
            </button>
          ))}
        </div>
      )}

      {/* Lab Leadership & Members Grid */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Laboratory Leadership &amp; Mentors
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredMembers.map((member) => {
            const isLead = member.id === 'tm-saneesh';
            return (
            <div
              key={member.id}
              className={`p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-6 ${
                isLead
                  ? 'md:col-span-2 border-sky-200 dark:border-sky-800/70 ring-1 ring-sky-100 dark:ring-sky-900/40'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  {member.imageUrl ? (
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      className={`${isLead ? 'w-24 h-24' : 'w-20 h-20'} rounded-2xl object-cover object-top border border-slate-200 dark:border-slate-700 shadow-sm shrink-0`}
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-600 to-indigo-600 text-white font-bold text-xl flex items-center justify-center shadow-sm shrink-0">
                      {getInitials(member.name)}
                    </div>
                  )}

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className={`${isLead ? 'text-xl' : 'text-lg'} font-bold text-slate-900 dark:text-white`}>
                        {member.name}
                      </h3>
                      {isLead && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                          Lab Head
                        </span>
                      )}
                    </div>
                    <div className="text-xs sm:text-sm text-sky-600 dark:text-sky-400 font-semibold">
                      {member.role}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {member.department}
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {member.bio}
                </p>

                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Research Interests
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {member.interests.map((interest, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {member.affiliation}
                </span>

                <div className="flex items-center gap-2">
                  {member.googleScholar && (
                    <a
                      href={member.googleScholar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 dark:hover:bg-sky-900 text-sky-700 dark:text-sky-300 text-xs font-semibold transition-colors"
                    >
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span>Scholar</span>
                    </a>
                  )}
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      title="Email"
                      className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                  {member.github && (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="GitHub"
                      className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="LinkedIn"
                      className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </section>

      {/* Faculty Collaborators */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Faculty Collaborators
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {COLLABORATORS.map((collab) => (
            <div
              key={collab.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2"
            >
              {collab.role && (
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  {collab.role}
                </span>
              )}
              <h3 className="font-bold text-base text-slate-900 dark:text-white">{collab.name}</h3>
              {collab.affiliation && (
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {collab.affiliation}
                </p>
              )}
              {collab.area && (
                <p className="text-xs text-slate-500 dark:text-slate-400 pt-1 leading-relaxed">
                  {collab.area}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Join CNERLab Banner */}
      <section className="rounded-3xl p-7 sm:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Opportunities
          </span>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Join CNERLab@BMSIT
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            We welcome motivated undergraduate, postgraduate, and doctoral researchers—as well as
            academic and clinical collaborators—interested in EEG signal processing, BCI, machine
            learning, and embedded biomedical hardware.
          </p>
        </div>

        <a
          href={`mailto:${LAB_INFO.email}?subject=Collaboration%20%2F%20Joining%20CNERLab`}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm shadow-sm shrink-0 transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span>Get in Touch</span>
        </a>
      </section>
    </div>
  );
};
