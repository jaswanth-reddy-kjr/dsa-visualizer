import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { algorithms } from '@/utils/SortingAlgorithms.js';

const AlgorithmSelector = ({ selectedAlgorithm, onAlgorithmChange, disabled }) => {
  return (
    <div className="space-y-2">
      <label htmlFor="algorithm-select" className="text-sm font-medium">
        Select Algorithm
      </label>
      <Select
        value={selectedAlgorithm}
        onValueChange={onAlgorithmChange}
        disabled={disabled}
      >
        <SelectTrigger id="algorithm-select" className="w-full">
          <SelectValue placeholder="Choose an algorithm" />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(algorithms).map(([key, { name }]) => (
            <SelectItem key={key} value={key}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default AlgorithmSelector;