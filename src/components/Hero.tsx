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
} from 'lucide-react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import profilePhoto from '../assets/profile.jpg';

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
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Introductions & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-start text-left z-10"
        >
          {/* Availability Status Badge */}
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium tracking-wide mb-6 backdrop-blur-sm ${
              isDark
                ? 'border-[#4e8c75]/40 bg-[#4e8c75]/15 text-[#9ad6bf]'
                : 'border-[#4e8c75]/30 bg-[#eef7f3] text-[#356c58]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#4e8c75] shadow-[0_0_8px_rgba(78,140,117,0.7)] animate-pulse" />
            <span>Open for Software Engineering &amp; Full-Stack Roles</span>
          </div>

          {/* Name & Title */}
          <h1
            className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-4 ${
              isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
            }`}
          >
            Hi, I&apos;m{' '}
            <span className="gradient-text font-black">{personalInfo.name}</span>
          </h1>

          <div className="flex items-center gap-2 text-lg sm:text-xl font-semibold mb-6">
            <span className={`font-mono text-base ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`}>
              &gt;
            </span>
            <span
              className={`font-mono ${
                isDark ? 'text-[#f3bbc8]' : 'text-[#8f4458]'
              }`}
            >
              Software Engineer | Full-Stack Developer
            </span>
          </div>

          {/* Short introduction */}
          <p
            className={`text-base sm:text-lg max-w-2xl leading-relaxed mb-8 ${
              isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'
            }`}
          >
            &ldquo;{personalInfo.headline}&rdquo;
          </p>

          {/* Quick Credential Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-xl mb-9">
            <div
              className={`p-3 rounded-xl border flex items-center gap-3 ${
                isDark
                  ? 'bg-[#21171d]/80 border-[#382831]'
                  : 'bg-white border-[#ebd6dc] shadow-sm'
              }`}
            >
              <div
                className={`p-2 rounded-lg ${
                  isDark ? 'bg-[#c47488]/15 text-[#e299ab]' : 'bg-[#fbf0f3] text-[#b86278]'
                }`}
              >
                <Briefcase className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className={`text-xs font-bold leading-tight ${isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'}`}>
                  CBL Intern
                </span>
                <span className={`text-[11px] ${isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'}`}>
                  Enterprise APIs
                </span>
              </div>
            </div>

            <div
              className={`p-3 rounded-xl border flex items-center gap-3 ${
                isDark
                  ? 'bg-[#21171d]/80 border-[#382831]'
                  : 'bg-white border-[#ebd6dc] shadow-sm'
              }`}
            >
              <div
                className={`p-2 rounded-lg ${
                  isDark ? 'bg-[#8e5572]/25 text-[#d9a8c0]' : 'bg-[#f6ecf2] text-[#8e5572]'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className={`text-xs font-bold leading-tight ${isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'}`}>
                  BSc (Hons) IT
                </span>
                <span className={`text-[11px] ${isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'}`}>
                  SLIIT SE Major
                </span>
              </div>
            </div>

            <div
              className={`p-3 rounded-xl border col-span-2 sm:col-span-1 flex items-center gap-3 ${
                isDark
                  ? 'bg-[#21171d]/80 border-[#382831]'
                  : 'bg-white border-[#ebd6dc] shadow-sm'
              }`}
            >
              <div
                className={`p-2 rounded-lg ${
                  isDark ? 'bg-[#c47488]/15 text-[#e299ab]' : 'bg-[#fbf0f3] text-[#b86278]'
                }`}
              >
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className={`text-xs font-bold leading-tight ${isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'}`}>
                  AI &amp; CV
                </span>
                <span className={`text-[11px] ${isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'}`}>
                  Multimodal Tech
                </span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 mb-10">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#c47488] via-[#b86278] to-[#9b4b63] text-white shadow-lg shadow-[#c47488]/25 hover:shadow-[#c47488]/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#c47488]"
            >
              <span>View My Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm border transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#c47488] ${
                isDark
                  ? 'border-[#382831] bg-[#21171d] hover:bg-[#2a1d24] text-[#faf3f5]'
                  : 'border-[#e4cad1] bg-white hover:bg-[#fbf0f3] text-[#26191f] shadow-sm'
              }`}
            >
              <Mail className={`w-4 h-4 ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`} />
              <span>Contact Me</span>
            </a>

            <button
              onClick={onOpenCVModal}
              className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm border transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#c47488] ${
                isDark
                  ? 'border-[#382831] bg-[#1b1217] hover:bg-[#2a1d24] text-[#e299ab]'
                  : 'border-[#edd9df] bg-[#fbf0f3] hover:bg-[#f5e0e6] text-[#8f4458]'
              }`}
            >
              <FileDown className="w-4 h-4" />
              <span>Download CV</span>
            </button>
          </div>

          {/* Social Links & Hub Badges */}
          <div className="flex items-center gap-3.5">
            <span
              className={`text-xs font-mono uppercase tracking-wider ${
                isDark ? 'text-[#9e848d]' : 'text-[#8a7079]'
              }`}
            >
              Connect:
            </span>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className={`p-2.5 rounded-lg border transition-all duration-200 ${
                isDark
                  ? 'border-[#382831] bg-[#21171d] text-[#cbb6be] hover:text-white hover:border-[#c47488]'
                  : 'border-[#ebd6dc] bg-white text-[#5e4b53] hover:text-[#8f4458] hover:border-[#c47488] shadow-sm'
              }`}
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.dockerHub}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Docker Hub Profile"
              className={`p-2.5 rounded-lg border transition-all duration-200 ${
                isDark
                  ? 'border-[#382831] bg-[#21171d] text-[#cbb6be] hover:text-white hover:border-[#c47488]'
                  : 'border-[#ebd6dc] bg-white text-[#5e4b53] hover:text-[#8f4458] hover:border-[#c47488] shadow-sm'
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
              className={`p-2.5 rounded-lg border transition-all duration-200 ${
                isDark
                  ? 'border-[#382831] bg-[#21171d] text-[#cbb6be] hover:text-white hover:border-[#c47488]'
                  : 'border-[#ebd6dc] bg-white text-[#5e4b53] hover:text-[#8f4458] hover:border-[#c47488] shadow-sm'
              }`}
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email Jeewanthi"
              className={`p-2.5 rounded-lg border transition-all duration-200 ${
                isDark
                  ? 'border-[#382831] bg-[#21171d] text-[#cbb6be] hover:text-white hover:border-[#c47488]'
                  : 'border-[#ebd6dc] bg-white text-[#5e4b53] hover:text-[#8f4458] hover:border-[#c47488] shadow-sm'
              }`}
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Modern Editorial Portrait Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative z-10 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[390px]">
            {/* Ambient Dusty Pink Glow Aura */}
            <div
              className={`absolute -inset-4 rounded-[36px] blur-2xl transition duration-700 ${
                isDark
                  ? 'bg-gradient-to-tr from-[#c47488]/30 via-[#9b4b63]/20 to-[#d9a8c0]/20'
                  : 'bg-gradient-to-tr from-[#ecc7d1]/80 via-[#f5dce2]/75 to-[#e3c0ca]/70'
              }`}
            />

            {/* Subtle Decorative Offset Backdrop Frame */}
            <div
              aria-hidden="true"
              className={`hidden sm:block absolute -top-3 -right-3 w-full h-full rounded-[30px] border transition-colors ${
                isDark
                  ? 'border-[#c47488]/25 bg-[#21171d]/40'
                  : 'border-[#e3c0ca] bg-[#fbf0f3]/70'
              }`}
            />

            {/* Main Glassmorphic Portrait Card */}
            <div
              className={`relative rounded-[28px] border p-3 shadow-2xl transition-all duration-300 group ${
                isDark
                  ? 'bg-[#21171d]/90 border-[#3d2b35] shadow-black/50'
                  : 'bg-white/95 border-[#ebd6dc] shadow-[#c47488]/15'
              }`}
            >
              {/* Image Container */}
              <div className="relative aspect-[4/4.6] w-full rounded-[20px] overflow-hidden">
                <img
                  src={profilePhoto}
                  alt="Jeewanthi Kumarasekara — Software Engineer"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_14%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                {/* Soft Bottom Gradient Scrim for Legible Glass Caption */}
                <div
                  className={`absolute inset-x-0 bottom-0 h-32 pointer-events-none ${
                    isDark
                      ? 'bg-gradient-to-t from-[#160f13]/90 via-[#160f13]/45 to-transparent'
                      : 'bg-gradient-to-t from-[#26191f]/70 via-[#26191f]/25 to-transparent'
                  }`}
                />

                {/* Top-Left Subtle Engineering Pill */}
                <div className="absolute top-3.5 left-3.5">
                  <div
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium backdrop-blur-md border shadow-sm ${
                      isDark
                        ? 'bg-[#160f13]/75 border-[#c47488]/35 text-[#f3bbc8]'
                        : 'bg-white/85 border-[#ebd6dc] text-[#8f4458]'
                    }`}
                  >
                    <Terminal className="w-3 h-3" />
                    <span>@jeewa-hash</span>
                  </div>
                </div>

                {/* Bottom Frosted Identity Strip */}
                <div className="absolute inset-x-3.5 bottom-3.5">
                  <div
                    className={`px-4 py-3 rounded-2xl backdrop-blur-md border flex items-center justify-between gap-3 shadow-lg ${
                      isDark
                        ? 'bg-[#1b1217]/80 border-[#c47488]/30 text-[#faf3f5]'
                        : 'bg-white/88 border-white/70 text-[#26191f]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate leading-tight">
                        Jeewanthi Kumarasekara
                      </p>
                      <p
                        className={`text-[11px] font-mono truncate mt-0.5 ${
                          isDark ? 'text-[#e299ab]' : 'text-[#8f4458]'
                        }`}
                      >
                        Full-Stack • Enterprise &amp; AI
                      </p>
                    </div>
                    <span
                      className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold ${
                        isDark
                          ? 'bg-[#4e8c75]/25 text-[#9ad6bf] border border-[#4e8c75]/40'
                          : 'bg-[#eef7f3] text-[#356c58] border border-[#c4dfd4]'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>SLIIT SE</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Minimal Developer Spec Footer Strip */}
              <div
                className={`mt-3 px-3 py-2 rounded-xl flex items-center justify-between text-[11px] font-mono border ${
                  isDark
                    ? 'bg-[#160f13]/80 border-[#382831] text-[#cbb6be]'
                    : 'bg-[#fbf2f4] border-[#f0dce2] text-[#6e5760]'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#4e8c75]" />
                  <span>CBL Intern &apos;25–&apos;26</span>
                </span>
                <span className={isDark ? 'text-[#e299ab]' : 'text-[#9b4b63] font-semibold'}>
                  Colombo, LK
                </span>
              </div>
            </div>

            {/* Floating Micro-Badge (Bottom-Left Desktop Accent) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className={`hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border shadow-lg backdrop-blur-md absolute -left-8 top-1/3 ${
                isDark
                  ? 'bg-[#21171d]/90 border-[#c47488]/35 text-[#faf3f5]'
                  : 'bg-white/95 border-[#ebd6dc] text-[#26191f]'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  isDark ? 'bg-[#c47488]/20 text-[#f3bbc8]' : 'bg-[#fbf0f3] text-[#b86278]'
                }`}
              >
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="leading-tight">
                <span className="text-[11px] font-bold block">Clean Engineering</span>
                <span
                  className={`text-[10px] font-mono ${
                    isDark ? 'text-[#cbb6be]' : 'text-[#7c646d]'
                  }`}
                >
                  Web • Mobile • AI
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
