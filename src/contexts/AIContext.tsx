import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Template, ChatMessage, AIParameters, AIModel } from '@/types';

interface AIContextType {
  templates: Template[];
  setTemplates: (templates: Template[]) => void;
  messages: ChatMessage[];
  setMessages: (messages: ChatMessage[]) => void;
  parameters: AIParameters;
  setParameters: (parameters: AIParameters) => void;
  selectedModel: AIModel | null;
  setSelectedModel: (model: AIModel | null) => void;
  addMessage: (message: ChatMessage) => void;
  clearMessages: () => void;
}

const AIContext = createContext<AIContextType | undefined>(undefined);

export const useAI = () => {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
};

interface AIProviderProps {
  children: ReactNode;
}

export const AIProvider: React.FC<AIProviderProps> = ({ children }) => {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [selectedModel, setSelectedModel] = useState<AIModel | null>({
    id: 'rgp-engine',
    name: 'RGP Growth Engine',
    provider: 'RGP',
    maxTokens: 4096,
    description: 'Real-time Growth Predictor AI specialized in business growth analytics'
  });
  const [parameters, setParameters] = useState<AIParameters>({
    temperature: 0.7,
    maxTokens: 2048,
    topP: 1.0,
    frequencyPenalty: 0.0,
  });

  const addMessage = (message: ChatMessage) => {
    setMessages(prev => [...prev, message]);
  };

  const clearMessages = () => {
    setMessages([]);
  };

  const value = {
    templates,
    setTemplates,
    messages,
    setMessages,
    parameters,
    setParameters,
    selectedModel,
    setSelectedModel,
    addMessage,
    clearMessages,
  };

  return (
    <AIContext.Provider value={value}>
      {children}
    </AIContext.Provider>
  );
};