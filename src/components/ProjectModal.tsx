import React, { useEffect } from 'react';
import { X, Github, Layers, CheckCircle2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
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

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#1a0f14]/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal Dialog Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`relative w-full max-w-3xl rounded-2xl border shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col ${
              isDark
                ? 'bg-[#21171d] border-[#3d2b35] text-[#faf3f5]'
                : 'bg-white border-[#ebd6dc] text-[#26191f]'
            }`}
          >
            {/* Modal Header */}
            <div
              className={`p-6 border-b flex items-start justify-between gap-4 ${
                isDark ? 'bg-[#1b1217] border-[#382831]' : 'bg-[#fbf2f4] border-[#ebd6dc]'
              }`}
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-medium border ${
                      isDark
                        ? 'bg-[#c47488]/15 text-[#f3bbc8] border-[#c47488]/30'
                        : 'bg-white text-[#8f4458] border-[#e3c0ca]'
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
                <h3 id="modal-project-title" className="text-xl sm:text-2xl font-bold leading-snug">
                  {project.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm font-medium mt-1 ${
                    isDark ? 'text-[#e299ab]' : 'text-[#b86278]'
                  }`}
                >
                  {project.tagline}
                </p>
              </div>

              <button
                onClick={onClose}
                className={`p-2 rounded-xl border transition-colors focus:outline-none focus:ring-2 focus:ring-[#c47488] ${
                  isDark
                    ? 'border-[#382831] bg-[#21171d] text-[#cbb6be] hover:text-white'
                    : 'border-[#ebd6dc] bg-white text-[#5e4b53] hover:text-[#26191f]'
                }`}
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div>
                <h4
                  className={`text-xs font-mono uppercase tracking-wider mb-2 ${
                    isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                  }`}
                >
                  Project Architecture &amp; Overview
                </h4>
                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-[#d8c4cb]' : 'text-[#4f3d44]'
                  }`}
                >
                  {project.description}
                </p>
              </div>

              <div>
                <h4
                  className={`text-xs font-mono uppercase tracking-wider mb-3 flex items-center gap-2 ${
                    isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                  }`}
                >
                  <Sparkles className={`w-4 h-4 ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`} />
                  <span>Key Responsibilities &amp; Engineering Deliverables:</span>
                </h4>
                <div
                  className={`p-4 rounded-xl border space-y-2.5 ${
                    isDark
                      ? 'bg-[#160f13]/70 border-[#382831]'
                      : 'bg-[#fdf8f9] border-[#ebd6dc]'
                  }`}
                >
                  {project.keyContributions.map((contribution, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isDark ? 'text-[#e299ab]' : 'text-[#b86278]'
                        }`}
                      />
                      <span className={isDark ? 'text-[#d8c4cb]' : 'text-[#4f3d44]'}>
                        {contribution}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {project.metrics && (
                <div>
                  <h4
                    className={`text-xs font-mono uppercase tracking-wider mb-2 ${
                      isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                    }`}
                  >
                    Technical Highlights
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {project.metrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className={`p-2.5 rounded-lg border text-center ${
                          isDark
                            ? 'bg-[#1b1217] border-[#382831]'
                            : 'bg-[#fbf2f4] border-[#ebd6dc]'
                        }`}
                      >
                        <span
                          className={`text-xs font-mono font-medium block ${
                            isDark ? 'text-[#f3bbc8]' : 'text-[#8f4458]'
                          }`}
                        >
                          {metric}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4
                  className={`text-xs font-mono uppercase tracking-wider mb-2 ${
                    isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                  }`}
                >
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 rounded-lg text-xs font-mono border ${
                        isDark
                          ? 'bg-[#c47488]/15 text-[#f3bbc8] border-[#c47488]/30'
                          : 'bg-[#fbf0f3] text-[#8f4458] border-[#e3c0ca]'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div
              className={`p-6 border-t flex flex-wrap items-center justify-between gap-4 ${
                isDark ? 'bg-[#1b1217] border-[#382831]' : 'bg-[#fbf2f4] border-[#ebd6dc]'
              }`}
            >
              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                      isDark
                        ? 'bg-[#2a1d24] hover:bg-[#382831] text-white border-[#4e3945]'
                        : 'bg-[#26191f] hover:bg-[#3b2932] text-white border-[#26191f]'
                    }`}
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
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                      isDark
                        ? 'bg-[#c47488]/20 hover:bg-[#c47488]/30 text-[#f3bbc8] border-[#c47488]/40'
                        : 'bg-white hover:bg-[#fbf0f3] text-[#8f4458] border-[#e3c0ca]'
                    }`}
                  >
                    <Layers className="w-4 h-4" />
                    <span>Docker Hub</span>
                  </a>
                )}
              </div>

              <button
                onClick={onClose}
                className={`px-4 py-2 rounded-xl text-xs font-medium border transition-colors ${
                  isDark
                    ? 'border-[#382831] hover:bg-[#2a1d24] text-[#cbb6be]'
                    : 'border-[#ebd6dc] bg-white hover:bg-[#fdf8f9] text-[#5e4b53]'
                }`}
              >
                Close Window
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
