import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function RecursionPractice() {
  return (
    <PracticeLayout
      title="Recursion"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/recursion-visualizer"
      articleLink="/theory/recursion-trees"
      problems={generatePracticeProblems("Recursion")}
    />
  );
}