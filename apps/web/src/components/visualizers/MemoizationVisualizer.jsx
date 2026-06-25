import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Play, Square, RotateCcw, StepForward } from 'lucide-react';
import SpeedController from '@/components/SpeedController.jsx';

const fibSteps = [
  { call: 'F(4)', type: 'call', node: 1, parent: null, desc: "Call F(4)" },
  { call: 'F(3)', type: 'call', node: 2, parent: 1, desc: "F(4) needs F(3)" },
  { call: 'F(2)', type: 'call', node: 3, parent: 2, desc: "F(3) needs F(2)" },
  { call: 'F(1)', type: 'base', node: 4, parent: 3, desc: "F(2) needs F(1) -> Base case 1", val: 1 },
  { call: 'F(0)', type: 'base', node: 5, parent: 3, desc: "F(2) needs F(0) -> Base case 0", val: 0 },
  { call: 'F(2)', type: 'compute', node: 3, desc: "F(2) = 1 + 0 = 1", cache: { 2: 1 }, val: 1 },
  { call: 'F(1)', type: 'cache-hit', node: 6, parent: 2, desc: "F(3) needs F(1). Base case hit -> 1", val: 1 },
  { call: 'F(3)', type: 'compute', node: 2, desc: "F(3) = 1 + 1 = 2", cache: { 2: 1, 3: 2 }, val: 2 },
  { call: 'F(2)', type: 'cache-hit', node: 7, parent: 1, desc: "F(4) needs F(2). CACHE HIT! O(1) return 1.", val: 1 },
  { call: 'F(4)', type: 'compute', node: 1, desc: "F(4) = 2 + 1 = 3. Done!", cache: { 2: 1, 3: 2, 4: 3 }, val: 3 }
];

