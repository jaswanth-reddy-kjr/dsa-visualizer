import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function HeapsPractice() {
  return (
    <PracticeLayout
      title="Heap"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/heap-visualizer"
      articleLink="/theory/heap"
      problems={generatePracticeProblems("Heap")}
    />
  );
}