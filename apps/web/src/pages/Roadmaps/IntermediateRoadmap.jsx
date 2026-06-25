import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home, TrendingUp, CalendarDays, Database, Hash, GitMerge,
  Network, Binary, Type, ArrowRight, SplitSquareHorizontal,
  FastForward, Flag
} from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SEO from '@/components/SEO.jsx';
import RoadmapInfoBlocks from '@/components/RoadmapInfoBlocks.jsx';

const topics = [
  { n: 1, title: 'Hash Map', icon: Hash, visualizer: '/hash-map', theory: '/hash-map-theory', side: 'right', top: 20 },
  { n: 2, title: 'Hash Set', icon: Hash, visualizer: '/hash-set', theory: '/hash-set-theory', side: 'left', top: 130 },
  { n: 3, title: 'Binary Tree', icon: GitMerge, visualizer: '/binary-tree-visualizer', theory: '/theory/binary-tree', side: 'right', top: 240 },
  { n: 4, title: 'BST', icon: Network, visualizer: '/binary-search-tree-visualizer', theory: '/theory/binary-search-tree', side: 'left', top: 355 },
  { n: 5, title: 'Heap', icon: Database, visualizer: '/heap-visualizer', theory: '/theory/heap', side: 'right', top: 470 },
  { n: 6, title: 'Trie', icon: Type, visualizer: '/trie-visualizer', theory: '/theory/trie', side: 'left', top: 585 },
  { n: 7, title: 'Two Pointers', icon: ArrowRight, visualizer: '/two-pointer-visualizer', theory: '/theory/two-pointers', side: 'right', top: 700 },
  { n: 8, title: 'Sliding Window', icon: SplitSquareHorizontal, visualizer: '/sliding-window-visualizer', theory: '/theory/sliding-window', side: 'left', top: 815 },
  { n: 9, title: 'Prefix Sum', icon: Binary, visualizer: '/prefix-sum', theory: '/prefix-sum-theory', side: 'right', top: 930 },
  { n: 10, title: 'Fast & Slow', icon: FastForward, visualizer: '/fast-slow-pointer-visualizer', theory: '/theory/fast-slow-pointers', side: 'left', top: 1045 }
];

