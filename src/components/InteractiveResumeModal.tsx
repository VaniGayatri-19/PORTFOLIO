import React, { useState } from 'react';
import { X, Printer, Copy, Check, FileText, Mail, GraduationCap, Award, Code, CheckCircle2, Languages, Star } from 'lucide-react';
import { resumeData } from '../data/resumeData';

interface InteractiveResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InteractiveResumeModal: React.FC<InteractiveResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(resumeData.personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-fadeSlideIn">
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-slate-900 border border-blue-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl text-slate-200">
        
        {/* Action Header Controls */}
        <div className="sticky top-0 z-20 flex items-center justify-between bg-slate-900/95 backdrop-blur-md pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white font-mono">
              CURRICULUM VITAE
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-medium transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copied Email" : "Copy Email"}
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs text-white font-medium transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div id="printable-resume" className="space-y-8 font-sans">
          
          {/* Header info */}
          <div className="border-b border-slate-800 pb-6">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {resumeData.personalInfo.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-cyan-300 font-mono">
              <a href={`mailto:${resumeData.personalInfo.email}`} className="flex items-center gap-1.5 hover:underline">
                <Mail className="w-4 h-4 text-cyan-400" />
                {resumeData.personalInfo.email}
              </a>
              <span>•</span>
              <span>{resumeData.personalInfo.location}</span>
            </div>
          </div>

          {/* Career Objective */}
          <div>
            <h3 className="text-sm font-mono font-bold text-cyan-400 tracking-wider uppercase mb-2 flex items-center gap-2">
              <Star className="w-4 h-4 text-cyan-400" />
              Career Objective
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed font-light bg-slate-950 p-4 rounded-xl border border-slate-800">
              {resumeData.personalInfo.objective}
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-sm font-mono font-bold text-cyan-400 tracking-wider uppercase mb-3 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              Education
            </h3>
            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800">
              <div className="flex flex-wrap justify-between items-start gap-2">
                <div>
                  <h4 className="text-base font-bold text-white">
                    {resumeData.personalInfo.degree} (Pursuing)
                  </h4>
                  <p className="text-xs text-slate-300 font-medium mt-1">
                    {resumeData.personalInfo.institution}
                  </p>
                  <p className="text-xs text-slate-400 font-mono">
                    {resumeData.personalInfo.university}
                  </p>
                </div>
                <div className="text-right font-mono text-xs">
                  <span className="text-cyan-400 bg-blue-950 px-2 py-0.5 rounded border border-blue-800">
                    Graduation: {resumeData.personalInfo.graduationYear}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="text-sm font-mono font-bold text-cyan-400 tracking-wider uppercase mb-3 flex items-center gap-2">
              <Code className="w-4 h-4 text-cyan-400" />
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <span className="text-xs font-mono text-cyan-400">Software & Languages</span>
                <ul className="mt-2 text-xs text-slate-300 space-y-1 list-disc list-inside">
                  <li>Basic Programming Concepts (C AND PYTHON)</li>
                  <li>Communication Skills</li>
                </ul>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <span className="text-xs font-mono text-cyan-400">Tools & Productivity</span>
                <ul className="mt-2 text-xs text-slate-300 space-y-1 list-disc list-inside">
                  <li>BASIC MS Office (Word, Excel, PowerPoint)</li>
                  <li>Canva Design</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-sm font-mono font-bold text-cyan-400 tracking-wider uppercase mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-cyan-400" />
              Certifications
            </h3>
            <div className="space-y-3">
              {resumeData.certifications.map((c) => (
                <div key={c.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-white">{c.title}</h4>
                    <span className="text-xs font-mono text-cyan-400">{c.issueDate}</span>
                  </div>
                  <p className="text-xs text-slate-400 font-mono">{c.issuer}</p>
                  <p className="text-xs text-slate-300 mt-1 font-light">{c.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Extracurricular Activities */}
          <div>
            <h3 className="text-sm font-mono font-bold text-cyan-400 tracking-wider uppercase mb-2">
              Extracurricular Activities
            </h3>
            <ul className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                Active participant in college events and activities.
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                Volunteered for an event in the college.
              </li>
            </ul>
          </div>

          {/* Languages & Strengths */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-mono font-bold text-cyan-400 tracking-wider uppercase mb-2 flex items-center gap-1.5">
                <Languages className="w-4 h-4 text-cyan-400" />
                Languages Known
              </h3>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex gap-4 text-xs font-mono text-white">
                {resumeData.personalInfo.languages.map((lang, idx) => (
                  <span key={idx} className="bg-blue-950 px-3 py-1 rounded border border-blue-800">
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-mono font-bold text-cyan-400 tracking-wider uppercase mb-2">
                Strengths
              </h3>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-wrap gap-2 text-xs text-cyan-300">
                {resumeData.personalInfo.strengths.map((st, idx) => (
                  <span key={idx} className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                    • {st}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
