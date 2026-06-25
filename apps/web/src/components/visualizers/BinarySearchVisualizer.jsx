import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BinarySearchVisualizer = ({ array = [], left = 0, right = 0, mid = null, target = null, found = null, result = null }) => {
  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto space-y-12 py-8">
      
      <div className="flex gap-8 text-lg font-semibold bg-muted/30 px-8 py-4 rounded-2xl border">
        <div className="flex flex-col items-center">
          <span className="text-sm text-muted-foreground uppercase tracking-wider">Target</span>
          <span className="text-3xl text-primary">{target !== null ? target : '-'}</span>
        </div>
      </div>

      <div className="relative flex flex-wrap justify-center gap-2 md:gap-4 p-4 min-h-[160px] items-center">
        {array.map((val, idx) => {
          const isLeft = idx === left;
          const isRight = idx === right;
          const isMid = idx === mid;
          const inRange = idx >= left && idx <= right;
          const isResult = idx === result;
          const isFound = found && isMid;

          let bgClass = "bg-muted text-muted-foreground opacity-50";
          let borderClass = "border-transparent";

          if (inRange) {
            bgClass = "bg-card text-foreground";
            borderClass = "border-border";
          }

          if (isMid) {
            bgClass = isFound ? "bg-green-500/20 text-green-600" : "bg-primary/20 text-primary";
            borderClass = isFound ? "border-green-500" : "border-primary";
          } else if (isResult) {
            bgClass = "bg-blue-500/20 text-blue-600";
            borderClass = "border-blue-500";
          }

          return (
            <div key={idx} className="flex flex-col items-center relative">
              <AnimatePresence>
                {(isLeft || isRight || isMid) && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute -top-8 flex gap-1 text-xs font-bold uppercase tracking-wider"
                  >
                    {isLeft && <span className="text-blue-500">L</span>}
                    {isMid && <span className="text-primary">M</span>}
                    {isRight && <span className="text-red-500">R</span>}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                layout
                className={`relative flex flex-col items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-xl border-2 shadow-sm transition-all duration-300 ${bgClass} ${borderClass}`}
              >
                <span className="text-xl font-bold">{val}</span>
                <span className="absolute -bottom-6 text-xs text-muted-foreground font-medium">{idx}</span>
              </motion.div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-4 text-sm font-medium flex-wrap justify-center">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div> Left Boundary / Result</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary"></div> Middle Element</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div> Right Boundary</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500"></div> Target Found</div>
      </div>
    </div>
  );
};

export default BinarySearchVisualizer;