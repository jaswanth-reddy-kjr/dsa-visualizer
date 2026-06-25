import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function SlidingWindowPractice() {
  return (
    <PracticeLayout
      title="Sliding Window"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/sliding-window-visualizer"
      articleLink="/theory/sliding-window"
      problems={generatePracticeProblems("Sliding Window")}
    />
  );
}