import React, { useRef, useEffect } from 'react';
import { Copy, Download, Trash2, Bot, User, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useAI } from '@/contexts/AIContext';
import { useToast } from '@/hooks/use-toast';
import { ChatMessage } from '@/types';

export const ChatArea: React.FC = () => {
  const { messages, clearMessages } = useAI();
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const copyToClipboard = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      toast({
        title: 'Copied!',
        description: 'Message copied to clipboard',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to copy to clipboard',
        variant: 'destructive',
      });
    }
  };

  const exportChat = () => {
    const chatData = {
      messages,
      exportedAt: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(chatData, null, 2)], {
      type: 'application/json',
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chat-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: 'Success',
      description: 'Chat exported successfully',
    });
  };

  const formatContent = (content: string) => {
    // Split by code blocks
    const parts = content.split(/(```[\s\S]*?```)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('```') && part.endsWith('```')) {
        // Extract language and code
        const lines = part.slice(3, -3).split('\n');
        const language = lines[0] || '';
        const code = lines.slice(1).join('\n');
        
        return (
          <div key={index} className="my-4 relative group">
            <div className="bg-muted rounded-lg overflow-hidden">
              {language && (
                <div className="px-4 py-2 bg-muted-foreground/10 text-sm font-medium border-b">
                  {language}
                </div>
              )}
              <div className="relative">
                <pre className="p-4 overflow-x-auto text-sm">
                  <code>{code}</code>
                </pre>
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => copyToClipboard(code)}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        );
      }
      
      // Regular text with basic formatting
      return (
        <div key={index} className="whitespace-pre-wrap">
          {part.split('\n').map((line, lineIndex) => (
            <div key={lineIndex}>
              {line.startsWith('# ') ? (
                <h1 className="text-xl font-bold mt-4 mb-2">{line.slice(2)}</h1>
              ) : line.startsWith('## ') ? (
                <h2 className="text-lg font-semibold mt-3 mb-2">{line.slice(3)}</h2>
              ) : line.startsWith('### ') ? (
                <h3 className="text-base font-medium mt-2 mb-1">{line.slice(4)}</h3>
              ) : line.startsWith('- ') ? (
                <li className="ml-4 list-disc">{line.slice(2)}</li>
              ) : line.match(/^\d+\. /) ? (
                <li className="ml-4 list-decimal">{line.replace(/^\d+\. /, '')}</li>
              ) : (
                <span>{line}</span>
              )}
            </div>
          ))}
        </div>
      );
    });
  };

  const MessageBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isUser = message.role === 'user';
    
    return (
      <div className={`flex gap-2 sm:gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        <div className={`flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
          isUser ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
        }`}>
          {isUser ? <User className="h-3 w-3 sm:h-4 sm:w-4" /> : <Bot className="h-3 w-3 sm:h-4 sm:w-4" />}
        </div>
        
        <Card className={`max-w-[85%] sm:max-w-[80%] ${isUser ? 'bg-primary text-primary-foreground' : 'bg-card'}`}>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <Badge variant={isUser ? 'secondary' : 'default'} className="text-xs">
                {isUser ? 'You' : 'Assistant'}
              </Badge>
              <div className="flex items-center gap-1">
                <span className="text-xs opacity-70">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-5 w-5 sm:h-6 sm:w-6 p-0 opacity-50 hover:opacity-100"
                  onClick={() => copyToClipboard(message.content)}
                >
                  <Copy className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                </Button>
              </div>
            </div>
            
            <div className="text-xs sm:text-sm">
              {formatContent(message.content)}
            </div>
            
            {message.metadata && (
              <div className="mt-2 sm:mt-3 pt-2 border-t border-border/20">
                <div className="flex flex-wrap gap-1 sm:gap-2 text-xs opacity-70">
                  {message.metadata.model && (
                    <span>Model: {message.metadata.model}</span>
                  )}
                  {message.metadata.temperature !== undefined && (
                    <span>Temp: {message.metadata.temperature}</span>
                  )}
                  {message.metadata.maxTokens && (
                    <span>Tokens: {message.metadata.maxTokens}</span>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <Card className="h-full flex flex-col">
      <div className="p-2 sm:p-4 border-b">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <h2 className="text-base sm:text-lg font-semibold">Chat</h2>
            <Badge variant="outline" className="text-xs">
              {messages.length} messages
            </Badge>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={exportChat}
              disabled={messages.length === 0}
              className="gap-1 sm:gap-2 text-xs sm:text-sm h-8 sm:h-9"
            >
              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Export</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={clearMessages}
              disabled={messages.length === 0}
              className="gap-1 sm:gap-2 text-destructive hover:text-destructive text-xs sm:text-sm h-8 sm:h-9"
            >
              <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Clear</span>
            </Button>
          </div>
        </div>
      </div>
      
      <ScrollArea className="flex-1 p-2 sm:p-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center">
            <div className="space-y-4 max-w-md px-4">
              <Bot className="mx-auto h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground/30" />
              <div>
                <h3 className="text-base sm:text-lg font-medium text-muted-foreground">Start a conversation</h3>
                <p className="text-xs sm:text-sm text-muted-foreground mt-2">
                  Send your first message to begin chatting with RGP AI
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-6">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </div>
        )}
        <div ref={messagesEndRef} />
      </ScrollArea>
    </Card>
  );
};