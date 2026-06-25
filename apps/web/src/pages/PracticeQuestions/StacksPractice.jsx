import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function StacksPractice() {
  return (
    <PracticeLayout
      title="Stacks"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/stack-visualizer"
      articleLink="/theory/stack"
      problems={generatePracticeProblems("Stacks")}
    />
  );
}