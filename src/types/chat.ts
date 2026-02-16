export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: number;
  gameSlug: string;
  feedback?: 'up' | 'down' | null;
}

export type ChatMode = 'tips' | 'build' | 'walkthrough';

export interface ChatSession {
  id: string;
  gameSlug: string;
  messages: ChatMessage[];
  mode: ChatMode;
  createdAt: number;
}
