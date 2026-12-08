import React from 'react';
import {
  GraduationCap,
  Calendar,
  MapPin,
  Award,
  BookOpen,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { educationData } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';

interface EducationProps {
  isDark: boolean;
}

export const Education: React.FC<EducationProps> = ({ isDark }) => {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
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
            <GraduationCap className="w-3.5 h-3.5" />
            <span>06. Education</span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
              isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
            }`}
          >
            Academic Background &amp;{' '}
            <span className="gradient-text">Foundations</span>
          </h2>
          <p
            className={`mt-4 text-base sm:text-lg max-w-2xl ${
              isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'
            }`}
          >
            A comprehensive degree curriculum grounding modern software engineering in theoretical rigor, algorithmic thinking, and collaborative development.
          </p>
        </MotionReveal>

        {/* Education Timeline / Card Container */}
        <div className="max-w-4xl mx-auto">
          {educationData.map((edu, idx) => (
            <MotionReveal key={idx}>
              <div
                className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
                  isDark
                    ? 'bg-[#21171d]/85 border-[#382831] shadow-xl'
                    : 'bg-white border-[#ebd6dc] shadow-sm'
                }`}
              >
                {/* Institution Header */}
                <div
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b ${
                    isDark ? 'border-[#382831]' : 'border-[#f1e1e5]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${
                        isDark
                          ? 'bg-[#c47488]/15 border-[#c47488]/30 text-[#e299ab]'
                          : 'bg-[#fbf0f3] border-[#e8ccd4] text-[#b86278]'
                      }`}
                    >
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-medium border mb-1.5 ${
                          isDark
                            ? 'bg-[#8e5572]/25 text-[#f3bbc8] border-[#8e5572]/40'
                            : 'bg-[#fbf0f3] text-[#8f4458] border-[#e8ccd4]'
                        }`}
                      >
                        {edu.specialization}
                      </span>
                      <h3
                        className={`text-xl sm:text-2xl font-bold ${
                          isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
                        }`}
                      >
                        {edu.degree}
                      </h3>
                      <div
                        className={`flex items-center gap-2 mt-1 text-sm font-semibold ${
                          isDark ? 'text-[#e299ab]' : 'text-[#b86278]'
                        }`}
                      >
                        <Building2 className="w-4 h-4" />
                        <span>{edu.institution}</span>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`flex flex-col sm:items-end text-xs font-mono space-y-1 ${
                      isDark ? 'text-[#cbb6be]' : 'text-[#6e5760]'
                    }`}
                  >
                    <span
                      className={`flex items-center gap-1.5 font-semibold ${
                        isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
                      }`}
                    >
                      <Calendar className={`w-3.5 h-3.5 ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`} />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 opacity-75" />
                      {edu.location}
                    </span>
                    <span className={`text-[11px] ${isDark ? 'text-[#9ad6bf]' : 'text-[#356c58]'}`}>
                      4-Year Honors Degree
                    </span>
                  </div>
                </div>

                {/* Degree Description */}
                <p
                  className={`mt-5 text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-[#d8c4cb]' : 'text-[#4f3d44]'
                  }`}
                >
                  {edu.description}
                </p>

                {/* Highlights & Achievements */}
                <div className="mt-6">
                  <h4
                    className={`text-xs font-mono uppercase tracking-wider mb-3 flex items-center gap-2 ${
                      isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                    }`}
                  >
                    <Award className={`w-3.5 h-3.5 ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`} />
                    <span>Academic Focus &amp; Key Highlights:</span>
                  </h4>
                  <div className="space-y-2.5">
                    {edu.highlights.map((highlight, hIdx) => (
                      <div
                        key={hIdx}
                        className={`flex items-start gap-3 text-xs sm:text-sm ${
                          isDark ? 'text-[#d8c4cb]' : 'text-[#4f3d44]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isDark ? 'text-[#e299ab]' : 'text-[#b86278]'
                          }`}
                        />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Relevant Coursework Modules */}
                <div
                  className={`mt-6 pt-5 border-t ${
                    isDark ? 'border-[#382831]' : 'border-[#f1e1e5]'
                  }`}
                >
                  <h4
                    className={`text-xs font-mono uppercase tracking-wider mb-3 flex items-center gap-2 ${
                      isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                    }`}
                  >
                    <BookOpen className={`w-3.5 h-3.5 ${isDark ? 'text-[#d9a8c0]' : 'text-[#8e5572]'}`} />
                    <span>Selected Core Coursework &amp; Modules:</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {edu.coreModules.map((module, mIdx) => (
                      <div
                        key={mIdx}
                        className={`px-3 py-2 rounded-lg border text-xs font-mono flex items-center gap-2 ${
                          isDark
                            ? 'bg-[#1b1217] border-[#382831] text-[#d8c4cb]'
                            : 'bg-[#fdf8f9] border-[#ebd6dc] text-[#4f3d44]'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c47488]" />
                        <span>{module}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
