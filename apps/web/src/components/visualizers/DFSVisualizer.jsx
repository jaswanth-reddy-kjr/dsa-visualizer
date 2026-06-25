import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Play, Square, RotateCcw, StepForward } from 'lucide-react';
import SpeedController from '@/components/SpeedController.jsx';

const graphNodes = [
  { id: 'A', x: 50, y: 150 },
  { id: 'B', x: 150, y: 50 },
  { id: 'C', x: 150, y: 250 },
  { id: 'D', x: 250, y: 50 },
  { id: 'E', x: 250, y: 250 },
  { id: 'F', x: 350, y: 150 }
];

const adjList = {
  A: ['C', 'B'], // Order matters for stack pop
  B: ['E', 'D', 'A'],
  C: ['E', 'A'],
  D: ['F', 'B'],
  E: ['F', 'C', 'B'],
  F: ['E', 'D']
};

export default function DFSVisualizer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [visited, setVisited] = useState(new Set());
  const [stack, setStack] = useState([]);
  const [traversal, setTraversal] = useState([]);
  const [currentNode, setCurrentNode] = useState(null);
  const [explanation, setExplanation] = useState("Click Play to start DFS from node A.");
  const [isDone, setIsDone] = useState(false);
  const [speed, setSpeed] = useState(1);

  const reset = () => {
    setIsPlaying(false);
    setVisited(new Set());
    setStack(['A']);
    setTraversal([]);
    setCurrentNode(null);
    setIsDone(false);
    setExplanation("Visualization reset. Click Play to start DFS from node A.");
  };

  useEffect(() => {
    reset();
  }, []);

  const stepDFS = () => {
    if (stack.length === 0) {
      setIsPlaying(false);
      setIsDone(true);
      setExplanation("DFS Complete! All reachable nodes visited.");
      setCurrentNode(null);
      return;
    }

    const current = stack[stack.length - 1]; // peek top
    const newStack = stack.slice(0, -1); // pop
    
    if (visited.has(current)) {
      setStack(newStack);
      setExplanation(`Popped ${current} from Stack. Already visited, ignoring.`);
      return;
    }

    const newVisited = new Set(visited);
    newVisited.add(current);
    
    const neighbors = adjList[current];
    let added = [];
    neighbors.forEach(n => {
      if (!newVisited.has(n)) {
        newStack.push(n);
        added.push(n);
      }
    });

    setStack(newStack);
    setVisited(newVisited);
    setCurrentNode(current);
    setTraversal(prev => [...prev, current]);
    setExplanation(`Popped ${current}. Visited. Pushed unvisited neighbors: [${added.join(', ')}] to Stack.`);
  };

  useEffect(() => {
    let timer;
    if (isPlaying && !isDone) {
      timer = setTimeout(stepDFS, 1500 / speed);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, stack, isDone, visited, speed]);

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-card rounded-2xl shadow-sm border border-border flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-border pb-6">
        <h2 className="text-xl font-bold">Depth-First Search (DFS)</h2>
        <div className="flex flex-wrap gap-2">
          <Button variant={isPlaying ? "secondary" : "default"} onClick={() => setIsPlaying(!isPlaying)} disabled={isDone && !isPlaying}>
            {isPlaying ? <Square className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
          <Button variant="outline" onClick={stepDFS} disabled={isPlaying || isDone}>
            <StepForward className="w-4 h-4 mr-2" /> Step
          </Button>
          <Button variant="outline" onClick={reset}>
            <RotateCcw className="w-4 h-4 mr-2" /> Reset
          </Button>
        </div>
      </div>
      
      <SpeedController speed={speed} setSpeed={setSpeed} disabled={isPlaying} />

      <div className="bg-primary/10 text-primary-foreground border border-primary/20 p-4 rounded-xl font-medium">
        {explanation}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 border rounded-xl bg-muted/20 relative h-[350px] flex items-center justify-center overflow-hidden">
          <svg width="400" height="300" className="absolute">
            {Object.entries(adjList).map(([u, neighbors]) => 
              neighbors.map(v => {
                if (u < v) {
                  const n1 = graphNodes.find(n => n.id === u);
                  const n2 = graphNodes.find(n => n.id === v);
                  const isActive = (currentNode === u && visited.has(v)) || (currentNode === v && visited.has(u));
                  return (
                    <line key={`${u}-${v}`} x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y} 
                      stroke={isActive ? "#0ea5e9" : "currentColor"} 
                      strokeWidth={isActive ? "4" : "2"} 
                      className={isActive ? "" : "text-border/50"} 
                      strokeDasharray={isActive ? "" : "4 4"} />
                  );
                }
                return null;
              })
            )}
          </svg>
          {graphNodes.map(node => {
            const isCurrent = currentNode === node.id;
            const isVisited = visited.has(node.id) && !isCurrent;
            const inStack = stack.includes(node.id);
            
            let bgClass = "bg-card border-border text-foreground";
            if (isCurrent) bgClass = "bg-sky-500 border-sky-600 text-white shadow-lg scale-125 z-20";
            else if (isVisited) bgClass = "bg-emerald-500 border-emerald-600 text-white z-10";
            else if (inStack) bgClass = "bg-purple-500 border-purple-600 text-white";

            return (
              <motion.div key={node.id} layout
                className={`absolute w-12 h-12 flex items-center justify-center rounded-full border-2 font-bold transition-all duration-300 ${bgClass}`}
                style={{ left: node.x - 24 + 100, top: node.y - 24 + 25 }}
              >
                {node.id}
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-col gap-4">
          <div className="bg-card border rounded-xl p-4 flex-1 flex flex-col">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase mb-3">Stack (LIFO)</h3>
            <div className="flex flex-col-reverse gap-2 flex-1 justify-end">
              <AnimatePresence>
                {stack.map((item, i) => (
                  <motion.div key={`${item}-${i}`} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }}
                    className="bg-purple-500/20 border border-purple-500/50 text-purple-700 font-bold px-4 py-2 rounded-lg text-center"
                  >
                    {item}
                  </motion.div>
                ))}
                {stack.length === 0 && <span className="text-muted-foreground text-sm italic">Empty</span>}
              </AnimatePresence>
            </div>
          </div>
          
          <div className="bg-card border rounded-xl p-4">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase mb-3">Order</h3>
            <div className="flex flex-wrap gap-2">
              {traversal.map(item => (
                <span key={`t-${item}`} className="bg-emerald-500/20 text-emerald-700 font-bold w-8 h-8 flex items-center justify-center rounded-md">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}