import React from 'react';
import { Mail, Calendar, Twitter, Instagram, Linkedin, Github, Globe, ArrowUpRight } from 'lucide-react';
import { resumeData } from '../data/resumeData';

interface ContactFooterProps {
  onOpenSchedule: () => void;
  onOpenResume: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenSchedule, onOpenResume }) => {
  return (
    <footer id="contact" className="max-w-7xl sm:px-6 sm:mt-12 mt-8 mx-auto px-4 pb-16">
      <div className="relative overflow-hidden rounded-[40px] border border-blue-500/20 bg-slate-950 text-white shadow-[0_20px_50px_rgba(0,0,0,0.8)] p-6 sm:p-10 md:p-14">
        
        {/* Background Gradients */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_20%_-20%,rgba(59,130,246,0.12),transparent_60%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_80%_120%,rgba(6,182,212,0.1),transparent_60%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.15]"></div>
        </div>

        <div className="relative z-10">
          
          {/* Big Typography Callout */}
          <h2 className="text-[12vw] sm:text-[9vw] lg:text-[7vw] leading-[0.95] font-semibold tracking-tighter text-white">
            <span className="block">Ready to build</span>
            <span className="block text-slate-400">something extraordinary?</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Email Column */}
            <div>
              <p className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Get In Touch</p>
              <a
                href={`mailto:${resumeData.personalInfo.email}`}
                className="mt-2 inline-flex items-center gap-3 text-lg sm:text-xl font-medium tracking-tight text-white hover:text-cyan-300 transition-colors group"
              >
                <Mail className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform flex-shrink-0" />
                <span className="break-all">{resumeData.personalInfo.email}</span>
              </a>
            </div>

            {/* Schedule Call */}
            <div>
              <p className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Schedule a Meeting</p>
              <button
                onClick={onOpenSchedule}
                className="inline-flex items-center gap-2 hover:bg-cyan-400 text-sm font-semibold text-slate-950 bg-cyan-300 border border-cyan-400 rounded-full mt-3 px-6 py-3 transition-all duration-200 shadow-lg shadow-cyan-500/20 active:scale-95"
              >
                <Calendar className="w-4 h-4" />
                <span>Book an Internship Interview</span>
              </button>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Connect & Follow</p>
              <div className="flex flex-wrap gap-3 mt-3 items-center">
                <a
                  href={`mailto:${resumeData.personalInfo.email}`}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-slate-900 text-white border border-slate-800 hover:border-cyan-400 hover:text-cyan-300 transition-all duration-200"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-slate-900 text-white border border-slate-800 hover:border-cyan-400 hover:text-cyan-300 transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-slate-900 text-white border border-slate-800 hover:border-cyan-400 hover:text-cyan-300 transition-all duration-200"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          <div className="mt-10 border-t border-slate-800"></div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Menu */}
            <div>
              <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Explore Portfolio</p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-300">
                <a href="#about" className="hover:text-cyan-400 transition-colors">About Vani</a>
                <a href="#analytics" className="hover:text-cyan-400 transition-colors">Skill Analytics</a>
                <a href="#skills" className="hover:text-cyan-400 transition-colors">Technical Skills</a>
                <a href="#certifications" className="hover:text-cyan-400 transition-colors">Certifications</a>
                <a href="#projects" className="hover:text-cyan-400 transition-colors">Lab Projects</a>
                <button onClick={onOpenResume} className="text-left hover:text-cyan-400 transition-colors">Curriculum Vitae</button>
              </div>
            </div>

            {/* Academic Info */}
            <div>
              <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Institution Details</p>
              <div className="mt-3 text-xs text-slate-400 leading-relaxed space-y-1">
                <p className="text-slate-200 font-medium">{resumeData.personalInfo.institution}</p>
                <p>{resumeData.personalInfo.university}</p>
                <p>Thiruvananthapuram, Kerala, India</p>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-10 pt-6 border-t border-slate-800/80 text-center text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p>© {new Date().getFullYear()} VANI GAYATRI S R. All rights reserved.</p>
            <p className="text-slate-400 font-mono text-[11px]">
              Crafted with Precision • LBSITW Thiruvananthapuram
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
};