function TopicCard({ topic }) {
  const Icon = topic.icon;
  const isLeft = topic.side === 'left';

  return (
    <>
      <div
        className="absolute z-30 w-11 h-11 rounded-full bg-gradient-to-br from-teal-300 to-teal-600 text-teal-950 font-extrabold flex items-center justify-center shadow-[0_0_25px_rgba(20,184,166,0.8)]"
        style={{ left: '50%', top: `${topic.top + 28}px`, transform: 'translateX(-50%)' }}
      >
        {topic.n}
      </div>

      <div
        className={`absolute z-20 h-px bg-teal-400/70 ${isLeft ? 'right-[50%]' : 'left-[50%]'}`}
        style={{ top: `${topic.top + 50}px`, width: '105px' }}
      />

      <div
        className="absolute z-20 w-[270px] rounded-2xl border border-white/10 bg-[#101827]/90 p-4 shadow-xl backdrop-blur-md"
        style={{
          top: `${topic.top}px`,
          left: isLeft ? 'calc(50% - 390px)' : 'calc(50% + 120px)'
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <Icon className="w-6 h-6 text-teal-400" />
          </div>
          <h2 className="text-lg font-extrabold text-white">{topic.title}</h2>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Link to={topic.visualizer} className="text-center bg-gradient-to-r from-teal-400 to-teal-600 text-teal-950 font-bold rounded-lg py-2">
            Visualizer
          </Link>
          <Link to={topic.theory} className="text-center border border-white/10 bg-background/40 text-white rounded-lg py-2 font-bold">
            Theory
          </Link>
        </div>
      </div>
    </>
  );
}
const intermediateInfoBlocks = [
  {
    title: "What topics should you learn in the Intermediate Roadmap?",
    content: `The Intermediate Roadmap focuses on transforming basic DSA knowledge into real problem-solving ability. After completing the beginner topics, students already understand arrays, linked lists, stacks, queues, searching, sorting, and basic optimization techniques. The next step is learning more advanced data structures and algorithmic patterns that appear frequently in coding interviews.

The roadmap begins with Binary Trees and Binary Search Trees because they introduce hierarchical data structures and recursive traversals. Understanding tree traversals such as Inorder, Preorder, Postorder, and Level Order is essential before studying more advanced structures. Next comes Heap and Heap Sort, which explain priority-based processing and efficient retrieval of minimum or maximum elements.

Students should then study Graphs along with Breadth First Search (BFS) and Depth First Search (DFS). These algorithms teach graph traversal and form the foundation for shortest paths, connected components, cycle detection, and many advanced graph algorithms. After graph traversal, the roadmap introduces Backtracking to develop systematic decision-making and exhaustive search techniques.

Finally, students learn Hash Maps, Hash Sets, Tries, and Fast & Slow Pointers. These structures and techniques improve problem-solving efficiency by enabling constant-time lookups, efficient string processing, cycle detection, and optimized traversal. Completing these topics prepares students for advanced optimization algorithms and difficult interview problems.`
  },

  {
    title: "Why are these topics placed in this roadmap?",
    content: `The Intermediate Roadmap introduces topics that depend heavily on the concepts learned in the Beginner Roadmap. Trees require confidence with recursion, graphs require understanding of queues and stacks, and advanced searching techniques build upon basic searching principles. Learning these topics earlier would often result in memorization without understanding.

Binary Trees are introduced before Graphs because trees are a simplified form of graphs and help students understand recursive traversal without worrying about cycles. Once tree traversal becomes comfortable, graph traversal using BFS and DFS becomes much easier. Similarly, Hash Maps and Hash Sets are introduced after arrays because students already understand indexing and data storage.

Backtracking appears in this roadmap because it combines recursion with intelligent decision-making. Students learn how to explore multiple possibilities while eliminating invalid paths through pruning. Trie is introduced only after students are comfortable with tree structures because it extends tree concepts to efficient string processing.

The overall sequence follows increasing complexity rather than random ordering. Each topic prepares the learner for the next one while gradually improving analytical thinking. This structured progression reduces confusion, strengthens conceptual understanding, and ensures that every advanced algorithm has the required prerequisite knowledge before it is introduced.`
  },

  {
    title: "How do these topics improve your problem-solving ability?",
    content: `The Intermediate Roadmap marks the stage where students begin solving significantly more challenging coding problems. Instead of applying simple algorithms directly, they now learn to recognize patterns, combine multiple data structures, and optimize solutions using advanced techniques.

Tree problems improve recursive thinking and teach hierarchical processing. Graph algorithms introduce traversal techniques that are used in networks, maps, dependency resolution, and routing systems. Hash Maps and Hash Sets help eliminate repeated searches by providing nearly constant-time lookups, allowing many quadratic solutions to become linear.

Backtracking develops systematic exploration by teaching how to make decisions, verify constraints, and undo choices when necessary. This approach is widely used in Sudoku solvers, N-Queens, permutations, combinations, and many interview questions. Trie introduces efficient prefix searching, making applications such as autocomplete systems, spell checkers, and dictionaries much faster than simple string comparisons.

Another important improvement is the ability to identify the correct algorithmic pattern. Students begin recognizing whether a problem should be solved using recursion, DFS, BFS, hashing, trees, or pointer techniques instead of trying random approaches. This pattern recognition is one of the most valuable skills developed during the Intermediate Roadmap and significantly increases coding interview success.`
  },

  {
    title: "How should you practice the Intermediate Roadmap effectively?",
    content: `Practice becomes much more important during the Intermediate Roadmap because simply understanding theory is no longer sufficient. Each topic should be followed by solving a large number of coding problems with increasing difficulty. Begin with easy implementation questions to understand the data structure, then gradually move toward medium-level interview problems that combine multiple concepts.

For every algorithm, implement it from scratch without copying code. Write Binary Tree traversals, Heap operations, Graph traversals, Trie insertion and searching, and Hash Map solutions entirely by yourself. After implementation, solve problems that require selecting the correct technique rather than directly applying a known algorithm.

Whenever you finish solving a problem, analyze why your solution works, calculate its time and space complexity, and think about possible optimizations. If an editorial presents a better solution, compare it carefully with your own implementation instead of simply memorizing the optimized code.

Regular revision becomes increasingly important because many intermediate topics build upon earlier concepts. Revisiting recursion, trees, graphs, and hashing periodically strengthens long-term retention. Consistent daily practice combined with careful analysis develops the intuition required for solving unseen interview questions rather than relying on memorized solutions.`
  },

  {
    title: "What should you achieve before moving to the Advanced Roadmap?",
    content: `Before beginning the Advanced Roadmap, you should be able to solve most medium-level coding interview problems confidently. More importantly, you should understand why a particular algorithm is chosen instead of simply remembering its implementation. Correct algorithm selection becomes much more valuable than memorizing code.

You should be comfortable implementing Binary Trees, Binary Search Trees, Heaps, Graph traversals, Hash Maps, Hash Sets, Tries, Backtracking algorithms, and Fast & Slow Pointer techniques without external references. You should also understand recursive thinking, graph traversal strategies, and complexity analysis for each algorithm.

Another important milestone is recognizing algorithmic patterns. When reading a new problem, you should quickly identify whether it involves graph traversal, tree recursion, hashing, backtracking, or pointer manipulation. This ability significantly reduces problem-solving time during coding interviews.

Finally, you should consistently solve medium-level LeetCode problems and begin attempting selected hard problems. Once you can explain your reasoning clearly, optimize brute-force solutions, and independently combine multiple data structures within one solution, you are fully prepared to study advanced topics such as Dynamic Programming, Segment Trees, Dijkstra's Algorithm, Memoization, Huffman Coding, and other complex optimization techniques introduced in the Advanced Roadmap.`
  }
];
export default function IntermediateRoadmap() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Intermediate DSA Roadmap - DSA Visualizer"
        description="Learn intermediate DSA topics like hash map, hash set, trees, heap, trie, two pointers, sliding window, and prefix sum."
        keywords="intermediate DSA roadmap, DSA learning path, trees, heap, trie, sliding window, two pointers"
        url="https://dsasimulator.com/roadmap/intermediate"
      />

      <Header />

      <main className="flex-1 py-10 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex items-center gap-3 text-muted-foreground mb-10">
            <Link to="/" className="flex items-center gap-2 hover:text-teal-400">
              <Home className="w-4 h-4" /> Home
            </Link>
            <span>›</span>
            <span>Roadmaps</span>
            <span>›</span>
            <span className="text-teal-400">Intermediate Roadmap</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4 mb-5">
                <TrendingUp className="w-11 h-11 text-teal-400" />
                <h1 className="text-4xl md:text-5xl font-extrabold text-white">
                  Intermediate Roadmap
                </h1>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-md mb-8">
                Strengthen your DSA skills with hashing, trees, heaps, tries, and powerful problem-solving patterns.
              </p>

              <div className="w-56 rounded-2xl border border-white/10 bg-card/60 p-5">
                <div className="flex items-center gap-4">
                  <CalendarDays className="w-10 h-10 text-teal-400" />
                  <div>
                    <p className="text-muted-foreground">Total Topics</p>
                    <p className="text-3xl font-extrabold text-teal-400">10</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 relative min-h-[1220px]">
              <svg
                className="absolute left-1/2 top-0 h-[1180px] w-[360px] -translate-x-1/2 z-0"
                viewBox="0 0 360 1180"
                fill="none"
              >
                <path
                  d="M180 20 C120 55 120 125 180 165 C250 215 250 285 180 330 C105 380 105 455 180 505 C255 555 255 630 180 675 C105 725 105 800 180 845 C255 895 255 970 180 1015 C125 1055 125 1120 180 1160"
                  stroke="#2dd4bf"
                  strokeWidth="82"
                  strokeOpacity="0.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M180 20 C120 55 120 125 180 165 C250 215 250 285 180 330 C105 380 105 455 180 505 C255 555 255 630 180 675 C105 725 105 800 180 845 C255 895 255 970 180 1015 C125 1055 125 1120 180 1160"
                  stroke="#2dd4bf"
                  strokeWidth="80"
                  strokeOpacity="0.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M180 20 C120 55 120 125 180 165 C250 215 250 285 180 330 C105 380 105 455 180 505 C255 555 255 630 180 675 C105 725 105 800 180 845 C255 895 255 970 180 1015 C125 1055 125 1120 180 1160"
                  stroke="#101827"
                  strokeWidth="76"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M180 20 C120 55 120 125 180 165 C250 215 250 285 180 330 C105 380 105 455 180 505 C255 555 255 630 180 675 C105 725 105 800 180 845 C255 895 255 970 180 1015 C125 1055 125 1120 180 1160"
                  stroke="#101827"
                  strokeWidth="52"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M180 20 C120 55 120 125 180 165 C250 215 250 285 180 330 C105 380 105 455 180 505 C255 555 255 630 180 675 C105 725 105 800 180 845 C255 895 255 970 180 1015 C125 1055 125 1120 180 1160"
                  stroke="#d1d5db"
                  strokeOpacity="0.75"
                  strokeWidth="3"
                  strokeDasharray="18 20"
                  strokeLinecap="round"
                />
              </svg>

              {topics.map((topic) => (
                <TopicCard key={topic.n} topic={topic} />
              ))}

              <Flag className="absolute z-30 left-1/2 bottom-4 w-12 h-12 text-teal-400" />
            </div>
          </div>
          <RoadmapInfoBlocks
  blocks={intermediateInfoBlocks}
  prev={{ label: "Previous: Beginner Roadmap", path: "/roadmap/beginner" }}
  next={{ label: "Next: Advanced Roadmap", path: "/roadmap/advanced" }}
/>
          <div className="max-w-xl rounded-2xl border border-teal-500/30 bg-card/60 p-5 flex items-center gap-5 mt-6">
            <TrendingUp className="w-10 h-10 text-teal-400" />
            <div>
              <h3 className="text-teal-400 font-bold mb-1">Learning Tip</h3>
              <p className="text-muted-foreground">
                Practice problems after each topic before moving to the next intermediate concept.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}