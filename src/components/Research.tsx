import React, { useState } from 'react';
import {
  Sparkles,
  Cpu,
  CheckCircle2,
  FileText,
  Copy,
  Check,
  Building,
  Info,
} from 'lucide-react';
import { researchData } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';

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
        <MotionReveal className="flex flex-col items-center text-center mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase mb-3 border ${
              isDark
                ? 'text-[#e299ab] bg-[#c47488]/15 border-[#c47488]/30'
                : 'text-[#8f4458] bg-[#fbf0f3] border-[#e8ccd4]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>07. Research &amp; Publications</span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
              isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
            }`}
          >
            Academic Research in{' '}
            <span className="gradient-text">Multimodal AI</span>
          </h2>
          <p
            className={`mt-4 text-base sm:text-lg max-w-2xl ${
              isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'
            }`}
          >
            Undergraduate capstone research applying computer vision and natural language processing to bridge digital onboarding barriers for micro-entrepreneurs.
          </p>
        </MotionReveal>

        {/* Main Research Showcase Card */}
        <MotionReveal>
          <div
            className={`max-w-4xl mx-auto rounded-2xl border overflow-hidden transition-all duration-300 ${
              isDark
                ? 'bg-[#21171d]/85 border-[#382831] shadow-2xl'
                : 'bg-white border-[#ebd6dc] shadow-sm'
            }`}
          >
            {/* Research Header Banner */}
            <div
              className={`p-6 sm:p-8 border-b ${
                isDark
                  ? 'bg-gradient-to-r from-[#2c1b24] to-[#21171d] border-[#382831]'
                  : 'bg-gradient-to-r from-[#fbf0f3] to-[#fdf8f9] border-[#ebd6dc]'
              }`}
            >
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-mono font-medium border flex items-center gap-1.5 ${
                    isDark
                      ? 'bg-[#c47488]/15 text-[#f3bbc8] border-[#c47488]/30'
                      : 'bg-white text-[#8f4458] border-[#e3c0ca]'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#c47488]" />
                  <span>{researchData.status}</span>
                </span>
                <span
                  className={`text-xs font-mono flex items-center gap-1 ${
                    isDark ? 'text-[#cbb6be]' : 'text-[#6e5760]'
                  }`}
                >
                  <Building className={`w-3.5 h-3.5 ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`} />
                  <span>SLIIT Faculty of Computing</span>
                </span>
              </div>

              <h3
                className={`text-xl sm:text-2xl font-bold leading-snug ${
                  isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
                }`}
              >
                {researchData.title}
              </h3>

              <p
                className={`mt-2 text-xs sm:text-sm font-mono ${
                  isDark ? 'text-[#e299ab]' : 'text-[#9b4b63]'
                }`}
              >
                Jeewanthi Kumarasekara, et al.
              </p>
            </div>

            {/* Research Body Content */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Abstract */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4
                    className={`text-xs font-mono uppercase tracking-wider flex items-center gap-2 ${
                      isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                    }`}
                  >
                    <FileText className={`w-3.5 h-3.5 ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`} />
                    <span>Research Abstract</span>
                  </h4>
                  <button
                    onClick={handleCopyCitation}
                    className={`inline-flex items-center gap-1 text-[11px] font-mono transition-colors ${
                      isDark
                        ? 'text-[#f3bbc8] hover:text-white'
                        : 'text-[#9b4b63] hover:text-[#643240]'
                    }`}
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-[#4e8c75]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copied ? 'Citation Copied!' : 'Copy Reference'}</span>
                  </button>
                </div>

                <p
                  className={`text-sm sm:text-base leading-relaxed p-4 rounded-xl border ${
                    isDark
                      ? 'bg-[#160f13]/60 border-[#382831] text-[#d8c4cb]'
                      : 'bg-[#fdf8f9] border-[#ebd6dc] text-[#4f3d44]'
                  }`}
                >
                  {researchData.abstract}
                </p>
              </div>

              {/* Key Innovations */}
              <div>
                <h4
                  className={`text-xs font-mono uppercase tracking-wider mb-3 flex items-center gap-2 ${
                    isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                  }`}
                >
                  <Cpu className={`w-3.5 h-3.5 ${isDark ? 'text-[#d9a8c0]' : 'text-[#8e5572]'}`} />
                  <span>Methodology &amp; Technical Novelties:</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {researchData.keyInnovations.map((innovation, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${
                        isDark
                          ? 'bg-[#1b1217] border-[#382831] text-[#d8c4cb]'
                          : 'bg-[#fbf2f4]/70 border-[#ebd6dc] text-[#4f3d44]'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isDark ? 'text-[#e299ab]' : 'text-[#b86278]'
                        }`}
                      />
                      <span>{innovation}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dataset & Technologies Stack */}
              <div
                className={`pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isDark ? 'border-[#382831]' : 'border-[#f1e1e5]'
                }`}
              >
                <div>
                  <span
                    className={`text-xs font-mono block mb-1.5 ${
                      isDark ? 'text-[#9e848d]' : 'text-[#7c646d]'
                    }`}
                  >
                    AI Architecture &amp; Tooling:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {researchData.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`px-2.5 py-0.5 rounded text-xs font-mono border ${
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

                {/* Status Note & Link Placeholder */}
                <div
                  className={`shrink-0 flex items-center gap-2 text-xs font-mono ${
                    isDark ? 'text-[#b89fa8]' : 'text-[#6e5760]'
                  }`}
                >
                  <Info className={`w-4 h-4 ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`} />
                  <span>Paper link available upon publication</span>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};
