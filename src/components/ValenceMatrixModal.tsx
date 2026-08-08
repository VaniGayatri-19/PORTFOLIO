import React, { useState } from 'react';
import { X, Sparkles, Cpu, Code2, Database, Shield, Zap, RefreshCw } from 'lucide-react';
import { resumeData } from '../data/resumeData';

interface ValenceMatrixModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ValenceMatrixModal: React.FC<ValenceMatrixModalProps> = ({ isOpen, onClose }) => {
  const [pulseSpeed, setPulseSpeed] = useState<'normal' | 'overdrive'>('normal');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-fadeSlideIn">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(6,182,212,0.3)] text-white">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white bg-slate-800 rounded-xl transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              Valence Neural Skill Matrix
              <span className="text-xs bg-cyan-950 border border-cyan-800 text-cyan-300 px-2 py-0.5 rounded font-mono">
                ACTIVE
              </span>
            </h2>
            <p className="text-xs text-cyan-400 font-mono mt-0.5">
              High-Frequency Technical Competency Telemetry
            </p>
          </div>
        </div>

        {/* Matrix Graph Nodes */}
        <div className="relative bg-slate-950 border border-blue-500/20 rounded-2xl p-6 my-4 overflow-hidden min-h-[280px] flex flex-col justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1),transparent_70%)] pointer-events-none"></div>

          <div className="flex justify-between items-center z-10 text-xs font-mono text-slate-400">
            <span>CORE NODE: VANI_GAYATRI_SR</span>
            <span>FREQ: {pulseSpeed === 'overdrive' ? '2.4 GHz [OVERDRIVE]' : '1.2 GHz [NOMINAL]'}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-6 z-10">
            <div className={`p-4 rounded-xl bg-slate-900/90 border border-blue-500/30 text-center transition-all ${pulseSpeed === 'overdrive' ? 'scale-105 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]' : ''}`}>
              <Cpu className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
              <div className="text-xs font-mono text-slate-400">IoT & Robotics</div>
              <div className="text-lg font-bold text-cyan-300 font-mono">25 Hours</div>
            </div>

            <div className={`p-4 rounded-xl bg-slate-900/90 border border-blue-500/30 text-center transition-all ${pulseSpeed === 'overdrive' ? 'scale-105 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]' : ''}`}>
              <Code2 className="w-6 h-6 text-blue-400 mx-auto mb-2" />
              <div className="text-xs font-mono text-slate-400">C & Python</div>
              <div className="text-lg font-bold text-blue-300 font-mono">35+ Algos</div>
            </div>

            <div className={`p-4 rounded-xl bg-slate-900/90 border border-blue-500/30 text-center transition-all ${pulseSpeed === 'overdrive' ? 'scale-105 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]' : ''}`}>
              <Database className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
              <div className="text-xs font-mono text-slate-400">MS Excel</div>
              <div className="text-lg font-bold text-indigo-300 font-mono">Certified</div>
            </div>

            <div className={`p-4 rounded-xl bg-slate-900/90 border border-blue-500/30 text-center transition-all ${pulseSpeed === 'overdrive' ? 'scale-105 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]' : ''}`}>
              <Shield className="w-6 h-6 text-cyan-300 mx-auto mb-2" />
              <div className="text-xs font-mono text-slate-400">Graduation</div>
              <div className="text-lg font-bold text-cyan-300 font-mono">2029</div>
            </div>
          </div>

          <div className="flex items-center justify-between z-10 pt-3 border-t border-slate-800 text-xs">
            <span className="text-slate-400 font-mono">LBS Institute of Technology for Women</span>
            <button
              onClick={() => setPulseSpeed(pulseSpeed === 'normal' ? 'overdrive' : 'normal')}
              className="flex items-center gap-1.5 text-cyan-300 hover:text-white font-mono bg-blue-950 px-3 py-1 rounded border border-blue-800"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Toggle Neural Frequency</span>
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="mt-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors"
          >
            Close Matrix
          </button>
        </div>

      </div>
    </div>
  );
};
