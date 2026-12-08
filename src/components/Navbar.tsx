import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, FileDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
  onOpenCVModal: () => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme, onOpenCVModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? isDark
            ? 'bg-[#160f13]/85 backdrop-blur-md border-b border-[#382831] shadow-lg shadow-black/25 py-3.5'
            : 'bg-[#fdf8f9]/85 backdrop-blur-md border-b border-[#ebd6dc] shadow-sm shadow-[#c47488]/10 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Monogram */}
          <a
            href="#"
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#c47488] rounded-lg p-1"
            aria-label="Jeewanthi Kumarasekara - Home"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#d98fa2] via-[#c47488] to-[#9b4b63] p-[1px] shadow-md group-hover:scale-105 transition-transform duration-200">
              <div
                className={`w-full h-full rounded-[11px] flex items-center justify-center ${
                  isDark ? 'bg-[#160f13]' : 'bg-white'
                }`}
              >
                <span className="font-mono font-bold text-sm bg-gradient-to-r from-[#b86278] to-[#8e5572] dark:from-[#f3bbc8] dark:to-[#dc8fa3] bg-clip-text text-transparent">
                  JK
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight font-mono transition-colors">
                <span className={isDark ? 'text-[#faf3f5]' : 'text-[#26191f]'}>jeewanthi</span>
                <span className={isDark ? 'text-[#e299ab]' : 'text-[#b86278]'}>.dev</span>
              </span>
              <span
                className={`text-[10px] tracking-wider uppercase font-medium ${
                  isDark ? 'text-[#b89fa8]' : 'text-[#7c646d]'
                }`}
              >
                Software Engineer
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-3.5 py-1.5 text-sm font-medium rounded-full transition-all duration-200 relative ${
                    isActive
                      ? isDark
                        ? 'text-[#f3bbc8] bg-[#c47488]/15 border border-[#c47488]/30 shadow-sm'
                        : 'text-[#8f4458] bg-[#f7e7ec] border border-[#e3c0ca] shadow-sm'
                      : isDark
                        ? 'text-[#cbb6be] hover:text-[#faf3f5] hover:bg-[#2a1d24]'
                        : 'text-[#5e4b53] hover:text-[#26191f] hover:bg-[#f6eaee]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light dusty pink theme' : 'Switch to dark mauve theme'}
              className={`p-2.5 rounded-xl border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#c47488] ${
                isDark
                  ? 'border-[#382831] bg-[#21171d] text-[#f3bbc8] hover:bg-[#2a1d24]'
                  : 'border-[#ebd6dc] bg-white text-[#8f4458] hover:bg-[#fbf0f3] shadow-sm'
              }`}
            >
              {isDark ? (
                <Sun className="w-4 h-4 transition-transform duration-300 hover:rotate-90" />
              ) : (
                <Moon className="w-4 h-4 transition-transform duration-300 -rotate-12 hover:rotate-0" />
              )}
            </button>

            {/* Quick CV Download Modal trigger */}
            <button
              onClick={onOpenCVModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-gradient-to-r from-[#c47488] to-[#a8556b] text-white shadow-md shadow-[#c47488]/25 hover:shadow-lg hover:shadow-[#c47488]/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#c47488]"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Resume / CV</span>
            </button>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={`p-2 rounded-lg border transition-colors ${
                isDark
                  ? 'border-[#382831] bg-[#21171d] text-[#f3bbc8]'
                  : 'border-[#ebd6dc] bg-white text-[#8f4458]'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-[#c47488] ${
                isDark
                  ? 'border-[#382831] bg-[#21171d] text-[#faf3f5]'
                  : 'border-[#ebd6dc] bg-white text-[#26191f]'
              }`}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className={`lg:hidden px-4 pt-3 pb-6 border-b overflow-hidden ${
              isDark
                ? 'bg-[#160f13]/95 backdrop-blur-xl border-[#382831]'
                : 'bg-[#fdf8f9]/95 backdrop-blur-xl border-[#ebd6dc] shadow-xl'
            }`}
          >
            <div className="space-y-1 py-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === item.href.substring(1)
                      ? isDark
                        ? 'bg-[#c47488]/20 text-[#f3bbc8] font-semibold'
                        : 'bg-[#f7e7ec] text-[#8f4458] font-semibold'
                      : isDark
                        ? 'text-[#cbb6be] hover:bg-[#2a1d24] hover:text-white'
                        : 'text-[#5e4b53] hover:bg-[#f5e6ea] hover:text-[#26191f]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-[#ebd6dc] dark:border-[#382831] flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCVModal();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#c47488] to-[#a8556b] text-white font-medium text-sm shadow-md"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Full CV</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
