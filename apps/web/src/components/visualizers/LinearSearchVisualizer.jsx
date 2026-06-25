import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Play, Square, SkipForward, RotateCcw } from 'lucide-react';
import SpeedController from '@/components/SpeedController.jsx';

export default function LinearSearchVisualizer() {
  const [arrayStr, setArrayStr] = useState('4, 2, 9, 1, 5, 8, 3');
  const [targetStr, setTargetStr] = useState('5');
  const [array, setArray] = useState([4, 2, 9, 1, 5, 8, 3]);
  const [target, setTarget] = useState(5);
  const [currentIdx, setCurrentIdx] = useState(-1);
  const [foundIdx, setFoundIdx] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [explanation, setExplanation] = useState('Enter an array and a target to start.');

  const reset = () => {
    const arr = arrayStr.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    const t = parseInt(targetStr);
    if (arr.length > 0) setArray(arr);
    if (!isNaN(t)) setTarget(t);
    setCurrentIdx(-1);
    setFoundIdx(-1);
    setIsPlaying(false);
    setExplanation('Ready to search.');
  };

  const stepForward = () => {
    if (foundIdx !== -1 || currentIdx >= array.length - 1) {
      setIsPlaying(false);
      if (foundIdx === -1) setExplanation(`Target ${target} not found in the array.`);
      return;
    }
    
    const nextIdx = currentIdx + 1;
    setCurrentIdx(nextIdx);
    
    if (array[nextIdx] === target) {
      setFoundIdx(nextIdx);
      setExplanation(`Found target ${target} at index ${nextIdx}!`);
      setIsPlaying(false);
    } else {
      setExplanation(`Checking index ${nextIdx}: ${array[nextIdx]} !== ${target}. Moving to next.`);
    }
  };

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setTimeout(stepForward, 1000 / speed);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentIdx, foundIdx, array.length, speed]);

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-card rounded-2xl shadow-sm border border-border flex flex-col gap-6">
      <div className="flex flex-wrap items-end gap-4 border-b border-border pb-6">
        <div className="flex gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-muted-foreground">Array</label>
            <Input value={arrayStr} onChange={e => setArrayStr(e.target.value)} className="w-48" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-muted-foreground">Target</label>
            <Input value={targetStr} onChange={e => setTargetStr(e.target.value)} className="w-24" />
          </div>
          <Button variant="secondary" onClick={reset} className="self-end">Update</Button>
        </div>
        <div className="flex gap-2 ml-auto">
          <Button variant={isPlaying ? "secondary" : "default"} onClick={() => setIsPlaying(!isPlaying)} disabled={foundIdx !== -1 || currentIdx >= array.length - 1}>
            {isPlaying ? <Square className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
          <Button variant="outline" onClick={stepForward} disabled={isPlaying || foundIdx !== -1 || currentIdx >= array.length - 1}>
            <SkipForward className="w-4 h-4 mr-2" /> Step
          </Button>
          <Button variant="outline" onClick={reset}>
            <RotateCcw className="w-4 h-4 mr-2" /> Reset
          </Button>
        </div>
      </div>

      <SpeedController speed={speed} setSpeed={setSpeed} disabled={isPlaying} />

      <div className="bg-primary/10 text-primary-foreground border border-primary/20 p-4 rounded-xl font-medium">
        <p className="text-primary">{explanation}</p>
      </div>

      <div className="flex flex-wrap gap-4 py-12 min-h-[200px] items-center justify-center">
        <AnimatePresence>
          {array.map((val, idx) => {
            const isCurrent = idx === currentIdx;
            const isFound = idx === foundIdx;
            const isPassed = idx < currentIdx && foundIdx === -1;
            
            let bgClass = "bg-card text-foreground";
            let borderClass = "border-border";
            
            if (isFound) {
              bgClass = "bg-emerald-500/20 text-emerald-600 shadow-lg scale-110";
              borderClass = "border-emerald-500";
            } else if (isCurrent) {
              bgClass = "bg-sky-500/20 text-sky-600 scale-110 shadow-md";
              borderClass = "border-sky-500";
            } else if (isPassed) {
              bgClass = "bg-muted text-muted-foreground/50 opacity-60";
              borderClass = "border-border/50";
            }

            return (
              <motion.div
                key={idx}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col items-center justify-center w-16 h-16 rounded-xl border-2 transition-all duration-300 ${bgClass} ${borderClass}`}
              >
                <span className="text-xl font-bold">{val}</span>
                <span className="absolute -bottom-6 text-xs text-muted-foreground">{idx}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}