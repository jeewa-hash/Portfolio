import React, { useEffect } from 'react';
import {
  X,
  FileDown,
  Printer,
  Briefcase,
  GraduationCap,
  Code,
  Mail,
  MapPin,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo, experienceData, educationData, researchData } from '../data/portfolioData';
import profilePhoto from '../assets/profile.jpg';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose, isDark }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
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
            className={`relative w-full max-w-4xl rounded-2xl border shadow-2xl overflow-hidden z-10 my-8 max-h-[92vh] flex flex-col ${
              isDark
                ? 'bg-[#21171d] border-[#3d2b35] text-[#faf3f5]'
                : 'bg-white border-[#ebd6dc] text-[#26191f]'
            }`}
          >
            {/* Modal Top Bar */}
            <div
              className={`p-5 border-b flex items-center justify-between gap-4 ${
                isDark ? 'bg-[#1b1217] border-[#382831]' : 'bg-[#fbf2f4] border-[#ebd6dc]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    isDark ? 'bg-[#c47488]/15 text-[#e299ab]' : 'bg-white text-[#b86278] border border-[#ebd6dc]'
                  }`}
                >
                  <FileDown className="w-5 h-5" />
                </div>
                <div>
                  <h3 id="cv-modal-title" className="text-base font-bold leading-tight">
                    Curriculum Vitae — Jeewanthi Kumarasekara
                  </h3>
                  <p
                    className={`text-xs font-mono ${
                      isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                    }`}
                  >
                    Software Engineer • BSc (Hons) IT (SLIIT)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-[#c47488] to-[#a8556b] text-white shadow hover:scale-[1.02] transition-transform"
                  title="Print or Save as PDF"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>

                <button
                  onClick={onClose}
                  className={`p-1.5 rounded-lg border transition-colors ${
                    isDark
                      ? 'border-[#382831] bg-[#21171d] text-[#cbb6be] hover:text-white'
                      : 'border-[#ebd6dc] bg-white text-[#5e4b53] hover:text-[#26191f]'
                  }`}
                  aria-label="Close CV Modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Printable / Viewable CV Sheet */}
            <div id="cv-printable-area" className="p-6 sm:p-10 overflow-y-auto space-y-8 text-sm leading-relaxed">
              {/* Header Contact Info */}
              <div
                className={`border-b pb-6 flex flex-col sm:flex-row sm:items-center gap-5 ${
                  isDark ? 'border-[#382831]' : 'border-[#ebd6dc]'
                }`}
              >
                <img
                  src={profilePhoto}
                  alt={personalInfo.name}
                  className={`w-20 h-20 rounded-2xl object-cover object-[50%_14%] shrink-0 border-2 shadow-sm ${
                    isDark ? 'border-[#c47488]/40' : 'border-[#e3c0ca]'
                  }`}
                />
                <div className="min-w-0">
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {personalInfo.name}
                  </h1>
                  <p
                    className={`text-base font-semibold font-mono mt-1 ${
                      isDark ? 'text-[#e299ab]' : 'text-[#b86278]'
                    }`}
                  >
                    {personalInfo.title}
                  </p>
                  <div
                    className={`mt-3 flex flex-wrap items-center gap-4 text-xs font-mono ${
                      isDark ? 'text-[#cbb6be]' : 'text-[#6e5760]'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 opacity-75" />
                      {personalInfo.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 opacity-75" />
                      {personalInfo.email}
                    </span>
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noreferrer"
                      className={`hover:underline ${isDark ? 'text-[#f3bbc8]' : 'text-[#9b4b63]'}`}
                    >
                      github.com/jeewa-hash
                    </a>
                    <a
                      href={personalInfo.dockerHub}
                      target="_blank"
                      rel="noreferrer"
                      className={`hover:underline ${isDark ? 'text-[#d9a8c0]' : 'text-[#8e5572]'}`}
                    >
                      hub.docker.com/u/jeewanthikumarasekara
                    </a>
                  </div>
                </div>
              </div>

              {/* Professional Summary */}
              <div>
                <h2
                  className={`text-xs font-mono uppercase tracking-wider mb-2 font-bold ${
                    isDark ? 'text-[#e299ab]' : 'text-[#9b4b63]'
                  }`}
                >
                  Professional Summary
                </h2>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isDark ? 'text-[#d8c4cb]' : 'text-[#4f3d44]'
                  }`}
                >
                  Software Engineering graduate from the Sri Lanka Institute of Information Technology (SLIIT) with 6 months of enterprise software internship experience at Ceylon Biscuits Limited (CBL). Skilled in developing secure REST APIs, architecting PostgreSQL and MongoDB databases, building responsive React and React Native client applications, and deploying containerized services with Docker. Research background in computer vision (EfficientNet, CLIP, OpenCV) and multimodal AI integration.
                </p>
              </div>

              {/* Industry Experience */}
              <div>
                <h2
                  className={`text-xs font-mono uppercase tracking-wider mb-3 font-bold flex items-center gap-2 ${
                    isDark ? 'text-[#e299ab]' : 'text-[#9b4b63]'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Professional Experience</span>
                </h2>
                {experienceData.map((exp, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <h3 className="font-bold text-base">
                        {exp.role} —{' '}
                        <span className={isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}>
                          {exp.company}
                        </span>
                      </h3>
                      <span
                        className={`text-xs font-mono ${
                          isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                        }`}
                      >
                        {exp.period} ({exp.duration}) | {exp.location}
                      </span>
                    </div>
                    <ul className="space-y-1.5 pt-1">
                      {exp.contributions.map((c, cIdx) => (
                        <li
                          key={cIdx}
                          className={`flex items-start gap-2 text-xs ${
                            isDark ? 'text-[#d8c4cb]' : 'text-[#4f3d44]'
                          }`}
                        >
                          <span className="text-[#c47488] mt-0.5">•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                    <div
                      className={`pt-2 text-xs font-mono ${
                        isDark ? 'text-[#b89fa8]' : 'text-[#6e5760]'
                      }`}
                    >
                      <span className="font-semibold">Technologies:</span> {exp.technologies.join(', ')}
                    </div>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div>
                <h2
                  className={`text-xs font-mono uppercase tracking-wider mb-3 font-bold flex items-center gap-2 ${
                    isDark ? 'text-[#e299ab]' : 'text-[#9b4b63]'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </h2>
                {educationData.map((edu, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <h3 className="font-bold text-base">
                        {edu.degree} — {edu.specialization}
                      </h3>
                      <span
                        className={`text-xs font-mono ${
                          isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                        }`}
                      >
                        {edu.period} | {edu.location}
                      </span>
                    </div>
                    <p
                      className={`text-xs font-semibold ${
                        isDark ? 'text-[#e299ab]' : 'text-[#b86278]'
                      }`}
                    >
                      {edu.institution}
                    </p>
                    <div className={`text-xs pt-1 ${isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'}`}>
                      <strong className={isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'}>
                        Key Coursework:
                      </strong>{' '}
                      {edu.coreModules.join(', ')}
                    </div>
                  </div>
                ))}
              </div>

              {/* Research & Publications */}
              <div>
                <h2
                  className={`text-xs font-mono uppercase tracking-wider mb-2 font-bold ${
                    isDark ? 'text-[#e299ab]' : 'text-[#9b4b63]'
                  }`}
                >
                  Research &amp; Capstone
                </h2>
                <div className="space-y-1">
                  <h3 className="text-xs sm:text-sm font-bold">&ldquo;{researchData.title}&rdquo;</h3>
                  <p className={`text-xs ${isDark ? 'text-[#b89fa8]' : 'text-[#6e5760]'}`}>
                    SLIIT Faculty of Computing • Status:{' '}
                    <span className={isDark ? 'text-[#f3bbc8]' : 'text-[#9b4b63] font-medium'}>
                      {researchData.status}
                    </span>
                  </p>
                  <p className={`text-xs pt-1 ${isDark ? 'text-[#d8c4cb]' : 'text-[#4f3d44]'}`}>
                    Engineered multimodal deep learning pipeline with EfficientNet and CLIP to categorize informal craftsmanship portfolios and automate skill-tagging.
                  </p>
                </div>
              </div>

              {/* Technical Skills Summary */}
              <div>
                <h2
                  className={`text-xs font-mono uppercase tracking-wider mb-3 font-bold flex items-center gap-2 ${
                    isDark ? 'text-[#e299ab]' : 'text-[#9b4b63]'
                  }`}
                >
                  <Code className="w-4 h-4" />
                  <span>Technical Skills</span>
                </h2>
                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs ${
                    isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'
                  }`}
                >
                  <div>
                    <span className={`font-semibold ${isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'}`}>
                      Languages:
                    </span>{' '}
                    Java, JavaScript (ES6+), PHP, Python, SQL
                  </div>
                  <div>
                    <span className={`font-semibold ${isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'}`}>
                      Frontend:
                    </span>{' '}
                    React, React Native, Expo, HTML5, CSS3/Tailwind
                  </div>
                  <div>
                    <span className={`font-semibold ${isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'}`}>
                      Backend:
                    </span>{' '}
                    Node.js, Express.js, PHP CodeIgniter, REST APIs
                  </div>
                  <div>
                    <span className={`font-semibold ${isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'}`}>
                      Databases:
                    </span>{' '}
                    PostgreSQL, MongoDB
                  </div>
                  <div>
                    <span className={`font-semibold ${isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'}`}>
                      AI / ML:
                    </span>{' '}
                    TensorFlow, EfficientNet, OpenCV, CLIP, OCR, GenAI
                  </div>
                  <div>
                    <span className={`font-semibold ${isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'}`}>
                      Tools:
                    </span>{' '}
                    Git, GitHub, Docker, Postman, VS Code, DBeaver
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Bottom Controls */}
            <div
              className={`p-4 border-t flex items-center justify-between text-xs ${
                isDark ? 'bg-[#1b1217] border-[#382831]' : 'bg-[#fbf2f4] border-[#ebd6dc]'
              }`}
            >
              <span className={`font-mono ${isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'}`}>
                Verified Software Engineering Candidate
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrint}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-semibold transition-colors ${
                    isDark
                      ? 'bg-[#c47488]/15 text-[#f3bbc8] border-[#c47488]/30 hover:bg-[#c47488]/25'
                      : 'bg-white text-[#8f4458] border-[#e3c0ca] hover:bg-[#fbf0f3]'
                  }`}
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Download PDF</span>
                </button>
                <button
                  onClick={onClose}
                  className={`px-3 py-1.5 rounded-lg border transition-colors ${
                    isDark
                      ? 'border-[#382831] hover:bg-[#2a1d24] text-[#cbb6be]'
                      : 'border-[#ebd6dc] bg-white hover:bg-[#fdf8f9] text-[#5e4b53]'
                  }`}
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
