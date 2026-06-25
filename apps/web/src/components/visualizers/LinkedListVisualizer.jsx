import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const LinkedListVisualizer = ({ data, activeNodeId }) => {
  if (!data || data.length === 0) {
    return <div className="flex items-center justify-center h-64 text-muted-foreground">List is empty</div>;
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 p-8 min-h-[300px]">
      {data.map((node, index) => (
        <React.Fragment key={node.id}>
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ 
              opacity: 1, 
              scale: activeNodeId === node.id ? 1.1 : 1,
              y: 0,
              boxShadow: activeNodeId === node.id ? '0 0 15px 2px hsl(var(--primary))' : 'none'
            }}
            className={`flex flex-col border-2 rounded-xl overflow-hidden bg-card ${activeNodeId === node.id ? 'border-primary' : 'border-border'}`}
          >
            <div className="px-6 py-4 text-center font-bold text-lg border-b">
              {node.data}
            </div>
            <div className="px-4 py-2 text-xs text-muted-foreground text-center bg-muted/50">
              {index === 0 ? 'HEAD' : index === data.length - 1 ? 'TAIL' : 'NODE'}
            </div>
          </motion.div>
          
          {index < data.length - 1 && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              className="flex items-center text-muted-foreground"
            >
              <ArrowRight className="w-6 h-6" />
            </motion.div>
          )}
        </React.Fragment>
      ))}
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center text-muted-foreground font-mono text-sm ml-2"
      >
        <ArrowRight className="w-6 h-6 mr-2" /> NULL
      </motion.div>
    </div>
  );
};

export default LinkedListVisualizer;