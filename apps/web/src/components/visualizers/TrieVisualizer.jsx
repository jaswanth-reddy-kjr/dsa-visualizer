import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TrieVisualizer = ({ tree = { nodes: [], edges: [] }, activeNodes = [], word = '', currentChar = '', charIndex = 0 }) => {
  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto space-y-8 py-4">
      
      {word && (
        <div className="flex text-3xl font-bold tracking-widest bg-muted/30 px-6 py-3 rounded-xl border">
          {word.split('').map((char, idx) => (
            <span 
              key={idx} 
              className={`transition-colors duration-200 ${
                idx === charIndex 
                  ? 'text-primary scale-110 inline-block' 
                  : idx < charIndex 
                    ? 'text-green-500' 
                    : 'text-muted-foreground'
              }`}
            >
              {char}
            </span>
          ))}
        </div>
      )}

      <div className="relative w-full h-[400px] border rounded-xl bg-background/50 overflow-hidden">
        {/* Draw edges first so they appear behind nodes */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <marker id="trie-arrow" viewBox="0 0 10 10" refX="22" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="hsl(var(--muted-foreground)/0.5)" />
            </marker>
            <marker id="trie-arrow-active" viewBox="0 0 10 10" refX="22" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="hsl(var(--primary))" />
            </marker>
          </defs>
          <AnimatePresence>
            {tree.edges.map((edge, i) => {
              const source = tree.nodes.find(n => n.id === edge.source);
              const target = tree.nodes.find(n => n.id === edge.target);
              if (!source || !target) return null;
              
              const isActive = activeNodes.includes(source.id) && activeNodes.includes(target.id);
              
              return (
                <motion.line
                  key={`${edge.source}-${edge.target}`}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  x1={source.x}
                  y1={source.y}
                  x2={target.x}
                  y2={target.y}
                  stroke={isActive ? "hsl(var(--primary))" : "hsl(var(--muted-foreground)/0.3)"}
                  strokeWidth={isActive ? "3" : "2"}
                  markerEnd={isActive ? "url(#trie-arrow-active)" : "url(#trie-arrow)"}
                  className="transition-colors duration-300"
                />
              );
            })}
          </AnimatePresence>
        </svg>

        {/* Draw Nodes */}
        <AnimatePresence>
          {tree.nodes.map(node => {
            const isActive = activeNodes.includes(node.id);
            const isCurrent = activeNodes[activeNodes.length - 1] === node.id;
            
            let bgClass = "bg-card";
            let borderClass = "border-border";
            let ringClass = "";

            if (isCurrent) {
              bgClass = "bg-primary text-primary-foreground";
              borderClass = "border-primary";
              ringClass = "ring-4 ring-primary/30";
            } else if (isActive) {
              bgClass = "bg-primary/20 text-primary";
              borderClass = "border-primary";
            } else if (node.isEnd) {
              bgClass = "bg-green-500/10 text-green-600";
              borderClass = "border-green-500/50";
            }

            return (
              <motion.div
                key={node.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, left: node.x, top: node.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`absolute w-12 h-12 -ml-6 -mt-6 rounded-full flex items-center justify-center font-bold text-lg border-2 shadow-sm transition-colors duration-300 ${bgClass} ${borderClass} ${ringClass}`}
              >
                {node.id === 'root' ? '*' : node.char}
                {node.isEnd && !isCurrent && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background"></div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      
      <div className="flex gap-4 text-sm font-medium flex-wrap justify-center">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary/20 border border-primary"></div> Traversed Node</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary"></div> Current Node</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500"></div> End of Word Marker</div>
      </div>
    </div>
  );
};

export default TrieVisualizer;