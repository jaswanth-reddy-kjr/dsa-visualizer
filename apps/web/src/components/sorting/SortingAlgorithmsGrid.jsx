import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart2, Layers, MoveRight, Scissors, GitMerge, Network } from 'lucide-react';


const algorithms = [
  { id: 'bubble', name: 'Bubble Sort', desc: 'Simple adjacent swapping. Excellent for grasping the fundamentals of array traversal.', icon: BarChart2, viz: '/bubble-sort', theory: '/bubble-sort-theory' },
  { id: 'selection', name: 'Selection Sort', desc: 'Finds the minimum element and swaps it to the front. Pure in-place sorting.', icon: Layers, viz: '/selection-sort', theory: '/selection-sort-theory' },
  { id: 'insertion', name: 'Insertion Sort', desc: 'Builds the sorted array one element at a time by shifting larger items.', icon: MoveRight, viz: '/insertion-sort', theory: '/insertion-sort-theory' },
  { id: 'quick', name: 'Quick Sort', desc: 'Divide & conquer utilizing pivots. Highly efficient for large datasets.', icon: Scissors, viz: '/quick-sort', theory: '/quick-sort-theory' },
  { id: 'merge', name: 'Merge Sort', desc: 'Divide & conquer with stable array merging. Guarantees O(n log n) time.', icon: GitMerge, viz: '/merge-sort', theory: '/merge-sort-theory' },
  { id: 'heap', name: 'Heap Sort', desc: 'Utilizes a binary max-heap structure for consistent O(n log n) performance.', icon: Network, viz: '/heap-sort', theory: '/heap-sort-theory' },
];

const SortingAlgorithmsGrid = () => {
  return (
    <div className="sorting-grid">
      {algorithms.map(alg => (
        <div key={alg.id} className="group h-full">
          <div className="group relative flex flex-col h-full bg-background backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_0_rgba(45,212,191,0.15)] hover:-translate-y-1 transition-all duration-300 overflow-hidden">
            
            <div className="absolute -top-4 -right-4 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
              <alg.icon className="w-32 h-32 text-white" />
            </div>
            
            <div className="flex items-center gap-4 mb-4 relative z-10">
              <div className="p-3 rounded-xl bg-white/5 text-white border border-white/10 shadow-inner">
                <alg.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-foreground">{alg.name}</h3>
            </div>
            
            <p className="text-zinc-400 text-sm flex-grow relative z-10 leading-relaxed">
              {alg.desc}
            </p>
            
            <div className="flex items-center gap-3 mt-8 relative z-10">
              <Link
                to={alg.viz}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-teal-950 font-semibold transition-colors shadow-[0_0_15px_rgba(20,184,166,0.4)]"
              >
                Visualizer
              </Link>

              <Link
                to={alg.theory}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors"
              >
                Theory
              </Link>
            </div>
            
          </div>
        </div>
      ))}
    </div>
  );
};

export default SortingAlgorithmsGrid;