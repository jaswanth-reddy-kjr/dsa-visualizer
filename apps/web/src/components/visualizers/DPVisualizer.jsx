import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DPVisualizer = ({ dp = [], activeIndex = null, subproblems = [] }) => {
  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto py-8">
      <h3 className="text-xl font-semibold mb-8">DP Array (1D)</h3>
      <div className="flex flex-wrap justify-center gap-2 md:gap-4 p-4">
        {dp.map((val, idx) => {
          const isActive = idx === activeIndex;
          const isSubproblem = subproblems.includes(idx);
          
          let bgClass = "bg-card";
          let borderClass = "border-border";
          
          if (isActive) {
            bgClass = "bg-primary/10";
            borderClass = "border-primary";
          } else if (isSubproblem) {
            bgClass = "bg-blue-500/10";
            borderClass = "border-blue-500";
          } else if (val !== null) {
            bgClass = "bg-green-500/10";
            borderClass = "border-green-500/50";
          }

          return (
            <motion.div
              key={idx}
              layout
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className={`relative flex flex-col items-center justify-center w-14 h-14 md:w-20 md:h-20 rounded-xl border-2 shadow-sm transition-colors duration-300 ${bgClass} ${borderClass}`}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={val === null ? 'null' : val}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className={`text-xl font-bold ${val === null ? 'text-muted-foreground/30' : 'text-foreground'}`}
                >
                  {val === null ? '-' : val}
                </motion.span>
              </AnimatePresence>
              <span className="absolute -bottom-6 text-xs text-muted-foreground font-medium">[{idx}]</span>
            </motion.div>
          );
        })}
      </div>
      
      <div className="flex gap-6 mt-12 text-sm font-medium">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary"></div> Currently calculating</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div> Used subproblems</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500"></div> Solved state</div>
      </div>
    </div>
  );
};

export default DPVisualizer;