import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function TreesPractice() {
  return (
    <PracticeLayout
      title="Trees"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/binary-tree-visualizer"
      articleLink="/theory/binary-tree"
      problems={generatePracticeProblems("Trees")}
    />
  );
}