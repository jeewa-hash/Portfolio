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
  MessageSquare,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';

interface ContactProps {
  isDark: boolean;
}

export const Contact: React.FC<ContactProps> = ({ isDark }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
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
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formStatus === 'error') {
      setFormStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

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

    setTimeout(() => {
      setFormStatus('success');
    }, 800);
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

  const inputClasses = `w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#c47488] transition-colors ${
    isDark
      ? 'bg-[#160f13] border-[#382831] text-[#faf3f5] placeholder-[#7c646d]'
      : 'bg-[#fdf8f9] border-[#e6ced5] text-[#26191f] placeholder-[#9e848d]'
  }`;

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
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
            <Mail className="w-3.5 h-3.5" />
            <span>08. Get In Touch</span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
              isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
            }`}
          >
            Let&apos;s Discuss Opportunities &amp;{' '}
            <span className="gradient-text">Collaborations</span>
          </h2>
          <p
            className={`mt-4 text-base sm:text-lg max-w-2xl ${
              isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'
            }`}
          >
            Whether you are a recruiter with an open software engineering role, a collaborator, or an engineering leader, I would be delighted to connect.
          </p>
        </MotionReveal>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto items-stretch">
          {/* Left Column: Contact Cards & Info */}
          <MotionReveal delay={0.05} className="lg:col-span-5 flex flex-col justify-between gap-5">
            {/* Primary Email Card */}
            <div
              className={`p-6 rounded-2xl border transition-all duration-300 ${
                isDark
                  ? 'bg-[#21171d]/85 border-[#382831]'
                  : 'bg-white border-[#ebd6dc] shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isDark ? 'bg-[#c47488]/15 text-[#e299ab]' : 'bg-[#fbf0f3] text-[#b86278]'
                  }`}
                >
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono border transition-colors ${
                    isDark
                      ? 'text-[#f3bbc8] border-[#c47488]/30 hover:bg-[#c47488]/15'
                      : 'text-[#8f4458] border-[#e3c0ca] hover:bg-[#fbf0f3]'
                  }`}
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-[#4e8c75]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
                </button>
              </div>

              <span
                className={`text-xs font-mono block mb-1 ${
                  isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                }`}
              >
                Direct Email
              </span>
              <a
                href={`mailto:${personalInfo.email}`}
                className={`text-base font-bold transition-colors break-all ${
                  isDark
                    ? 'text-[#faf3f5] hover:text-[#e299ab]'
                    : 'text-[#26191f] hover:text-[#a84d66]'
                }`}
              >
                {personalInfo.email}
              </a>
              <p className={`text-xs mt-2 ${isDark ? 'text-[#b89fa8]' : 'text-[#6e5760]'}`}>
                Prompt response for recruitment inquiries and technical collaborations.
              </p>
            </div>

            {/* Location & Status Card */}
            <div
              className={`p-6 rounded-2xl border ${
                isDark
                  ? 'bg-[#21171d]/85 border-[#382831]'
                  : 'bg-white border-[#ebd6dc] shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <MapPin className={`w-5 h-5 ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`} />
                <span
                  className={`text-xs font-mono ${
                    isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                  }`}
                >
                  Location &amp; Availability
                </span>
              </div>
              <h3 className={`font-bold ${isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'}`}>
                {personalInfo.location}
              </h3>
              <div
                className={`mt-3 flex items-center gap-2 text-xs font-mono ${
                  isDark ? 'text-[#9ad6bf]' : 'text-[#356c58]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#4e8c75] animate-pulse" />
                <span>Open for On-site, Hybrid &amp; Remote Roles</span>
              </div>
            </div>

            {/* Professional Profiles Grid */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-4 rounded-xl border flex items-center gap-3 transition-colors ${
                  isDark
                    ? 'bg-[#21171d]/80 border-[#382831] hover:border-[#c47488] text-[#faf3f5]'
                    : 'bg-white border-[#ebd6dc] hover:border-[#c47488] text-[#26191f] shadow-sm'
                }`}
              >
                <Github className={`w-5 h-5 shrink-0 ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`} />
                <div className="overflow-hidden">
                  <span className="text-xs font-bold block truncate">GitHub</span>
                  <span
                    className={`text-[11px] font-mono truncate block ${
                      isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                    }`}
                  >
                    @jeewa-hash
                  </span>
                </div>
              </a>

              <a
                href={personalInfo.dockerHub}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-4 rounded-xl border flex items-center gap-3 transition-colors ${
                  isDark
                    ? 'bg-[#21171d]/80 border-[#382831] hover:border-[#c47488] text-[#faf3f5]'
                    : 'bg-white border-[#ebd6dc] hover:border-[#c47488] text-[#26191f] shadow-sm'
                }`}
              >
                <Layers className={`w-5 h-5 shrink-0 ${isDark ? 'text-[#d9a8c0]' : 'text-[#8e5572]'}`} />
                <div className="overflow-hidden">
                  <span className="text-xs font-bold block truncate">Docker Hub</span>
                  <span
                    className={`text-[11px] font-mono truncate block ${
                      isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                    }`}
                  >
                    Repositories
                  </span>
                </div>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`col-span-2 p-4 rounded-xl border flex items-center gap-3 transition-colors ${
                  isDark
                    ? 'bg-[#21171d]/80 border-[#382831] hover:border-[#c47488] text-[#faf3f5]'
                    : 'bg-white border-[#ebd6dc] hover:border-[#c47488] text-[#26191f] shadow-sm'
                }`}
              >
                <Linkedin className={`w-5 h-5 shrink-0 ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`} />
                <div>
                  <span className="text-xs font-bold block">LinkedIn Professional Network</span>
                  <span
                    className={`text-[11px] font-mono ${
                      isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                    }`}
                  >
                    Connect with Jeewanthi Kumarasekara
                  </span>
                </div>
              </a>
            </div>
          </MotionReveal>

          {/* Right Column: Contact Form */}
          <MotionReveal delay={0.1} className="lg:col-span-7">
            <div
              className={`p-6 sm:p-8 rounded-2xl border h-full ${
                isDark
                  ? 'bg-[#21171d]/90 border-[#382831] shadow-xl'
                  : 'bg-white border-[#ebd6dc] shadow-sm'
              }`}
            >
              <h3
                className={`text-xl font-bold mb-1 flex items-center gap-2 ${
                  isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'
                }`}
              >
                <MessageSquare className={`w-5 h-5 ${isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}`} />
                <span>Send a Message</span>
              </h3>
              <p className={`text-xs sm:text-sm mb-6 ${isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'}`}>
                Fill out this form to draft and initiate contact directly. All fields are validated.
              </p>

              {formStatus === 'success' ? (
                <div className="py-12 px-6 flex flex-col items-center text-center space-y-4">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center border ${
                      isDark
                        ? 'bg-[#4e8c75]/20 text-[#9ad6bf] border-[#4e8c75]/40'
                        : 'bg-[#eef7f3] text-[#356c58] border-[#c4dfd4]'
                    }`}
                  >
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className={`text-lg font-bold ${isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'}`}>
                    Message Ready to Send!
                  </h4>
                  <p className={`text-xs sm:text-sm max-w-md ${isDark ? 'text-[#cbb6be]' : 'text-[#5e4b53]'}`}>
                    Thank you,{' '}
                    <strong className={isDark ? 'text-white' : 'text-[#26191f]'}>
                      {formData.name}
                    </strong>
                    . Click below to open this pre-filled message in your email client, or send another note.
                  </p>
                  <div className="pt-4 flex flex-wrap gap-3 justify-center">
                    <button
                      onClick={handleMailtoFallback}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#c47488] to-[#a8556b] text-white font-medium text-xs shadow-md inline-flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email App</span>
                    </button>
                    <button
                      onClick={handleResetForm}
                      className={`px-5 py-2.5 rounded-xl border font-medium text-xs transition-colors ${
                        isDark
                          ? 'border-[#382831] hover:bg-[#2a1d24] text-[#cbb6be]'
                          : 'border-[#ebd6dc] hover:bg-[#fbf0f3] text-[#5e4b53]'
                      }`}
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {formStatus === 'error' && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                          isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                        }`}
                      >
                        Your Name <span className="text-[#c47488]">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Jane Doe"
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                          isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                        }`}
                      >
                        Your Email <span className="text-[#c47488]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. jane.doe@company.com"
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                        isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                      }`}
                    >
                      Subject <span className="text-[#c47488]">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. Software Engineering Opportunity / Collaboration"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                        isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                      }`}
                    >
                      Message <span className="text-[#c47488]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Provide details about your project, job opportunity, or inquiry..."
                      className={`${inputClasses} resize-none`}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={formStatus === 'submitting'}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#c47488] via-[#b86278] to-[#9b4b63] text-white shadow-lg shadow-[#c47488]/25 hover:shadow-[#c47488]/40 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[#c47488]"
                    >
                      {formStatus === 'submitting' ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Preparing Inquiry...</span>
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
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
