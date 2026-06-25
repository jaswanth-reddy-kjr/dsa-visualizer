import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BacktrackingVisualizer = ({ board = [], activeCell = null, invalid = false, success = false }) => {
  if (!board || board.length === 0) return null;
  const n = board.length;

  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto py-8">
      <div 
        className="grid gap-1 border-4 border-border p-2 rounded-xl bg-muted shadow-sm"
        style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
      >
        {board.map((row, rIdx) => (
          row.map((cell, cIdx) => {
            const isLight = (rIdx + cIdx) % 2 === 0;
            const isActive = activeCell && activeCell[0] === rIdx && activeCell[1] === cIdx;
            
            let bgClass = isLight ? "bg-card" : "bg-muted-foreground/5";
            let borderClass = "border-transparent";

            if (isActive) {
              if (invalid) {
                borderClass = "border-destructive bg-destructive/20";
              } else {
                borderClass = "border-primary bg-primary/20";
              }
            } else if (success && cell === 'Q') {
              bgClass = "bg-green-500/20";
              borderClass = "border-green-500";
            }

            return (
              <div
                key={`${rIdx}-${cIdx}`}
                className={`relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center border-2 transition-colors duration-200 rounded ${bgClass} ${borderClass}`}
              >
                <AnimatePresence>
                  {cell === 'Q' && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0, rotate: -45 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0, opacity: 0, rotate: 45 }}
                      className="text-3xl"
                    >
                      ♛
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        ))}
      </div>
    </div>
  );
};

export default BacktrackingVisualizer;