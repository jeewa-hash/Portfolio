import React, { useState } from 'react';
import {
  Code,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  CheckCircle2,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';

interface SkillsProps {
  isDark: boolean;
}

type SkillCategory = 'all' | 'languages' | 'frontend' | 'backend' | 'databases' | 'ai' | 'tools';

export const Skills: React.FC<SkillsProps> = ({ isDark }) => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const categories: Array<{ id: SkillCategory; label: string; icon: React.ElementType }> = [
    { id: 'all', label: 'All Technologies', icon: Sparkles },
    { id: 'languages', label: 'Languages', icon: Code },
    { id: 'frontend', label: 'Frontend', icon: Layout },
    { id: 'backend', label: 'Backend', icon: Server },
    { id: 'databases', label: 'Databases', icon: Database },
    { id: 'ai', label: 'AI & ML', icon: BrainCircuit },
    { id: 'tools', label: 'Tools & DevOps', icon: Wrench },
  ];

  const allSkills = [
    ...skillsData.languages,
    ...skillsData.frontend,
    ...skillsData.backend,
    ...skillsData.databases,
    ...skillsData.ai,
    ...skillsData.tools,
  ];

  const displayedSkills =
    activeCategory === 'all'
      ? allSkills
      : skillsData[activeCategory as keyof typeof skillsData] || [];

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'languages':
        return {
          label: 'Language',
          color: isDark
            ? 'text-[#f3c6b6] bg-[#c47488]/15 border-[#c47488]/30'
            : 'text-[#8f4d44] bg-[#fdf1ee] border-[#eccac2]',
        };
      case 'frontend':
        return {
          label: 'Frontend',
          color: isDark
            ? 'text-[#f3bbc8] bg-[#c47488]/20 border-[#c47488]/30'
            : 'text-[#9b4b63] bg-[#fbf0f3] border-[#e8ccd4]',
        };
      case 'backend':
        return {
          label: 'Backend',
          color: isDark
            ? 'text-[#9ad6bf] bg-[#4e8c75]/20 border-[#4e8c75]/35'
            : 'text-[#356c58] bg-[#eef7f3] border-[#c4dfd4]',
        };
      case 'databases':
        return {
          label: 'Database',
          color: isDark
            ? 'text-[#d9a8c0] bg-[#8e5572]/25 border-[#8e5572]/40'
            : 'text-[#74425d] bg-[#f5edf2] border-[#dfc8d6]',
        };
      case 'ai':
        return {
          label: 'AI / ML',
          color: isDark
            ? 'text-[#f0b4c4] bg-[#a8596e]/25 border-[#a8596e]/40'
            : 'text-[#8f4458] bg-[#f9e8ed] border-[#e4beCA]',
        };
      case 'tools':
        return {
          label: 'Tooling',
          color: isDark
            ? 'text-[#cbb6be] bg-[#382831] border-[#4e3945]'
            : 'text-[#5e4b53] bg-[#f4edf0] border-[#dfd0d6]',
        };
      default:
        return {
          label: 'Tech',
          color: isDark
            ? 'text-[#cbb6be] bg-[#2a1d24] border-[#382831]'
            : 'text-[#5e4b53] bg-slate-100 border-slate-200',
        };
    }
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <MotionReveal className="flex flex-col items-center text-center mb-14">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase mb-3 border ${
              isDark
                ? 'text-[#e299ab] bg-[#c47488]/15 border-[#c47488]/30'
                : 'text-[#8f4458] bg-[#fbf0f3] border-[#e8ccd4]'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>03. Technical Capabilities</span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
              isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
            }`}
          >
            Tools &amp; Technologies in{' '}
            <span className="gradient-text">Active Practice</span>
          </h2>
          <p
            className={`mt-4 text-base sm:text-lg max-w-2xl ${
              isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'
            }`}
          >
            A transparent overview of technologies applied in enterprise production, AI research models, and full-stack software development. No arbitrary skill percentages.
          </p>
        </MotionReveal>

        {/* Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#c47488] ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#c47488] to-[#a8556b] text-white shadow-md shadow-[#c47488]/25 scale-[1.02]'
                    : isDark
                      ? 'bg-[#21171d] border border-[#382831] text-[#cbb6be] hover:bg-[#2a1d24] hover:text-white'
                      : 'bg-white border border-[#ebd6dc] text-[#5e4b53] hover:bg-[#fbf0f3] hover:text-[#26191f] shadow-sm'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
                {isSelected && (
                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded-full bg-white/20 text-white ml-0.5">
                    {displayedSkills.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedSkills.map((skill, index) => {
            const badge = getCategoryBadge(skill.category);
            return (
              <div
                key={`${skill.name}-${index}`}
                className={`p-5 rounded-xl border transition-all duration-200 flex flex-col justify-between hover:-translate-y-0.5 group ${
                  isDark
                    ? 'bg-[#21171d]/80 border-[#382831] hover:border-[#c47488]/50 hover:bg-[#281c23] shadow-md'
                    : 'bg-white border-[#ebd6dc] hover:border-[#c47488] shadow-sm hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <h3
                      className={`font-bold text-base transition-colors ${
                        isDark
                          ? 'text-[#faf3f5] group-hover:text-[#f3bbc8]'
                          : 'text-[#26191f] group-hover:text-[#a84d66]'
                      }`}
                    >
                      {skill.name}
                    </h3>
                    <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${badge.color}`}>
                      {badge.label}
                    </span>
                  </div>

                  <p
                    className={`text-xs leading-relaxed ${
                      isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'
                    }`}
                  >
                    {skill.context}
                  </p>
                </div>

                <div
                  className={`mt-4 pt-3 border-t flex items-center justify-between text-[11px] font-mono ${
                    isDark ? 'border-[#382831] text-[#8e747e]' : 'border-[#f4e6ea] text-[#8a7079]'
                  }`}
                >
                  <span
                    className={`flex items-center gap-1.5 ${
                      isDark ? 'text-[#e299ab]' : 'text-[#b86278]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Applied in Projects</span>
                  </span>
                  <span>Verified</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Categorical Summary Banner */}
        <MotionReveal delay={0.1}>
          <div
            className={`mt-14 p-6 rounded-2xl border flex flex-col md:flex-row items-center justify-between gap-6 ${
              isDark ? 'bg-[#21171d]/70 border-[#382831]' : 'bg-[#fbf2f4] border-[#ebd6dc]'
            }`}
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  isDark ? 'bg-[#c47488]/15 text-[#e299ab]' : 'bg-white text-[#b86278] border border-[#ebd6dc]'
                }`}
              >
                <BrainCircuit className="w-6 h-6" />
              </div>
              <div>
                <h4
                  className={`font-semibold text-sm ${
                    isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
                  }`}
                >
                  Continuous Exploration &amp; Specialization
                </h4>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'}`}>
                  Combining foundational backend &amp; database reliability with modern client interfaces and multimodal AI capabilities.
                </p>
              </div>
            </div>

            <a
              href="https://github.com/jeewa-hash"
              target="_blank"
              rel="noopener noreferrer"
              className={`shrink-0 text-xs font-mono font-medium underline underline-offset-4 flex items-center gap-1 ${
                isDark
                  ? 'text-[#f3bbc8] hover:text-white'
                  : 'text-[#8f4458] hover:text-[#643240]'
              }`}
            >
              <span>Inspect repositories on GitHub</span>
              <span>&rarr;</span>
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};
