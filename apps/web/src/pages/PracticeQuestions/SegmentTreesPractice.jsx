import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function SegmentTreesPractice() {
  return (
    <PracticeLayout
      title="Segment Trees"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/segment-tree-visualizer"
      articleLink="/theory/segment-tree"
      problems={generatePracticeProblems("Segment Trees")}
    />
  );
}