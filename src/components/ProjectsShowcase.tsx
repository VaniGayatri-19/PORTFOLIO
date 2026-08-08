import React, { useState } from 'react';
import { resumeData } from '../data/resumeData';
import { ProjectItem } from '../types';
import { Cpu, Code2, FileSpreadsheet, Terminal, ExternalLink, Check, Copy } from 'lucide-react';

export const ProjectsShowcase: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(resumeData.projects[0]);
  const [copied, setCopied] = useState(false);

  const handleCopySnippet = (code?: string) => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getIcon = (cat: string) => {
    if (cat.includes('Robotics') || cat.includes('IoT')) return <Cpu className="w-5 h-5 text-cyan-400" />;
    if (cat.includes('Excel') || cat.includes('Data')) return <FileSpreadsheet className="w-5 h-5 text-blue-400" />;
    return <Code2 className="w-5 h-5 text-indigo-400" />;
  };

  return (
    <section id="projects" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-slate-950/90 border border-blue-500/20 rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-cyan-400 bg-blue-950/60 border border-blue-800/50 px-3 py-1 rounded-full mb-3">
              <Terminal className="w-3.5 h-3.5" />
              Featured Academic & Lab Projects
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Engineering Projects & Code
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md">
            Selected practical implementations across embedded IoT hardware, data analysis models, and algorithmic software.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Project Cards List (Left) */}
          <div className="lg:col-span-5 space-y-4">
            {resumeData.projects.map((proj) => {
              const isSelected = selectedProject?.id === proj.id;
              return (
                <div
                  key={proj.id}
                  onClick={() => setSelectedProject(proj)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-950/40 border-cyan-500/60 shadow-[0_0_20px_rgba(6,182,212,0.2)]'
                      : 'bg-slate-900/60 border-slate-800 hover:border-blue-500/30'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                        {getIcon(proj.category)}
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
                          {proj.category}
                        </span>
                        <h3 className="text-base font-semibold text-white leading-tight">
                          {proj.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-slate-300 line-clamp-2">
                    {proj.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {proj.technologies.slice(0, 3).map((tech, idx) => (
                      <span key={idx} className="text-[10px] font-mono bg-slate-950 text-slate-300 border border-slate-800 px-2 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Preview & Code Inspection (Right) */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
            {selectedProject && (
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-1">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <div className="p-3 rounded-2xl bg-blue-600/10 border border-cyan-500/30">
                    {getIcon(selectedProject.category)}
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-300 leading-relaxed font-light">
                  {selectedProject.description}
                </p>

                {/* Metrics Badges */}
                <div className="grid grid-cols-3 gap-3 my-6">
                  {selectedProject.metrics.map((m, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
                      <div className="text-xs text-slate-400 font-mono">{m.label}</div>
                      <div className="text-base font-bold text-cyan-300 font-mono mt-0.5">{m.value}</div>
                    </div>
                  ))}
                </div>

                {/* Technology Tags */}
                <div className="mb-6">
                  <div className="text-xs text-slate-400 font-mono mb-2">Technologies Used:</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((t, idx) => (
                      <span key={idx} className="px-2.5 py-1 text-xs font-mono bg-blue-950/60 text-cyan-300 border border-blue-800/50 rounded-lg">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Code Snippet Box if available */}
                {selectedProject.codeSnippet && (
                  <div className="mt-4 rounded-xl bg-slate-950 border border-blue-500/20 p-4 font-mono text-xs text-slate-300 relative">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[10px] text-slate-400">
                      <span>Source Logic Snippet</span>
                      <button
                        onClick={() => handleCopySnippet(selectedProject.codeSnippet)}
                        className="flex items-center gap-1 text-cyan-400 hover:text-white transition-colors"
                      >
                        {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                        {copied ? "Copied" : "Copy Code"}
                      </button>
                    </div>
                    <pre className="overflow-x-auto text-cyan-300 text-[11px] leading-relaxed">
                      <code>{selectedProject.codeSnippet}</code>
                    </pre>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
