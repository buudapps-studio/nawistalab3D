
import React, { useState, useEffect, useMemo } from 'react';
import { PracticumStep, MedicalToolId } from '../types';

interface PracticumPanelProps {
  steps: PracticumStep[];
  activeStepIndex: number;
  onToggleStep: (index: number) => void;
  onReset?: () => void;
  hasAnatomy: boolean;
  hasEquipment: boolean;
  activeTool?: MedicalToolId;
}

const Waveform = ({ color, speed = 1, height = 40 }: { color: string, speed?: number, height?: number }) => {
  const points = useMemo(() => Array.from({ length: 40 }, (_, i) => Math.sin(i * 0.5) * 10 + 20), []);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset(prev => (prev + 1) % 100);
    }, 50 * speed);
    return () => clearInterval(interval);
  }, [speed]);

  return (
    <div className="relative w-full overflow-hidden opacity-50" style={{ height: `${height}px` }}>
      <svg width="200%" height="100%" viewBox="0 0 200 40" preserveAspectRatio="none" className="absolute left-0" style={{ transform: `translateX(-${offset}%)` }}>
        <path
          d={`M 0 20 ${points.map((p, i) => `L ${i * 5} ${p + Math.random() * 5}`).join(' ')} L 200 20`}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};

const PracticumPanel: React.FC<PracticumPanelProps> = ({ steps, activeStepIndex, onToggleStep, onReset, hasAnatomy, hasEquipment, activeTool = 'none' }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [vitals, setVitals] = useState({ bpm: 72, temp: 36.6, rpm: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setVitals(prev => ({
        bpm: hasAnatomy ? 70 + Math.floor(Math.random() * 10) : 0,
        temp: 36.5 + (Math.random() * 0.5),
        rpm: hasEquipment ? 1200 + Math.floor(Math.random() * 100) : 0
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, [hasAnatomy, hasEquipment]);

  return (
    <div className={`absolute right-6 top-20 bottom-6 z-30 transition-all duration-500 transform ${isOpen ? 'translate-x-0 w-80' : 'translate-x-[calc(100%-40px)] w-80'}`}>
      <div className="h-full flex flex-col bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        
        {/* Toggle Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-20 bg-blue-600/20 hover:bg-blue-600/40 border border-white/10 rounded-r-xl flex items-center justify-center transition-colors"
        >
          <svg className={`w-4 h-4 transition-transform duration-500 ${isOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div className="flex-1 p-6 flex flex-col overflow-hidden ml-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xs font-black text-blue-400 uppercase tracking-[0.3em]">Diagnostic HUD</h2>
              <p className="text-[10px] text-slate-500 font-mono">STATION_ID: LAB-09</p>
            </div>
            <div className="flex items-center gap-2">
              {onReset && (
                <button 
                  onClick={onReset}
                  className="p-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-all group relative"
                  title="Revision (Ulangi Tindakan)"
                >
                  <svg className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-400 group-active:rotate-180 transition-all duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                </button>
              )}
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
            </div>
          </div>

          {/* Real-time Telemetry Section */}
          <div className="space-y-4 mb-8">
            <div className="px-4 py-3 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-between mb-2">
               <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Active Instrument</span>
               <span className="text-[10px] font-bold text-white uppercase">{activeTool}</span>
            </div>

            <div className="p-4 bg-white/5 border border-white/5 rounded-2xl relative overflow-hidden group">
              <div className="flex justify-between items-start mb-2 relative z-10">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Biometric Flow</span>
                <span className={`text-xs font-mono font-bold ${hasAnatomy ? 'text-green-400' : 'text-slate-600'}`}>
                  {vitals.bpm} BPM
                </span>
              </div>
              <Waveform color={hasAnatomy ? '#4ade80' : '#475569'} speed={hasAnatomy ? 2 : 0.5} />
            </div>

            <div className="p-4 bg-white/5 border border-white/5 rounded-2xl relative overflow-hidden group">
              <div className="flex justify-between items-start mb-2 relative z-10">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Sys Telemetry</span>
                <span className={`text-xs font-mono font-bold ${hasEquipment ? 'text-cyan-400' : 'text-slate-600'}`}>
                  {vitals.rpm} RPM
                </span>
              </div>
              <Waveform color={hasEquipment ? '#22d3ee' : '#475569'} speed={hasEquipment ? 3 : 0.2} height={30} />
            </div>
          </div>

          {/* Practicum Steps Module */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                <svg className="w-3 h-3 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 2v20M2 12h20"/></svg>
                Module Tasks
              </h3>
              {onReset && (
                <button 
                  onClick={onReset}
                  className="text-[9px] font-black text-amber-500/60 hover:text-amber-400 uppercase tracking-widest transition-colors flex items-center gap-1"
                >
                  <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                  REVISE
                </button>
              )}
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
              {steps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => onToggleStep(index)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-center gap-3 group relative overflow-hidden ${
                    step.completed 
                    ? 'bg-blue-600/20 border-blue-500/50' 
                    : 'bg-white/5 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center border-2 transition-colors ${
                    step.completed ? 'bg-blue-500 border-blue-400' : 'border-slate-700'
                  }`}>
                    {step.completed && <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>}
                  </div>
                  <span className={`text-[11px] font-bold tracking-wide transition-colors ${
                    step.completed ? 'text-blue-100' : 'text-slate-400 group-hover:text-slate-200'
                  }`}>
                    {step.label}
                  </span>
                  {step.completed && (
                    <div className="absolute right-0 top-0 h-full w-1 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Module Progress</div>
              <div className="text-[10px] font-mono text-blue-400">
                {Math.round((steps.filter(s => s.completed).length / steps.length) * 100)}%
              </div>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 transition-all duration-1000 shadow-[0_0_10px_rgba(37,99,235,0.5)]" 
                style={{ width: `${(steps.filter(s => s.completed).length / steps.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PracticumPanel;
