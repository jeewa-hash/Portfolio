import React from 'react';
import { Server, Layers, Cpu, Workflow, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';

interface AboutProps {
  isDark: boolean;
}

export const About: React.FC<AboutProps> = ({ isDark }) => {
  const pillars = [
    {
      icon: Server,
      title: 'Backend & RESTful APIs',
      description:
        'Engineered scalable endpoints and database workflows at Ceylon Biscuits Limited (CBL) using PHP CodeIgniter and PostgreSQL, ensuring transaction integrity and RBAC.',
      color: 'from-[#dc9fb0] to-[#b86278]',
      accent: isDark ? 'text-[#e299ab]' : 'text-[#b86278]',
    },
    {
      icon: Layers,
      title: 'Full-Stack & Mobile Systems',
      description:
        'Hands-on experience developing intuitive web interfaces with React and cross-platform mobile applications with React Native and native Android Java components.',
      color: 'from-[#c47488] to-[#8e5572]',
      accent: isDark ? 'text-[#f3bbc8]' : 'text-[#9b4b63]',
    },
    {
      icon: Cpu,
      title: 'Practical AI & Computer Vision',
      description:
        'Applied deep learning models including EfficientNet and CLIP multimodal embeddings to solve real-world domain classification and automated skill-tagging challenges.',
      color: 'from-[#b88aa0] to-[#7c4d66]',
      accent: isDark ? 'text-[#d9a8c0]' : 'text-[#8e5572]',
    },
    {
      icon: Workflow,
      title: 'Engineering Rigor & Quality',
      description:
        'Dedicated to maintainable architecture, structured Git workflows, rigorous software testing, schema optimization, and containerized deployment with Docker.',
      color: 'from-[#d99aa9] to-[#a8556b]',
      accent: isDark ? 'text-[#e299ab]' : 'text-[#a8556b]',
    },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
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
            <Code2 className="w-3.5 h-3.5" />
            <span>02. About Me</span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
              isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
            }`}
          >
            Engineering Practical Solutions with{' '}
            <span className="gradient-text">Purpose &amp; Rigor</span>
          </h2>
          <p
            className={`mt-4 text-base sm:text-lg max-w-2xl ${
              isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'
            }`}
          >
            A software engineer grounded in core computer science principles and driven by the challenge of turning complex operational problems into reliable software.
          </p>
        </MotionReveal>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-14">
          {/* Main Story Text Card */}
          <MotionReveal delay={0.05} className="lg:col-span-7 flex">
            <div
              className={`p-8 rounded-2xl border flex flex-col justify-between w-full ${
                isDark
                  ? 'bg-[#21171d]/85 border-[#382831] shadow-xl'
                  : 'bg-white border-[#ebd6dc] shadow-sm'
              }`}
            >
              <div
                className={`space-y-5 text-sm sm:text-base leading-relaxed ${
                  isDark ? 'text-[#d8c4cb]' : 'text-[#4f3d44]'
                }`}
              >
                <p>
                  My journey began with a rigorous academic foundation at the{' '}
                  <strong className={isDark ? 'text-white font-semibold' : 'text-[#26191f] font-semibold'}>
                    Sri Lanka Institute of Information Technology (SLIIT)
                  </strong>
                  , where I specialized in{' '}
                  <span className={isDark ? 'text-[#e299ab] font-medium' : 'text-[#b86278] font-medium'}>
                    Software Engineering
                  </span>
                  . Through four years of exploring algorithms, object-oriented design, distributed databases, and system architecture, I developed a strong appreciation for clean code and predictable systems.
                </p>

                <p>
                  During my six-month internship at{' '}
                  <strong className={isDark ? 'text-white font-semibold' : 'text-[#26191f] font-semibold'}>
                    Ceylon Biscuits Limited (CBL)
                  </strong>
                  , I transitioned from classroom theory to enterprise software in production. Working alongside experienced engineers, I built and maintained REST APIs using PHP CodeIgniter, crafted optimized PostgreSQL queries, improved management portals with React &amp; W2UI, and resolved bugs across Java mobile workflows.
                </p>

                <p>
                  Beyond core enterprise systems, I am deeply interested in the practical application of{' '}
                  <strong className={isDark ? 'text-white font-semibold' : 'text-[#26191f] font-semibold'}>
                    multimodal AI and intelligent automation
                  </strong>
                  . My final-year research focused on harnessing computer vision (EfficientNet, CLIP, OpenCV) to simplify onboarding and service discovery for local micro-entrepreneurs.
                </p>

                <p>
                  I thrive in collaborative team environments where engineering standards are thoughtful, decisions are evidence-based, and every feature delivers measurable value to users.
                </p>
              </div>

              {/* Quick Core Values Badges */}
              <div
                className={`mt-8 pt-6 border-t flex flex-wrap gap-2.5 ${
                  isDark ? 'border-[#382831]' : 'border-[#f1e1e5]'
                }`}
              >
                {[
                  'Continuous Learner',
                  'Collaborative Team Player',
                  'Pragmatic Problem Solver',
                  'Clean Architecture Advocate',
                ].map((tag) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                      isDark
                        ? 'bg-[#2a1d24] text-[#e8d5dc] border-[#3d2b35]'
                        : 'bg-[#fbf0f3] text-[#77394a] border-[#ebd6dc]'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </MotionReveal>

          {/* Key Metric & Stat Highlights */}
          <MotionReveal delay={0.12} className="lg:col-span-5 flex flex-col justify-between gap-4">
            {personalInfo.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`p-6 rounded-2xl border transition-all duration-300 ${
                  isDark
                    ? 'bg-[#21171d]/80 border-[#382831] hover:border-[#c47488]/50'
                    : 'bg-white border-[#ebd6dc] hover:border-[#c47488] shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-mono uppercase tracking-wider ${
                      isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                    }`}
                  >
                    {stat.label}
                  </span>
                  <span
                    className={`text-xs font-mono ${
                      isDark ? 'text-[#e299ab]' : 'text-[#b86278]'
                    }`}
                  >
                    0{index + 1}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold gradient-text">{stat.value}</span>
                </div>
                <p className={`mt-1 text-xs ${isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'}`}>
                  {stat.subtext}
                </p>
              </div>
            ))}
          </MotionReveal>
        </div>

        {/* Pillars / Competence Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <MotionReveal key={pillar.title} delay={0.05 * idx}>
                <div
                  className={`p-6 rounded-2xl border h-full transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 ${
                    isDark
                      ? 'bg-[#21171d]/75 border-[#382831] hover:border-[#c47488]/40 hover:shadow-xl'
                      : 'bg-white border-[#ebd6dc] hover:border-[#c47488] shadow-sm hover:shadow-md'
                  }`}
                >
                  <div>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-gradient-to-br ${pillar.color} p-[1px]`}
                    >
                      <div
                        className={`w-full h-full rounded-[11px] flex items-center justify-center ${
                          isDark ? 'bg-[#160f13]' : 'bg-white'
                        }`}
                      >
                        <Icon className={`w-6 h-6 ${pillar.accent}`} />
                      </div>
                    </div>
                    <h3
                      className={`text-base font-bold mb-2.5 ${
                        isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'
                      }`}
                    >
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
