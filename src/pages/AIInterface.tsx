import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sidebar } from '@/components/Sidebar';
import { ChatArea } from '@/components/ChatArea';
import { PromptEditor } from '@/components/PromptEditor';
import { useAI } from '@/contexts/AIContext';
import { generateResponse } from '@/lib/mockApi';
import { ChatMessage } from '@/types';
import { useToast } from '@/hooks/use-toast';

export const AIInterface: React.FC = () => {
  const { parameters, addMessage } = useAI();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const handleSendMessage = async (content: string) => {
    setIsLoading(true);

    // Add user message
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };
    addMessage(userMessage);

    try {
      // Generate RGP response using mock model
      const mockModel = {
        id: 'rgp-engine',
        name: 'RGP Growth Engine',
        provider: 'RGP',
        description: 'Real-time Growth Predictor AI',
        maxTokens: 4096
      };
      
      const response = await generateResponse(content, mockModel, parameters);
      
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
        metadata: {
          model: 'RGP Growth Engine',
          temperature: parameters.temperature,
          maxTokens: parameters.maxTokens,
        },
      };
      addMessage(assistantMessage);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to generate response from RGP Engine',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen flex overflow-hidden bg-background relative">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b h-14 flex items-center px-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          className="mr-2"
        >
          {isMobileSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
        <h1 className="text-lg font-semibold">RGP AI</h1>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 z-40 bg-black/50"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div className={`
        md:hidden fixed left-0 top-0 bottom-0 z-50 w-80 transform transition-transform duration-300 ease-in-out
        ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 pt-14 md:pt-0">
        {/* Chat Area */}
        <div className="flex-1 p-2 sm:p-4 min-h-0">
          <ChatArea />
        </div>

        {/* Prompt Editor */}
        <div className="flex-shrink-0 p-2 sm:p-4 pt-0">
          <PromptEditor 
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
};