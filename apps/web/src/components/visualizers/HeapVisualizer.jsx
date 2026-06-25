import React from 'react';
import { motion } from 'framer-motion';

const HeapVisualizer = ({ data, activeIndices }) => {
  if (!data || data.length === 0) {
    return <div className="flex items-center justify-center h-64 text-muted-foreground">Heap is empty</div>;
  }

  return (
    <div className="flex flex-col items-center justify-center gap-8 p-8 w-full">
      <div className="flex flex-wrap justify-center gap-2">
        {data.map((item, index) => (
          <motion.div
            key={item.id}
            layout
            className={`w-12 h-12 flex items-center justify-center rounded-lg border-2 font-bold ${
              activeIndices?.includes(index) ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border'
            }`}
          >
            {item.value}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HeapVisualizer;