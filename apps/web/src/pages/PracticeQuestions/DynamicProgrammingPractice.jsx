import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function DynamicProgrammingPractice() {
  return (
    <PracticeLayout
      title="Dynamic Programming"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/dynamic-programming-visualizer"
      articleLink="/theory/dynamic-programming"
      problems={generatePracticeProblems("Dynamic Programming")}
    />
  );
}