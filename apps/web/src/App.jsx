import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from '@/contexts/ThemeContext.jsx';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import BeginnerRoadmap from '@/pages/Roadmaps/BeginnerRoadmap.jsx';
import IntermediateRoadmap from '@/pages/Roadmaps/IntermediateRoadmap.jsx';
import AdvancedRoadmap from '@/pages/Roadmaps/AdvancedRoadmap.jsx';
import InterviewRoadmap from '@/pages/Roadmaps/InterviewRoadmap.jsx';

import HomePage from '@/pages/HomePage.jsx';
import AboutPage from '@/pages/AboutPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';
import PrivacyPolicyPage from '@/pages/PrivacyPolicyPage.jsx';
import TermsAndConditionsPage from '@/pages/TermsAndConditionsPage.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';

import BubbleSortVisualizerPage from '@/pages/Visualizers/BubbleSortVisualizerPage.jsx';
import SelectionSortVisualizerPage from '@/pages/Visualizers/SelectionSortVisualizerPage.jsx';
import InsertionSortVisualizerPage from '@/pages/Visualizers/InsertionSortVisualizerPage.jsx';
import QuickSortVisualizerPage from '@/pages/Visualizers/QuickSortVisualizerPage.jsx';
import MergeSortVisualizerPage from '@/pages/Visualizers/MergeSortVisualizerPage.jsx';
import HeapSortVisualizerPage from '@/pages/Visualizers/HeapSortVisualizerPage.jsx';

import BubbleSortTheory from '@/pages/TheoryPages/BubbleSortTheory.jsx';
import SelectionSortTheory from '@/pages/TheoryPages/SelectionSortTheory.jsx';
import InsertionSortTheory from '@/pages/TheoryPages/InsertionSortTheory.jsx';
import QuickSortTheory from '@/pages/TheoryPages/QuickSortTheory.jsx';
import MergeSortTheory from '@/pages/TheoryPages/MergeSortTheory.jsx';
import HeapSortTheory from '@/pages/TheoryPages/HeapSortTheory.jsx';

import SortingVisualizerPage from '@/pages/SortingVisualizerPage.jsx';
import LinkedListVisualizerPage from '@/pages/LinkedListVisualizerPage.jsx';
import StackVisualizerPage from '@/pages/StackVisualizerPage.jsx';
import QueueVisualizerPage from '@/pages/QueueVisualizerPage.jsx';
import BinaryTreeVisualizerPage from '@/pages/BinaryTreeVisualizerPage.jsx';
import BSTVisualizerPage from '@/pages/BSTVisualizerPage.jsx';
import GraphVisualizerPage from '@/pages/GraphVisualizerPage.jsx';
import SlidingWindowVisualizerPage from '@/pages/SlidingWindowVisualizerPage.jsx';
import TwoPointerVisualizerPage from '@/pages/TwoPointerVisualizerPage.jsx';
import FastSlowPointerVisualizerPage from '@/pages/FastSlowPointerVisualizerPage.jsx';
import RecursionVisualizerPage from '@/pages/RecursionVisualizerPage.jsx';
import DPVisualizerPage from '@/pages/DPVisualizerPage.jsx';
import BacktrackingVisualizerPage from '@/pages/BacktrackingVisualizerPage.jsx';
import BinarySearchVisualizerPage from '@/pages/BinarySearchVisualizerPage.jsx';
import TrieVisualizerPage from '@/pages/TrieVisualizerPage.jsx';
import SegmentTreeVisualizerPage from '@/pages/SegmentTreeVisualizerPage.jsx';

import LinearSearchVisualizerPage from '@/pages/Visualizers/LinearSearchVisualizerPage.jsx';
import PrefixSumVisualizerPage from '@/pages/Visualizers/PrefixSumVisualizerPage.jsx';
import KadaneVisualizerPage from '@/pages/Visualizers/KadaneVisualizerPage.jsx';
import HashMapVisualizerPage from '@/pages/Visualizers/HashMapVisualizerPage.jsx';
import HashSetVisualizerPage from '@/pages/Visualizers/HashSetVisualizerPage.jsx';
import BFSVisualizerPage from '@/pages/Visualizers/BFSVisualizerPage.jsx';
import DFSVisualizerPage from '@/pages/Visualizers/DFSVisualizerPage.jsx';
import DijkstraVisualizerPage from '@/pages/Visualizers/DijkstraVisualizerPage.jsx';
import MemoizationVisualizerPage from '@/pages/Visualizers/MemoizationVisualizerPage.jsx';
import HuffmanCodingVisualizer from '@/pages/Visualizers/HuffmanCodingVisualizer.jsx';
import HeapVisualizerPage from '@/pages/HeapVisualizerPage.jsx';

