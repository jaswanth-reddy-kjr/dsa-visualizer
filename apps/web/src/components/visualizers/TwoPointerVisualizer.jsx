import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const TwoPointerVisualizer = ({ array = [], left = 0, right = 0, currentSum = null, success = false, highlightLeft = false, highlightRight = false }) => {
  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto space-y-16 py-8">
      
      {currentSum !== null && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className={`px-8 py-4 rounded-2xl border shadow-sm text-2xl font-bold ${success ? 'bg-green-500/20 text-green-600 border-green-500' : 'bg-card text-foreground'}`}
        >
          Current Sum: {currentSum}
        </motion.div>
      )}

      <div className="relative flex flex-wrap justify-center gap-4 p-4 min-h-[120px] items-center">
        {array.map((val, idx) => {
          const isLeft = idx === left;
          const isRight = idx === right;
          
          let bgClass = "bg-card";
          let borderClass = "border-border";
          
          if (success && (isLeft || isRight)) {
            bgClass = "bg-green-500/20";
            borderClass = "border-green-500";
          } else if (isLeft && highlightLeft) {
            bgClass = "bg-blue-500/20";
            borderClass = "border-blue-500";
          } else if (isRight && highlightRight) {
            bgClass = "bg-red-500/20";
            borderClass = "border-red-500";
          }

          return (
            <div key={idx} className="flex flex-col items-center relative">
              <motion.div
                layout
                className={`relative flex flex-col items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-xl border-2 shadow-sm transition-colors duration-300 ${bgClass} ${borderClass}`}
              >
                <span className="text-xl font-bold">{val}</span>
              </motion.div>
              
              <div className="h-16 mt-4 relative w-full flex justify-center">
                {isLeft && (
                  <motion.div 
                    layoutId="leftPointer"
                    className="absolute flex flex-col items-center text-blue-500"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    <ArrowUp className="w-8 h-8 -mt-2" />
                    <span className="font-bold uppercase text-sm tracking-wider">Left</span>
                  </motion.div>
                )}
                {isRight && (
                  <motion.div 
                    layoutId="rightPointer"
                    className="absolute flex flex-col items-center text-red-500"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    <ArrowUp className="w-8 h-8 -mt-2" />
                    <span className="font-bold uppercase text-sm tracking-wider">Right</span>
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

export default TwoPointerVisualizer;