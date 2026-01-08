
export interface NoteData {
  title: string;
  summary: string;
  keyTakeaways: string[];
  detailedNotes: NoteSection[];
  conclusion: string;
}

export interface NoteSection {
  heading: string;
  content: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface ProcessingState {
  status: AppStatus;
  message: string;
  error?: string;
}
