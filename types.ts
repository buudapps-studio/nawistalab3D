
export interface ModelData {
  id: string;
  name: string;
  url: string;
  type: 'anatomy' | 'equipment';
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface PracticumStep {
  id: number;
  label: string;
  completed: boolean;
}

export type MedicalToolId = 'none' | 'stethoscope' | 'thermometer' | 'hammer' | 'otoscope' | 'syringe' | 'scalpel';

export interface MedicalTool {
  id: MedicalToolId;
  name: string;
  icon: string;
  description: string;
}

export interface LabState {
  anatomyModel: ModelData | null;
  equipmentModel: ModelData | null;
  history: ChatMessage[];
  isAnalyzing: boolean;
  practicumSteps: PracticumStep[];
  activeStepIndex: number;
  activeMedicalTool: MedicalToolId;
}
