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
  Terminal
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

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

  // Flattened or filtered skills list
  const allSkills = [
    ...skillsData.languages,
    ...skillsData.frontend,
    ...skillsData.backend,
    ...skillsData.databases,
    ...skillsData.ai,
    ...skillsData.tools,
  ];

  const displayedSkills = activeCategory === 'all' 
    ? allSkills 
    : skillsData[activeCategory as keyof typeof skillsData] || [];

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'languages':
        return { label: 'Language', color: 'text-amber-400 bg-amber-400/10 border-amber-400/20' };
      case 'frontend':
        return { label: 'Frontend', color: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20' };
      case 'backend':
        return { label: 'Backend', color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' };
      case 'databases':
        return { label: 'Database', color: 'text-blue-400 bg-blue-400/10 border-blue-400/20' };
      case 'ai':
        return { label: 'AI / ML', color: 'text-violet-400 bg-violet-400/10 border-violet-400/20' };
      case 'tools':
        return { label: 'Tooling', color: 'text-rose-400 bg-rose-400/10 border-rose-400/20' };
      default:
        return { label: 'Tech', color: 'text-slate-400 bg-slate-400/10 border-slate-400/20' };
    }
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase mb-3 text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <Terminal className="w-3.5 h-3.5" />
            <span>03. Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Tools & Technologies in{' '}
            <span className="gradient-text">Active Practice</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl">
            A comprehensive, transparent overview of technologies used in enterprise production, research models, and full-stack development. No arbitrary percentage bars.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20 scale-[1.02]'
                    : isDark
                      ? 'bg-slate-900/70 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
                {isSelected && (
                  <span className="text-[11px] font-mono px-1.5 py-0.2 rounded-full bg-white/20 text-white ml-1">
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
                className={`p-5 rounded-xl border transition-all duration-200 flex flex-col justify-between hover:translate-y-[-2px] group ${
                  isDark 
                    ? 'bg-[#0f172a]/60 border-slate-800/90 hover:border-cyan-500/40 hover:bg-slate-900/80 shadow-md' 
                    : 'bg-white border-slate-200/90 hover:border-blue-300 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <h3 className="font-bold text-base text-slate-100 dark:text-slate-100 group-hover:text-cyan-400 transition-colors">
                      {skill.name}
                    </h3>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${badge.color}`}>
                      {badge.label}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 dark:text-slate-400 leading-relaxed">
                    {skill.context}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/40 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="flex items-center gap-1.5 text-cyan-400/90">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Applied in Projects</span>
                  </span>
                  <span className="text-slate-600 dark:text-slate-600">Verified</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Categorical Summary Banner */}
        <div className={`mt-14 p-6 rounded-2xl border flex flex-col md:flex-row items-center justify-between gap-6 ${
          isDark ? 'bg-[#0f172a]/40 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-slate-200 dark:text-slate-200">
                Continuous Exploration & Specialization
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Always combining foundational backend & database reliability with modern client interfaces and multimodal AI capabilities.
              </p>
            </div>
          </div>

          <a
            href="https://github.com/jeewa-hash"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-xs font-mono font-medium text-cyan-400 hover:text-cyan-300 underline underline-offset-4 flex items-center gap-1"
          >
            <span>Inspect repositories on GitHub</span>
            <span>&rarr;</span>
          </a>
        </div>

      </div>
    </section>
  );
};
