import React from 'react';
import PracticeLayout from '@/components/blog/PracticeLayout.jsx';
import { generatePracticeProblems } from '@/data/practiceData.js';

export default function TriesPractice() {
  return (
    <PracticeLayout
      title="Tries"
      description="Test your knowledge with these hand-picked interview questions."
      simulatorLink="/trie-visualizer"
      articleLink="/theory/trie"
      problems={generatePracticeProblems("Tries")}
    />
  );
}