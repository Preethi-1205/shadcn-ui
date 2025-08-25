import React from 'react';
import { TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const ModelSelector: React.FC = () => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">
        AI Engine
      </label>
      <div className="flex items-center space-x-3 p-3 border rounded-lg bg-muted/50">
        <TrendingUp className="h-5 w-5 text-primary" />
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <span className="font-medium">RGP Growth Engine</span>
            <Badge variant="default" className="text-xs">
              Active
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Real-time Growth Predictor AI - Advanced analytics and prediction engine
          </p>
        </div>
      </div>
    </div>
  );
};