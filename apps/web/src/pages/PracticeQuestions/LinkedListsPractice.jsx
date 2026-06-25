import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function LinkedListsPractice() {
  return (
    <PracticeLayout
      title="Linked Lists"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/linked-list-simulator"
      articleLink="/theory/linked-list"
      problems={generatePracticeProblems("Linked Lists")}
    />
  );
}