import React from 'react';
import { motion } from 'framer-motion';

const FastSlowPointerVisualizer = ({ nodes = [], slow = 0, fast = 0, collision = false }) => {
  if (nodes.length === 0) return null;

  return (
    <div className="w-full overflow-x-auto py-16 px-4 flex justify-start md:justify-center">
      <div className="flex relative items-center gap-12">
        
        {/* Draw Edges */}
        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{ minWidth: '100%', minHeight: '100%', overflow: 'visible' }}>
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="hsl(var(--muted-foreground))" />
            </marker>
          </defs>
          {nodes.map((node, i) => {
            if (node.next === null) return null;
            
            const startX = (i * 96) + 48; // Approximate node center
            const endX = (node.next * 96) + 0;
            
            // Forward edge
            if (node.next > i) {
              return (
                <line key={`edge-${i}`} x1={startX} y1="50%" x2={endX} y2="50%" stroke="hsl(var(--muted-foreground))" strokeWidth="2" markerEnd="url(#arrow)" />
              );
            } 
            // Cycle back edge
            else {
              return (
                <path 
                  key={`edge-cycle-${i}`} 
                  d={`M ${startX - 24} 80 Q ${(startX + endX)/2} 160 ${endX + 24} 80`} 
                  fill="transparent" 
                  stroke="hsl(var(--destructive))" 
                  strokeWidth="2" 
                  strokeDasharray="4"
                  markerEnd="url(#arrow)" 
                />
              );
            }
          })}
        </svg>

        {/* Draw Nodes */}
        {nodes.map((node, idx) => {
          const isSlow = idx === slow;
          const isFast = idx === fast;
          const isCollision = collision && isSlow && isFast;

          let ringClass = "ring-border";
          if (isCollision) ringClass = "ring-destructive shadow-[0_0_20px_hsl(var(--destructive))]";
          else if (isSlow || isFast) ringClass = "ring-primary";

          return (
            <div key={idx} className="relative flex flex-col items-center w-12 z-10 shrink-0">
              <motion.div
                layout
                className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold bg-card border-2 ring-2 ring-offset-4 ring-offset-background transition-all duration-300 ${ringClass}`}
              >
                {node.val}
              </motion.div>
              
              <div className="absolute -bottom-16 flex flex-col items-center space-y-1 w-24">
                {isSlow && (
                  <motion.div layoutId="slowPointer" className="text-blue-500 font-bold text-xs uppercase bg-blue-500/10 px-2 py-1 rounded">
                    Slow
                  </motion.div>
                )}
                {isFast && (
                  <motion.div layoutId="fastPointer" className="text-red-500 font-bold text-xs uppercase bg-red-500/10 px-2 py-1 rounded">
                    Fast
                  </motion.div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FastSlowPointerVisualizer;