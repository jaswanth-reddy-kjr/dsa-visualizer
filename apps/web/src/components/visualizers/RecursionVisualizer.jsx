import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const RecursionVisualizer = ({ callStack = [], callTree = [] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full min-h-[400px]">
      {/* Call Stack */}
      <div className="flex flex-col border rounded-xl bg-muted/20 p-4 overflow-hidden h-full">
        <h3 className="font-semibold text-lg border-b pb-2 mb-4">Call Stack</h3>
        <div className="flex-1 overflow-y-auto flex flex-col-reverse gap-2 p-2">
          <AnimatePresence>
            {callStack.map((frame, idx) => (
              <motion.div
                key={frame.id}
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                className={`p-3 rounded-lg border-2 shadow-sm font-medium flex justify-between items-center ${
                  idx === callStack.length - 1 
                    ? 'bg-primary/10 border-primary text-primary' 
                    : 'bg-card border-border text-foreground'
                }`}
              >
                <span>{frame.name}</span>
                {frame.status === 'returning' && (
                  <span className="text-green-500 font-bold bg-green-500/10 px-2 py-1 rounded">
                    Return: {frame.returnValue}
                  </span>
                )}
              </motion.div>
            ))}
            {callStack.length === 0 && (
              <div className="text-center text-muted-foreground py-8">
                Call stack is empty
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Call Tree (Simplified Log for generic layout) */}
      <div className="flex flex-col border rounded-xl bg-muted/20 p-4 overflow-hidden h-full">
        <h3 className="font-semibold text-lg border-b pb-2 mb-4">Call History / Tree</h3>
        <div className="flex-1 overflow-y-auto space-y-2 p-2">
          {callTree.map((node) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`p-2 rounded border text-sm ${node.value !== null ? 'bg-card border-green-500/30' : 'bg-card border-border'}`}
            >
              <div className="font-mono text-muted-foreground">{node.name}</div>
              {node.value !== null && (
                <div className="text-green-600 dark:text-green-400 font-bold mt-1">
                  Result: {node.value}
                </div>
              )}
            </motion.div>
          ))}
          {callTree.length === 0 && (
            <div className="text-center text-muted-foreground py-8">
              No active calls yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecursionVisualizer;