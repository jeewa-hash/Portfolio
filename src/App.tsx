import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Research } from './components/Research';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CVModal } from './components/CVModal';
import { BackgroundCanvas } from './components/BackgroundCanvas';

export const App: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('jk-portfolio-theme');
    if (saved) return saved === 'dark';
    return false; // Default to Light & Dusty Pink theme
  });

  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      localStorage.setItem('jk-portfolio-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      localStorage.setItem('jk-portfolio-theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen relative selection:bg-[#c47488]/25 selection:text-[#77394a] transition-colors duration-300 ${
          isDark ? 'bg-[#160f13] text-[#faf3f5]' : 'bg-[#fdf8f9] text-[#26191f]'
        }`}
      >
        {/* Dynamic Animated Canvas Background */}
        <BackgroundCanvas isDark={isDark} />

        {/* Navigation Header */}
        <Navbar
          isDark={isDark}
          toggleTheme={toggleTheme}
          onOpenCVModal={() => setCvModalOpen(true)}
        />

        {/* Main Content Area */}
        <main id="main-content" className="relative z-10 focus:outline-none">
          {/* 01. Hero Section */}
          <Hero isDark={isDark} onOpenCVModal={() => setCvModalOpen(true)} />

          {/* 02. About Me */}
          <About isDark={isDark} />

          {/* 03. Technical Skills */}
          <Skills isDark={isDark} />

          {/* 04. Professional Experience */}
          <Experience isDark={isDark} />

          {/* 05. Featured Projects */}
          <Projects isDark={isDark} />

          {/* 06. Education */}
          <Education isDark={isDark} />

          {/* 07. Research & Publications */}
          <Research isDark={isDark} />

          {/* 08. Contact Section */}
          <Contact isDark={isDark} />
        </main>

        {/* Footer */}
        <Footer isDark={isDark} />

        {/* Printable / Downloadable CV Modal */}
        <CVModal
          isOpen={cvModalOpen}
          onClose={() => setCvModalOpen(false)}
          isDark={isDark}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
