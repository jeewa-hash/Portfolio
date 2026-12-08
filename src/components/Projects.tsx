import React, { useState } from 'react';
import {
  FolderGit2,
  Github,
  Layers,
  Cpu,
  Server,
  CheckCircle2,
  ArrowUpRight,
  Code,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { MotionReveal } from './MotionReveal';

interface ProjectsProps {
  isDark: boolean;
}

export const Projects: React.FC<ProjectsProps> = ({ isDark }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = ['All', 'AI & Mobile', 'Enterprise', 'Full-Stack', 'Systems'];

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const getProjectIllustration = (id: string) => {
    const frameClass = isDark
      ? 'bg-gradient-to-br from-[#2a1a22] via-[#1b1217] to-[#281822] border-[#3d2b35]'
      : 'bg-gradient-to-br from-[#fdf5f7] via-[#fbf0f3] to-[#f6e5ea] border-[#ead3da]';
    const subCardClass = isDark
      ? 'bg-[#160f13]/85 border-[#382831] text-[#faf3f5]'
      : 'bg-white/95 border-[#ebd6dc] text-[#26191f] shadow-sm';
    const mutedText = isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]';
    const accentText = isDark ? 'text-[#e299ab]' : 'text-[#9b4b63]';

    switch (id) {
      case 'ai-micro-entrepreneur-platform':
        return (
          <div
            className={`relative w-full h-44 rounded-xl p-4 border flex flex-col justify-between overflow-hidden transition-colors ${frameClass}`}
          >
            <div className={`flex items-center justify-between text-xs font-mono ${accentText}`}>
              <span className="flex items-center gap-1.5 font-semibold">
                <Cpu className="w-3.5 h-3.5" />
                <span>Multimodal Vision + CLIP</span>
              </span>
              <span
                className={`px-2 py-0.5 rounded border text-[10px] ${
                  isDark
                    ? 'bg-[#c47488]/15 border-[#c47488]/30 text-[#f3bbc8]'
                    : 'bg-white border-[#e3c0ca] text-[#8f4458]'
                }`}
              >
                Research Capstone
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 my-auto">
              <div className={`p-2 rounded-lg border text-center ${subCardClass}`}>
                <span className={`text-[10px] font-mono block ${mutedText}`}>OpenCV</span>
                <span className="text-xs font-bold">Quality Filter</span>
              </div>
              <div className={`p-2 rounded-lg border text-center ${subCardClass}`}>
                <span className={`text-[10px] font-mono block ${accentText}`}>EfficientNet</span>
                <span className="text-xs font-bold">Classifier</span>
              </div>
              <div className={`p-2 rounded-lg border text-center ${subCardClass}`}>
                <span className={`text-[10px] font-mono block ${accentText}`}>CLIP / Gemini</span>
                <span className="text-xs font-bold">Skill Tags</span>
              </div>
            </div>

            <div
              className={`text-[11px] font-mono flex items-center justify-between border-t pt-2 ${
                isDark ? 'border-[#382831]' : 'border-[#ebd6dc]'
              } ${mutedText}`}
            >
              <span>Mobile Client: React Native / Expo</span>
              <span className={`font-semibold ${accentText}`}>Active Pipeline</span>
            </div>
          </div>
        );

      case 'cbl-enterprise-solutions':
        return (
          <div
            className={`relative w-full h-44 rounded-xl p-4 border flex flex-col justify-between overflow-hidden transition-colors ${frameClass}`}
          >
            <div className={`flex items-center justify-between text-xs font-mono ${accentText}`}>
              <span className="flex items-center gap-1.5 font-semibold">
                <Server className="w-3.5 h-3.5" />
                <span>Enterprise API &amp; Portal</span>
              </span>
              <span
                className={`px-2 py-0.5 rounded border text-[10px] ${
                  isDark
                    ? 'bg-[#c47488]/15 border-[#c47488]/30 text-[#f3bbc8]'
                    : 'bg-white border-[#e3c0ca] text-[#8f4458]'
                }`}
              >
                Ceylon Biscuits Ltd
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 my-auto">
              <div className={`p-2.5 rounded-lg border ${subCardClass}`}>
                <span className={`text-[10px] font-mono block ${accentText}`}>PHP CodeIgniter</span>
                <span className="text-xs font-bold">RESTful Services</span>
              </div>
              <div className={`p-2.5 rounded-lg border ${subCardClass}`}>
                <span className={`text-[10px] font-mono block ${accentText}`}>PostgreSQL</span>
                <span className="text-xs font-bold">Outlet &amp; Distributor DB</span>
              </div>
            </div>

            <div
              className={`text-[11px] font-mono flex items-center justify-between border-t pt-2 ${
                isDark ? 'border-[#382831]' : 'border-[#ebd6dc]'
              } ${mutedText}`}
            >
              <span>Frontend: React + W2UI</span>
              <span className={`font-semibold ${accentText}`}>Production Ready</span>
            </div>
          </div>
        );

      case 'finance-tracker-platform':
        return (
          <div
            className={`relative w-full h-44 rounded-xl p-4 border flex flex-col justify-between overflow-hidden transition-colors ${frameClass}`}
          >
            <div className={`flex items-center justify-between text-xs font-mono ${accentText}`}>
              <span className="flex items-center gap-1.5 font-semibold">
                <Code className="w-3.5 h-3.5" />
                <span>Finance Analytics API</span>
              </span>
              <span
                className={`px-2 py-0.5 rounded border text-[10px] ${
                  isDark
                    ? 'bg-[#c47488]/15 border-[#c47488]/30 text-[#f3bbc8]'
                    : 'bg-white border-[#e3c0ca] text-[#8f4458]'
                }`}
              >
                Full-Stack
              </span>
            </div>

            <div className="space-y-1.5 my-auto">
              <div className={`flex items-center justify-between text-xs font-mono p-2 rounded border ${subCardClass}`}>
                <span>GET /api/v1/analytics/summary</span>
                <span className={isDark ? 'text-[#9ad6bf]' : 'text-[#356c58] font-semibold'}>
                  200 OK
                </span>
              </div>
              <div className={`flex items-center justify-between text-xs font-mono p-2 rounded border ${subCardClass}`}>
                <span>POST /api/v1/budgets/allocate</span>
                <span className={accentText}>201 Created</span>
              </div>
            </div>

            <div
              className={`text-[11px] font-mono flex items-center justify-between border-t pt-2 ${
                isDark ? 'border-[#382831]' : 'border-[#ebd6dc]'
              } ${mutedText}`}
            >
              <span>Stack: Node.js • React • PostgreSQL</span>
              <span className={`font-semibold ${accentText}`}>Dockerized</span>
            </div>
          </div>
        );

      default:
        return (
          <div
            className={`relative w-full h-44 rounded-xl p-4 border flex flex-col justify-between overflow-hidden transition-colors ${frameClass}`}
          >
            <div className={`flex items-center justify-between text-xs font-mono ${accentText}`}>
              <span className="flex items-center gap-1.5 font-semibold">
                <Server className="w-3.5 h-3.5" />
                <span>Java Backend &amp; Inventory</span>
              </span>
              <span
                className={`px-2 py-0.5 rounded border text-[10px] ${
                  isDark
                    ? 'bg-[#c47488]/15 border-[#c47488]/30 text-[#f3bbc8]'
                    : 'bg-white border-[#e3c0ca] text-[#8f4458]'
                }`}
              >
                Systems
              </span>
            </div>

            <div className={`p-3 rounded-lg border my-auto ${subCardClass}`}>
              <span className={`text-[11px] font-mono block mb-1.5 ${accentText}`}>
                Transactional Stock Consistency
              </span>
              <div
                className={`w-full h-2 rounded-full overflow-hidden ${
                  isDark ? 'bg-[#2a1d24]' : 'bg-[#f4e6ea]'
                }`}
              >
                <div className="bg-gradient-to-r from-[#dc9fb0] to-[#a8556b] h-full w-[85%]" />
              </div>
            </div>

            <div
              className={`text-[11px] font-mono flex items-center justify-between border-t pt-2 ${
                isDark ? 'border-[#382831]' : 'border-[#ebd6dc]'
              } ${mutedText}`}
            >
              <span>Docker Hub Images Available</span>
              <span className={`font-semibold ${accentText}`}>OOP Architecture</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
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
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>05. Featured Projects</span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
              isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
            }`}
          >
            Selected Engineering{' '}
            <span className="gradient-text">Projects &amp; Systems</span>
          </h2>
          <p
            className={`mt-4 text-base sm:text-lg max-w-2xl ${
              isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'
            }`}
          >
            A showcase of practical systems engineered across enterprise workflows, multimodal AI models, and modern full-stack web and mobile architectures.
          </p>
        </MotionReveal>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#c47488] ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#c47488] to-[#a8556b] text-white shadow-md shadow-[#c47488]/25 scale-[1.02]'
                  : isDark
                    ? 'bg-[#21171d] border border-[#382831] text-[#cbb6be] hover:bg-[#2a1d24] hover:text-white'
                    : 'bg-white border border-[#ebd6dc] text-[#5e4b53] hover:bg-[#fbf0f3] hover:text-[#26191f] shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <MotionReveal key={project.id} delay={0.05 * idx}>
              <div
                className={`rounded-2xl border h-full transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1 ${
                  isDark
                    ? 'bg-[#21171d]/85 border-[#382831] hover:border-[#c47488]/50 hover:shadow-2xl hover:shadow-black/30'
                    : 'bg-white border-[#ebd6dc] hover:border-[#c47488] shadow-sm hover:shadow-xl hover:shadow-[#c47488]/10'
                }`}
              >
                {/* Visual Card Header */}
                <div className="p-5 pb-0">{getProjectIllustration(project.id)}</div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full border ${
                          isDark
                            ? 'bg-[#c47488]/15 text-[#f3bbc8] border-[#c47488]/30'
                            : 'bg-[#fbf0f3] text-[#8f4458] border-[#e8ccd4]'
                        }`}
                      >
                        {project.type}
                      </span>
                      <span
                        className={`text-xs font-mono ${
                          isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                        }`}
                      >
                        {project.category}
                      </span>
                    </div>

                    <h3
                      className={`text-xl font-bold transition-colors ${
                        isDark
                          ? 'text-[#faf3f5] group-hover:text-[#f3bbc8]'
                          : 'text-[#26191f] group-hover:text-[#a84d66]'
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p
                      className={`mt-2 text-xs sm:text-sm leading-relaxed line-clamp-3 ${
                        isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'
                      }`}
                    >
                      {project.description}
                    </p>

                    {/* Key Highlights list */}
                    <div className="mt-4 space-y-1.5">
                      {project.keyContributions.slice(0, 2).map((contrib, cIdx) => (
                        <div
                          key={cIdx}
                          className={`flex items-start gap-2 text-xs ${
                            isDark ? 'text-[#d8c4cb]' : 'text-[#4f3d44]'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              isDark ? 'text-[#e299ab]' : 'text-[#b86278]'
                            }`}
                          />
                          <span className="line-clamp-1">{contrib}</span>
                        </div>
                      ))}
                    </div>

                    {/* Technology Badges */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className={`px-2 py-0.5 rounded text-[11px] font-mono border ${
                            isDark
                              ? 'bg-[#2a1d24] text-[#e8d5dc] border-[#3d2b35]'
                              : 'bg-[#fdf8f9] text-[#6e5760] border-[#ebd6dc]'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 5 && (
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                            isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                          }`}
                        >
                          +{project.technologies.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div
                    className={`mt-6 pt-4 border-t flex items-center justify-between ${
                      isDark ? 'border-[#382831]' : 'border-[#f1e1e5]'
                    }`}
                  >
                    <button
                      onClick={() => setActiveProject(project)}
                      className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold transition-colors ${
                        isDark
                          ? 'text-[#f3bbc8] hover:text-white'
                          : 'text-[#9b4b63] hover:text-[#643240]'
                      }`}
                    >
                      <span>Inspect Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`p-2 rounded-lg border transition-colors ${
                            isDark
                              ? 'border-[#382831] bg-[#160f13] text-[#cbb6be] hover:text-white hover:border-[#c47488]'
                              : 'border-[#ebd6dc] bg-[#fdf8f9] text-[#5e4b53] hover:text-[#8f4458] hover:border-[#c47488]'
                          }`}
                          title="GitHub Profile & Repositories"
                          aria-label={`GitHub source for ${project.title}`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}

                      {project.dockerUrl && (
                        <a
                          href={project.dockerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`p-2 rounded-lg border transition-colors ${
                            isDark
                              ? 'border-[#382831] bg-[#160f13] text-[#e299ab] hover:text-white hover:border-[#c47488]'
                              : 'border-[#ebd6dc] bg-[#fdf8f9] text-[#b86278] hover:text-[#8f4458] hover:border-[#c47488]'
                          }`}
                          title="Docker Hub Profile & Images"
                          aria-label={`Docker Hub registry for ${project.title}`}
                        >
                          <Layers className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>

        {/* Modal for In-Depth Details */}
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          isDark={isDark}
        />
      </div>
    </section>
  );
};
