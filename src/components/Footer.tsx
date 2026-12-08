import React from 'react';
import { ArrowUp, Github, Linkedin, Layers } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface FooterProps {
  isDark: boolean;
}

export const Footer: React.FC<FooterProps> = ({ isDark }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`py-12 px-4 sm:px-6 lg:px-8 border-t relative z-10 ${
        isDark
          ? 'bg-[#120b0f] border-[#382831]'
          : 'bg-[#fbf2f4] border-[#ebd6dc]'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Monogram */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#dc9fb0] to-[#9b4b63] p-[1px]">
            <div
              className={`w-full h-full rounded-[7px] flex items-center justify-center ${
                isDark ? 'bg-[#160f13]' : 'bg-white'
              }`}
            >
              <span
                className={`font-mono font-bold text-xs ${
                  isDark ? 'text-[#e299ab]' : 'text-[#9b4b63]'
                }`}
              >
                JK
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span
              className={`text-sm font-bold ${
                isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
              }`}
            >
              {personalInfo.name}
            </span>
            <span
              className={`text-[11px] font-mono ${
                isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
              }`}
            >
              Software Engineer | Full-Stack Developer
            </span>
          </div>
        </div>

        {/* Center note */}
        <div
          className={`text-center text-xs font-mono ${
            isDark ? 'text-[#b89fa8]' : 'text-[#6e5760]'
          }`}
        >
          <p>Clean Code • Scalable Systems • Intelligent Technologies</p>
          <p
            className={`text-[11px] mt-0.5 ${
              isDark ? 'text-[#8e747e]' : 'text-[#8a7079]'
            }`}
          >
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
            className={`p-2 rounded-lg border transition-colors ${
              isDark
                ? 'border-[#382831] bg-[#21171d] text-[#cbb6be] hover:text-white hover:border-[#c47488]'
                : 'border-[#ebd6dc] bg-white text-[#5e4b53] hover:text-[#8f4458] hover:border-[#c47488]'
            }`}
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={personalInfo.dockerHub}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Docker Hub"
            className={`p-2 rounded-lg border transition-colors ${
              isDark
                ? 'border-[#382831] bg-[#21171d] text-[#cbb6be] hover:text-white hover:border-[#c47488]'
                : 'border-[#ebd6dc] bg-white text-[#5e4b53] hover:text-[#8f4458] hover:border-[#c47488]'
            }`}
          >
            <Layers className="w-4 h-4" />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={`p-2 rounded-lg border transition-colors ${
              isDark
                ? 'border-[#382831] bg-[#21171d] text-[#cbb6be] hover:text-white hover:border-[#c47488]'
                : 'border-[#ebd6dc] bg-white text-[#5e4b53] hover:text-[#8f4458] hover:border-[#c47488]'
            }`}
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-mono transition-colors ml-2 ${
              isDark
                ? 'border-[#382831] bg-[#21171d] hover:bg-[#2a1d24] text-[#f3bbc8]'
                : 'border-[#ebd6dc] bg-white hover:bg-[#fbf0f3] text-[#8f4458]'
            }`}
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
