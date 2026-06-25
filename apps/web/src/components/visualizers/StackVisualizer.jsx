import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StackVisualizer = ({ data, activeIndex }) => {
  return (
    <div className="flex flex-col-reverse items-center justify-start h-[400px] p-8 border-b-4 border-l-4 border-r-4 border-border rounded-b-2xl w-64 mx-auto bg-muted/10 relative overflow-hidden">
      <AnimatePresence mode="popLayout">
        {data.map((item, index) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              backgroundColor: activeIndex === index ? 'hsl(var(--primary))' : 'hsl(var(--card))',
              color: activeIndex === index ? 'hsl(var(--primary-foreground))' : 'hsl(var(--foreground))'
            }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="w-full py-4 px-6 border-2 border-border rounded-xl mt-2 text-center font-bold shadow-sm relative group shrink-0"
          >
            {item.value}
            {index === data.length - 1 && (
              <span className="absolute -right-16 top-1/2 -translate-y-1/2 text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">
                ← TOP
              </span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
      {data.length === 0 && (
        <div className="text-muted-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          Stack is empty
        </div>
      )}
    </div>
  );
};

export default StackVisualizer;