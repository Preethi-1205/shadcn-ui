import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Settings, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ModelSelector } from './ModelSelector';
import { ParametersPanel } from './ParametersPanel';
import { ThemeToggle } from './ThemeToggle';
import { cn } from '@/lib/utils';

interface SidebarProps {
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <Card className={cn(
      "flex flex-col h-full transition-all duration-300 border-r",
      isCollapsed ? "w-12 sm:w-16" : "w-64 sm:w-80",
      className
    )}>
      {/* Header */}
      <div className="p-2 sm:p-4 border-b">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              <h1 className="text-lg sm:text-xl font-bold">RGP AI</h1>
            </div>
          )}
          <div className="flex items-center gap-1 sm:gap-2">
            {!isCollapsed && <ThemeToggle />}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="w-8 h-8 sm:w-9 sm:h-9 p-0"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
              ) : (
                <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {isCollapsed ? (
          <div className="p-1 sm:p-2 space-y-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-full h-10 sm:h-12 p-1 sm:p-2"
              onClick={() => setIsCollapsed(false)}
              aria-label="Expand to see model selector"
            >
              <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          </div>
        ) : (
          <div className="p-2 sm:p-4 space-y-4 sm:space-y-6 h-full overflow-y-auto">
            {/* Model Selection */}
            <div>
              <ModelSelector />
            </div>

            <Separator />

            {/* Parameters */}
            <div>
              <ParametersPanel />
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-2 sm:p-4 border-t">
          <p className="text-xs text-muted-foreground text-center">
            RGP AI v1.0
          </p>
        </div>
      )}
    </Card>
  );
};