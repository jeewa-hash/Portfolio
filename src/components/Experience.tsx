import React from 'react';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Building2,
  Workflow,
} from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';

interface ExperienceProps {
  isDark: boolean;
}

export const Experience: React.FC<ExperienceProps> = ({ isDark }) => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <MotionReveal className="flex flex-col items-center text-center mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase mb-3 border ${
              isDark
                ? 'text-[#e299ab] bg-[#c47488]/15 border-[#c47488]/30'
                : 'text-[#8f4458] bg-[#fbf0f3] border-[#e8ccd4]'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>04. Professional Experience</span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
              isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
            }`}
          >
            Industry Engineering at{' '}
            <span className="gradient-text">Enterprise Scale</span>
          </h2>
          <p
            className={`mt-4 text-base sm:text-lg max-w-2xl ${
              isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'
            }`}
          >
            Real-world software engineering experience working within established teams, production deployments, and mission-critical workflows.
          </p>
        </MotionReveal>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Guide Line */}
          <div className="absolute left-4 sm:left-8 top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#c47488] via-[#d99aa9] to-transparent" />

          {experienceData.map((exp) => (
            <MotionReveal key={exp.company} className="relative pl-12 sm:pl-20 pb-12">
              {/* Timeline Marker Dot */}
              <div
                className={`absolute left-4 sm:left-8 -translate-x-1/2 -top-1 w-6 h-6 rounded-full border-2 border-[#c47488] flex items-center justify-center shadow-[0_0_12px_rgba(196,116,136,0.45)] ${
                  isDark ? 'bg-[#160f13]' : 'bg-white'
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-[#c47488]" />
              </div>

              {/* Main Card */}
              <div
                className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
                  isDark
                    ? 'bg-[#21171d]/85 border-[#382831] shadow-xl hover:border-[#c47488]/40'
                    : 'bg-white border-[#ebd6dc] shadow-sm hover:border-[#c47488] hover:shadow-md'
                }`}
              >
                {/* Header row with role & period */}
                <div
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b ${
                    isDark ? 'border-[#382831]' : 'border-[#f1e1e5]'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium border mb-2 ${
                        isDark
                          ? 'bg-[#c47488]/15 text-[#f3bbc8] border-[#c47488]/30'
                          : 'bg-[#fbf0f3] text-[#8f4458] border-[#e8ccd4]'
                      }`}
                    >
                      {exp.type}
                    </span>
                    <h3
                      className={`text-xl sm:text-2xl font-extrabold ${
                        isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
                      }`}
                    >
                      {exp.role}
                    </h3>
                    <div
                      className={`flex items-center gap-2 mt-1 text-base font-semibold ${
                        isDark ? 'text-[#e299ab]' : 'text-[#b86278]'
                      }`}
                    >
                      <Building2 className="w-4 h-4" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div
                    className={`flex flex-col sm:items-end text-xs space-y-1 font-mono ${
                      isDark ? 'text-[#cbb6be]' : 'text-[#6e5760]'
                    }`}
                  >
                    <span
                      className={`flex items-center gap-1.5 font-semibold ${
                        isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
                      }`}
                    >
                      <Calendar className={`w-3.5 h-3.5 ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`} />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 opacity-75" />
                      {exp.location}
                    </span>
                    <span className={`text-[11px] ${isDark ? 'text-[#e299ab]' : 'text-[#a84d66]'}`}>
                      Duration: {exp.duration}
                    </span>
                  </div>
                </div>

                {/* Company & Role Summary */}
                <p
                  className={`mt-5 text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-[#d8c4cb]' : 'text-[#4f3d44]'
                  }`}
                >
                  {exp.summary}
                </p>

                {/* Key Contributions Breakdown */}
                <div className="mt-6">
                  <h4
                    className={`text-xs font-mono uppercase tracking-wider mb-3 flex items-center gap-2 ${
                      isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                    }`}
                  >
                    <Workflow className={`w-3.5 h-3.5 ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`} />
                    <span>Key Engineering Responsibilities &amp; Impact:</span>
                  </h4>
                  <ul className="space-y-3">
                    {exp.contributions.map((contribution, cIdx) => (
                      <li
                        key={cIdx}
                        className={`flex items-start gap-3 text-xs sm:text-sm leading-relaxed ${
                          isDark ? 'text-[#d8c4cb]' : 'text-[#4f3d44]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isDark ? 'text-[#e299ab]' : 'text-[#b86278]'
                          }`}
                        />
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Operational Domains Handled */}
                <div
                  className={`mt-6 pt-5 border-t ${
                    isDark ? 'border-[#382831]' : 'border-[#f1e1e5]'
                  }`}
                >
                  <span
                    className={`text-xs font-mono block mb-2 ${
                      isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                    }`}
                  >
                    Core Enterprise Domains:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {exp.domains.map((domain) => (
                      <span
                        key={domain}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                          isDark
                            ? 'bg-[#2a1d24] text-[#e8d5dc] border-[#3d2b35]'
                            : 'bg-[#fbf0f3] text-[#77394a] border-[#ebd6dc]'
                        }`}
                      >
                        {domain}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Technology Stack Pill Box */}
                <div
                  className={`mt-5 pt-4 border-t flex flex-wrap items-center gap-2 ${
                    isDark ? 'border-[#382831]' : 'border-[#f1e1e5]'
                  }`}
                >
                  <span
                    className={`text-xs font-mono mr-2 ${
                      isDark ? 'text-[#9e848d]' : 'text-[#8a7079]'
                    }`}
                  >
                    Tech Stack:
                  </span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono border ${
                        isDark
                          ? 'bg-[#c47488]/15 text-[#f3bbc8] border-[#c47488]/30'
                          : 'bg-[#fdf8f9] text-[#8f4458] border-[#e3c0ca]'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
