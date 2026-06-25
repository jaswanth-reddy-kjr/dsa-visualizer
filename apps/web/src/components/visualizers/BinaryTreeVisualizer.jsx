import React from 'react';
import { motion } from 'framer-motion';

const BinaryTreeVisualizer = ({ root, activeNodeId }) => {
  if (!root) {
    return <div className="flex items-center justify-center h-64 text-muted-foreground">Tree is empty</div>;
  }

  const renderNode = (node, x, y, level) => {
    if (!node) return null;
    const offset = 150 / Math.pow(2, level);
    
    return (
      <g key={node.id}>
        {node.left && (
          <line x1={x} y1={y} x2={x - offset} y2={y + 60} stroke="hsl(var(--border))" strokeWidth="2" />
        )}
        {node.right && (
          <line x1={x} y1={y} x2={x + offset} y2={y + 60} stroke="hsl(var(--border))" strokeWidth="2" />
        )}
        {renderNode(node.left, x - offset, y + 60, level + 1)}
        {renderNode(node.right, x + offset, y + 60, level + 1)}
        
        <motion.circle
          cx={x}
          cy={y}
          r="20"
          fill={activeNodeId === node.id ? 'hsl(var(--primary))' : 'hsl(var(--card))'}
          stroke={activeNodeId === node.id ? 'hsl(var(--primary))' : 'hsl(var(--border))'}
          strokeWidth="2"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        />
        <text
          x={x}
          y={y}
          textAnchor="middle"
          dy=".3em"
          fill={activeNodeId === node.id ? 'hsl(var(--primary-foreground))' : 'hsl(var(--foreground))'}
          className="font-bold text-sm pointer-events-none"
        >
          {node.value}
        </text>
      </g>
    );
  };

  return (
    <div className="w-full h-[400px] overflow-auto flex justify-center items-start pt-8">
      <svg width="800" height="400" className="overflow-visible">
        {renderNode(root, 400, 30, 0)}
      </svg>
    </div>
  );
};

export default BinaryTreeVisualizer;