import LinkedListTheory from '@/pages/TheoryPages/LinkedListTheory.jsx';
import HeapTheory from '@/pages/TheoryPages/HeapTheory.jsx';
import StackTheory from '@/pages/TheoryPages/StackTheory.jsx';
import QueueTheory from '@/pages/TheoryPages/QueueTheory.jsx';
import TrieTheory from '@/pages/TheoryPages/TrieTheory.jsx';
import BinaryTreeTheory from '@/pages/TheoryPages/BinaryTreeTheory.jsx';
import BinarySearchTreeTheory from '@/pages/TheoryPages/BinarySearchTreeTheory.jsx';
import GraphTheory from '@/pages/TheoryPages/GraphTheory.jsx';
import SegmentTreeTheory from '@/pages/TheoryPages/SegmentTreeTheory.jsx';
import SlidingWindowTheory from '@/pages/TheoryPages/SlidingWindowTheory.jsx';
import TwoPointersTheory from '@/pages/TheoryPages/TwoPointersTheory.jsx';
import FastSlowPointersTheory from '@/pages/TheoryPages/FastSlowPointersTheory.jsx';
import RecursionTreesTheory from '@/pages/TheoryPages/RecursionTreesTheory.jsx';
import DynamicProgrammingTheory from '@/pages/TheoryPages/DynamicProgrammingTheory.jsx';
import BacktrackingTheory from '@/pages/TheoryPages/BacktrackingTheory.jsx';
import SortingTheory from '@/pages/TheoryPages/SortingTheory.jsx';
import BinarySearchTheory from '@/pages/TheoryPages/BinarySearchTheory.jsx';

