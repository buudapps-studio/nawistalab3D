
import React from 'react';
import { MedicalToolId, MedicalTool } from '../types';

const MEDICAL_TOOLS: MedicalTool[] = [
  { 
    id: 'stethoscope', 
    name: 'Stethoscope', 
    description: 'Acoustic medical device for auscultation.',
    icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-18v18m-9-9h18'
  },
  { 
    id: 'thermometer', 
    name: 'IR Thermometer', 
    description: 'Non-contact infrared thermal sensor.',
    icon: 'M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z'
  },
  { 
    id: 'scalpel', 
    name: 'Scalpel', 
    description: 'Precision blade for virtual dissection.',
    icon: 'M6 19L19 6m0 0l-3-3m3 3l3 3M6 19c-1.5 1.5-4 1.5-5.5 0s-1.5-4 0-5.5L13 2l6 6-13 11z'
  },
  { 
    id: 'hammer', 
    name: 'Reflex Hammer', 
    description: 'Used to test deep tendon reflexes.',
    icon: 'm15 5-6 3 2 4 6-3-2-4Zm-9 6-2 10'
  },
  { 
    id: 'otoscope', 
    name: 'Otoscope', 
    description: 'Used for visual examination of the eardrum.',
    icon: 'M3 3h6l3 9h6v3h-6l-3-9H3V3Z'
  },
  { 
    id: 'syringe', 
    name: 'Syringe', 
    description: 'For injection or fluid aspiration.',
    icon: 'm18 2 4 4-13 13-4-4L18 2ZM5 15l-3 7 7-3'
  }
];

interface MedicalToolPanelProps {
  activeTool: MedicalToolId;
  onSelectTool: (id: MedicalToolId) => void;
}

const MedicalToolPanel: React.FC<MedicalToolPanelProps> = ({ activeTool, onSelectTool }) => {
  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-4 w-auto">
      {/* Equipped Status Indicator - Floating above the bar */}
      {activeTool !== 'none' && (
        <div className="bg-blue-600/40 backdrop-blur-xl border border-blue-500/30 px-4 py-1.5 rounded-full animate-in fade-in slide-in-from-bottom-2 duration-300 shadow-lg shadow-blue-900/20">
           <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></div>
             <p className="text-[10px] font-black text-white uppercase tracking-widest leading-none">
               Active: <span className="text-blue-200">{activeTool}</span>
             </p>
           </div>
        </div>
      )}

      {/* Horizontal Tool Bar */}
      <div className="bg-slate-900/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-1.5">
        <div className="px-4 py-2 border-r border-white/5 mr-1 flex flex-col justify-center">
          <h3 className="text-[9px] font-black text-blue-400 uppercase tracking-[0.2em] leading-none mb-1">Clinical</h3>
          <h3 className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] leading-none">Kit</h3>
        </div>
        
        <div className="flex items-center gap-1.5">
          {MEDICAL_TOOLS.map((tool) => (
            <button
              key={tool.id}
              onClick={() => onSelectTool(activeTool === tool.id ? 'none' : tool.id)}
              className={`group relative p-3.5 rounded-xl transition-all flex items-center justify-center ${
                activeTool === tool.id 
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/40 -translate-y-1' 
                  : 'bg-white/5 text-slate-500 hover:bg-white/10 hover:text-slate-200'
              }`}
            >
              <svg 
                className="w-5 h-5" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                {tool.id === 'stethoscope' && (
                  <><path d="M4.8 2.8C3.5 4.1 3 6 3 8c0 5 4 9 9 9s9-4 9-9c0-2-.5-3.9-1.8-5.2"/><path d="M12 17v4"/><path d="M8 21h8"/><circle cx="12" cy="5" r="2"/></>
                )}
                {tool.id === 'thermometer' && (
                  <><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/><path d="M10 9h4"/></>
                )}
                {tool.id === 'scalpel' && (
                  <><path d="M13 2l6 6-13 11-5 1 1-5L13 2z"/><path d="m11 4 6 6"/></>
                )}
                {tool.id === 'hammer' && (
                  <><path d="m15 5-6 3 2 4 6-3-2-4ZM6 11l-4 9"/><path d="m10 8 3 3"/></>
                )}
                {tool.id === 'otoscope' && (
                  <><path d="m2 2 12 12"/><path d="m21 7-4 4-2-2 4-4Z"/><path d="m14 14-5 8"/></>
                )}
                {tool.id === 'syringe' && (
                  <><path d="m18 2 4 4-13 13-4-4L18 2ZM5 15l-3 7 7-3"/><path d="m11 9 3 3"/></>
                )}
              </svg>

              {/* Tooltip Label - Positioned Above */}
              <div className="absolute bottom-full mb-4 px-3 py-2 bg-slate-800 text-white text-[10px] font-bold rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-all group-hover:translate-y-0 translate-y-2 whitespace-nowrap z-50 border border-slate-700 shadow-2xl uppercase tracking-wider">
                <div className="text-blue-400 mb-0.5">{tool.name}</div>
                <div className="text-[8px] text-slate-400 font-medium normal-case tracking-normal lowercase">{tool.description}</div>
                {/* Tooltip Arrow */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-800 border-r border-b border-slate-700 rotate-45 -mt-1"></div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MedicalToolPanel;
