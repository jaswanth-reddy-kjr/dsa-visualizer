import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function BacktrackingPractice() {
  return (
    <PracticeLayout
      title="Backtracking"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/backtracking-visualizer"
      articleLink="/backtracking-theory"
      problems={generatePracticeProblems("Backtracking")}
    />
  );
}