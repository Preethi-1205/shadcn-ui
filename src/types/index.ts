export interface AIModel {
  id: string;
  name: string;
  provider: string;
  maxTokens: number;
  description: string;
}

export interface Template {
  id: string;
  name: string;
  content: string;
  category: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  metadata?: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
  };
}

export interface AIParameters {
  temperature: number;
  maxTokens: number;
  topP: number;
  frequencyPenalty: number;
}

export interface Theme {
  mode: 'light' | 'dark';
}