import React from 'react';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useAI } from '@/contexts/AIContext';

export const ParametersPanel: React.FC = () => {
  const { parameters, setParameters } = useAI();

  const updateParameter = (key: keyof typeof parameters, value: number) => {
    setParameters({
      ...parameters,
      [key]: value,
    });
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">AI Parameters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Temperature */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Label htmlFor="temperature-slider" className="text-sm font-medium">
              Temperature: {parameters.temperature}
            </Label>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="h-4 w-4 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent>
                <p>Controls randomness. Lower values make output more deterministic.</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <Slider
            id="temperature-slider"
            min={0}
            max={2}
            step={0.1}
            value={[parameters.temperature]}
            onValueChange={(value) => updateParameter('temperature', value[0])}
            className="w-full"
            aria-label="Temperature parameter"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Deterministic</span>
            <span>Creative</span>
          </div>
        </div>

        {/* Max Tokens */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Label htmlFor="tokens-slider" className="text-sm font-medium">
              Max Tokens: {parameters.maxTokens}
            </Label>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="h-4 w-4 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent>
                <p>Maximum number of tokens in the response.</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <Slider
            id="tokens-slider"
            min={100}
            max={4096}
            step={100}
            value={[parameters.maxTokens]}
            onValueChange={(value) => updateParameter('maxTokens', value[0])}
            className="w-full"
            aria-label="Max tokens parameter"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>100</span>
            <span>4,096</span>
          </div>
        </div>

        {/* Top P */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Label htmlFor="topp-slider" className="text-sm font-medium">
              Top P: {parameters.topP}
            </Label>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="h-4 w-4 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent>
                <p>Controls diversity via nucleus sampling.</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <Slider
            id="topp-slider"
            min={0.1}
            max={1}
            step={0.1}
            value={[parameters.topP]}
            onValueChange={(value) => updateParameter('topP', value[0])}
            className="w-full"
            aria-label="Top P parameter"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Focused</span>
            <span>Diverse</span>
          </div>
        </div>

        {/* Frequency Penalty */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Label htmlFor="frequency-slider" className="text-sm font-medium">
              Frequency Penalty: {parameters.frequencyPenalty}
            </Label>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="h-4 w-4 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent>
                <p>Reduces repetition of tokens based on their frequency.</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <Slider
            id="frequency-slider"
            min={0}
            max={2}
            step={0.1}
            value={[parameters.frequencyPenalty]}
            onValueChange={(value) => updateParameter('frequencyPenalty', value[0])}
            className="w-full"
            aria-label="Frequency penalty parameter"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>No penalty</span>
            <span>High penalty</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};