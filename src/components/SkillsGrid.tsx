import React, { useState } from 'react';
import { resumeData } from '../data/resumeData';
import { Code2, Cpu, FileSpreadsheet, MessageSquare, Award, Sparkles, CheckCircle2 } from 'lucide-react';

export const SkillsGrid: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Programming', 'Hardware', 'Tools', 'Soft Skills'];

  const filteredSkills = selectedCategory === 'All'
    ? resumeData.skills.flatMap(c => c.skills)
    : resumeData.skills.flatMap(c => c.skills).filter(s => s.category === selectedCategory);

  const getSkillIcon = (cat: string) => {
    switch (cat) {
      case 'Programming': return <Code2 className="w-4 h-4 text-cyan-400" />;
      case 'Hardware': return <Cpu className="w-4 h-4 text-blue-400" />;
      case 'Tools': return <FileSpreadsheet className="w-4 h-4 text-indigo-400" />;
      case 'Soft Skills': return <MessageSquare className="w-4 h-4 text-cyan-300" />;
      default: return <Sparkles className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-slate-950/80 border border-blue-500/20 rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-cyan-400 bg-blue-950/60 border border-blue-800/50 px-3 py-1 rounded-full mb-3">
              <Award className="w-3.5 h-3.5" />
              Comprehensive Technical Competencies
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Skills & Tooling
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-blue-500/40 transition-all duration-300 group hover:-translate-y-1 shadow-md"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 group-hover:border-blue-500/40 transition-colors">
                    {getSkillIcon(skill.category)}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {skill.name}
                    </h3>
                    <span className="text-[10px] font-mono text-cyan-400/80">
                      {skill.category}
                    </span>
                  </div>
                </div>
                <span className="text-sm font-mono font-bold text-cyan-300 bg-blue-950/60 px-2 py-0.5 rounded border border-blue-800/40">
                  {skill.level}%
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-light mb-4">
                {skill.description}
              </p>

              {/* Progress Meter */}
              <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Strengths & Soft Skill Pills */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <h3 className="text-sm font-mono text-slate-400 mb-4">CORE STRENGTHS & WORK ETHIC:</h3>
          <div className="flex flex-wrap gap-3">
            {resumeData.personalInfo.strengths.map((str, i) => (
              <div key={i} className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/50 border border-blue-800/40 text-xs font-medium text-cyan-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>{str}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
