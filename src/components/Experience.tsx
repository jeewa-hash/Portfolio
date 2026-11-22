import React from 'react';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Building2,
  Workflow
} from 'lucide-react';
import { experienceData } from '../data/portfolioData';

interface ExperienceProps {
  isDark: boolean;
}

export const Experience: React.FC<ExperienceProps> = ({ isDark }) => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase mb-3 text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <Briefcase className="w-3.5 h-3.5" />
            <span>04. Professional Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Industry Engineering at{' '}
            <span className="gradient-text">Enterprise Scale</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl">
            Real-world software engineering experience working within established teams, production deployments, and mission-critical workflows.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Timeline Guide Line */}
          <div className="absolute left-4 sm:left-8 top-4 bottom-4 w-[2px] bg-gradient-to-b from-cyan-500 via-blue-600 to-transparent" />

          {experienceData.map((exp) => (
            <div key={exp.company} className="relative pl-12 sm:pl-20 pb-12">
              
              {/* Timeline Marker Dot */}
              <div className="absolute left-2 sm:left-6 -top-1 -translate-x-1/2 w-6 h-6 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_12px_rgba(56,189,248,0.5)]">
                <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
              </div>

              {/* Main Card */}
              <div className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
                isDark 
                  ? 'bg-[#0f172a]/80 border-slate-800 shadow-xl hover:border-slate-700' 
                  : 'bg-white border-slate-200 shadow-md hover:border-blue-300'
              }`}>
                
                {/* Header row with role & period */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800/60">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-2">
                      {exp.type}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-100 dark:text-slate-100">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-base font-semibold text-cyan-400">
                      <Building2 className="w-4 h-4" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs text-slate-400 space-y-1 font-mono">
                    <span className="flex items-center gap-1.5 text-slate-300 dark:text-slate-200 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {exp.location}
                    </span>
                    <span className="text-[11px] text-cyan-400/80">
                      Duration: {exp.duration}
                    </span>
                  </div>
                </div>

                {/* Company & Role Summary */}
                <p className="mt-5 text-sm sm:text-base text-slate-300 dark:text-slate-300 leading-relaxed">
                  {exp.summary}
                </p>

                {/* Key Contributions Breakdown */}
                <div className="mt-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                    <Workflow className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Key Engineering Responsibilities & Impact:</span>
                  </h4>
                  <ul className="space-y-3">
                    {exp.contributions.map((contribution, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 dark:text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Operational Domains Handled */}
                <div className="mt-6 pt-5 border-t border-slate-800/60">
                  <span className="text-xs font-mono text-slate-400 block mb-2">
                    Core Enterprise Domains:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {exp.domains.map((domain) => (
                      <span
                        key={domain}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800/80 text-slate-300 border border-slate-700/60"
                      >
                        {domain}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Technology Stack Pill Box */}
                <div className="mt-5 pt-4 border-t border-slate-800/60 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-slate-500 mr-2">
                    Tech Stack:
                  </span>
                  {exp.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                    >
                      {tech}
                    </span>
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
