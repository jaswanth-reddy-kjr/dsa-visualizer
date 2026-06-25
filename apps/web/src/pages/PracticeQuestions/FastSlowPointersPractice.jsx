import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function FastSlowPointersPractice() {
  return (
    <PracticeLayout
      title="Fast & Slow Pointers"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/fast-slow-pointer-visualizer"
      articleLink="/theory/fast-slow-pointers"
      problems={generatePracticeProblems("Fast & Slow Pointers")}
    />
  );
}