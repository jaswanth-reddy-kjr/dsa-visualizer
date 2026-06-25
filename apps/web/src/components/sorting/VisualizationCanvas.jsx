import React, { useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';

const VisualizationCanvas = ({ bars, animationStep, algorithm }) => {
  const maxVal = useMemo(() => {
    return Math.max(...bars.map(b => {
      const val = typeof b === 'number' ? b : (b.value !== undefined ? b.value : b.val);
      return val || 1;
    }), 1);
  }, [bars]);
  
  const isHeap = algorithm === 'heap';
  const isMerge = algorithm === 'merge';

  useEffect(() => {
    const expectedCount = bars.length;
    const renderedCount = bars.length;
    if (expectedCount !== renderedCount) {
      console.warn(`BAR COUNT MISMATCH: expected ${expectedCount}, rendered ${renderedCount}`);
    }
  }, [bars]);

  const renderArrayBars = (heightClass = "h-full") => {
    const renderedBars = [];
    
    for (let i = 0; i < bars.length; i++) {
      const item = bars[i];
      const value = typeof item === 'number' ? item : (item.value !== undefined ? item.value : item.val);
      const heightPercent = (value / maxVal) * 100;
      const barColor = item.color || 'hsl(var(--color-default))';
      const keyId = item.id || `bar-${i}`;
      
      let opacity = 1;
      let scale = 1;
      if (isMerge && animationStep?.activeRange) {
        const [start, end] = animationStep.activeRange;
        if (i < start || i > end) {
          opacity = 0.3;
        } else {
          scale = 1.02;
        }
      }

      const isLifted = animationStep?.liftedIndex === i && 
        (animationStep?.type === 'lift' || animationStep?.type === 'shift');

      renderedBars.push(
        <motion.div
          key={keyId}
          layout
          initial={false}
          animate={{ 
            height: `${Math.max(heightPercent, 5)}%`,
            backgroundColor: barColor,
            opacity,
            scale,
            y: isLifted ? -30 : 0
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 30,
            mass: 0.8,
            backgroundColor: { duration: 0.2 }
          }}
          className="flex flex-col items-center justify-end flex-1 min-w-[16px] max-w-[64px] rounded-t-md gpu-accelerated relative group shadow-[inset_0_2px_4px_rgba(255,255,255,0.3)] border border-black/10"
        >
          <span className="absolute -top-7 text-xs font-bold text-foreground bg-background/80 backdrop-blur px-1.5 py-0.5 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity md:opacity-100 border border-white/10">
            {value}
          </span>
        </motion.div>
      );
    }

    return (
      <div className={`w-full ${heightClass} flex items-end justify-center gap-2 sm:gap-3 relative px-4`}>
        {renderedBars}
      </div>
    );
  };

  const renderHeapTree = () => {
    if (!isHeap) return null;
    
    const heapSize = animationStep?.heapSize ?? bars.length;
    
    return (
      <div className="w-full h-1/2 relative mt-8 border-t border-white/10 pt-8 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {bars.map((item, i) => {
            if (i >= heapSize) return null;
            const leftChild = 2 * i + 1;
            const rightChild = 2 * i + 2;
            
            const getCoords = (index) => {
              const level = Math.floor(Math.log2(index + 1));
              const maxNodesInLevel = Math.pow(2, level);
              const indexInLevel = index - (maxNodesInLevel - 1);
              const x = `${((indexInLevel + 1) / (maxNodesInLevel + 1)) * 100}%`;
              const y = `${level * 40 + 20}px`;
              return { x, y };
            };

            const parentCoords = getCoords(i);
            const lines = [];

            if (leftChild < heapSize) {
              const leftCoords = getCoords(leftChild);
              lines.push(
                <line key={`l-${i}`} x1={parentCoords.x} y1={parentCoords.y} x2={leftCoords.x} y2={leftCoords.y} stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
              );
            }
            if (rightChild < heapSize) {
              const rightCoords = getCoords(rightChild);
              lines.push(
                <line key={`r-${i}`} x1={parentCoords.x} y1={parentCoords.y} x2={rightCoords.x} y2={rightCoords.y} stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
              );
            }
            return lines;
          })}
        </svg>
        
        {bars.map((item, i) => {
          if (i >= heapSize) return null;
          const level = Math.floor(Math.log2(i + 1));
          const maxNodesInLevel = Math.pow(2, level);
          const indexInLevel = i - (maxNodesInLevel - 1);
          const leftPercent = ((indexInLevel + 1) / (maxNodesInLevel + 1)) * 100;
          const topPx = level * 40 + 20;
          const barColor = item.color || 'hsl(var(--color-default))';
          const value = typeof item === 'number' ? item : (item.value !== undefined ? item.value : item.val);
          const keyId = item.id ? `tree-${item.id}` : `tree-bar-${i}`;

          return (
            <motion.div
              key={keyId}
              layout
              initial={false}
              animate={{
                left: `${leftPercent}%`,
                top: `${topPx}px`,
                backgroundColor: barColor
              }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="absolute w-10 h-10 -ml-5 -mt-5 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-[0_0_10px_rgba(0,0,0,0.5)] border border-white/20 z-10"
            >
              {value}
            </motion.div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full h-[500px] glass-panel rounded-2xl p-6 flex flex-col items-center justify-end overflow-hidden relative">
      {renderArrayBars(isHeap ? "h-1/2" : "h-full")}
      {renderHeapTree()}
    </div>
  );
};

export default VisualizationCanvas;