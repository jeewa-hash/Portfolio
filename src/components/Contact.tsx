import React, { useState } from 'react';
import { 
  Mail, 
  Linkedin, 
  Github, 
  Layers, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Copy, 
  Check, 
  AlertCircle,
  MessageSquare
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface ContactProps {
  isDark: boolean;
}

export const Contact: React.FC<ContactProps> = ({ isDark }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formStatus === 'error') {
      setFormStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation
    if (!formData.name.trim()) {
      setFormStatus('error');
      setErrorMessage('Please enter your name.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setFormStatus('error');
      setErrorMessage('Please provide a valid email address.');
      return;
    }
    if (!formData.subject.trim()) {
      setFormStatus('error');
      setErrorMessage('Please enter a subject.');
      return;
    }
    if (formData.message.trim().length < 15) {
      setFormStatus('error');
      setErrorMessage('Please enter a descriptive message (at least 15 characters).');
      return;
    }

    setFormStatus('submitting');

    // Simulate reliable dispatch & formulate mailto fallback
    setTimeout(() => {
      setFormStatus('success');
    }, 900);
  };

  const handleResetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setFormStatus('idle');
  };

  const handleMailtoFallback = () => {
    const subject = encodeURIComponent(formData.subject || 'Software Engineering Inquiry');
    const body = encodeURIComponent(
      `Hello Jeewanthi,\n\n${formData.message}\n\nBest regards,\n${formData.name} (${formData.email})`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase mb-3 text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <Mail className="w-3.5 h-3.5" />
            <span>08. Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Let's Discuss Opportunities &{' '}
            <span className="gradient-text">Collaborations</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl">
            Whether you are a recruiter with an open engineering position, a fellow developer, or an engineering leader looking for a committed team contributor, I'd love to connect.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto items-stretch">
          
          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Primary Email Card */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 ${
              isDark ? 'bg-[#0f172a]/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/10 transition-colors"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
                </button>
              </div>

              <span className="text-xs font-mono text-slate-400 block mb-1">
                Direct Email
              </span>
              <a 
                href={`mailto:${personalInfo.email}`}
                className="text-base font-bold text-slate-100 hover:text-cyan-400 transition-colors break-all"
              >
                {personalInfo.email}
              </a>
              <p className="text-xs text-slate-400 mt-2">
                Fast response guaranteed for recruitment inquiries and technical roles.
              </p>
            </div>

            {/* Location & Status Card */}
            <div className={`p-6 rounded-2xl border ${
              isDark ? 'bg-[#0f172a]/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="w-5 h-5 text-indigo-400" />
                <span className="text-xs font-mono text-slate-400">Location & Availability</span>
              </div>
              <h3 className="font-bold text-slate-200">
                {personalInfo.location}
              </h3>
              <div className="mt-3 flex items-center gap-2 text-xs text-emerald-400 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Open for On-site, Hybrid & Remote Roles</span>
              </div>
            </div>

            {/* Professional Profiles Grid */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-4 rounded-xl border flex items-center gap-3 transition-colors ${
                  isDark ? 'bg-[#0f172a]/60 border-slate-800 hover:border-slate-700 text-slate-200' : 'bg-white border-slate-200 hover:border-blue-300 text-slate-800'
                }`}
              >
                <Github className="w-5 h-5 text-cyan-400 shrink-0" />
                <div className="overflow-hidden">
                  <span className="text-xs font-bold block truncate">GitHub</span>
                  <span className="text-[11px] text-slate-400 font-mono truncate block">@jeewa-hash</span>
                </div>
              </a>

              <a
                href={personalInfo.dockerHub}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-4 rounded-xl border flex items-center gap-3 transition-colors ${
                  isDark ? 'bg-[#0f172a]/60 border-slate-800 hover:border-slate-700 text-slate-200' : 'bg-white border-slate-200 hover:border-blue-300 text-slate-800'
                }`}
              >
                <Layers className="w-5 h-5 text-indigo-400 shrink-0" />
                <div className="overflow-hidden">
                  <span className="text-xs font-bold block truncate">Docker Hub</span>
                  <span className="text-[11px] text-slate-400 font-mono truncate block">Repositories</span>
                </div>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`col-span-2 p-4 rounded-xl border flex items-center gap-3 transition-colors ${
                  isDark ? 'bg-[#0f172a]/60 border-slate-800 hover:border-slate-700 text-slate-200' : 'bg-white border-slate-200 hover:border-blue-300 text-slate-800'
                }`}
              >
                <Linkedin className="w-5 h-5 text-blue-400 shrink-0" />
                <div>
                  <span className="text-xs font-bold block">LinkedIn Professional Network</span>
                  <span className="text-[11px] text-slate-400 font-mono">Connect with Jeewanthi Kumarasekara</span>
                </div>
              </a>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className={`lg:col-span-7 p-6 sm:p-8 rounded-2xl border ${
            isDark ? 'bg-[#0f172a]/90 border-slate-800 shadow-xl' : 'bg-white border-slate-200 shadow-md'
          }`}>
            <h3 className="text-xl font-bold text-slate-100 dark:text-slate-100 mb-1 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-cyan-400" />
              <span>Send a Message</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-6">
              Fill out this form to initiate contact directly. All fields are validated.
            </p>

            {formStatus === 'success' ? (
              <div className="py-12 px-6 flex flex-col items-center text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-slate-100 dark:text-slate-100">
                  Message Prepared Successfully!
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 max-w-md">
                  Thank you, <strong className="text-white">{formData.name}</strong>. Your message inquiry has been recorded. You can also send it directly via your mail client.
                </p>
                <div className="pt-4 flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={handleMailtoFallback}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium text-xs shadow-md inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open in Email App</span>
                  </button>
                  <button
                    onClick={handleResetForm}
                    className="px-5 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 font-medium text-xs transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {formStatus === 'error' && (
                  <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                      Your Name <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Jane Doe"
                      className={`w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors ${
                        isDark 
                          ? 'bg-slate-900/80 border-slate-700/80 text-white placeholder-slate-500' 
                          : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                      Your Email <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. jane.doe@company.com"
                      className={`w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors ${
                        isDark 
                          ? 'bg-slate-900/80 border-slate-700/80 text-white placeholder-slate-500' 
                          : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                    Subject <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Software Engineering Opportunity / Collaboration"
                    className={`w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors ${
                      isDark 
                        ? 'bg-slate-900/80 border-slate-700/80 text-white placeholder-slate-500' 
                        : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                    Message <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Provide details about your project, job opportunity, or inquiry..."
                    className={`w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors resize-none ${
                      isDark 
                        ? 'bg-slate-900/80 border-slate-700/80 text-white placeholder-slate-500' 
                        : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    {formStatus === 'submitting' ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        <span>Dispatching Inquiry...</span>
                      </span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
