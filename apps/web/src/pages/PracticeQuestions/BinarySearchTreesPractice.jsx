import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function BinarySearchTreesPractice() {
  return (
    <PracticeLayout
      title="Binary Search Trees"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/binary-search-tree-visualizer"
      articleLink="/theory/binary-search-tree"
      problems={generatePracticeProblems("Binary Search Trees")}
    />
  );
}