import React, { useState } from 'react';
import { ValenceCoreButton } from './ValenceCoreButton';
import { ShieldCheck, Cpu, Clock, Mail, ArrowRight, Check, Calendar, Users, Award, ExternalLink } from 'lucide-react';
import { resumeData } from '../data/resumeData';

interface HeroSectionProps {
  onOpenSchedule: () => void;
  onOpenValenceMatrix: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenSchedule, onOpenValenceMatrix }) => {
  const [emailInput, setEmailInput] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;
    setSubmitted(true);
    setTimeout(() => {
      onOpenSchedule();
      setSubmitted(false);
    }, 800);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:py-20">
      {/* Background Radial Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent pointer-events-none"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        
        {/* Top Trust / Status Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-blue-950/60 border border-blue-500/30 text-cyan-300 rounded-full text-xs sm:text-sm font-medium mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:bg-blue-900/50 transition-all duration-300">
          <Award className="w-4 h-4 text-cyan-400" />
          <span className="hidden sm:inline">Pursuing B.Tech @ LBS Institute of Technology for Women</span>
          <span className="sm:hidden">LBSITW '29</span>
          <span className="bg-blue-500/20 px-2 py-0.5 rounded-md text-cyan-200 font-mono text-xs border border-blue-400/30">
            Class of '29
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="max-w-5xl mx-auto text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight lg:leading-[1.1]">
          Engineer logic.
          <br className="hidden sm:block" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">
            Automate with IoT & Code.
          </span>
          <br className="hidden sm:block" />
          <span className="text-slate-300">Learn & Innovate Continuously.</span>
        </h1>

        {/* Objective & Bio Summary */}
        <p className="mx-auto mt-6 lg:mt-8 max-w-3xl text-base sm:text-lg leading-relaxed text-slate-300 font-light">
          {resumeData.personalInfo.objective}
        </p>

        {/* Core Quick Highlights */}
        <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-8 mt-8 text-xs sm:text-sm text-slate-400">
          <div className="flex items-center gap-2 hover:text-cyan-400 transition-all duration-300">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>25-Hr Robotics & IoT Certified</span>
          </div>
          <div className="flex items-center gap-2 hover:text-blue-400 transition-all duration-300">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span>Microsoft Excel Specialist</span>
          </div>
          <div className="flex items-center gap-2 hover:text-indigo-400 transition-all duration-300">
            <Clock className="w-4 h-4 text-indigo-400" />
            <span>Expected Graduation: 2029</span>
          </div>
        </div>

        {/* VALENCE CORE Interactive Shader Element */}
        <div className="my-8 flex flex-col items-center justify-center">
          <ValenceCoreButton
            label="VALENCE CORE MATRIX"
            onClick={onOpenValenceMatrix}
          />
          <p className="text-xs text-cyan-400/80 font-mono mt-1 animate-pulse">
            ↑ Click Valence Core to activate Neural Skill Visualizer
          </p>
        </div>

        {/* Form Action / Email Connector */}
        <div className="mx-auto max-w-md lg:max-w-2xl">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 lg:gap-4">
            <div className="flex-1 relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 z-10 pointer-events-none group-focus-within:text-cyan-400 transition-colors" />
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter your email to connect with Vani..."
                className="w-full lg:py-4 lg:text-base focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 focus:outline-none placeholder-slate-500 transition-all text-sm text-white bg-slate-900/80 border-slate-700 border rounded-xl pt-3 pr-4 pb-3 pl-12 backdrop-blur-md relative z-0 hover:bg-slate-900"
              />
            </div>
            <button
              type="submit"
              className="flex gap-2 lg:px-8 lg:py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 shadow-lg shadow-blue-500/20 lg:text-base text-sm font-semibold text-white rounded-xl pt-3 pr-6 pb-3 pl-6 items-center justify-center hover:scale-105 active:scale-95"
            >
              <span>{submitted ? "Connecting..." : "Schedule Internship Chat"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Perks */}
          <p className="mt-4 text-xs lg:text-sm text-slate-400 flex flex-wrap items-center justify-center gap-4">
            <span className="flex items-center gap-1 hover:text-cyan-300 transition-colors">
              <Check className="w-3.5 h-3.5 text-cyan-400" />
              Quick Learner & Adaptable
            </span>
            <span className="flex items-center gap-1 hover:text-blue-300 transition-colors">
              <Calendar className="w-3.5 h-3.5 text-blue-400" />
              Available for Internships
            </span>
            <span className="flex items-center gap-1 hover:text-indigo-300 transition-colors">
              <Users className="w-3.5 h-3.5 text-indigo-400" />
              Team Player & Volunteer
            </span>
          </p>
        </div>

      </div>
    </section>
  );
};
