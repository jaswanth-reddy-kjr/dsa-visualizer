import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function GraphsPractice() {
  return (
    <PracticeLayout
      title="Graphs"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/graph-visualizer"
      articleLink="/theory/graph"
      problems={generatePracticeProblems("Graphs")}
    />
  );
}