import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award, 
  BookOpen, 
  CheckCircle2,
  Building2
} from 'lucide-react';
import { educationData } from '../data/portfolioData';

interface EducationProps {
  isDark: boolean;
}

export const Education: React.FC<EducationProps> = ({ isDark }) => {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase mb-3 text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>06. Education</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Academic Background &{' '}
            <span className="gradient-text">Foundations</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl">
            A comprehensive degree curriculum grounding modern software engineering in theoretical rigor, algorithmic thinking, and collaborative development.
          </p>
        </div>

        {/* Education Timeline / Card Container */}
        <div className="max-w-4xl mx-auto">
          {educationData.map((edu, idx) => (
            <div 
              key={idx}
              className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
                isDark 
                  ? 'bg-[#0f172a]/80 border-slate-800 shadow-xl' 
                  : 'bg-white border-slate-200 shadow-md'
              }`}
            >
              {/* Institution Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/60">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-400 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-violet-500/10 text-violet-400 border border-violet-500/20 mb-1.5">
                      {edu.specialization}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-100 dark:text-slate-100">
                      {edu.degree}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-sm font-semibold text-cyan-400">
                      <Building2 className="w-4 h-4" />
                      <span>{edu.institution}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end text-xs text-slate-400 font-mono space-y-1">
                  <span className="flex items-center gap-1.5 text-slate-300 dark:text-slate-200 font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {edu.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {edu.location}
                  </span>
                  <span className="text-[11px] text-emerald-400">
                    4-Year Honors Degree
                  </span>
                </div>
              </div>

              {/* Degree Description */}
              <p className="mt-5 text-sm sm:text-base text-slate-300 dark:text-slate-300 leading-relaxed">
                {edu.description}
              </p>

              {/* Highlights & Achievements */}
              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Academic Focus & Key Highlights:</span>
                </h4>
                <div className="space-y-2.5">
                  {edu.highlights.map((highlight, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Relevant Coursework Modules */}
              <div className="mt-6 pt-5 border-t border-slate-800/60">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-violet-400" />
                  <span>Selected Core Coursework & Modules:</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {edu.coreModules.map((module, mIdx) => (
                    <div 
                      key={mIdx}
                      className={`px-3 py-2 rounded-lg border text-xs font-mono flex items-center gap-2 ${
                        isDark 
                          ? 'bg-slate-900/60 border-slate-800 text-slate-300' 
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                      <span>{module}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
