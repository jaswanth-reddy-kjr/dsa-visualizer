import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Play, Square, SkipForward, RotateCcw } from 'lucide-react';
import SpeedController from '@/components/SpeedController.jsx';

export default function PrefixSumVisualizer() {
  const [inputStr, setInputStr] = useState("1, 2, 3, 4, 5");
  const [array, setArray] = useState([1, 2, 3, 4, 5]);
  const [prefixSum, setPrefixSum] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [explanation, setExplanation] = useState("Ready to build Prefix Sum array.");

  const parseInput = () => {
    const arr = inputStr.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    if (arr.length > 0 && arr.length <= 15) {
      setArray(arr);
      reset();
    }
  };

  const reset = () => {
    setIsPlaying(false);
    setCurrentIdx(-1);
    setPrefixSum([]);
    setExplanation("Visualization reset. Ready to start.");
  };

  const stepForward = () => {
    if (currentIdx >= array.length - 1) {
      setIsPlaying(false);
      setExplanation("Prefix Sum array computation complete!");
      return;
    }
    
    const nextIdx = currentIdx + 1;
    setCurrentIdx(nextIdx);
    
    setPrefixSum(prev => {
      const nextArr = [...prev];
      const sum = nextIdx === 0 ? array[0] : nextArr[nextIdx - 1] + array[nextIdx];
      nextArr.push(sum);
      
      setExplanation(
        nextIdx === 0 
          ? `Step 1: First element is copied directly. P[0] = ${array[0]}`
          : `Step ${nextIdx + 1}: P[${nextIdx}] = P[${nextIdx - 1}] + A[${nextIdx}] = ${nextArr[nextIdx - 1]} + ${array[nextIdx]} = ${sum}`
      );
      
      return nextArr;
    });
  };

  useEffect(() => {
    let timer;
    if (isPlaying && currentIdx < array.length) {
      timer = setTimeout(stepForward, 1200 / speed);
    } else if (currentIdx >= array.length - 1) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentIdx, array.length, speed]);

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-card rounded-2xl shadow-sm border border-border flex flex-col gap-6">
      {/* Controls */}
      <div className="flex flex-wrap items-end gap-4 border-b border-border pb-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-muted-foreground">Input Array (comma separated)</label>
          <div className="flex gap-2">
            <Input 
              value={inputStr} 
              onChange={(e) => setInputStr(e.target.value)}
              className="w-64"
            />
            <Button variant="secondary" onClick={parseInput}>Update</Button>
          </div>
        </div>
        <div className="flex gap-2 ml-auto">
          <Button variant={isPlaying ? "secondary" : "default"} onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? <Square className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
          <Button variant="outline" onClick={stepForward} disabled={isPlaying || currentIdx >= array.length - 1}>
            <SkipForward className="w-4 h-4 mr-2" /> Step
          </Button>
          <Button variant="outline" onClick={reset}>
            <RotateCcw className="w-4 h-4 mr-2" /> Reset
          </Button>
        </div>
      </div>

      <SpeedController speed={speed} setSpeed={setSpeed} disabled={isPlaying} />

      {/* Explanation */}
      <div className="bg-primary/10 text-primary-foreground border border-primary/20 p-4 rounded-xl font-medium flex items-center justify-between">
        <p className="text-primary">{explanation}</p>
        <span className="text-sm bg-background/50 px-3 py-1 rounded-full text-primary/80">
          Step {Math.min(currentIdx + 1, array.length)} / {array.length}
        </span>
      </div>

      {/* Canvas */}
      <div className="flex flex-col gap-12 py-8 relative">
        <div className="flex items-center gap-4">
          <div className="w-24 font-semibold text-right text-muted-foreground">Array [A]:</div>
          <div className="flex flex-wrap gap-3">
            <AnimatePresence>
              {array.map((val, idx) => (
                <motion.div
                  key={`a-${idx}`}
                  className={`w-14 h-14 flex items-center justify-center rounded-xl border-2 font-bold text-lg transition-colors
                    ${idx === currentIdx ? 'border-sky-500 bg-sky-500/20 text-sky-600' : 
                      idx < currentIdx ? 'border-border bg-muted/50 text-muted-foreground' : 
                      'border-border bg-card text-foreground'}`}
                >
                  {val}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Connectors Simulation */}
        {currentIdx > 0 && (
          <div className="absolute top-[88px] left-[120px] w-full h-8 opacity-50 pointer-events-none">
            <svg width="100%" height="100%">
               <path d={`M ${currentIdx * 68 - 14} 0 Q ${currentIdx * 68 - 14} 20 ${currentIdx * 68 + 20} 20 T ${currentIdx * 68 + 20} 40`} stroke="currentColor" fill="transparent" className="text-sky-500" strokeWidth="2" strokeDasharray="4 4" />
            </svg>
          </div>
        )}

        <div className="flex items-center gap-4">
          <div className="w-24 font-semibold text-right text-muted-foreground">Prefix [P]:</div>
          <div className="flex flex-wrap gap-3">
            <AnimatePresence>
              {array.map((_, idx) => {
                const isProcessed = idx <= currentIdx;
                const isCurrent = idx === currentIdx;
                return (
                  <motion.div
                    key={`p-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`w-14 h-14 flex items-center justify-center rounded-xl border-2 font-bold text-lg transition-colors
                      ${isCurrent ? 'border-emerald-500 bg-emerald-500/20 text-emerald-600' : 
                        isProcessed ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-600/80' : 
                        'border-dashed border-border/50 bg-transparent text-transparent'}`}
                  >
                    {isProcessed ? prefixSum[idx] : ""}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}