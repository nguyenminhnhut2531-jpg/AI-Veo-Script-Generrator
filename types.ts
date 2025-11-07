export type DialogueLanguage = 'English' | 'Vietnamese';

export interface DialogueLine {
  character: string;
  line: string;
}

export interface DialogueSegment {
  segment: number;
  actions: string;
  dialogues: DialogueLine[];
}

export interface AnalysisResult {
  characterProfile: string;
  segments: DialogueSegment[];
}

export interface JsonSegment {
  segment: number;
  json: string;
}

export interface ProjectData {
  videoName: string;
  videoDuration: number;
  analysisResult: AnalysisResult | null;
  editableDialogues: DialogueSegment[];
  generatedJsons: JsonSegment[];
  dialogueLanguage: DialogueLanguage;
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  theme: 'dark' | 'light';
  autoSave: boolean;
  defaultLanguage: DialogueLanguage;
}
