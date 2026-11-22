import React, { useState } from 'react';
import { 
  Sparkles, 
  Cpu, 
  CheckCircle2, 
  FileText, 
  Copy, 
  Check, 
  Building, 
  Info
} from 'lucide-react';
import { researchData } from '../data/portfolioData';

interface ResearchProps {
  isDark: boolean;
}

export const Research: React.FC<ResearchProps> = ({ isDark }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCitation = () => {
    const citationText = `Kumarasekara, J., et al. (2026). "${researchData.title}". Faculty of Computing, Sri Lanka Institute of Information Technology (SLIIT). Status: ${researchData.status}.`;
    navigator.clipboard.writeText(citationText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="research" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase mb-3 text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>07. Research & Publications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Academic Research in{' '}
            <span className="gradient-text">Multimodal AI</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl">
            Undergraduate capstone research applying computer vision and natural language processing to bridge digital onboarding barriers for micro-entrepreneurs.
          </p>
        </div>

        {/* Main Research Showcase Card */}
        <div className={`max-w-4xl mx-auto rounded-2xl border overflow-hidden transition-all duration-300 ${
          isDark 
            ? 'bg-[#0f172a]/80 border-slate-800 shadow-2xl' 
            : 'bg-white border-slate-200 shadow-lg'
        }`}>
          
          {/* Research Header Banner */}
          <div className={`p-6 sm:p-8 border-b ${
            isDark ? 'bg-gradient-to-r from-indigo-950/60 to-slate-900 border-slate-800' : 'bg-gradient-to-r from-blue-50 to-indigo-50/50 border-slate-200'
          }`}>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                <span>{researchData.status}</span>
              </span>
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-cyan-400" />
                <span>SLIIT Faculty of Computing</span>
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-slate-100 dark:text-slate-100 leading-snug">
              {researchData.title}
            </h3>

            <p className="mt-2 text-xs sm:text-sm font-mono text-cyan-400">
              Jeewanthi Kumarasekara, et al.
            </p>
          </div>

          {/* Research Body Content */}
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Abstract */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Research Abstract</span>
                </h4>
                <button
                  onClick={handleCopyCitation}
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-400 hover:text-cyan-300"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Citation Copied!' : 'Copy Reference'}</span>
                </button>
              </div>

              <p className="text-sm sm:text-base text-slate-300 dark:text-slate-300 leading-relaxed text-justify bg-slate-900/40 p-4 rounded-xl border border-slate-800/80">
                {researchData.abstract}
              </p>
            </div>

            {/* Key Innovations */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-violet-400" />
                <span>Methodology & Technical Novelties:</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {researchData.keyInnovations.map((innovation, idx) => (
                  <div 
                    key={idx}
                    className={`p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${
                      isDark ? 'bg-slate-900/60 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{innovation}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dataset & Technologies Stack */}
            <div className="pt-4 border-t border-slate-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-slate-500 block mb-1.5">
                  AI Architecture & Tooling:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {researchData.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="px-2.5 py-0.5 rounded text-xs font-mono bg-violet-500/10 text-violet-300 border border-violet-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Status Note & Link Placeholder */}
              <div className="shrink-0 flex items-center gap-2 text-xs font-mono text-slate-400">
                <Info className="w-4 h-4 text-amber-400" />
                <span>Preprint / Camera-ready link available upon publication</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
