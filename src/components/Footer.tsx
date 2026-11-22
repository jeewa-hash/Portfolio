import React from 'react';
import { 
  ArrowUp, 
  Github, 
  Linkedin, 
  Layers
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface FooterProps {
  isDark: boolean;
}

export const Footer: React.FC<FooterProps> = ({ isDark }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`py-12 px-4 sm:px-6 lg:px-8 border-t relative z-10 ${
      isDark ? 'bg-[#060a14] border-slate-800/80' : 'bg-slate-100 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Monogram */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-600 p-[1px]">
            <div className={`w-full h-full rounded-[7px] flex items-center justify-center ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
              <span className="font-mono font-bold text-xs text-cyan-400">JK</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-slate-200 dark:text-slate-200">
              {personalInfo.name}
            </span>
            <span className="text-[11px] text-slate-400 font-mono">
              Software Engineer | Full-Stack Developer
            </span>
          </div>
        </div>

        {/* Center note */}
        <div className="text-center text-xs text-slate-400 font-mono">
          <p>
            Clean Code • Scalable Systems • Intelligent Technologies
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            © {new Date().getFullYear()} Jeewanthi Kumarasekara. All rights reserved.
          </p>
        </div>

        {/* Right side: Socials & Back to Top */}
        <div className="flex items-center gap-3">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white hover:border-cyan-500/40 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={personalInfo.dockerHub}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Docker Hub"
            className="p-2 rounded-lg border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/40 transition-colors"
          >
            <Layers className="w-4 h-4" />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-blue-400 hover:border-blue-500/40 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/80 hover:bg-slate-800 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors ml-2"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Top</span>
          </button>
        </div>

      </div>
    </footer>
  );
};
