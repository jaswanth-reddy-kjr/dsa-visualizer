import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { RefreshCw, Minus, Plus } from 'lucide-react';

const InputPanel = ({ onArrayChange, disabled }) => {
  const [size, setSize] = useState(5);

  const generateArray = (newSize) => {
    const arr = Array.from({ length: newSize }, () => Math.floor(Math.random() * 99) + 1);
    onArrayChange(arr);
  };

  useEffect(() => {
    generateArray(size);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  const handleDecrease = () => setSize(s => Math.max(5, s - 1));
  const handleIncrease = () => setSize(s => Math.min(50, s + 1));

  return (
    <div className="space-y-4">
      <label className="text-sm font-medium text-white">Array Size</label>
      <div className="flex items-center justify-between gap-4 p-2 bg-zinc-900/60 rounded-xl border border-white/10 shadow-inner">
        <Button 
          variant="outline" 
          size="icon" 
          disabled={disabled || size <= 5} 
          onClick={handleDecrease}
          className="bg-zinc-800 hover:bg-zinc-700 text-white border-white/10 transition-colors"
        >
          <Minus className="w-4 h-4" />
        </Button>
        <span className="text-lg font-mono font-bold text-white">{size}</span>
        <Button 
          variant="outline" 
          size="icon" 
          disabled={disabled || size >= 50} 
          onClick={handleIncrease}
          className="bg-zinc-800 hover:bg-zinc-700 text-white border-white/10 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>
      <Button 
        onClick={() => generateArray(size)} 
        disabled={disabled} 
        variant="default" 
        className="w-full bg-teal-600 hover:bg-teal-700 text-white border-0 shadow-md transition-colors"
      >
        <RefreshCw className="mr-2 h-4 w-4" /> Generate New Array
      </Button>
    </div>
  );
};

export default InputPanel;