import LinearSearchTheory from '@/pages/TheoryPages/LinearSearchTheory.jsx';
import PrefixSumTheory from '@/pages/TheoryPages/PrefixSumTheory.jsx';
import KadaneAlgorithmTheory from '@/pages/TheoryPages/KadaneAlgorithmTheory.jsx';
import HashMapTheory from '@/pages/TheoryPages/HashMapTheory.jsx';
import HashSetTheory from '@/pages/TheoryPages/HashSetTheory.jsx';
import BFSTheory from '@/pages/TheoryPages/BFSTheory.jsx';
import DFSTheory from '@/pages/TheoryPages/DFSTheory.jsx';
import DijkstraAlgorithmTheory from '@/pages/TheoryPages/DijkstraAlgorithmTheory.jsx';
import MemoizationTheory from '@/pages/TheoryPages/MemoizationTheory.jsx';
import HuffmanCodingTheory from '@/pages/TheoryPages/HuffmanCodingTheory.jsx';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/roadmap/beginner" element={<BeginnerRoadmap />} />
          <Route path="/roadmap/intermediate" element={<IntermediateRoadmap />} />
          <Route path="/roadmap/advanced" element={<AdvancedRoadmap />} />
          <Route path="/roadmap/interview" element={<InterviewRoadmap />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
          
          {/* Individual Sorting Algorithm Visualizers */}
          <Route path="/bubble-sort" element={<BubbleSortVisualizerPage />} />
          <Route path="/selection-sort" element={<SelectionSortVisualizerPage />} />
          <Route path="/insertion-sort" element={<InsertionSortVisualizerPage />} />
          <Route path="/quick-sort" element={<QuickSortVisualizerPage />} />
          <Route path="/merge-sort" element={<MergeSortVisualizerPage />} />
          <Route path="/heap-sort" element={<HeapSortVisualizerPage />} />
          
          {/* Individual Sorting Theory Pages */}
          <Route path="/bubble-sort-theory" element={<BubbleSortTheory />} />
          <Route path="/selection-sort-theory" element={<SelectionSortTheory />} />
          <Route path="/insertion-sort-theory" element={<InsertionSortTheory />} />
          <Route path="/quick-sort-theory" element={<QuickSortTheory />} />
          <Route path="/merge-sort-theory" element={<MergeSortTheory />} />
          <Route path="/heap-sort-theory" element={<HeapSortTheory />} />

          {/* Legacy Simulators */}
          <Route path="/sorting-algorithm-visualizer" element={<SortingVisualizerPage />} />
          <Route path="/linked-list-simulator" element={<LinkedListVisualizerPage />} />
          <Route path="/stack-visualizer" element={<StackVisualizerPage />} />
          <Route path="/queue-visualizer" element={<QueueVisualizerPage />} />
          <Route path="/binary-tree-visualizer" element={<BinaryTreeVisualizerPage />} />
          <Route path="/binary-search-tree-visualizer" element={<BSTVisualizerPage />} />
          <Route path="/graph-visualizer" element={<GraphVisualizerPage />} />
          <Route path="/sliding-window-visualizer" element={<SlidingWindowVisualizerPage />} />
          <Route path="/two-pointer-visualizer" element={<TwoPointerVisualizerPage />} />
          <Route path="/fast-slow-pointer-visualizer" element={<FastSlowPointerVisualizerPage />} />
          <Route path="/recursion-visualizer" element={<RecursionVisualizerPage />} />
          <Route path="/dynamic-programming-visualizer" element={<DPVisualizerPage />} />
          <Route path="/backtracking-visualizer" element={<BacktrackingVisualizerPage />} />
          <Route path="/binary-search-visualizer" element={<BinarySearchVisualizerPage />} />
          <Route path="/trie-visualizer" element={<TrieVisualizerPage />} />
          <Route path="/segment-tree-visualizer" element={<SegmentTreeVisualizerPage />} />

          {/* New Visualizers */}
          <Route path="/linear-search" element={<LinearSearchVisualizerPage />} />
          <Route path="/prefix-sum" element={<PrefixSumVisualizerPage />} />
          <Route path="/kadane" element={<KadaneVisualizerPage />} />
          <Route path="/hash-map" element={<HashMapVisualizerPage />} />
          <Route path="/hash-set" element={<HashSetVisualizerPage />} />
          <Route path="/bfs" element={<BFSVisualizerPage />} />
          <Route path="/dfs" element={<DFSVisualizerPage />} />
          <Route path="/dijkstra" element={<DijkstraVisualizerPage />} />
          <Route path="/memoization" element={<MemoizationVisualizerPage />} />
          <Route path="/huffman-coding" element={<HuffmanCodingVisualizer />} />
          <Route path="/heap-visualizer" element={<HeapVisualizerPage />} />

          {/* Theory Routes */}
          <Route path="/theory/linked-list" element={<LinkedListTheory />} />
          <Route path="/theory/heap" element={<HeapTheory />} />
          <Route path="/theory/stack" element={<StackTheory />} />
          <Route path="/theory/queue" element={<QueueTheory />} />
          <Route path="/theory/trie" element={<TrieTheory />} />
          <Route path="/theory/binary-tree" element={<BinaryTreeTheory />} />
          <Route path="/theory/binary-search-tree" element={<BinarySearchTreeTheory />} />
          <Route path="/theory/graph" element={<GraphTheory />} />
          <Route path="/theory/segment-tree" element={<SegmentTreeTheory />} />
          <Route path="/theory/sliding-window" element={<SlidingWindowTheory />} />
          <Route path="/theory/two-pointers" element={<TwoPointersTheory />} />
          <Route path="/theory/fast-slow-pointers" element={<FastSlowPointersTheory />} />
          <Route path="/theory/recursion-trees" element={<RecursionTreesTheory />} />
          <Route path="/theory/dynamic-programming" element={<DynamicProgrammingTheory />} />
          <Route path="/theory/backtracking" element={<BacktrackingTheory />} />
          <Route path="/theory/sorting" element={<SortingTheory />} />
          <Route path="/theory/binary-search" element={<BinarySearchTheory />} />

          {/* New Theory Routes */}
          <Route path="/linear-search-theory" element={<LinearSearchTheory />} />
          <Route path="/prefix-sum-theory" element={<PrefixSumTheory />} />
          <Route path="/kadane-theory" element={<KadaneAlgorithmTheory />} />
          <Route path="/hash-map-theory" element={<HashMapTheory />} />
          <Route path="/hash-set-theory" element={<HashSetTheory />} />
          <Route path="/bfs-theory" element={<BFSTheory />} />
          <Route path="/dfs-theory" element={<DFSTheory />} />
          <Route path="/dijkstra-theory" element={<DijkstraAlgorithmTheory />} />
          <Route path="/memoization-theory" element={<MemoizationTheory />} />
          <Route path="/huffman-coding-theory" element={<HuffmanCodingTheory />} />
          
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Toaster />
      </Router>
    </ThemeProvider>
  );
}

export default App;