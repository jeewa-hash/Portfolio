import React from 'react';
import { 
  Server, 
  Layers, 
  Cpu, 
  Workflow, 
  Code2
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface AboutProps {
  isDark: boolean;
}

export const About: React.FC<AboutProps> = ({ isDark }) => {
  const pillars = [
    {
      icon: Server,
      title: "Backend & RESTful APIs",
      description: "Engineered scalable endpoints and database workflows at Ceylon Biscuits Limited (CBL) using PHP CodeIgniter and PostgreSQL, ensuring transaction integrity and RBAC.",
      color: "from-blue-500 to-cyan-500",
      accent: "text-blue-400"
    },
    {
      icon: Layers,
      title: "Full-Stack & Mobile Systems",
      description: "Hands-on experience developing intuitive web interfaces with React and cross-platform mobile applications with React Native and native Android Java components.",
      color: "from-cyan-500 to-indigo-500",
      accent: "text-cyan-400"
    },
    {
      icon: Cpu,
      title: "Practical AI & Computer Vision",
      description: "Applied deep learning models including EfficientNet and CLIP multimodal embeddings to solve real-world domain classification and automated skill-tagging challenges.",
      color: "from-violet-500 to-purple-500",
      accent: "text-violet-400"
    },
    {
      icon: Workflow,
      title: "Engineering Rigor & Quality",
      description: "Dedicated to maintainable architecture, structured Git workflows, rigorous software testing, schema optimization, and containerized deployment with Docker.",
      color: "from-emerald-500 to-teal-500",
      accent: "text-emerald-400"
    }
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase mb-3 text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <Code2 className="w-3.5 h-3.5" />
            <span>02. About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Engineering Practical Solutions with{' '}
            <span className="gradient-text">Purpose & Rigor</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl">
            A software engineer grounded in core computer science principles and driven by the challenge of turning complex operational problems into reliable software.
          </p>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">
          
          {/* Main Story Text Card */}
          <div className={`lg:col-span-7 p-8 rounded-2xl border flex flex-col justify-between ${
            isDark 
              ? 'bg-[#0f172a]/70 border-slate-800 shadow-xl' 
              : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <div className="space-y-5 text-slate-300 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                My journey began with a rigorous academic foundation at the <strong className="text-white dark:text-white font-semibold">Sri Lanka Institute of Information Technology (SLIIT)</strong>, where I specialized in <span className="text-cyan-400">Software Engineering</span>. Through four years of deep dive into algorithms, object-oriented design, distributed databases, and system architecture, I developed a strong appreciation for clean code and predictable systems.
              </p>

              <p>
                During my six-month internship at <strong className="text-white dark:text-white font-semibold">Ceylon Biscuits Limited (CBL)</strong>, I transitioned from classroom theory to high-stakes enterprise software. Working with cross-functional engineering teams, I built and maintained REST APIs using PHP CodeIgniter, crafted optimized PostgreSQL queries, built management portals with React & W2UI, and addressed production bug fixes in mobile workflows.
              </p>

              <p>
                Beyond standard CRUD systems, I am deeply intrigued by the real-world application of <strong className="text-white dark:text-white font-semibold">multimodal AI and intelligent automation</strong>. My final-year research focused on harnessing computer vision (EfficientNet, CLIP, OpenCV) to simplify onboarding and discovery for local micro-entrepreneurs.
              </p>

              <p>
                I thrive in collaborative team environments where engineering standards are high, discussions are evidence-based, and every line of code adds measurable user and business value.
              </p>
            </div>

            {/* Quick Core Values Badges */}
            <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-wrap gap-2.5">
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800/60 text-slate-300 border border-slate-700/60">
                🌱 Continuous Learner
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800/60 text-slate-300 border border-slate-700/60">
                🤝 Collaborative Team Player
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800/60 text-slate-300 border border-slate-700/60">
                ⚡ Pragmatic Problem Solver
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800/60 text-slate-300 border border-slate-700/60">
                📐 Clean Architecture Advocate
              </span>
            </div>
          </div>

          {/* Key Metric & Stat Highlights */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {personalInfo.stats.map((stat, index) => (
              <div 
                key={stat.label}
                className={`p-6 rounded-2xl border transition-all duration-300 group hover:border-cyan-500/40 ${
                  isDark ? 'bg-[#0f172a]/60 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </span>
                  <span className="text-cyan-400 text-xs font-mono">0{index + 1}</span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold gradient-text">
                    {stat.value}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {stat.subtext}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* Pillars / Competence Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between hover:translate-y-[-4px] ${
                  isDark 
                    ? 'bg-[#0f172a]/50 border-slate-800 hover:border-slate-700 hover:shadow-xl' 
                    : 'bg-white border-slate-200 hover:border-blue-300 shadow-sm'
                }`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-gradient-to-br ${pillar.color} p-[1px]`}>
                    <div className={`w-full h-full rounded-[11px] flex items-center justify-center ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
                      <Icon className={`w-6 h-6 ${pillar.accent}`} />
                    </div>
                  </div>
                  <h3 className="text-base font-bold mb-2.5 text-slate-100 dark:text-slate-100">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
