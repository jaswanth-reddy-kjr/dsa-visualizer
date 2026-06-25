import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';
import { algorithmComplexity, algorithmDescriptions } from '@/utils/SortingAlgorithms.js';

const ExplanationPanel = ({ explanation, currentStep, totalSteps, algorithm, isPlaying, isPaused }) => {
  const progress = totalSteps > 0 ? (currentStep / totalSteps) * 100 : 0;
  const complexity = algorithmComplexity[algorithm];
  const description = algorithmDescriptions[algorithm];

  let statusText = "Ready";
  if (isPlaying) statusText = "Playing";
  if (isPaused) statusText = "Paused";
  if (currentStep === totalSteps && totalSteps > 0) statusText = "Complete";

  return (
    <Card className="shadow-sm border-muted">
      <CardHeader className="pb-3 border-b bg-muted/10">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Current Operation</CardTitle>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-primary animate-pulse' : isPaused ? 'bg-amber-500' : 'bg-muted-foreground'}`} />
              {statusText}
            </span>
            <span className="text-sm font-medium text-muted-foreground tabular-nums">
              Step {currentStep} / {totalSteps || '?'}
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          
          <div className="min-h-[4rem] flex items-center bg-muted/30 p-4 rounded-xl border border-border/50">
            <AnimatePresence mode="wait">
              <motion.p
                key={explanation || 'empty'}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="text-base md:text-lg font-medium leading-relaxed text-foreground"
              >
                {explanation || description || 'Click Play to start the visualization'}
              </motion.p>
            </AnimatePresence>
          </div>

          {complexity && (
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="space-y-1">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Time Complexity</span>
                <div className="flex items-center gap-2">
                  <code className="text-sm font-semibold bg-secondary px-2 py-1 rounded-md">{complexity.time.average}</code>
                  <span className="text-xs text-muted-foreground">avg</span>
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Space Complexity</span>
                <div className="flex items-center gap-2">
                  <code className="text-sm font-semibold bg-secondary px-2 py-1 rounded-md">{complexity.space}</code>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ExplanationPanel;