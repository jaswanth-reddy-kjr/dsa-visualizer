import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function BinarySearchPractice() {
  return (
    <PracticeLayout
      title="Binary Search"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/binary-search-visualizer"
      articleLink="/theory/binary-search"
      problems={generatePracticeProblems("Binary Search")}
    />
  );
}