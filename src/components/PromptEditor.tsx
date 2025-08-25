import React, { useState } from 'react';
import { Send, Loader2, FileText, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { TemplateManager } from './TemplateManager';
import { useAI } from '@/contexts/AIContext';
import { Template } from '@/types';

interface PromptEditorProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export const PromptEditor: React.FC<PromptEditorProps> = ({ onSendMessage, isLoading }) => {
  const { selectedModel } = useAI();
  const [prompt, setPrompt] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [isTemplateDialogOpen, setIsTemplateDialogOpen] = useState(false);

  const handleSend = () => {
    if (!prompt.trim() || isLoading) return;
    
    onSendMessage(prompt);
    setPrompt('');
    setSelectedTemplate(null);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTemplateSelect = (template: Template) => {
    setPrompt(template.content);
    setSelectedTemplate(template);
    setIsTemplateDialogOpen(false);
  };

  const clearTemplate = () => {
    setSelectedTemplate(null);
    setPrompt('');
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-3 sm:pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base sm:text-lg flex items-center gap-2">
            <Wand2 className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="hidden sm:inline">Prompt Editor</span>
            <span className="sm:hidden">Chat</span>
          </CardTitle>
          <Dialog open={isTemplateDialogOpen} onOpenChange={setIsTemplateDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1 sm:gap-2 text-xs sm:text-sm h-8 sm:h-9">
                <FileText className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Templates</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] mx-2">
              <DialogHeader>
                <DialogTitle>Select Template</DialogTitle>
              </DialogHeader>
              <TemplateManager onSelectTemplate={handleTemplateSelect} />
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 sm:space-y-4">
        {selectedTemplate && (
          <div className="flex items-center justify-between p-2 sm:p-3 bg-accent rounded-lg">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <FileText className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
              <span className="text-xs sm:text-sm font-medium truncate">{selectedTemplate.name}</span>
              <Badge variant="secondary" className="text-xs hidden sm:inline-flex">
                {selectedTemplate.category}
              </Badge>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={clearTemplate}
              className="h-6 w-6 sm:h-8 sm:w-8 p-0 flex-shrink-0"
            >
              ×
            </Button>
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="prompt-input" className="text-xs sm:text-sm font-medium">
              Your Message
            </label>
            {selectedModel && (
              <Badge variant="outline" className="text-xs">
                {selectedModel.name}
              </Badge>
            )}
          </div>
          <Textarea
            id="prompt-input"
            placeholder="Ask me about growth predictions... Try 'hi', 'help', or 'demo'"
            className="min-h-[80px] sm:min-h-[120px] resize-none text-sm sm:text-base"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={isLoading}
          />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{prompt.length} characters</span>
            <span className="hidden sm:inline">Ctrl+Enter to send</span>
          </div>
        </div>

        <div className="flex justify-end">
          <Button 
            onClick={handleSend}
            disabled={!prompt.trim() || isLoading}
            className="gap-2 text-sm sm:text-base h-9 sm:h-10"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="hidden sm:inline">Generating...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span className="hidden sm:inline">Send Message</span>
                <span className="sm:hidden">Send</span>
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};