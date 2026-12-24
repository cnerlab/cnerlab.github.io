// src/components/common/Footer.tsx
import React from 'react';
import { Mail, Github, Globe, MapPin, GraduationCap, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LAB_INFO } from '../../data/labData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-sm mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Lab Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-icon.svg"
                alt="CNERLab Logo"
                className="w-10 h-10 object-contain"
              />
              <div>
                <span className="font-bold text-lg text-white">CNERLab@BMSIT</span>
                <p className="text-xs text-slate-400">
                  {LAB_INFO.fullName}
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-400 max-w-md">
              {LAB_INFO.department}, {LAB_INFO.institution} ({LAB_INFO.institutionShort}), Bengaluru, India.
              Investigating brain activity, EEG signal processing, adaptive brain–computer interfaces, and embedded neurotechnology.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <a
                href={`mailto:${LAB_INFO.email}`}
                className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                <span>{LAB_INFO.email}</span>
              </a>
              <a
                href={LAB_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
              >
                <Github className="w-4 h-4 text-sky-400" />
                <span>github.com/cnerlab</span>
              </a>
              <a
                href={LAB_INFO.scholarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
              >
                <GraduationCap className="w-4 h-4 text-sky-400" />
                <span>Google Scholar</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/" className="hover:text-white transition-colors">About CNERLab</Link></li>
              <li><Link to="/research" className="hover:text-white transition-colors">Research Themes</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">Projects &amp; Student Topics</Link></li>
              <li><Link to="/publications" className="hover:text-white transition-colors">Publications</Link></li>
              <li><Link to="/facilities" className="hover:text-white transition-colors">Facilities &amp; Equipment</Link></li>
              <li><Link to="/team" className="hover:text-white transition-colors">Team &amp; Collaborators</Link></li>
            </ul>
          </div>

          {/* Location & Institution */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Laboratory Location
            </h4>
            <div className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                {LAB_INFO.addressLines.map((line, idx) => (
                  <div key={idx}>{line}</div>
                ))}
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-3 text-xs">
              <a
                href={LAB_INFO.collegeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>bmsit.ac.in</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CNERLab@BMSIT. All rights reserved.</p>
          <p>Department of Electronics &amp; Communication Engineering, BMSIT&amp;M</p>
        </div>
      </div>
    </footer>
  );
};
