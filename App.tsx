
import React, { useState, useCallback } from 'react';
import ThreeViewer from './components/ThreeViewer';
import Sidebar from './components/Sidebar';
import ChatPanel from './components/ChatPanel';
import PracticumPanel from './components/PracticumPanel';
import MedicalToolPanel from './components/MedicalToolPanel';
import LandingPage from './components/LandingPage';
import { ModelData, ChatMessage, LabState, PracticumStep, MedicalToolId } from './types';
import { geminiService } from './services/geminiService';

const INITIAL_STEPS: PracticumStep[] = [
  { id: 1, label: "Initial Site Assessment", completed: false },
  { id: 2, label: "Subject Bio-Authentication", completed: false },
  { id: 3, label: "Equipment Calibration", completed: false },
  { id: 4, label: "Diagnostic Scan Execution", completed: false },
  { id: 5, label: "Pathology Data Extraction", completed: false },
  { id: 6, label: "Final Report Generation", completed: false },
];

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'simulator'>('landing');
  const [state, setState] = useState<LabState>({
    anatomyModel: null,
    equipmentModel: null,
    history: [],
    isAnalyzing: false,
    practicumSteps: INITIAL_STEPS,
    activeStepIndex: 0,
    activeMedicalTool: 'none'
  });

  const handleFileUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>, type: 'anatomy' | 'equipment') => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const newModel: ModelData = {
        id: `${type}-${Date.now()}`,
        name: file.name.replace(/\.[^/.]+$/, ""),
        url: url,
        type: type,
        description: `User uploaded ${type} model.`
      };

      setState(prev => ({
        ...prev,
        [type === 'anatomy' ? 'anatomyModel' : 'equipmentModel']: newModel,
        isAnalyzing: true
      }));

      const analysis = await geminiService.analyzeModel(newModel.name, newModel.description);
      
      setState(prev => ({
        ...prev,
        isAnalyzing: false,
        history: [...prev.history, {
          role: 'assistant',
          content: `### ${type.toUpperCase()} LOADED: ${newModel.name}\n\n${analysis}`,
          timestamp: new Date()
        }]
      }));
    }
  }, []);

  const handleSendMessage = useCallback(async (message: string, toolOverride?: MedicalToolId) => {
    const newUserMsg: ChatMessage = {
      role: 'user',
      content: message,
      timestamp: new Date()
    };

    setState(prev => ({
      ...prev,
      history: [...prev.history, newUserMsg],
      isAnalyzing: true
    }));

    // Use the override tool if provided, otherwise fallback to current state
    const currentTool = toolOverride !== undefined ? toolOverride : state.activeMedicalTool;

    const modelContext = `
      Patient Model: ${state.anatomyModel?.name || 'None'}
      Equipment Model: ${state.equipmentModel?.name || 'None'}
      Equipped Clinical Tool: ${currentTool}
      Practicum Progress: Step ${state.activeStepIndex + 1} of ${state.practicumSteps.length}
    `;

    const responseText = await geminiService.getAssistantResponse(
      message,
      state.history,
      modelContext
    );

    const assistantMsg: ChatMessage = {
      role: 'assistant',
      content: responseText,
      timestamp: new Date()
    };

    setState(prev => ({
      ...prev,
      history: [...prev.history, assistantMsg],
      isAnalyzing: false
    }));
  }, [state.history, state.anatomyModel, state.equipmentModel, state.activeStepIndex, state.practicumSteps, state.activeMedicalTool]);

  const toggleStep = (index: number) => {
    const newSteps = [...state.practicumSteps];
    newSteps[index].completed = !newSteps[index].completed;
    setState(prev => ({
      ...prev,
      practicumSteps: newSteps,
      activeStepIndex: index
    }));
  };

  const handleResetSimulation = useCallback(() => {
    setState(prev => ({
      ...prev,
      practicumSteps: INITIAL_STEPS.map(s => ({ ...s, completed: false })),
      activeStepIndex: 0,
      activeMedicalTool: 'none',
      history: [...prev.history, {
        role: 'assistant',
        content: "### SIMULATION RESTARTED\nAll clinical steps have been reset. You may now revise your actions.",
        timestamp: new Date()
      }]
    }));
  }, []);

  const handleSelectMedicalTool = (toolId: MedicalToolId) => {
    setState(prev => ({ ...prev, activeMedicalTool: toolId }));
    
    if (toolId !== 'none') {
      const toolName = toolId === 'scalpel' ? 'Scalpel (Pisau Bedah)' : toolId;
      const toolActionMessage = `I am now using the ${toolName}. How should I proceed with the current patient and equipment models? Please provide specific clinical instructions for this tool.`;
      handleSendMessage(toolActionMessage, toolId);
    }
  };

  if (view === 'landing') {
    return <LandingPage onEnter={() => setView('simulator')} />;
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden text-slate-200 animate-in fade-in duration-700">
      <Sidebar 
        onUpload={handleFileUpload}
        anatomyModel={state.anatomyModel}
        equipmentModel={state.equipmentModel}
      />
      
      <main className="flex-1 relative flex flex-col bg-[#020617]">
        <div className="absolute top-4 right-4 z-50 flex gap-2">
          <button 
            onClick={() => setView('landing')}
            className="px-4 py-2 bg-slate-800/80 backdrop-blur-md border border-slate-700 rounded-lg text-xs font-bold hover:bg-slate-700 transition-all flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
            EXIT
          </button>
        </div>
        
        <div className="flex-1 relative">
          <ThreeViewer 
            anatomyModel={state.anatomyModel} 
            equipmentModel={state.equipmentModel} 
            activeMedicalTool={state.activeMedicalTool}
          />
          
          <MedicalToolPanel 
            activeTool={state.activeMedicalTool}
            onSelectTool={handleSelectMedicalTool}
          />

          <PracticumPanel 
            steps={state.practicumSteps}
            activeStepIndex={state.activeStepIndex}
            onToggleStep={toggleStep}
            onReset={handleResetSimulation}
            hasAnatomy={!!state.anatomyModel}
            hasEquipment={!!state.equipmentModel}
            activeTool={state.activeMedicalTool}
          />

          <div className="absolute inset-0 pointer-events-none border border-white/5 opacity-30">
            <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, #ffffff05 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          </div>
        </div>
      </main>

      <ChatPanel 
        messages={state.history} 
        onSendMessage={handleSendMessage} 
        isLoading={state.isAnalyzing}
      />
    </div>
  );
};

export default App;
