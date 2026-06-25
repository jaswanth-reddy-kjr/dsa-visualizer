import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Play, Square, SkipForward, RotateCcw } from 'lucide-react';
import SpeedController from '@/components/SpeedController.jsx';

export default function HuffmanVisualizer() {
  const [inputStr, setInputStr] = useState("BCAADDDCCACACAC");
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [currentStep, setCurrentStep] = useState(0);
  const [isDone, setIsDone] = useState(false);
  
  const [stepsData, setStepsData] = useState([]);
  
  // Compute steps on init or input change
  const computeSteps = (text) => {
    const sList = [];
    if (!text) return;
    
    // Step 0: Count Freq
    const map = {};
    for (let c of text) {
      map[c] = (map[c] || 0) + 1;
    }
    const freqArr = Object.entries(map).map(([char, freq]) => ({ id: char, char, freq, left: null, right: null, code: '' }));
    freqArr.sort((a, b) => a.freq - b.freq);
    
    sList.push({
      desc: "Step 1: Calculate character frequencies.",
      nodes: [...freqArr]
    });
    
    let heap = [...freqArr];
    let nodeIdCounter = 1;
    
    // Step by step merge
    while (heap.length > 1) {
      heap.sort((a, b) => a.freq - b.freq);
      const left = heap.shift();
      const right = heap.shift();
      const parent = {
        id: `N${nodeIdCounter++}`,
        char: '•',
        freq: left.freq + right.freq,
        left,
        right,
        code: ''
      };
      
      heap.push(parent);
      heap.sort((a, b) => a.freq - b.freq);
      
      sList.push({
        desc: `Merged '${left.char}'(${left.freq}) & '${right.char}'(${right.freq}) -> Node(${parent.freq})`,
        nodes: [...heap]
      });
    }
    
    // Assign codes via BFS/DFS
    const root = heap[0];
    const codes = {};
    const assignCodes = (node, path) => {
      if (!node) return;
      node.code = path;
      if (!node.left && !node.right) codes[node.char] = path;
      assignCodes(node.left, path + "0");
      assignCodes(node.right, path + "1");
    };
    assignCodes(root, "");
    
    sList.push({
      desc: "Step Final: Huffman Tree built. Codes assigned.",
      nodes: [root],
      codes
    });
    
    setStepsData(sList);
    setCurrentStep(0);
    setIsDone(false);
    setIsPlaying(false);
  };

  useEffect(() => {
    computeSteps(inputStr);
  }, []);

  const handleUpdate = () => {
    if (inputStr.trim().length === 0) return;
    computeSteps(inputStr.trim().toUpperCase());
  };

  const stepForward = () => {
    if (currentStep >= stepsData.length - 1) {
      setIsPlaying(false);
      setIsDone(true);
      return;
    }
    setCurrentStep(prev => prev + 1);
  };

  const reset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
    setIsDone(false);
  };

  useEffect(() => {
    let timer;
    if (isPlaying && !isDone) {
      timer = setTimeout(stepForward, 1800 / speed);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, isDone, speed]);

  const currentState = stepsData[currentStep] || { desc: "Ready.", nodes: [] };

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-card rounded-2xl shadow-sm border border-border flex flex-col gap-6">
      <div className="flex flex-wrap items-end gap-4 border-b border-border pb-6">
        <div className="flex gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-muted-foreground">Input String</label>
            <div className="flex gap-2">
              <Input value={inputStr} onChange={e => setInputStr(e.target.value)} className="w-64 uppercase font-mono" maxLength={20} />
              <Button variant="secondary" onClick={handleUpdate}>Parse</Button>
            </div>
          </div>
        </div>
        <div className="flex gap-2 ml-auto">
          <Button variant={isPlaying ? "secondary" : "default"} onClick={() => setIsPlaying(!isPlaying)} disabled={isDone && !isPlaying}>
            {isPlaying ? <Square className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
          <Button variant="outline" onClick={stepForward} disabled={isPlaying || isDone}>
            <SkipForward className="w-4 h-4 mr-2" /> Step
          </Button>
          <Button variant="outline" onClick={reset}>
            <RotateCcw className="w-4 h-4 mr-2" /> Reset
          </Button>
        </div>
      </div>

      <SpeedController speed={speed} setSpeed={setSpeed} disabled={isPlaying} />

      <div className="bg-primary/10 text-primary-foreground border border-primary/20 p-4 rounded-xl font-medium">
        {currentState.desc}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 min-h-[400px]">
        <div className="md:col-span-3 border rounded-xl bg-muted/20 p-6 flex flex-col items-center justify-center overflow-auto relative">
           <div className="flex flex-wrap gap-8 justify-center items-end min-h-[300px]">
             <AnimatePresence mode="popLayout">
               {currentState.nodes.map((node) => (
                 <motion.div
                   key={node.id}
                   layout
                   initial={{ opacity: 0, scale: 0.8, y: 20 }}
                   animate={{ opacity: 1, scale: 1, y: 0 }}
                   exit={{ opacity: 0, scale: 0.5 }}
                   className="flex flex-col items-center gap-4"
                 >
                   <HuffmanNode node={node} />
                 </motion.div>
               ))}
             </AnimatePresence>
           </div>
        </div>

        <div className="bg-card border rounded-xl p-4 flex flex-col">
          <h3 className="font-semibold text-sm text-muted-foreground uppercase mb-3">Huffman Codes</h3>
          <div className="flex flex-col gap-2 overflow-y-auto">
            {!currentState.codes ? (
               <span className="text-muted-foreground text-sm italic">Waiting for tree to finish...</span>
            ) : (
               Object.entries(currentState.codes).map(([char, code]) => (
                 <div key={char} className="flex justify-between items-center bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 px-3 py-2 rounded-lg font-mono">
                    <span className="font-bold text-lg">{char}</span>
                    <span className="font-bold tracking-wider">{code}</span>
                 </div>
               ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Recursive Node Renderer for visualizer
function HuffmanNode({ node }) {
  if (!node) return null;
  
  return (
    <div className="flex flex-col items-center relative">
      <div className="w-14 h-14 bg-sky-500 text-white rounded-full flex flex-col items-center justify-center font-bold border-4 border-sky-600 shadow-md z-10">
         <span className="text-sm leading-none opacity-90">{node.char}</span>
         <span className="text-lg leading-none">{node.freq}</span>
      </div>
      
      {(node.left || node.right) && (
        <div className="flex gap-4 mt-8 relative">
           {/* Simple CSS branches */}
           <div className="absolute top-[-32px] left-[25%] w-[50%] h-8 border-t-2 border-l-2 border-r-2 border-border rounded-t-lg -z-0" />
           
           <div className="flex flex-col items-center relative">
              {node.left && <HuffmanNode node={node.left} />}
           </div>
           <div className="flex flex-col items-center relative">
              {node.right && <HuffmanNode node={node.right} />}
           </div>
        </div>
      )}
    </div>
  );
}