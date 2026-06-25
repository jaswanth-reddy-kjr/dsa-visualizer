import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SegmentTreeVisualizer = ({ treeLayout = { nodes: [], edges: [] }, activeNodes = [], highlightNodes = [], array = [] }) => {
  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto space-y-8 py-4">
      
      {/* Array Display */}
      {array.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2 mb-4 p-4 bg-muted/20 rounded-xl border w-full">
          {array.map((val, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-10 h-10 flex items-center justify-center bg-card border rounded-md shadow-sm font-bold text-foreground">
                {val}
              </div>
              <span className="text-xs text-muted-foreground mt-1">[{idx}]</span>
            </div>
          ))}
        </div>
      )}

      {/* Tree Display */}
      <div className="relative w-full h-[400px] border rounded-xl bg-background/50 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <AnimatePresence>
            {treeLayout.edges.map((edge) => {
              const source = treeLayout.nodes.find(n => n.id === edge.source);
              const target = treeLayout.nodes.find(n => n.id === edge.target);
              if (!source || !target) return null;
              
              const isActive = activeNodes.includes(source.id) && activeNodes.includes(target.id);
              
              return (
                <motion.line
                  key={`${edge.source}-${edge.target}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  x1={source.x}
                  y1={source.y}
                  x2={target.x}
                  y2={target.y}
                  stroke={isActive ? "hsl(var(--primary))" : "hsl(var(--border))"}
                  strokeWidth={isActive ? "3" : "2"}
                  className="transition-colors duration-300"
                />
              );
            })}
          </AnimatePresence>
        </svg>

        <AnimatePresence>
          {treeLayout.nodes.map(node => {
            const isActive = activeNodes.includes(node.id);
            const isHighlight = highlightNodes?.includes(node.id);
            
            let bgClass = "bg-card";
            let borderClass = "border-border";
            let ringClass = "";

            if (isHighlight) {
              bgClass = "bg-green-500 text-white";
              borderClass = "border-green-600";
              ringClass = "ring-4 ring-green-500/30";
            } else if (isActive) {
              bgClass = "bg-primary text-primary-foreground";
              borderClass = "border-primary";
              ringClass = "ring-4 ring-primary/30";
            } else if (node.val !== null) {
              bgClass = "bg-muted text-foreground";
            }

            return (
              <motion.div
                key={node.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, left: node.x, top: node.y }}
                className={`absolute w-12 h-12 -ml-6 -mt-6 rounded-full flex flex-col items-center justify-center font-bold border-2 shadow-sm transition-all duration-300 ${bgClass} ${borderClass} ${ringClass}`}
              >
                <span className="text-sm">{node.val !== null ? node.val : '?'}</span>
                <span className="absolute -bottom-5 text-[10px] text-muted-foreground whitespace-nowrap">
                  [{node.left}{node.left !== node.right ? `-${node.right}` : ''}]
                </span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      
      <div className="flex gap-4 text-sm font-medium flex-wrap justify-center">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary"></div> Active Node</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500"></div> Result Contributor</div>
      </div>
    </div>
  );
};

export default SegmentTreeVisualizer;