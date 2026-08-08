import React, { useState } from 'react';
import { FileText, Menu, X, Sparkles, Terminal } from 'lucide-react';

interface HeaderProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenResume, onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-50 sm:px-6 md:px-10 animate-slideDown w-full max-w-7xl mx-auto pt-4 px-4">
      <div className="bg-slate-950/90 backdrop-blur-xl border border-blue-500/20 rounded-3xl p-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between">
          
          {/* Logo & Emblem */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-cyan-500 to-indigo-600 flex items-center justify-center p-[1px] shadow-[0_0_15px_rgba(59,130,246,0.5)] group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                <Terminal className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="text-white font-bold tracking-tight text-base flex items-center gap-2">
                VANI GAYATRI S R
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
              </div>
              <div className="text-xs text-blue-400 font-mono tracking-wider">LBSITW '29 • KTU</div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-cyan-400 transition-colors hover:scale-105 duration-200">About</a>
            <a href="#analytics" className="hover:text-cyan-400 transition-colors hover:scale-105 duration-200 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              Analytics
            </a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors hover:scale-105 duration-200">Skills</a>
            <a href="#certifications" className="hover:text-cyan-400 transition-colors hover:scale-105 duration-200">Certifications</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors hover:scale-105 duration-200">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors hover:scale-105 duration-200">Contact</a>
          </nav>

          {/* Resume CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenResume}
              className="group relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium rounded-xl group bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 hover:from-blue-500 hover:to-cyan-400 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] transition-all duration-300 active:scale-95"
            >
              <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-slate-950 rounded-[10px] group-hover:bg-opacity-0 flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400 group-hover:text-white transition-colors" />
                <span>Resume</span>
              </span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 rounded-xl"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-slate-800 flex flex-col gap-3 text-sm text-slate-300 font-medium animate-fadeSlideIn">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-900 hover:text-cyan-400">About</a>
            <a href="#analytics" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-900 hover:text-cyan-400">Analytics & Skill Metrics</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-900 hover:text-cyan-400">Skills & Tooling</a>
            <a href="#certifications" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-900 hover:text-cyan-400">Certifications</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-900 hover:text-cyan-400">Projects</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-900 hover:text-cyan-400">Contact</a>
            <div className="pt-2 flex gap-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenContact(); }}
                className="w-full py-2.5 text-center bg-blue-600/20 border border-blue-500/40 text-cyan-300 rounded-xl hover:bg-blue-600/30 font-medium"
              >
                Book a Meeting
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
