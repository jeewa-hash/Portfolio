import React, { useEffect } from 'react';
import { 
  X, 
  Github, 
  Layers, 
  CheckCircle2, 
  Sparkles
} from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  isDark: boolean;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, isDark }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Content */}
      <div 
        className={`relative w-full max-w-3xl rounded-2xl border shadow-2xl overflow-hidden z-10 my-8 transition-all duration-300 max-h-[90vh] flex flex-col ${
          isDark ? 'bg-[#0f172a] border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        
        {/* Modal Header */}
        <div className={`p-6 border-b flex items-start justify-between gap-4 ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                {project.type}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {project.category}
              </span>
            </div>
            <h3 id="modal-project-title" className="text-xl sm:text-2xl font-bold leading-snug">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-cyan-400 font-medium mt-1">
              {project.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            className={`p-2 rounded-xl border transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
              isDark ? 'border-slate-700 bg-slate-800 text-slate-400 hover:text-white' : 'border-slate-300 bg-white text-slate-600 hover:text-slate-900'
            }`}
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          
          {/* Detailed Overview */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
              Project Architecture & Overview
            </h4>
            <p className="text-sm sm:text-base text-slate-300 dark:text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Engineering Contributions */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Key Responsibilities & Engineering Deliverables:</span>
            </h4>
            <div className={`p-4 rounded-xl border space-y-2.5 ${
              isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              {project.keyContributions.map((contribution, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300 dark:text-slate-300">{contribution}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Metrics or Highlights */}
          {project.metrics && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                Technical Highlights
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {project.metrics.map((metric, idx) => (
                  <div 
                    key={idx} 
                    className={`p-2.5 rounded-lg border text-center ${
                      isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-100 border-slate-200'
                    }`}
                  >
                    <span className="text-xs font-mono font-medium text-cyan-400 block">
                      {metric}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technology Stack Detailed Chips */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer with Actions */}
        <div className={`p-6 border-t flex flex-wrap items-center justify-between gap-4 ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
              </a>
            )}

            {project.dockerUrl && (
              <a
                href={project.dockerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-900/50 hover:bg-indigo-800/60 text-indigo-200 border border-indigo-700/50 transition-colors"
              >
                <Layers className="w-4 h-4" />
                <span>Docker Hub</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium border border-slate-700 hover:bg-slate-800 text-slate-300 transition-colors"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
