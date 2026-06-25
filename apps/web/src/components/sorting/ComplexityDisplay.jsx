import React from 'react';
import { algorithmComplexity } from '@/utils/SortingAlgorithms.js';

const ComplexityDisplay = ({ algorithm }) => {
  if (!algorithm || !algorithmComplexity[algorithm]) {
    return null;
  }

  const complexity = algorithmComplexity[algorithm];

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-foreground">Time Complexity</h3>
      <div className="grid grid-cols-3 gap-3 text-sm text-center">
        <div className="bg-muted/30 rounded-xl p-3 border border-white/5 shadow-inner">
          <div className="text-muted-foreground text-[10px] mb-1 uppercase tracking-wider font-semibold">Best</div>
          <code className="font-bold text-teal-400">{complexity.time.best}</code>
        </div>
        <div className="bg-muted/30 rounded-xl p-3 border border-white/5 shadow-inner">
          <div className="text-muted-foreground text-[10px] mb-1 uppercase tracking-wider font-semibold">Average</div>
          <code className="font-bold text-amber-400">{complexity.time.average}</code>
        </div>
        <div className="bg-muted/30 rounded-xl p-3 border border-white/5 shadow-inner">
          <div className="text-muted-foreground text-[10px] mb-1 uppercase tracking-wider font-semibold">Worst</div>
          <code className="font-bold text-rose-400">{complexity.time.worst}</code>
        </div>
      </div>
    </div>
  );
};

export default ComplexityDisplay;