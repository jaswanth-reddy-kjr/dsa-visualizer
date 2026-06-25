import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Play, Square, SkipForward, RotateCcw } from 'lucide-react';
import SpeedController from '@/components/SpeedController.jsx';

export default function KadaneVisualizer() {
  const [inputStr, setInputStr] = useState("-2, 1, -3, 4, -1, 2, 1, -5, 4");
  const [array, setArray] = useState([-2, 1, -3, 4, -1, 2, 1, -5, 4]);
  const [currentIdx, setCurrentIdx] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  
  const [curMax, setCurMax] = useState(0);
  const [maxSoFar, setMaxSoFar] = useState(-Infinity);
  const [bestStart, setBestStart] = useState(0);
  const [bestEnd, setBestEnd] = useState(-1);
  const [curStart, setCurStart] = useState(0);
  const [explanation, setExplanation] = useState("Ready to start Kadane's Algorithm.");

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
    setCurMax(0);
    setMaxSoFar(-Infinity);
    setBestStart(0);
    setBestEnd(-1);
    setCurStart(0);
    setExplanation("Visualization reset. Ready to start.");
  };

  const stepForward = () => {
    if (currentIdx >= array.length - 1) {
      setIsPlaying(false);
      setExplanation(`Finished! Maximum subarray sum is ${maxSoFar}.`);
      return;
    }
    
    const idx = currentIdx + 1;
    setCurrentIdx(idx);
    
    const val = array[idx];
    let newCurMax = curMax + val;
    let newCurStart = curStart;
    
    let msg = "";

    if (val > newCurMax || idx === 0) {
      newCurMax = val;
      newCurStart = idx;
      msg = `Element ${val} > (Current Sum + ${val}). Starting new subarray at index ${idx}. `;
    } else {
      msg = `Adding ${val} to current sum to get ${newCurMax}. `;
    }

    setCurMax(newCurMax);
    setCurStart(newCurStart);

    if (newCurMax > maxSoFar || idx === 0) {
      setMaxSoFar(newCurMax);
      setBestStart(newCurStart);
      setBestEnd(idx);
      msg += `New Max So Far found: ${newCurMax}!`;
    } else {
      msg += `Max So Far remains ${maxSoFar}.`;
    }

    setExplanation(msg);
  };

  useEffect(() => {
    let timer;
    if (isPlaying && currentIdx < array.length) {
      timer = setTimeout(stepForward, 1500 / speed);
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-sky-500/10 border border-sky-500/20 p-6 rounded-xl flex flex-col items-center justify-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-sky-600/80 mb-2">Current Subarray Sum</span>
          <span className="text-5xl font-black text-sky-600">{currentIdx === -1 ? '-' : curMax}</span>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-xl flex flex-col items-center justify-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-emerald-600/80 mb-2">Max So Far</span>
          <span className="text-5xl font-black text-emerald-600">{maxSoFar === -Infinity ? '-' : maxSoFar}</span>
        </div>
      </div>

      {/* Explanation */}
      <div className="bg-muted text-muted-foreground p-4 rounded-xl font-medium flex items-center justify-between border">
        <p>{explanation}</p>
        <span className="text-sm bg-background px-3 py-1 rounded-full shadow-sm">
          Step {Math.min(currentIdx + 1, array.length)} / {array.length}
        </span>
      </div>

      {/* Array Canvas */}
      <div className="flex flex-wrap gap-2 py-8 justify-center">
        <AnimatePresence>
          {array.map((val, idx) => {
            const isCurrent = idx === currentIdx;
            const inBestSubarray = idx >= bestStart && idx <= bestEnd;
            const inCurSubarray = idx >= curStart && idx <= currentIdx;
            
            let bgClass = "bg-card border-border text-foreground";
            if (inBestSubarray) {
              bgClass = "bg-emerald-500 border-emerald-600 text-white shadow-lg scale-105 z-10";
            } else if (isCurrent) {
              bgClass = "bg-sky-500/20 border-sky-500 text-sky-600 scale-110 z-20 shadow-md";
            } else if (inCurSubarray) {
              bgClass = "bg-sky-500/10 border-sky-500/50 text-sky-600/80";
            } else if (idx < currentIdx) {
              bgClass = "bg-muted border-border/50 text-muted-foreground/50";
            }

            return (
              <motion.div
                key={`k-${idx}`}
                layout
                className={`w-14 h-16 flex flex-col items-center justify-center rounded-lg border-2 transition-all duration-300 ${bgClass}`}
              >
                <span className="text-xs opacity-70 mb-1">{idx}</span>
                <span className="font-bold text-lg leading-none">{val}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}