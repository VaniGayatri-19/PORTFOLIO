import React, { useState, useEffect } from 'react';
import { ArrowRight, BarChart3, TrendingUp, Cpu, Award, Zap, Activity } from 'lucide-react';
import { resumeData } from '../data/resumeData';

interface AnalyticsDashboardProps {
  onOpenCertificates: () => void;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ onOpenCertificates }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'code' | 'iot' | 'data'>('all');
  const [counterCount, setCounterCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCounterCount((prev) => (prev < 25 ? prev + 1 : 25));
    }, 40);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="analytics" className="relative py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col bg-[#080d1a] border border-blue-500/20 rounded-3xl p-6 sm:p-8 md:p-12 gap-y-12 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 w-full">
          <div className="flex flex-col gap-4 max-w-3xl">
            <div className="flex gap-3 items-center">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/10 text-xs font-mono font-medium text-cyan-400 border border-blue-500/30 shadow-[0_0_10px_rgba(59,130,246,0.3)]">
                01
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-blue-400 font-mono">
                Academic & Skill Intelligence
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl text-white font-bold tracking-tight leading-[1.1]">
              Predictive Analytics
              <span className="block text-slate-400 font-medium mt-1">
                for Technical Growth
              </span>
            </h2>
            <p className="leading-relaxed text-slate-300 text-base sm:text-lg font-light max-w-xl">
              Quantitative visualization of Vani Gayatri's learning trajectory, coding proficiency in C & Python, IoT hardware experience, and academic standing at LBSITW.
            </p>
          </div>

          {/* Tab Filters */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'all'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All Metrics
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'code'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              C & Python
            </button>
            <button
              onClick={() => setActiveTab('iot')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'iot'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              IoT Lab (25h)
            </button>
            <button
              onClick={onOpenCertificates}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all"
            >
              <Award className="w-3.5 h-3.5" />
              Certifications
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[400px] gap-6" id="dashboard-grid">
          
          {/* Card 1: Learning Velocity / ROI Curve */}
          <div className="relative h-[400px] rounded-[2rem] bg-slate-950/80 border border-blue-500/20 p-8 overflow-hidden flex flex-col justify-between group hover:border-cyan-500/40 transition-all duration-300 shadow-xl">
            {/* Background Glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>
            <div className="pointer-events-none absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

            {/* Header */}
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-2.5 py-1 rounded-full">
                  Skill Velocity
                </span>
                <TrendingUp className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Learning Trajectory
              </h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-slate-400">
                Accelerated mastery curve in C, Python, and IoT systems across first year engineering.
              </p>
            </div>

            {/* SVG Curve Visualizer */}
            <div className="relative z-10 h-36 w-full mt-4">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 50" preserveAspectRatio="none">
                <path d="M0 45 L100 45" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
                <path d="M0 25 L100 25" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />

                <defs>
                  <linearGradient id="gradient-area" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#06b6d4', stopOpacity: 0.3 }} />
                    <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 0 }} />
                  </linearGradient>
                </defs>

                <path d="M0 40 C 20 40, 30 35, 50 20 C 70 5, 80 10, 100 0 V 50 H 0 Z" fill="url(#gradient-area)" />
                <path d="M0 40 C 20 40, 30 35, 50 20 C 70 5, 80 10, 100 0" fill="none" stroke="#06b6d4" strokeWidth="2.5" className="animate-draw" />

                <foreignObject x="55" y="-12" width="45" height="28">
                  <div className="px-2 py-1 rounded-lg bg-cyan-500 text-slate-950 text-[11px] text-center font-bold shadow-[0_0_15px_rgba(6,182,212,0.6)]">
                    +24% YoY
                  </div>
                </foreignObject>
              </svg>
            </div>
          </div>

          {/* Card 2: Cashflow / Multi-axis Skill Radar (MIDDLE LONG CARD) */}
          <div className="relative rounded-[2rem] bg-slate-950/80 border border-blue-500/20 p-8 overflow-hidden flex flex-col h-[400px] lg:h-[824px] lg:row-span-2 group hover:border-cyan-500/40 transition-all duration-300 shadow-xl">
            {/* Background Glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-950 to-slate-950"></div>
            <div className="pointer-events-none absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

            {/* Header */}
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-blue-400 bg-blue-950/60 border border-blue-800/40 px-2.5 py-1 rounded-full">
                  Skill Competency Radar
                </span>
                <Activity className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Skill Balance Radar
              </h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-slate-400 max-w-[26rem]">
                Holistic breakdown across 6 competency domains: Python, C Programming, IoT & Hardware, Excel Analytics, Canva UI, and Communication.
              </p>
            </div>

            {/* Radar SVG Visualizer */}
            <div className="relative z-10 flex-1 flex items-center justify-center pt-6">
              <svg viewBox="0 0 300 300" className="w-[300px] h-[300px] md:w-[340px] md:h-[340px] overflow-visible" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <filter id="glow-cyan" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  <linearGradient id="grad-blue-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>

                {/* Radar Grid Circles */}
                <g fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 3">
                  <circle cx="150" cy="150" r="22" />
                  <circle cx="150" cy="150" r="44" />
                  <circle cx="150" cy="150" r="66" />
                  <circle cx="150" cy="150" r="88" />
                  <circle cx="150" cy="150" r="110" />
                </g>

                {/* Axis lines */}
                <g stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1">
                  <line x1="150" y1="150" x2="150" y2="40" />
                  <line x1="150" y1="150" x2="245" y2="95" />
                  <line x1="150" y1="150" x2="245" y2="205" />
                  <line x1="150" y1="150" x2="150" y2="260" />
                  <line x1="150" y1="150" x2="55" y2="205" />
                  <line x1="150" y1="150" x2="55" y2="95" />
                </g>

                {/* Domain Labels */}
                <g className="fill-slate-300 font-sans text-[11px] font-medium" textAnchor="middle" dominantBaseline="middle">
                  <text x="150" y="22" fill="#06b6d4">Python (82%)</text>
                  <text x="268" y="85" fill="#3b82f6">C Coding (85%)</text>
                  <text x="268" y="215" fill="#6366f1">IoT Hardware (80%)</text>
                  <text x="150" y="280" fill="#38bdf8">Excel Data (86%)</text>
                  <text x="32" y="215" fill="#818cf8">Canva UI (90%)</text>
                  <text x="32" y="85" fill="#22d3ee">Comm Skills (92%)</text>
                </g>

                {/* Radar Polygon Shape */}
                <polygon
                  points="150,55 230,100 225,195 150,245 70,200 65,95"
                  fill="rgba(6, 182, 212, 0.2)"
                  stroke="url(#grad-blue-cyan)"
                  strokeWidth="2.5"
                  filter="url(#glow-cyan)"
                  strokeLinejoin="round"
                />

                {/* Data Points */}
                <circle cx="150" cy="55" r="4" fill="#06b6d4" />
                <circle cx="230" cy="100" r="4" fill="#3b82f6" />
                <circle cx="225" cy="195" r="4" fill="#6366f1" />
                <circle cx="150" cy="245" r="4" fill="#38bdf8" />
                <circle cx="70" cy="200" r="4" fill="#818cf8" />
                <circle cx="65" cy="95" r="4" fill="#22d3ee" />
              </svg>
            </div>
          </div>

          {/* Card 3: Engagement / IoT Lab Counter */}
          <div className="relative h-[400px] rounded-[2rem] bg-slate-950/80 border border-blue-500/20 p-8 overflow-hidden flex flex-col group hover:border-cyan-500/40 transition-all duration-300 shadow-xl">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-2.5 py-1 rounded-full">
                  LBS Centre Certified
                </span>
                <Cpu className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Robotics & IoT Lab
              </h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-slate-400">
                Completed 25-Hour Intensive Internship Course on Sensors, Microcontrollers & Telemetry.
              </p>
            </div>

            <div className="relative z-10 flex-1 flex items-center justify-center">
              {/* Rotating Rings */}
              <div className="absolute w-36 h-36 rounded-3xl bg-blue-500/5 border border-blue-500/20 animate-[spin-slow_20s_linear_infinite]"></div>
              <div className="absolute w-28 h-28 rounded-2xl bg-cyan-500/5 border border-cyan-500/20 animate-[spin-slow-reverse_15s_linear_infinite]"></div>

              {/* Central Glowing Counter Box */}
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.4)] relative z-10 p-2 text-center">
                <span className="text-4xl text-white font-extrabold tracking-tight font-mono">
                  {counterCount}h
                </span>
                <span className="text-[10px] text-cyan-100 font-medium uppercase tracking-wider mt-1">
                  Lab Training
                </span>
              </div>
            </div>
          </div>

          {/* Card 4: Academic Foundation */}
          <div className="relative h-[400px] rounded-[2rem] bg-slate-950/80 border border-blue-500/20 p-8 overflow-hidden flex flex-col justify-end group hover:border-cyan-500/40 transition-all duration-300 shadow-xl">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>

            <div className="absolute inset-0 flex items-center justify-center -translate-y-8 z-10">
              <div className="relative flex flex-col items-center">
                <span className="text-[5.5rem] text-blue-500/20 select-none font-bold tracking-tight font-mono">
                  LBSITW
                </span>
                <div className="absolute top-1/2 left-0 w-full h-[4px] bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_18px_rgba(59,130,246,0.8)] animate-width" style={{ '--target-width': '100%' } as React.CSSProperties}></div>
              </div>
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono text-cyan-300 bg-blue-950 border border-blue-800 px-2.5 py-0.5 rounded-full">
                  KTU Affiliated • Class of 2029
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Academic Foundation
              </h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-slate-400">
                Pursuing Engineering degree at premier women's technical institute in Kerala.
              </p>
            </div>
          </div>

          {/* Card 5: Technical Assets & Skills Bar */}
          <div className="relative h-[400px] rounded-[2rem] bg-slate-950/80 border border-blue-500/20 p-8 overflow-hidden flex flex-col justify-between group hover:border-cyan-500/40 transition-all duration-300 shadow-xl">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>

            <div className="relative z-10 mb-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-lg font-semibold text-white tracking-tight">
                  Top Technical Assets
                </h4>
                <span className="text-xs text-cyan-400 font-mono bg-cyan-950/60 border border-cyan-800/40 px-2 py-0.5 rounded-md">
                  Proficiency %
                </span>
              </div>

              <div className="flex flex-col gap-3 text-xs">
                {/* Skill item 1 */}
                <div className="flex items-center gap-3">
                  <span className="w-24 text-slate-300 font-medium truncate">C Programming</span>
                  <div className="h-2.5 flex-1 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                    <div className="h-full rounded-full bg-blue-500 animate-width" style={{ '--target-width': '85%' } as React.CSSProperties}></div>
                  </div>
                  <span className="w-8 text-right font-mono text-cyan-300">85%</span>
                </div>

                {/* Skill item 2 */}
                <div className="flex items-center gap-3">
                  <span className="w-24 text-slate-300 font-medium truncate">Python</span>
                  <div className="h-2.5 flex-1 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                    <div className="h-full rounded-full bg-cyan-400 animate-width" style={{ '--target-width': '82%' } as React.CSSProperties}></div>
                  </div>
                  <span className="w-8 text-right font-mono text-cyan-300">82%</span>
                </div>

                {/* Skill item 3 */}
                <div className="flex items-center gap-3">
                  <span className="w-24 text-slate-300 font-medium truncate">Robotics & IoT</span>
                  <div className="h-2.5 flex-1 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                    <div className="h-full rounded-full bg-indigo-500 animate-width" style={{ '--target-width': '80%' } as React.CSSProperties}></div>
                  </div>
                  <span className="w-8 text-right font-mono text-cyan-300">80%</span>
                </div>

                {/* Skill item 4 */}
                <div className="flex items-center gap-3">
                  <span className="w-24 text-slate-300 font-medium truncate">MS Excel</span>
                  <div className="h-2.5 flex-1 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                    <div className="h-full rounded-full bg-blue-400 animate-width" style={{ '--target-width': '86%' } as React.CSSProperties}></div>
                  </div>
                  <span className="w-8 text-right font-mono text-cyan-300">86%</span>
                </div>

                {/* Skill item 5 */}
                <div className="flex items-center gap-3">
                  <span className="w-24 text-slate-300 font-medium truncate">Canva Design</span>
                  <div className="h-2.5 flex-1 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                    <div className="h-full rounded-full bg-cyan-300 animate-width" style={{ '--target-width': '90%' } as React.CSSProperties}></div>
                  </div>
                  <span className="w-8 text-right font-mono text-cyan-300">90%</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-2 border-t border-slate-800/80">
              <h3 className="text-xl font-light text-white tracking-tight">
                Skill Inventory
              </h3>
              <p className="mt-1 text-xs font-light text-slate-400">
                Continuous improvement across software logic, hardware, and design tools.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
