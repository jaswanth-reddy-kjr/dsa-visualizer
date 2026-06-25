import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const QueueVisualizer = ({ data, front, rear, activeIndex }) => {
  return (
    <div className="flex items-center justify-start h-48 p-8 border-t-4 border-b-4 border-border w-full max-w-3xl mx-auto bg-muted/10 overflow-x-auto relative">
      <AnimatePresence mode="popLayout">
        {data.map((item, index) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              x: 0, 
              scale: 1,
              backgroundColor: activeIndex === index ? 'hsl(var(--primary))' : 'hsl(var(--card))',
              color: activeIndex === index ? 'hsl(var(--primary-foreground))' : 'hsl(var(--foreground))'
            }}
            exit={{ opacity: 0, x: -50, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="min-w-[80px] h-24 border-2 border-border rounded-xl mr-4 flex flex-col items-center justify-center font-bold shadow-sm relative shrink-0"
          >
            <span className="text-xl">{item.value}</span>
            
            {index === 0 && (
              <span className="absolute -bottom-8 text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded whitespace-nowrap">
                ↑ FRONT
              </span>
            )}
            {index === data.length - 1 && (
              <span className="absolute -top-8 text-xs font-bold text-destructive bg-destructive/10 px-2 py-1 rounded whitespace-nowrap">
                ↓ REAR
              </span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
      {data.length === 0 && (
        <div className="text-muted-foreground absolute left-1/2 -translate-x-1/2">
          Queue is empty
        </div>
      )}
    </div>
  );
};

export default QueueVisualizer;