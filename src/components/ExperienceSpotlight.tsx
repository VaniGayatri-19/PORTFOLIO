import React, { useState } from 'react';
import { Terminal, Shield, Sparkles, FileText, Bot, ArrowRight, CheckCircle2, Play } from 'lucide-react';
import { resumeData } from '../data/resumeData';

interface ExperienceSpotlightProps {
  onOpenCertificates: () => void;
  onOpenResume: () => void;
}

export const ExperienceSpotlight: React.FC<ExperienceSpotlightProps> = ({
  onOpenCertificates,
  onOpenResume
}) => {
  const [activeConsoleTab, setActiveConsoleTab] = useState<'iot' | 'python' | 'excel'>('iot');
  const [isRunning, setIsRunning] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    "System Initialized: Baud Rate 9600",
    "Connecting LBSITW IoT Node #1...",
    "Sensor DHT11: Temp 27.4°C, Humidity 62%",
    "Telemetry Status: OK [Signal -64dBm]"
  ]);

  const handleRunSim = () => {
    setIsRunning(true);
    setTimeout(() => {
      if (activeConsoleTab === 'iot') {
        setConsoleLogs((prev) => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] Analog Voltage Read: 3.42V -> Relay Triggered!`,
          `[${new Date().toLocaleTimeString()}] Microcontroller Uptime: 25h 14m`
        ]);
      } else if (activeConsoleTab === 'python') {
        setConsoleLogs([
          "> python3 algorithm_solver.py",
          "Input Array: [45, 12, 89, 33, 71, 2]",
          "QuickSort Result: [2, 12, 33, 45, 71, 89]",
          "Execution Time: 0.0024 seconds (O(n log n))"
        ]);
      } else {
        setConsoleLogs([
          "> excel_formula_engine.calc()",
          "Formula: =SUMIFS(Sales, Date, \">=2026-01-01\")",
          "Result Computed: 142,500.00 INR",
          "Pivot Chart Rendered Successfully"
        ]);
      }
      setIsRunning(false);
    }, 600);
  };

  return (
    <section id="resources" className="overflow-hidden lg:py-24 bg-slate-950 py-16 relative">
      {/* Decorative Grid Lines */}
      <div className="pointer-events-none z-0 absolute inset-0">
        <div className="absolute inset-y-0 left-[12.5%] w-px bg-gradient-to-b from-transparent via-blue-500/10 to-transparent"></div>
        <div className="absolute inset-y-0 left-[37.5%] w-px bg-gradient-to-b from-transparent via-blue-500/10 to-transparent"></div>
        <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-cyan-500/15 to-transparent"></div>
        <div className="absolute inset-y-0 left-[62.5%] w-px bg-gradient-to-b from-transparent via-blue-500/10 to-transparent"></div>
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-blue-500/10 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex text-xs ring-1 ring-blue-500/30 font-semibold text-cyan-300 font-mono bg-blue-950/60 rounded-full px-3 py-1.5 gap-2 items-center shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Key Technical Work & Experience
          </div>
          <h2 className="mt-4 sm:text-5xl md:text-6xl text-4xl font-bold tracking-tight text-white font-sans">
            Hands-on Engineering & Analytical Skill
          </h2>
          <p className="md:mt-4 mt-3 md:text-lg text-base text-slate-300 leading-relaxed font-light">
            Combining rigorous academic groundwork at LBSITW with practical lab implementations, IoT sensor prototyping, and data visualization.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-10">
          
          {/* Card 1: Interactive Live Code & IoT Simulator */}
          <div className="md:p-6 overflow-hidden bg-slate-900/80 ring-blue-500/20 ring-1 rounded-3xl p-5 backdrop-blur-md flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-cyan-400 bg-blue-950 border border-blue-800 px-2 py-0.5 rounded">
                  Live Terminal Simulation
                </span>
                <Bot className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
                Interactive Lab Console
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 font-light">
                Test code executions and simulated IoT telemetry streams in real time.
              </p>

              {/* Terminal Simulator UI */}
              <div className="mt-4 rounded-2xl bg-slate-950 ring-1 ring-blue-500/30 p-4 font-mono text-xs shadow-inner">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-3">
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => setActiveConsoleTab('iot')}
                      className={`px-2 py-0.5 rounded text-[10px] ${
                        activeConsoleTab === 'iot' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      IoT Sensor
                    </button>
                    <button
                      onClick={() => setActiveConsoleTab('python')}
                      className={`px-2 py-0.5 rounded text-[10px] ${
                        activeConsoleTab === 'python' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Python
                    </button>
                    <button
                      onClick={() => setActiveConsoleTab('excel')}
                      className={`px-2 py-0.5 rounded text-[10px] ${
                        activeConsoleTab === 'excel' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Excel Calc
                    </button>
                  </div>

                  <button
                    onClick={handleRunSim}
                    disabled={isRunning}
                    className="inline-flex items-center gap-1 bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 px-2 py-0.5 rounded text-[10px] transition-all"
                  >
                    <Play className="w-3 h-3" />
                    {isRunning ? "Running..." : "Execute"}
                  </button>
                </div>

                <div className="space-y-1.5 min-h-[110px] text-slate-300 text-[11px] overflow-hidden">
                  {consoleLogs.slice(-5).map((log, i) => (
                    <div key={i} className="flex gap-2 text-cyan-300/90 font-mono">
                      <span className="text-slate-600 select-none">&gt;</span>
                      <span>{log}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Highlight Card with Image Banner */}
          <div className="relative rounded-3xl overflow-hidden ring-1 ring-blue-500/30 bg-gradient-to-b from-blue-950/40 to-slate-950 backdrop-blur-md flex flex-col justify-between shadow-xl min-h-[340px]">
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
                alt="Robotics and IoT hardware"
                className="opacity-25 w-full h-full object-cover"
              />
              <div className="bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent absolute inset-0"></div>
            </div>

            <div className="relative p-5 md:p-6">
              <span className="text-xs font-mono text-cyan-300 bg-blue-950/80 border border-blue-700/50 px-2.5 py-1 rounded-full">
                LBS Centre for Science & Tech
              </span>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-white mt-3">
                Robotics & IoT Internship
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 font-light">
                Hands-on training certified at LBSITW. Covered microcontroller architecture, circuit design, sensor interfaces, and automated telemetry.
              </p>
            </div>

            <div className="relative p-5 md:p-6 pt-0">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-3 py-1.5 text-xs text-cyan-200 ring-1 ring-cyan-500/40">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                25-Hour Practical Hardware Certification
              </div>
            </div>
          </div>

          {/* Card 3: Microsoft Excel & Analytical Template */}
          <div className="md:p-6 overflow-hidden bg-slate-900/80 ring-blue-500/20 ring-1 rounded-3xl p-5 backdrop-blur-md flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-cyan-400 bg-blue-950 border border-blue-800 px-2.5 py-0.5 rounded">
                  Coursera Certified
                </span>
                <FileText className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
                Microsoft Excel Analytics
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 font-light">
                Certified in data modeling, formulas, pivot tables, and visual reporting.
              </p>

              {/* Template preview */}
              <div className="mt-4 rounded-2xl bg-slate-950 ring-1 ring-blue-500/30 p-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-600/20 ring-1 ring-cyan-500/40 flex items-center justify-center">
                    <FileText className="w-4 h-4 text-cyan-300" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">Quantitative Spreadsheet Model</p>
                    <p className="text-[11px] text-slate-400">Coursera Project Certificate</p>
                  </div>
                </div>

                <div className="mt-3 space-y-1.5 text-[11px] text-slate-300 border-t border-slate-800 pt-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Core Tools:</span>
                    <span className="text-cyan-300 font-mono">Pivot Tables, VLOOKUP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Visuals:</span>
                    <span className="text-cyan-300 font-mono">Bar Charts, KPI Cards</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Action Buttons Row */}
        <div className="flex flex-wrap items-center gap-4 mt-10">
          <button
            onClick={onOpenCertificates}
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 text-white ring-1 ring-cyan-400/50 px-5 py-3 text-sm font-medium hover:bg-blue-500 transition shadow-[0_0_20px_rgba(59,130,246,0.3)]"
          >
            <span>View Verified Certificates</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-cyan-300 ring-1 ring-blue-500/40 px-5 py-3 text-sm font-medium hover:bg-slate-800 transition"
          >
            <FileText className="w-4 h-4 text-cyan-400" />
            <span>Open Resume Viewer</span>
          </button>
        </div>

      </div>
    </section>
  );
};