export default function MemoizationVisualizer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStepIdx, setCurrentStepIdx] = useState(-1);
  const [cache, setCache] = useState({});
  const [activeNodes, setActiveNodes] = useState([]);
  const [computedNodes, setComputedNodes] = useState({});
  const [isDone, setIsDone] = useState(false);
  const [speed, setSpeed] = useState(1);

  const reset = () => {
    setIsPlaying(false);
    setCurrentStepIdx(-1);
    setCache({});
    setActiveNodes([]);
    setComputedNodes({});
    setIsDone(false);
  };

  const stepForward = () => {
    if (currentStepIdx >= fibSteps.length - 1) {
      setIsPlaying(false);
      setIsDone(true);
      return;
    }
    const idx = currentStepIdx + 1;
    setCurrentStepIdx(idx);
    const step = fibSteps[idx];

    if (step.cache) setCache(step.cache);
    
    if (step.type === 'call' || step.type === 'base' || step.type === 'cache-hit') {
      setActiveNodes(prev => [...prev, step.node]);
    }
    
    if (step.type === 'compute' || step.type === 'base' || step.type === 'cache-hit') {
      setComputedNodes(prev => ({...prev, [step.node]: step.val}));
    }
  };

  useEffect(() => {
    let timer;
    if (isPlaying && !isDone) {
      timer = setTimeout(stepForward, 1800 / speed);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStepIdx, isDone, speed]);

  const currentStepData = currentStepIdx >= 0 ? fibSteps[currentStepIdx] : { desc: "Click Play to visualize Memoized Fibonacci F(4)." };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-card rounded-2xl shadow-sm border border-border flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-border pb-6">
        <h2 className="text-xl font-bold">Memoization (Top-Down DP)</h2>
        <div className="flex flex-wrap gap-2">
          <Button variant={isPlaying ? "secondary" : "default"} onClick={() => setIsPlaying(!isPlaying)} disabled={isDone && !isPlaying}>
            {isPlaying ? <Square className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
          <Button variant="outline" onClick={stepForward} disabled={isPlaying || isDone}>
            <StepForward className="w-4 h-4 mr-2" /> Step
          </Button>
          <Button variant="outline" onClick={reset}>
            <RotateCcw className="w-4 h-4 mr-2" /> Reset
          </Button>
        </div>
      </div>
      
      <SpeedController speed={speed} setSpeed={setSpeed} disabled={isPlaying} />

      <div className={`p-4 rounded-xl font-medium border transition-colors ${currentStepData.type === 'cache-hit' ? 'bg-emerald-500/20 text-emerald-700 border-emerald-500/50' : 'bg-primary/10 text-primary-foreground border-primary/20'}`}>
        {currentStepData.desc}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 border rounded-xl bg-muted/20 h-[350px] flex items-center justify-center p-4">
           <div className="flex flex-col items-center gap-6">
              <Node id={1} label="F(4)" active={activeNodes} computed={computedNodes} current={currentStepData.node} />
              
              <div className="flex gap-16 relative">
                 <div className="absolute top-[-24px] left-[50px] w-px h-6 bg-border" />
                 <div className="absolute top-[-24px] right-[50px] w-px h-6 bg-border" />
                 
                 <div className="flex flex-col items-center gap-6">
                    <Node id={2} label="F(3)" active={activeNodes} computed={computedNodes} current={currentStepData.node} />
                    <div className="flex gap-4">
                       <Node id={3} label="F(2)" active={activeNodes} computed={computedNodes} current={currentStepData.node} />
                       <Node id={6} label="F(1)" active={activeNodes} computed={computedNodes} current={currentStepData.node} isHit={currentStepData.type==='cache-hit' && currentStepData.node === 6} />
                    </div>
                    {activeNodes.includes(3) && (
                      <div className="flex gap-2 mt-[-16px]">
                        <Node id={4} label="F(1)" active={activeNodes} computed={computedNodes} current={currentStepData.node} scale={0.8} />
                        <Node id={5} label="F(0)" active={activeNodes} computed={computedNodes} current={currentStepData.node} scale={0.8} />
                      </div>
                    )}
                 </div>
                 
                 <div className="flex flex-col items-center">
                    <Node id={7} label="F(2)" active={activeNodes} computed={computedNodes} current={currentStepData.node} isHit={currentStepData.type==='cache-hit' && currentStepData.node === 7} />
                 </div>
              </div>
           </div>
        </div>

        <div className="bg-card border rounded-xl p-4 flex flex-col">
          <h3 className="font-semibold text-sm text-muted-foreground uppercase mb-3">Cache Table</h3>
          <div className="flex flex-col gap-2">
            {Object.keys(cache).length === 0 && <span className="text-muted-foreground italic">Empty</span>}
            <AnimatePresence>
              {Object.entries(cache).map(([k, v]) => (
                <motion.div key={k} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} 
                  className="flex justify-between px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 rounded-lg font-mono">
                  <span>F({k})</span>
                  <span className="font-bold">{v}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function Node({ id, label, active, computed, current, isHit, scale=1 }) {
  const isVisible = active.includes(id);
  const isComputed = computed[id] !== undefined;
  const isCurrent = current === id;
  
  if (!isVisible) return <div className="w-16 h-12" style={{ transform: `scale(${scale})` }} />;

  let bg = "bg-card border-border text-foreground";
  if (isHit) bg = "bg-emerald-500 border-emerald-600 text-white ring-4 ring-emerald-500/30";
  else if (isCurrent) bg = "bg-sky-500 border-sky-600 text-white shadow-lg";
  else if (isComputed) bg = "bg-emerald-500/20 border-emerald-500/50 text-emerald-700";

  return (
    <motion.div initial={{ scale: 0 }} animate={{ scale: scale }}
      className={`w-16 h-12 flex flex-col items-center justify-center rounded-lg border-2 font-bold transition-colors ${bg}`}
    >
      <span>{label}</span>
      {isComputed && <span className="text-[10px] leading-none opacity-80">= {computed[id]}</span>}
    </motion.div>
  );
}