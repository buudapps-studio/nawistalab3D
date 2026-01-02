
import React from 'react';
import { ModelData } from '../types';

interface SidebarProps {
  onUpload: (e: React.ChangeEvent<HTMLInputElement>, type: 'anatomy' | 'equipment') => void;
  anatomyModel: ModelData | null;
  equipmentModel: ModelData | null;
}

const Sidebar: React.FC<SidebarProps> = ({ onUpload, anatomyModel, equipmentModel }) => {
  return (
    <aside className="w-80 h-full bg-[#0f172a] border-r border-slate-800 flex flex-col overflow-hidden">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/40 transform hover:rotate-6 transition-transform">
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 19V5L18 19V5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <h1 className="text-white font-bold text-lg tracking-tight">MedLab 3D</h1>
            <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">v2.5 Professional</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Section: Patient Upload */}
          <section>
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Module 1: Patient / Anatomy</h3>
            <label className="block">
              <div className={`flex flex-col items-center justify-center w-full p-4 border-2 border-dashed rounded-2xl cursor-pointer transition-all group ${
                anatomyModel ? 'border-blue-500/50 bg-blue-500/5' : 'border-slate-700 hover:border-blue-500 hover:bg-blue-500/5'
              }`}>
                {anatomyModel ? (
                  <div className="text-center">
                    <div className="text-blue-400 font-bold text-sm mb-1 truncate max-w-[200px]">{anatomyModel.name}</div>
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Model Ready</div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-slate-400 group-hover:text-blue-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <span className="text-xs font-bold uppercase tracking-wider">Upload Patient</span>
                  </div>
                )}
                <input type="file" className="hidden" accept=".glb,.gltf" onChange={(e) => onUpload(e, 'anatomy')} />
              </div>
            </label>
          </section>

          {/* Section: Equipment Upload */}
          <section>
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Module 2: Lab Equipment</h3>
            <label className="block">
              <div className={`flex flex-col items-center justify-center w-full p-4 border-2 border-dashed rounded-2xl cursor-pointer transition-all group ${
                equipmentModel ? 'border-cyan-500/50 bg-cyan-500/5' : 'border-slate-700 hover:border-cyan-500 hover:bg-cyan-500/5'
              }`}>
                {equipmentModel ? (
                  <div className="text-center">
                    <div className="text-cyan-400 font-bold text-sm mb-1 truncate max-w-[200px]">{equipmentModel.name}</div>
                    <div className="text-[10px] text-slate-500 uppercase font-bold">Equipment Ready</div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-slate-400 group-hover:text-cyan-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                    <span className="text-xs font-bold uppercase tracking-wider">Upload Tool</span>
                  </div>
                )}
                <input type="file" className="hidden" accept=".glb,.gltf" onChange={(e) => onUpload(e, 'equipment')} />
              </div>
            </label>
          </section>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col items-center justify-center text-center">
         <div className="opacity-20 flex flex-col items-center gap-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" x2="12" y1="22.08" y2="12"/></svg>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em]">Workstation Ready</p>
         </div>
      </div>

      <div className="p-4 bg-slate-900/50 border-t border-slate-800">
        <div className="bg-slate-800/40 rounded-xl p-3 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <p className="text-[10px] text-slate-400 font-bold uppercase">AI Diagnostic Link</p>
          </div>
          <p className="text-[10px] text-slate-500 leading-tight">
            Gemini Core connected. Interactive multi-model analysis active.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
