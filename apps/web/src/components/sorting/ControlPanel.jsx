import React from 'react';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

const ControlPanel = ({
  isPlaying,
  isPaused,
  isComplete,
  onPlay,
  onPause,
  onResume,
  onReset,
  onStep,
  speed,
  onSpeedChange
}) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {!isPlaying && !isPaused && (
          <Button
            onClick={onPlay}
            disabled={isComplete}
            className="flex-1 min-w-[100px] shadow-sm"
          >
            <Play className="mr-2 h-4 w-4" />
            Play
          </Button>
        )}

        {isPlaying && !isPaused && (
          <Button
            onClick={onPause}
            variant="secondary"
            className="flex-1 min-w-[100px] shadow-sm"
          >
            <Pause className="mr-2 h-4 w-4" />
            Pause
          </Button>
        )}

        {isPaused && (
          <Button
            onClick={onResume}
            className="flex-1 min-w-[100px] shadow-sm"
          >
            <Play className="mr-2 h-4 w-4" />
            Resume
          </Button>
        )}

        <Button
          onClick={onReset}
          variant="outline"
          className="flex-1 min-w-[100px] shadow-sm"
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>

        <Button
          onClick={onStep}
          variant="outline"
          disabled={isPlaying || isComplete}
          className="flex-1 min-w-[100px] shadow-sm"
        >
          <SkipForward className="mr-2 h-4 w-4" />
          Step
        </Button>
      </div>

      <div className="space-y-4 bg-muted/30 p-4 rounded-xl border">
        <div className="flex justify-between items-center">
          <label htmlFor="speed-slider" className="text-sm font-medium text-foreground">
            Animation Speed
          </label>
          <span className="text-sm font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
            {speed.toFixed(1)}x
          </span>
        </div>
        <Slider
          id="speed-slider"
          min={0.5}
          max={3}
          step={0.1}
          value={[speed]}
          onValueChange={(vals) => onSpeedChange(vals[0])}
          className="py-2"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Slower</span>
          <span>Faster</span>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;