import React, { useState } from 'react';
import { 
  FolderGit2, 
  Github, 
  Layers, 
  Cpu, 
  Server, 
  CheckCircle2, 
  ArrowUpRight, 
  Code
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';

interface ProjectsProps {
  isDark: boolean;
}

export const Projects: React.FC<ProjectsProps> = ({ isDark }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = ['All', 'AI & Mobile', 'Enterprise', 'Full-Stack', 'Systems'];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  const getProjectIllustration = (id: string) => {
    switch (id) {
      case 'ai-micro-entrepreneur-platform':
        return (
          <div className="relative w-full h-44 rounded-xl bg-gradient-to-br from-indigo-950 via-slate-900 to-cyan-950 p-4 border border-cyan-500/20 flex flex-col justify-between overflow-hidden group-hover:border-cyan-500/40 transition-colors">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                <span>Multimodal Vision + CLIP</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-[10px]">
                Research Capstone
              </span>
            </div>
            
            {/* Visual AI diagram representation */}
            <div className="grid grid-cols-3 gap-2 my-auto">
              <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-center">
                <span className="text-[10px] font-mono text-slate-400 block">OpenCV</span>
                <span className="text-xs font-bold text-slate-200">Quality Filter</span>
              </div>
              <div className="p-2 rounded-lg bg-indigo-900/40 border border-indigo-500/30 text-center">
                <span className="text-[10px] font-mono text-indigo-300 block">EfficientNet</span>
                <span className="text-xs font-bold text-cyan-300">Classifier</span>
              </div>
              <div className="p-2 rounded-lg bg-purple-900/40 border border-purple-500/30 text-center">
                <span className="text-[10px] font-mono text-purple-300 block">CLIP / Gemini</span>
                <span className="text-xs font-bold text-purple-200">Skill Tags</span>
              </div>
            </div>

            <div className="text-[11px] font-mono text-slate-400 flex items-center justify-between border-t border-slate-800/80 pt-2">
              <span>Mobile Client: React Native / Expo</span>
              <span className="text-cyan-400 font-semibold">Active Pipeline</span>
            </div>
          </div>
        );

      case 'cbl-enterprise-solutions':
        return (
          <div className="relative w-full h-44 rounded-xl bg-gradient-to-br from-blue-950 via-slate-900 to-slate-950 p-4 border border-blue-500/20 flex flex-col justify-between overflow-hidden group-hover:border-blue-500/40 transition-colors">
            <div className="flex items-center justify-between text-xs font-mono text-blue-400">
              <span className="flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5" />
                <span>Enterprise API & Portal</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/30 text-[10px]">
                Ceylon Biscuits Ltd
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 my-auto">
              <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
                <span className="text-[10px] font-mono text-cyan-400 block">PHP CodeIgniter</span>
                <span className="text-xs font-bold text-slate-200">RESTful Services</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
                <span className="text-[10px] font-mono text-blue-400 block">PostgreSQL</span>
                <span className="text-xs font-bold text-slate-200">Outlet & Distributor DB</span>
              </div>
            </div>

            <div className="text-[11px] font-mono text-slate-400 flex items-center justify-between border-t border-slate-800/80 pt-2">
              <span>Frontend: React + W2UI</span>
              <span className="text-blue-400 font-semibold">Production Ready</span>
            </div>
          </div>
        );

      case 'finance-tracker-platform':
        return (
          <div className="relative w-full h-44 rounded-xl bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 p-4 border border-emerald-500/20 flex flex-col justify-between overflow-hidden group-hover:border-emerald-500/40 transition-colors">
            <div className="flex items-center justify-between text-xs font-mono text-emerald-400">
              <span className="flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5" />
                <span>Finance Analytics API</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[10px]">
                Full-Stack
              </span>
            </div>

            <div className="space-y-1.5 my-auto">
              <div className="flex items-center justify-between text-xs font-mono bg-slate-900/70 p-2 rounded border border-slate-800">
                <span className="text-slate-300">GET /api/v1/analytics/summary</span>
                <span className="text-emerald-400">200 OK</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono bg-slate-900/70 p-2 rounded border border-slate-800">
                <span className="text-slate-300">POST /api/v1/budgets/allocate</span>
                <span className="text-cyan-400">201 Created</span>
              </div>
            </div>

            <div className="text-[11px] font-mono text-slate-400 flex items-center justify-between border-t border-slate-800/80 pt-2">
              <span>Stack: Node.js • React • PostgreSQL</span>
              <span className="text-emerald-400 font-semibold">Dockerized</span>
            </div>
          </div>
        );

      default:
        return (
          <div className="relative w-full h-44 rounded-xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 p-4 border border-indigo-500/20 flex flex-col justify-between overflow-hidden group-hover:border-indigo-500/40 transition-colors">
            <div className="flex items-center justify-between text-xs font-mono text-indigo-400">
              <span className="flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5" />
                <span>Java Backend & Inventory</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/30 text-[10px]">
                Systems
              </span>
            </div>

            <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 my-auto">
              <span className="text-[11px] font-mono text-indigo-300 block mb-1">
                Transactional Stock Consistency
              </span>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full w-[85%]"></div>
              </div>
            </div>

            <div className="text-[11px] font-mono text-slate-400 flex items-center justify-between border-t border-slate-800/80 pt-2">
              <span>Docker Hub Images Available</span>
              <span className="text-indigo-400 font-semibold">OOP Architecture</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase mb-3 text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>05. Featured Projects</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Selected Engineering{' '}
            <span className="gradient-text">Projects & Systems</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl">
            A showcase of practical systems engineered across enterprise workflows, multimodal AI models, and modern full-stack web and mobile architectures.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20 scale-[1.02]'
                  : isDark
                    ? 'bg-slate-900/60 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:translate-y-[-4px] ${
                isDark 
                  ? 'bg-[#0f172a]/70 border-slate-800 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10' 
                  : 'bg-white border-slate-200 hover:border-blue-300 shadow-md hover:shadow-xl'
              }`}
            >
              {/* Visual Card Header */}
              <div className="p-5 pb-0">
                {getProjectIllustration(project.id)}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {project.type}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-100 dark:text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Key Highlights list */}
                  <div className="mt-4 space-y-1.5">
                    {project.keyContributions.slice(0, 2).map((contrib, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{contrib}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technology Badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800/80 text-slate-300 border border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono text-slate-400">
                        +{project.technologies.length - 5} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between">
                  <button
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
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
                        className="p-2 rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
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
                        className="p-2 rounded-lg border border-slate-800 bg-slate-900/60 text-indigo-300 hover:text-white hover:border-slate-700 transition-colors"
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
