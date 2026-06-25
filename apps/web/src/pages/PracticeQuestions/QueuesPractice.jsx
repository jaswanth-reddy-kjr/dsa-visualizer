import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function QueuesPractice() {
  return (
    <PracticeLayout
      title="Queues"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/queue-visualizer"
      articleLink="/theory/queue"
      problems={generatePracticeProblems("Queues")}
    />
  );
}