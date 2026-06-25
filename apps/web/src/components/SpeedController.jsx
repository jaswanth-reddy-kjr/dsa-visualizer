import React from 'react';

export default function SpeedController({ speed, setSpeed, disabled = false }) {
  return (
    <div className="pt-4 border-t border-border">
      <div className="flex justify-between items-center mb-1.5">
        <label className="text-sm font-medium text-foreground">Animation Speed</label>
        <span className="text-sm font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
          {speed.toFixed(1)}x
        </span>
      </div>
      <input
        type="range"
        min="0.5"
        max="3.0"
        step="0.5"
        value={speed}
        disabled={disabled}
        onChange={(e) => setSpeed(parseFloat(e.target.value))}
        className="w-full accent-primary cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Adjust animation speed"
      />
      <div className="flex justify-between text-xs text-muted-foreground mt-1">
        <span>0.5x</span>
        <span>3.0x</span>
      </div>
    </div>
  );
}