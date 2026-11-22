import React, { useEffect } from 'react';
import { 
  X, 
  FileDown, 
  Printer, 
  Briefcase, 
  GraduationCap, 
  Code, 
  Mail, 
  MapPin
} from 'lucide-react';
import { personalInfo, experienceData, educationData, researchData } from '../data/portfolioData';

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

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
    >
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Content */}
      <div 
        className={`relative w-full max-w-4xl rounded-2xl border shadow-2xl overflow-hidden z-10 my-8 transition-all duration-300 max-h-[92vh] flex flex-col ${
          isDark ? 'bg-[#0f172a] border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        
        {/* Modal Top Bar */}
        <div className={`p-5 border-b flex items-center justify-between gap-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
              <FileDown className="w-5 h-5" />
            </div>
            <div>
              <h3 id="cv-modal-title" className="text-base font-bold leading-tight">
                Curriculum Vitae — Jeewanthi Kumarasekara
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Software Engineer • BSc (Hons) IT (SLIIT)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow hover:scale-[1.02] transition-transform"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className={`p-1.5 rounded-lg border transition-colors ${
                isDark ? 'border-slate-700 bg-slate-800 text-slate-400 hover:text-white' : 'border-slate-300 bg-white text-slate-600 hover:text-slate-900'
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
          <div className="border-b border-slate-700/50 pb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {personalInfo.name}
            </h1>
            <p className="text-base font-semibold text-cyan-400 font-mono mt-1">
              {personalInfo.title}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                {personalInfo.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                {personalInfo.email}
              </span>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">
                github.com/jeewa-hash
              </a>
              <a href={personalInfo.dockerHub} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">
                hub.docker.com/u/jeewanthikumarasekara
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2 font-bold">
              Professional Summary
            </h2>
            <p className="text-slate-300 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
              Software Engineering graduate from the Sri Lanka Institute of Information Technology (SLIIT) with 6 months of enterprise software internship experience at Ceylon Biscuits Limited (CBL). Skilled in developing secure REST APIs, architecting PostgreSQL and MongoDB databases, building responsive React and React Native client applications, and deploying containerized services with Docker. Research background in computer vision (EfficientNet, CLIP, OpenCV) and multimodal AI integration.
            </p>
          </div>

          {/* Industry Experience */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-3 font-bold flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              <span>Professional Experience</span>
            </h2>
            {experienceData.map((exp, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <div>
                    <h3 className="font-bold text-base text-slate-100 dark:text-slate-100">
                      {exp.role} — <span className="text-cyan-400">{exp.company}</span>
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    {exp.period} ({exp.duration}) | {exp.location}
                  </span>
                </div>
                <ul className="space-y-1.5 pt-1">
                  {exp.contributions.map((c, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-2 text-xs text-slate-300 dark:text-slate-300">
                      <span className="text-cyan-400 mt-1">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 text-xs font-mono text-slate-400">
                  <span className="text-slate-500">Technologies:</span> {exp.technologies.join(', ')}
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-3 font-bold flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </h2>
            {educationData.map((edu, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <h3 className="font-bold text-base text-slate-100 dark:text-slate-100">
                    {edu.degree} — {edu.specialization}
                  </h3>
                  <span className="text-xs font-mono text-slate-400">
                    {edu.period} | {edu.location}
                  </span>
                </div>
                <p className="text-xs font-semibold text-cyan-400">
                  {edu.institution}
                </p>
                <div className="text-xs text-slate-400 pt-1">
                  <strong className="text-slate-300">Key Coursework:</strong> {edu.coreModules.join(', ')}
                </div>
              </div>
            ))}
          </div>

          {/* Research & Publications */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2 font-bold">
              Research & Capstone
            </h2>
            <div className="space-y-1">
              <h3 className="text-xs sm:text-sm font-bold text-slate-200">
                "{researchData.title}"
              </h3>
              <p className="text-xs text-slate-400">
                SLIIT Faculty of Computing • Status: <span className="text-amber-400">{researchData.status}</span>
              </p>
              <p className="text-xs text-slate-300 pt-1">
                Engineered multimodal deep learning pipeline with EfficientNet and CLIP to categorize informal craftsmanship portfolios and automate skill-tagging.
              </p>
            </div>
          </div>

          {/* Technical Skills Summary */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-3 font-bold flex items-center gap-2">
              <Code className="w-4 h-4" />
              <span>Technical Skills</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="font-semibold text-slate-200">Languages:</span>{' '}
                <span className="text-slate-400">Java, JavaScript (ES6+), PHP, Python, SQL</span>
              </div>
              <div>
                <span className="font-semibold text-slate-200">Frontend:</span>{' '}
                <span className="text-slate-400">React, React Native, Expo, HTML5, CSS3/Tailwind</span>
              </div>
              <div>
                <span className="font-semibold text-slate-200">Backend:</span>{' '}
                <span className="text-slate-400">Node.js, Express.js, PHP CodeIgniter, REST APIs</span>
              </div>
              <div>
                <span className="font-semibold text-slate-200">Databases:</span>{' '}
                <span className="text-slate-400">PostgreSQL, MongoDB</span>
              </div>
              <div>
                <span className="font-semibold text-slate-200">AI / ML:</span>{' '}
                <span className="text-slate-400">TensorFlow, EfficientNet, OpenCV, CLIP, OCR, GenAI</span>
              </div>
              <div>
                <span className="font-semibold text-slate-200">Tools:</span>{' '}
                <span className="text-slate-400">Git, GitHub, Docker, Postman, VS Code, DBeaver</span>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Bottom Controls */}
        <div className={`p-4 border-t flex items-center justify-between text-xs ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <span className="text-slate-400 font-mono">
            Verified Software Engineering Candidate
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-semibold hover:bg-cyan-500/20"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Download PDF</span>
            </button>
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-300"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
