import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Play, Square, RotateCcw, StepForward } from 'lucide-react';
import SpeedController from '@/components/SpeedController.jsx';

const graphNodes = [
  { id: 'A', x: 50, y: 150 },
  { id: 'B', x: 150, y: 50 },
  { id: 'C', x: 150, y: 250 },
  { id: 'D', x: 250, y: 150 },
];

const edges = [
  { u: 'A', v: 'B', w: 2 },
  { u: 'A', v: 'C', w: 5 },
  { u: 'B', v: 'C', w: 1 },
  { u: 'B', v: 'D', w: 6 },
  { u: 'C', v: 'D', w: 2 },
];

export default function DijkstraVisualizer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [distances, setDistances] = useState({ A: 0, B: Infinity, C: Infinity, D: Infinity });
  const [visited, setVisited] = useState(new Set());
  const [currentNode, setCurrentNode] = useState(null);
  const [explanation, setExplanation] = useState("Click Play to find shortest paths from A.");
  const [isDone, setIsDone] = useState(false);
  const [speed, setSpeed] = useState(1);

  const reset = () => {
    setIsPlaying(false);
    setDistances({ A: 0, B: Infinity, C: Infinity, D: Infinity });
    setVisited(new Set());
    setCurrentNode(null);
    setIsDone(false);
    setExplanation("Visualization reset. Click Play to find shortest paths from A.");
  };

  const getUnvisitedMin = () => {
    let min = Infinity;
    let minNode = null;
    Object.keys(distances).forEach(n => {
      if (!visited.has(n) && distances[n] < min) {
        min = distances[n];
        minNode = n;
      }
    });
    return minNode;
  };

  const stepDijkstra = () => {
    const u = getUnvisitedMin();
    
    if (!u) {
      setIsPlaying(false);
      setIsDone(true);
      setCurrentNode(null);
      setExplanation("Dijkstra's Complete! All reachable shortest paths found.");
      return;
    }

    setCurrentNode(u);
    const newVisited = new Set(visited);
    newVisited.add(u);
    
    let updates = [];
    const newDistances = { ...distances };
    
    edges.forEach(edge => {
      let v = null;
      if (edge.u === u) v = edge.v;
      if (edge.v === u) v = edge.u;
      
      if (v && !newVisited.has(v)) {
        const alt = distances[u] + edge.w;
        if (alt < distances[v]) {
          newDistances[v] = alt;
          updates.push(`${v}=${alt}`);
        }
      }
    });

    setVisited(newVisited);
    setDistances(newDistances);
    
    if (updates.length > 0) {
      setExplanation(`Selected node ${u} (dist ${distances[u]}). Updated distances: ${updates.join(', ')}.`);
    } else {
      setExplanation(`Selected node ${u}. No shorter paths found through ${u}.`);
    }
  };

  useEffect(() => {
    let timer;
    if (isPlaying && !isDone) {
      timer = setTimeout(stepDijkstra, 2000 / speed);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, visited, isDone, distances, speed]);

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-card rounded-2xl shadow-sm border border-border flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-border pb-6">
        <h2 className="text-xl font-bold">Dijkstra's Algorithm</h2>
        <div className="flex flex-wrap gap-2">
          <Button variant={isPlaying ? "secondary" : "default"} onClick={() => setIsPlaying(!isPlaying)} disabled={isDone && !isPlaying}>
            {isPlaying ? <Square className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
          <Button variant="outline" onClick={stepDijkstra} disabled={isPlaying || isDone}>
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
            {edges.map((e, i) => {
              const n1 = graphNodes.find(n => n.id === e.u);
              const n2 = graphNodes.find(n => n.id === e.v);
              const isProcessing = currentNode === e.u || currentNode === e.v;
              return (
                <g key={i}>
                  <line x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y} 
                    stroke={isProcessing ? "#0ea5e9" : "currentColor"} 
                    strokeWidth={isProcessing ? "4" : "2"} 
                    className={isProcessing ? "" : "text-border/80"} />
                  <rect x={(n1.x+n2.x)/2 - 10} y={(n1.y+n2.y)/2 - 10} width="20" height="20" fill="var(--background)" rx="4"/>
                  <text x={(n1.x+n2.x)/2} y={(n1.y+n2.y)/2} fill="currentColor" textAnchor="middle" dominantBaseline="middle" className="text-xs font-bold font-mono">
                    {e.w}
                  </text>
                </g>
              );
            })}
          </svg>
          {graphNodes.map(node => {
            const isCurrent = currentNode === node.id;
            const isVisited = visited.has(node.id) && !isCurrent;
            const dist = distances[node.id] === Infinity ? '∞' : distances[node.id];
            
            let bgClass = "bg-card border-border text-foreground";
            if (isCurrent) bgClass = "bg-sky-500 border-sky-600 text-white shadow-lg scale-125 z-20";
            else if (isVisited) bgClass = "bg-emerald-500 border-emerald-600 text-white z-10";

            return (
              <motion.div key={node.id} layout
                className={`absolute w-12 h-12 flex flex-col items-center justify-center rounded-full border-2 font-bold transition-all duration-300 ${bgClass}`}
                style={{ left: node.x - 24 + 50, top: node.y - 24 + 0 }}
              >
                <span>{node.id}</span>
                <span className="text-[10px] opacity-80 leading-none -mt-1">{dist}</span>
              </motion.div>
            );
          })}
        </div>

        <div className="bg-card border rounded-xl p-4 flex flex-col">
          <h3 className="font-semibold text-sm text-muted-foreground uppercase mb-3">Distances from A</h3>
          <div className="flex flex-col gap-2">
            {Object.entries(distances).map(([node, d]) => (
              <div key={node} className={`flex justify-between items-center px-4 py-2 border rounded-lg ${visited.has(node) ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700' : 'bg-muted/30 border-border text-muted-foreground'}`}>
                <span className="font-bold">{node}</span>
                <span className="font-mono font-bold">{d === Infinity ? '∞' : d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}