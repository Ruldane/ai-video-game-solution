import type { ChatMode } from './chat';

export interface AIRequest {
  message: string;
  gameSlug: string;
  mode: ChatMode;
  history: Array<{ role: string; content: string }>;
}

export interface AIResponse {
  content: string;
  gameSlug?: string;
}

export interface SystemPromptConfig {
  gameName: string;
  genre: string;
  mode: ChatMode;
  ragContext?: string;
}
