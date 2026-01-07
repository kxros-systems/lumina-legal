export enum CaseStageStatus {
  COMPLETED = 'COMPLETED',
  ACTIVE = 'ACTIVE',
  PENDING = 'PENDING'
}

export interface CaseStage {
  id: string;
  title: string;
  description: string;
  status: CaseStageStatus;
  date?: string;
}

export interface CalendarEvent {
  id: string;
  date: Date;
  title: string;
  type: 'COURT' | 'DEADLINE' | 'MEETING' | 'TASK';
  description: string;
}

export interface Resource {
  id: string;
  title: string;
  type: 'VIDEO' | 'DOCUMENT';
  duration?: string; // e.g., "5 min read" or "10:20"
  category: string;
  thumbnailUrl: string;
  locked: boolean; // Accessible only if case stage permits
}

export interface Message {
  id: string;
  sender: 'USER' | 'AGENT' | 'SYSTEM';
  text: string;
  timestamp: Date;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  TIMELINE = 'TIMELINE',
  CLASSROOM = 'CLASSROOM',
  CALENDAR = 'CALENDAR',
  MESSAGES = 'MESSAGES',
  AI_CHAT = 'AI_CHAT'
}