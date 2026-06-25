import React, { useEffect, useState } from "react";
import LinearSearchVisualizer from "@/components/visualizers/LinearSearchVisualizer.jsx";

export default function LinearSearchVisualizerPage() {
  const array = [5, 2, 9, 1, 7, 3, 8];
  const target = 7;

  const [current, setCurrent] = useState(-1);
  const [found, setFound] = useState(false);
  const [result, setResult] = useState(-1);

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      if (i >= array.length) {
        clearInterval(interval);
        return;
      }

      setCurrent(i);

      if (array[i] === target) {
        setFound(true);
        setResult(i);
        clearInterval(interval);
        return;
      }

      i++;
    }, 700);

    return () => clearInterval(interval);
  }, []);

  return (
    <LinearSearchVisualizer
      array={array}
      current={current}
      target={target}
      found={found}
      result={result}
    />
  );
}