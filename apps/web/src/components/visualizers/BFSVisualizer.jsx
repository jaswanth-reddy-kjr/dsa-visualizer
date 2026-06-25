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
  A: ['B', 'C'],
  B: ['A', 'D', 'E'],
  C: ['A', 'E'],
  D: ['B', 'F'],
  E: ['B', 'C', 'F'],
  F: ['D', 'E']
};

export default function BFSVisualizer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [visited, setVisited] = useState(new Set());
  const [queue, setQueue] = useState([]);
  const [traversal, setTraversal] = useState([]);
  const [currentNode, setCurrentNode] = useState(null);
  const [explanation, setExplanation] = useState("Click Play to start BFS from node A.");
  const [isDone, setIsDone] = useState(false);
  const [speed, setSpeed] = useState(1);

  const reset = () => {
    setIsPlaying(false);
    setVisited(new Set());
    setQueue(['A']);
    setTraversal([]);
    setCurrentNode(null);
    setIsDone(false);
    setExplanation("Visualization reset. Click Play to start BFS from node A.");
  };

  useEffect(() => {
    reset();
  }, []);

  const stepBFS = () => {
    if (queue.length === 0) {
      setIsPlaying(false);
      setIsDone(true);
      setExplanation("BFS Complete! All reachable nodes visited.");
      setCurrentNode(null);
      return;
    }

    const current = queue[0];
    const newQueue = queue.slice(1);
    const newVisited = new Set(visited);
    const neighbors = adjList[current];
    
    let added = [];
    neighbors.forEach(n => {
      if (!newVisited.has(n) && !newQueue.includes(n) && current !== n) {
        newQueue.push(n);
        added.push(n);
      }
    });

    newVisited.add(current);
    
    setQueue(newQueue);
    setVisited(newVisited);
    setCurrentNode(current);
    setTraversal(prev => [...prev, current]);
    setExplanation(`Dequeued ${current}. Visited. Added unvisited neighbors: [${added.join(', ')}] to Queue.`);
  };

  useEffect(() => {
    let timer;
    if (isPlaying && !isDone) {
      timer = setTimeout(stepBFS, 1500 / speed);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, queue, isDone, speed]);

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-card rounded-2xl shadow-sm border border-border flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-border pb-6">
        <h2 className="text-xl font-bold">Breadth-First Search (BFS)</h2>
        <div className="flex flex-wrap gap-2">
          <Button variant={isPlaying ? "secondary" : "default"} onClick={() => setIsPlaying(!isPlaying)} disabled={isDone && !isPlaying}>
            {isPlaying ? <Square className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
          <Button variant="outline" onClick={stepBFS} disabled={isPlaying || isDone}>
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
                if (u < v) { // draw each edge once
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
            const inQueue = queue.includes(node.id);
            
            let bgClass = "bg-card border-border text-foreground";
            if (isCurrent) bgClass = "bg-sky-500 border-sky-600 text-white shadow-lg scale-125 z-20";
            else if (isVisited) bgClass = "bg-emerald-500 border-emerald-600 text-white z-10";
            else if (inQueue) bgClass = "bg-amber-400 border-amber-500 text-amber-950";

            return (
              <motion.div key={node.id} layout
                className={`absolute w-12 h-12 flex items-center justify-center rounded-full border-2 font-bold transition-all duration-300 ${bgClass}`}
                style={{ left: node.x - 24 + 100 /* offset center */, top: node.y - 24 + 25 }}
              >
                {node.id}
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-col gap-4">
          <div className="bg-card border rounded-xl p-4 flex-1 flex flex-col">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase mb-3">Queue (FIFO)</h3>
            <div className="flex flex-col gap-2 flex-1">
              <AnimatePresence>
                {queue.map((item, i) => (
                  <motion.div key={`${item}-${i}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    className="bg-amber-400/20 border border-amber-400/50 text-amber-700 font-bold px-4 py-2 rounded-lg text-center"
                  >
                    {item}
                  </motion.div>
                ))}
                {queue.length === 0 && <span className="text-muted-foreground text-sm italic">Empty</span>}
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