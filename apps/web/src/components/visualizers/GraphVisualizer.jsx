import React from 'react';
import { motion } from 'framer-motion';

const GraphVisualizer = ({ nodes, edges, activeNodeId }) => {
  if (!nodes || nodes.length === 0) {
    return <div className="flex items-center justify-center h-64 text-muted-foreground">Graph is empty</div>;
  }

  return (
    <div className="w-full h-[400px] relative border rounded-xl bg-muted/10 overflow-hidden">
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {edges.map((edge, i) => {
          const source = nodes.find(n => n.id === edge.source);
          const target = nodes.find(n => n.id === edge.target);
          if (!source || !target) return null;
          return (
            <line
              key={i}
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
              stroke="hsl(var(--border))"
              strokeWidth="2"
            />
          );
        })}
      </svg>
      {nodes.map(node => (
        <motion.div
          key={node.id}
          className={`absolute w-10 h-10 -ml-5 -mt-5 rounded-full flex items-center justify-center font-bold border-2 shadow-sm ${
            activeNodeId === node.id ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border'
          }`}
          style={{ left: node.x, top: node.y }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          {node.value}
        </motion.div>
      ))}
    </div>
  );
};

export default GraphVisualizer;