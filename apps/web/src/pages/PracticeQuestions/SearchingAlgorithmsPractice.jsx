import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function SearchingAlgorithmsPractice() {
  return (
    <PracticeLayout
      title="Searching Algorithms"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/binary-search"
      articleLink="/blog/searching-algorithms"
      problems={generatePracticeProblems("Searching Algorithms")}
    />
  );
}