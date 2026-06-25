import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function TwoPointersPractice() {
  return (
    <PracticeLayout
      title="Two Pointers"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/two-pointer-visualizer"
      articleLink="/theory/two-pointers"
      problems={generatePracticeProblems("Two Pointers")}
    />
  );
}