import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SlidingWindowVisualizer = ({ array = [], left = 0, right = 0, entering = null, leaving = null, windowSum = 0, maxSum = 0 }) => {
  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto space-y-12 py-8">
      
      {/* Stats Panel */}
      <div className="flex gap-8 text-lg font-semibold bg-muted/30 px-8 py-4 rounded-2xl border">
        <div className="flex flex-col items-center">
          <span className="text-sm text-muted-foreground uppercase tracking-wider">Current Sum</span>
          <span className="text-3xl text-primary">{windowSum}</span>
        </div>
        <div className="w-px bg-border"></div>
        <div className="flex flex-col items-center">
          <span className="text-sm text-muted-foreground uppercase tracking-wider">Max Sum</span>
          <span className="text-3xl text-green-500">{maxSum}</span>
        </div>
      </div>

      {/* Array visualization */}
      <div className="relative flex flex-wrap justify-center gap-2 md:gap-4 p-4 min-h-[120px] items-center">
        {array.map((val, idx) => {
          const isEntering = idx === entering;
          const isLeaving = idx === leaving;
          const inWindow = idx >= left && idx <= right;

          let bgClass = "bg-card";
          let borderClass = "border-border";
          let textClass = "text-foreground";

          if (isEntering) {
            bgClass = "bg-green-500/20";
            borderClass = "border-green-500";
            textClass = "text-green-600 dark:text-green-400";
          } else if (isLeaving) {
            bgClass = "bg-destructive/20";
            borderClass = "border-destructive";
            textClass = "text-destructive";
          } else if (inWindow) {
            bgClass = "bg-primary/10";
            borderClass = "border-primary";
            textClass = "text-primary";
          }

          return (
            <motion.div
              key={idx}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`relative flex flex-col items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-xl border-2 shadow-sm transition-colors duration-300 ${bgClass} ${borderClass}`}
            >
              <span className={`text-xl font-bold ${textClass}`}>{val}</span>
              <span className="absolute -bottom-6 text-xs text-muted-foreground font-medium">{idx}</span>
            </motion.div>
          );
        })}

        {/* Window Box Overlay */}
        {array.length > 0 && left <= right && (
          <motion.div
            layout
            className="absolute h-[calc(100%+1rem)] border-2 border-primary border-dashed rounded-2xl pointer-events-none"
            initial={false}
            animate={{
              left: `calc(${left * 100 / array.length}% + ${left * 0.5}rem)`, 
              width: `calc(${(right - left + 1) * 100 / array.length}% - 1rem)`
            }}
            style={{
              left: `${left * (4 + 1)}rem`, // Fallback/approximate based on gap and width
              width: `${(right - left + 1) * (4 + 1)}rem`
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
      </div>

      <div className="flex gap-4 text-sm font-medium">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500"></div> Entering Window</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-destructive"></div> Leaving Window</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary"></div> Inside Window</div>
      </div>
    </div>
  );
};

export default SlidingWindowVisualizer;