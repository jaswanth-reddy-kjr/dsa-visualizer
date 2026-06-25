import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight, Zap, List, Layers, AlignEndHorizontal, Network,
  GitMerge, Database, Share2, Search, SplitSquareHorizontal,
  FastForward, Repeat, Grid, Route, Type, Binary, Code2, LineChart,Map, Sprout, TrendingUp, Mountain, Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import TopicCard from '@/components/TopicCard.jsx';
import SortingAlgorithmsGrid from '@/components/sorting/SortingAlgorithmsGrid.jsx';
import SEO from '@/components/SEO.jsx';

const HomePage = () => {
  const visualizersRef = useRef(null);

  const handleScrollToVisualizers = () => {
    if (visualizersRef.current) {
      window.scrollTo({
        behavior: 'smooth',
        top: visualizersRef.current.offsetTop
      });
    }
  };

  const categories = [
    {
      title: "Sorting Algorithms",
      isCustomGrid: true,
      items: []
    },
    {
      title: "Searching",
      items: [
        { title: 'Binary Search', description: 'See how the search space halves logarithmically in sorted arrays.', icon: Search, visualizerPath: '/binary-search-visualizer', theoryPath: '/theory/binary-search' },
        { title: 'Linear Search', description: 'Search elements sequentially from start to end in an array.', icon: Search, visualizerPath: '/linear-search', theoryPath: '/linear-search-theory' }
      ]
    },
    {
      title: "Data Structures",
      items: [
        { title: 'Linked List', description: 'Visualize node connections in singly, doubly, and circular lists.', icon: List, visualizerPath: '/linked-list-simulator', theoryPath: '/theory/linked-list' },
        { title: 'Stack', description: 'LIFO (Last-In-First-Out) operations: push, pop, and peek.', icon: Layers, visualizerPath: '/stack-visualizer', theoryPath: '/theory/stack' },
        { title: 'Queue', description: 'FIFO (First-In-First-Out) operations including circular queues.', icon: AlignEndHorizontal, visualizerPath: '/queue-visualizer', theoryPath: '/theory/queue' },
        { title: 'Heap', description: 'Min/Max heapify-up and heapify-down operations in an array.', icon: Database, visualizerPath: '/heap-visualizer', theoryPath: '/theory/heap' },
        { title: 'Hash Map', description: 'O(1) lookups, hash functions, and collision chaining.', icon: Database, visualizerPath: '/hash-map', theoryPath: '/hash-map-theory' },
        { title: 'Hash Set', description: 'Enforce element uniqueness with underlying buckets.', icon: Database, visualizerPath: '/hash-set', theoryPath: '/hash-set-theory' },
        { title: 'Trie', description: 'Trace prefix trees and fast string retrieval algorithms.', icon: Type, visualizerPath: '/trie-visualizer', theoryPath: '/theory/trie' }
      ]
    },
    {
      title: "Trees & Graphs",
      items: [
        { title: 'Binary Tree', description: 'Standard tree insertions and recursive traversals.', icon: GitMerge, visualizerPath: '/binary-tree-visualizer', theoryPath: '/theory/binary-tree' },
        { title: 'Binary Search Tree', description: 'O(log n) insertions, deletions, and structural balancing.', icon: Network, visualizerPath: '/binary-search-tree-visualizer', theoryPath: '/theory/binary-search-tree' },
        { title: 'BFS', description: 'Level-order graph traversal using a Queue.', icon: Share2, visualizerPath: '/bfs', theoryPath: '/bfs-theory' },
        { title: 'DFS', description: 'Depth-first graph traversal using a Stack.', icon: Share2, visualizerPath: '/dfs', theoryPath: '/dfs-theory' },
        { title: 'Graph Visualizer', description: 'Trace basic graph connections interactively.', icon: Share2, visualizerPath: '/graph-visualizer', theoryPath: '/theory/graph' },
        { title: 'Segment Tree', description: 'Advanced range queries and logarithmic point updates.', icon: Binary, visualizerPath: '/segment-tree-visualizer', theoryPath: '/theory/segment-tree' }
      ]
    },
    {
      title: "Algorithms & Patterns",
      items: [
        { title: 'Prefix Sum', description: 'Precompute arrays for lightning-fast O(1) range sum queries.', icon: Layers, visualizerPath: '/prefix-sum', theoryPath: '/prefix-sum-theory' },
        { title: 'Kadane\'s Algorithm', description: 'Find the maximum contiguous subarray in O(N) time.', icon: Zap, visualizerPath: '/kadane', theoryPath: '/kadane-theory' },
        { title: 'Dijkstra\'s Algorithm', description: 'Find shortest paths on weighted graphs efficiently.', icon: Route, visualizerPath: '/dijkstra', theoryPath: '/dijkstra-theory' },
        { title: 'Memoization', description: 'Cache recursive results for Top-Down Dynamic Programming.', icon: Repeat, visualizerPath: '/memoization', theoryPath: '/memoization-theory' },
        { title: 'Huffman Coding', description: 'Greedy data compression algorithm building optimal trees.', icon: Binary, visualizerPath: '/huffman-coding', theoryPath: '/huffman-coding-theory' },
        { title: 'Sliding Window', description: 'Optimize O(n²) contiguous subarray problems to O(n).', icon: SplitSquareHorizontal, visualizerPath: '/sliding-window-visualizer', theoryPath: '/theory/sliding-window' },
        { title: 'Two Pointers', description: 'Visualize converging search spaces for pair sums.', icon: ArrowRight, visualizerPath: '/two-pointer-visualizer', theoryPath: '/theory/two-pointers' },
        { title: 'Fast & Slow Pointers', description: 'Cycle detection mechanisms using varying speeds.', icon: FastForward, visualizerPath: '/fast-slow-pointer-visualizer', theoryPath: '/theory/fast-slow-pointers' },
        { title: 'Recursion Trees', description: 'Demystify the call stack with visual tree expansions.', icon: Repeat, visualizerPath: '/recursion-visualizer', theoryPath: '/theory/recursion-trees' },
        { title: 'Dynamic Programming', description: 'Tabulation grids and memoization caching in real-time.', icon: Grid, visualizerPath: '/dynamic-programming-visualizer', theoryPath: '/theory/dynamic-programming' },
        { title: 'Backtracking', description: 'Constraint validation and decision-tree pruning.', icon: Route, visualizerPath: '/backtracking-visualizer', theoryPath: '/theory/backtracking' }
      ]
    }
  ];

  return (
    <>
      <SEO
  title="DSA Visualizer – Learn Data Structures and Algorithms Visually"
  description="DSA Visualizer helps students learn data structures and algorithms through interactive visualizers, theory guides, complexity analysis, and interview-focused explanations."
  keywords="DSA Visualizer, DSA visualizer, data structures visualizer, algorithm visualizer, sorting visualizer, graph visualizer, coding interview preparation"
  url="https://dsasimulator.com/"
/>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main>
          <section className="relative min-h-[80dvh] flex items-center justify-center overflow-hidden bg-background border-b">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-500/10 via-background to-background" aria-hidden="true"></div>
            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mx-auto"
              >
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-foreground mb-6 text-balance" style={{ letterSpacing: '-0.02em' }}>
                  DSA Visualizer – Simulate Data Structures & Algorithms
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
                  DSA Visualizer is an interactive DSA Visualizer that helps students learn Data Structures and Algorithms through real-time simulations and visual learning.
                </p>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-teal-400 to-teal-600 text-white text-base rounded-full px-8 h-14 shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 hover:-translate-y-0.5 border-0 transition-all duration-300"
                  onClick={handleScrollToVisualizers}
                >
                  Explore Visualizers
                  <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
                </Button>
              </motion.div>
            </div>
          </section>

          <section className="py-24 bg-muted/30 border-b">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">


<div className="text-center mb-16">
  <h2 className="text-3xl md:text-5xl font-bold mb-6">
    Master 32+ Data Structures & Algorithms Topics
  </h2>
  <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
    Learn Data Structures and Algorithms through interactive visualizations,
    detailed theory guides, complexity analysis, and interview-focused explanations.
    Whether you're preparing for coding interviews, competitive programming,
    university exams, or software engineering careers, DSA Visualizer helps
    you understand concepts step-by-step.
  </p>
</div>

<div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
  <div className="bg-card border rounded-2xl p-6 text-center">
    <h3 className="text-3xl font-bold text-teal-600 mb-2">32+</h3>
    <p className="text-muted-foreground">Topics Covered</p>
  </div>

  <div className="bg-card border rounded-2xl p-6 text-center">
    <h3 className="text-3xl font-bold text-teal-600 mb-2">4</h3>
    <p className="text-muted-foreground">Roadmaps</p>
  </div>

  <div className="bg-card border rounded-2xl p-6 text-center">
    <h3 className="text-3xl font-bold text-teal-600 mb-2">100%</h3>
    <p className="text-muted-foreground">Interactive Learning</p>
  </div>

  <div className="bg-card border rounded-2xl p-6 text-center">
    <h3 className="text-3xl font-bold text-teal-600 mb-2">Free</h3>
    <p className="text-muted-foreground">Browser Based</p>
  </div>
</div>

<div className="text-center mb-12">
  <h2 className="text-3xl md:text-4xl font-bold mb-4">
    Everything You Need to Learn DSA
  </h2>
  <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
    Explore the complete roadmap from beginner-friendly concepts to advanced
    interview-focused algorithms and data structures.
  </p>
</div>

<div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-20">

  <div className="bg-card border rounded-2xl p-6">
    <h3 className="font-semibold text-xl mb-4">Sorting</h3>
    <ul className="space-y-2 text-muted-foreground">
      <li>Bubble Sort</li>
      <li>Selection Sort</li>
      <li>Insertion Sort</li>
      <li>Quick Sort</li>
      <li>Merge Sort</li>
      <li>Heap Sort</li>
    </ul>
  </div>

  <div className="bg-card border rounded-2xl p-6">
    <h3 className="font-semibold text-xl mb-4">Searching</h3>
    <ul className="space-y-2 text-muted-foreground">
      <li>Binary Search</li>
      <li>Linear Search</li>
    </ul>
  </div>

  <div className="bg-card border rounded-2xl p-6">
    <h3 className="font-semibold text-xl mb-4">Data Structures</h3>
    <ul className="space-y-2 text-muted-foreground">
      <li>Linked List</li>
      <li>Stack</li>
      <li>Queue</li>
      <li>Heap</li>
      <li>Hash Map</li>
      <li>Hash Set</li>
      <li>Trie</li>
    </ul>
  </div>

  <div className="bg-card border rounded-2xl p-6">
    <h3 className="font-semibold text-xl mb-4">Trees & Graphs</h3>
    <ul className="space-y-2 text-muted-foreground">
      <li>Binary Tree</li>
      <li>BST</li>
      <li>Graph</li>
      <li>BFS</li>
      <li>DFS</li>
      <li>Segment Tree</li>
    </ul>
  </div>

  <div className="bg-card border rounded-2xl p-6">
    <h3 className="font-semibold text-xl mb-4">Patterns</h3>
    <ul className="space-y-2 text-muted-foreground">
      <li>Sliding Window</li>
      <li>Two Pointers</li>
      <li>Prefix Sum</li>
      <li>Kadane's Algorithm</li>
      <li>Dynamic Programming</li>
      <li>Backtracking</li>
      <li>Dijkstra...</li>
    </ul>
  </div>

</div>

<div className="text-center mb-12">
  <h2 className="text-3xl md:text-4xl font-bold mb-4">
    Why Students Choose DSA Visualizer
  </h2>
</div>

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div className="bg-card border rounded-2xl p-6">
    <h3 className="font-semibold mb-3">Interactive Visualizations</h3>
    <p className="text-muted-foreground">
      Watch algorithms execute step-by-step in real time.
    </p>
  </div>

  <div className="bg-card border rounded-2xl p-6">
    <h3 className="font-semibold mb-3">Theory + Visualization</h3>
    <p className="text-muted-foreground">
      Learn concepts and immediately see them in action.
    </p>
  </div>

  <div className="bg-card border rounded-2xl p-6">
    <h3 className="font-semibold mb-3">Complexity Analysis</h3>
    <p className="text-muted-foreground">
      Understand time and space complexity visually.
    </p>
  </div>

  <div className="bg-card border rounded-2xl p-6">
    <h3 className="font-semibold mb-3">Interview Preparation</h3>
    <p className="text-muted-foreground">
      Master the most important coding interview topics.
    </p>
  </div>

  <div className="bg-card border rounded-2xl p-6">
    <h3 className="font-semibold mb-3">Custom Inputs</h3>
    <p className="text-muted-foreground">
      Experiment using your own datasets and examples.
    </p>
  </div>

  <div className="bg-card border rounded-2xl p-6">
    <h3 className="font-semibold mb-3">Execution Controls</h3>
    <p className="text-muted-foreground">
      Pause, play, and adjust animation speed anytime.
    </p>
  </div>
</div>


  </div>
</section>


          <section id="visualizers" ref={visualizersRef} className="py-24 bg-muted/30 border-b">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Explore Our Visualizers</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Dive into our comprehensive suite of interactive tools designed specifically to help you master fundamental computer science concepts.
                </p>
                <div className="my-14">
  <div className="flex items-center justify-center gap-5 mb-8">
    <div className="hidden md:block h-px bg-border flex-1 max-w-xs"></div>
    <Map className="w-8 h-8 text-teal-400" />
    <h2 className="text-2xl md:text-3xl font-bold text-center">
      Choose Your Learning Roadmap
    </h2>
    <div className="hidden md:block h-px bg-border flex-1 max-w-xs"></div>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
    <Link
      to="/roadmap/beginner"
      className="group border border-teal-500/50 bg-card/40 hover:bg-teal-500/10 text-teal-300 font-bold rounded-xl px-6 py-4 shadow-lg shadow-teal-500/10 hover:shadow-teal-500/25 hover:-translate-y-1 transition-all duration-300 flex items-center justify-between"
    >
      <div className="flex items-center gap-4">
        <Sprout className="w-8 h-8" />
        <span>Beginner Roadmap</span>
      </div>
      <span className="text-2xl group-hover:translate-x-1 transition-transform">→</span>
    </Link>

    <Link
      to="/roadmap/intermediate"
      className="group border border-teal-500/50 bg-card/40 hover:bg-teal-500/10 text-teal-300 font-bold rounded-xl px-6 py-4 shadow-lg shadow-teal-500/10 hover:shadow-teal-500/25 hover:-translate-y-1 transition-all duration-300 flex items-center justify-between"
    >
      <div className="flex items-center gap-4">
        <TrendingUp className="w-8 h-8" />
        <span>Intermediate Roadmap</span>
      </div>
      <span className="text-2xl group-hover:translate-x-1 transition-transform">→</span>
    </Link>

    <Link
      to="/roadmap/advanced"
      className="group border border-teal-500/50 bg-card/40 hover:bg-teal-500/10 text-teal-300 font-bold rounded-xl px-6 py-4 shadow-lg shadow-teal-500/10 hover:shadow-teal-500/25 hover:-translate-y-1 transition-all duration-300 flex items-center justify-between"
    >
      <div className="flex items-center gap-4">
        <Mountain className="w-8 h-8" />
        <span>Advanced Roadmap</span>
      </div>
      <span className="text-2xl group-hover:translate-x-1 transition-transform">→</span>
    </Link>

    <Link
      to="/roadmap/interview"
      className="group border border-teal-500/50 bg-card/40 hover:bg-teal-500/10 text-teal-300 font-bold rounded-xl px-6 py-4 shadow-lg shadow-teal-500/10 hover:shadow-teal-500/25 hover:-translate-y-1 transition-all duration-300 flex items-center justify-between"
    >
      <div className="flex items-center gap-4">
        <Target className="w-8 h-8" />
        <span>Interview Preparation Roadmap</span>
      </div>
      <span className="text-2xl group-hover:translate-x-1 transition-transform">→</span>
    </Link>
  </div>
</div>
              </div>

              <div className="space-y-20">
                {categories.map((category) => (
                  <div key={category.title}>
                    <h3 className="text-2xl font-semibold mb-8 pb-4 border-b border-border/50">{category.title}</h3>
                    {category.isCustomGrid ? (
                      <SortingAlgorithmsGrid />
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {category.items.map((viz) => (
                          <TopicCard
                            key={viz.title}
                            title={viz.title}
                            description={viz.description}
                            icon={viz.icon}
                            visualizerPath={viz.visualizerPath}
                            theoryPath={viz.theoryPath}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

        </main>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;