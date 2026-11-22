import React from 'react';
import { 
  ArrowRight, 
  FileDown, 
  Mail, 
  Github, 
  Linkedin, 
  Terminal, 
  Sparkles, 
  CheckCircle2, 
  Briefcase, 
  GraduationCap,
  Layers,
  Code
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface HeroProps {
  isDark: boolean;
  onOpenCVModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ isDark, onOpenCVModal }) => {
  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Introductions & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
          
          {/* Availability Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-medium tracking-wide mb-6 backdrop-blur-sm animate-pulse-slow">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span>Open for Software Engineering & Full-Stack Roles</span>
          </div>

          {/* Name & Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-4">
            Hi, I'm{' '}
            <span className="gradient-text font-black">
              {personalInfo.name}
            </span>
          </h1>

          <div className="flex items-center gap-2 text-lg sm:text-xl font-semibold mb-6 text-slate-300 dark:text-slate-200">
            <span className="text-cyan-400 font-mono text-base">&gt;</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 font-mono">
              Software Engineer | Full-Stack Developer
            </span>
          </div>

          {/* Short introduction matching the prompt requirement */}
          <p className="text-base sm:text-lg text-slate-400 dark:text-slate-300 max-w-2xl leading-relaxed mb-8">
            "{personalInfo.headline}"
          </p>

          {/* Quick Credential Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-xl mb-9">
            <div className={`p-3 rounded-xl border flex items-center gap-3 ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                <Briefcase className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold leading-tight">CBL Intern</span>
                <span className="text-[11px] text-slate-400">Enterprise APIs</span>
              </div>
            </div>

            <div className={`p-3 rounded-xl border flex items-center gap-3 ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="p-2 rounded-lg bg-violet-500/10 text-violet-400">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold leading-tight">BSc (Hons) IT</span>
                <span className="text-[11px] text-slate-400">SLIIT SE Major</span>
              </div>
            </div>

            <div className={`p-3 rounded-xl border col-span-2 sm:col-span-1 flex items-center gap-3 ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold leading-tight">AI & CV</span>
                <span className="text-[11px] text-slate-400">Multimodal Tech</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              <span>View My Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm border transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                isDark 
                  ? 'border-slate-700 bg-slate-900/70 hover:bg-slate-800 text-slate-200 hover:text-white' 
                  : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800 shadow-sm'
              }`}
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>Contact Me</span>
            </a>

            <button
              onClick={onOpenCVModal}
              className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm border transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                isDark 
                  ? 'border-slate-800 bg-slate-950/60 hover:bg-slate-800/80 text-slate-300 hover:text-cyan-300' 
                  : 'border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <FileDown className="w-4 h-4" />
              <span>Download CV</span>
            </button>
          </div>

          {/* Social Links & Hub Badges */}
          <div className="flex items-center gap-4 text-slate-400">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500">Connect:</span>
            
            <a 
              href={personalInfo.github} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className={`p-2 rounded-lg border transition-all duration-200 ${
                isDark 
                  ? 'border-slate-800 bg-slate-900/50 hover:text-white hover:border-cyan-500/50 hover:bg-slate-800' 
                  : 'border-slate-200 bg-white hover:text-slate-900 hover:border-blue-400 shadow-sm'
              }`}
            >
              <Github className="w-4 h-4" />
            </a>

            <a 
              href={personalInfo.dockerHub} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Docker Hub Profile"
              className={`p-2 rounded-lg border transition-all duration-200 ${
                isDark 
                  ? 'border-slate-800 bg-slate-900/50 hover:text-white hover:border-cyan-500/50 hover:bg-slate-800' 
                  : 'border-slate-200 bg-white hover:text-slate-900 hover:border-blue-400 shadow-sm'
              }`}
              title="Docker Hub: @jeewanthikumarasekara"
            >
              <Layers className="w-4 h-4" />
            </a>

            <a 
              href={personalInfo.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className={`p-2 rounded-lg border transition-all duration-200 ${
                isDark 
                  ? 'border-slate-800 bg-slate-900/50 hover:text-white hover:border-cyan-500/50 hover:bg-slate-800' 
                  : 'border-slate-200 bg-white hover:text-slate-900 hover:border-blue-400 shadow-sm'
              }`}
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a 
              href={`mailto:${personalInfo.email}`} 
              aria-label="Email Jeewanthi"
              className={`p-2 rounded-lg border transition-all duration-200 ${
                isDark 
                  ? 'border-slate-800 bg-slate-900/50 hover:text-white hover:border-cyan-500/50 hover:bg-slate-800' 
                  : 'border-slate-200 bg-white hover:text-slate-900 hover:border-blue-400 shadow-sm'
              }`}
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Right Column: Visual Developer Terminal & Interactive Card */}
        <div className="lg:col-span-5 relative z-10 flex justify-center">
          
          {/* Subtle Glow behind the card */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-indigo-600 to-violet-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition duration-1000"></div>

          <div className={`w-full max-w-md rounded-2xl border shadow-2xl overflow-hidden transition-all duration-300 ${
            isDark 
              ? 'bg-[#0f172a]/90 border-slate-700/60 shadow-black/40' 
              : 'bg-white/95 border-slate-200/90 shadow-slate-300/40'
          }`}>
            
            {/* Terminal Header Bar */}
            <div className={`px-4 py-3 border-b flex items-center justify-between ${
              isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-100/90 border-slate-200'
            }`}>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>engineer.profile.ts</span>
              </div>
              <div className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                v1.0.0
              </div>
            </div>

            {/* Profile Avatar / Visual Banner */}
            <div className="relative p-6 border-b border-slate-800/40">
              <div className="flex items-center gap-4">
                {/* Modern Avatar with Glow Ring */}
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 p-[2px] shadow-lg">
                    <div className={`w-full h-full rounded-[14px] flex flex-col items-center justify-center ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
                      <Code className="w-8 h-8 text-cyan-400 mb-0.5" />
                      <span className="text-[9px] font-mono font-bold text-slate-400">JK.dev</span>
                    </div>
                  </div>
                  <span className="absolute -bottom-1 -right-1 p-1 rounded-full bg-emerald-500 text-white ring-4 ring-slate-900" title="Active">
                    <CheckCircle2 className="w-3 h-3" />
                  </span>
                </div>

                {/* Identity Summary */}
                <div>
                  <h3 className="font-bold text-lg text-slate-100 dark:text-slate-100">
                    Jeewanthi Kumarasekara
                  </h3>
                  <p className="text-xs text-cyan-400 font-mono mt-0.5">
                    @jeewa-hash
                  </p>
                  <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-400">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    <span>BSc (Hons) IT • SLIIT</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Code Snippet / Technical Spec Card */}
            <div className="p-5 font-mono text-xs leading-relaxed space-y-2">
              <div className="text-slate-500">// Core Engineering Profile</div>
              <div>
                <span className="text-violet-400">const</span>{' '}
                <span className="text-cyan-300">engineer</span> = &#123;
              </div>
              <div className="pl-4">
                <span className="text-slate-400">name:</span>{' '}
                <span className="text-emerald-300">'{personalInfo.name}'</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">recentExperience:</span> &#123;
                <div className="pl-4 text-slate-400">
                  company: <span className="text-emerald-300">'Ceylon Biscuits Limited (CBL)'</span>,
                </div>
                <div className="pl-4 text-slate-400">
                  role: <span className="text-amber-300">'Software Engineer Intern'</span>,
                </div>
                <div className="pl-4 text-slate-400">
                  period: <span className="text-emerald-300">'Oct 2025 – Apr 2026'</span>
                </div>
                &#125;,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">focusAreas:</span> [
                <span className="text-sky-300">'REST APIs'</span>,{' '}
                <span className="text-sky-300">'React/Full-Stack'</span>,{' '}
                <span className="text-sky-300">'AI/Vision'</span>
                ],
              </div>
              <div className="pl-4">
                <span className="text-slate-400">philosophy:</span>{' '}
                <span className="text-amber-300">'Clean code, high reliability & user impact'</span>
              </div>
              <div>&#125;;</div>

              <div className="pt-2 text-slate-500">// Status check</div>
              <div className="text-emerald-400 flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Ready for interview discussions</span>
              </div>
            </div>

            {/* Bottom Terminal Status Bar */}
            <div className={`px-4 py-2.5 border-t text-[11px] font-mono flex items-center justify-between ${
              isDark ? 'bg-slate-900/60 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
            }`}>
              <span>Branch: <span className="text-cyan-400">main</span></span>
              <span>Docker: <span className="text-indigo-400">jeewanthikumarasekara</span></span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
