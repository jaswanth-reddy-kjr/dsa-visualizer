import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home, Mountain, CalendarDays, Share2, Route, Repeat,
  Grid, Binary, GitBranch, Flag
} from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SEO from '@/components/SEO.jsx';
import RoadmapInfoBlocks from '@/components/RoadmapInfoBlocks.jsx';

const topics = [
  { n: 1, title: 'Graph Theory', icon: Share2, visualizer: '/graph-visualizer', theory: '/theory/graph', side: 'right', top: 20 },
  { n: 2, title: 'BFS', icon: Share2, visualizer: '/bfs', theory: '/bfs-theory', side: 'left', top: 130 },
  { n: 3, title: 'DFS', icon: Share2, visualizer: '/dfs', theory: '/dfs-theory', side: 'right', top: 240 },
  { n: 4, title: "Dijkstra's Algorithm", icon: Route, visualizer: '/dijkstra', theory: '/dijkstra-theory', side: 'left', top: 355 },
  { n: 5, title: 'Dynamic Programming', icon: Grid, visualizer: '/dynamic-programming-visualizer', theory: '/theory/dynamic-programming', side: 'right', top: 470 },
  { n: 6, title: 'Memoization', icon: Repeat, visualizer: '/memoization', theory: '/memoization-theory', side: 'left', top: 585 },
  { n: 7, title: 'Backtracking', icon: GitBranch, visualizer: '/backtracking-visualizer', theory: '/theory/backtracking', side: 'right', top: 700 },
  { n: 8, title: 'Segment Tree', icon: Binary, visualizer: '/segment-tree-visualizer', theory: '/theory/segment-tree', side: 'left', top: 815 },
  { n: 9, title: 'Huffman Coding', icon: Binary, visualizer: '/huffman-coding', theory: '/huffman-coding-theory', side: 'right', top: 930 }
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
const advancedInfoBlocks = [
  {
    title: "What topics should you learn in the Advanced Roadmap?",
    content: `The Advanced Roadmap focuses on mastering optimization techniques and solving the most challenging Data Structures and Algorithms problems. At this stage, students are expected to have a solid understanding of arrays, trees, graphs, hashing, recursion, and standard algorithmic patterns. The objective now is to learn techniques that significantly reduce time complexity and enable efficient solutions for large-scale problems.

The roadmap begins with Dynamic Programming and Memoization because many difficult interview questions involve overlapping subproblems and optimal substructure. Learning state definition, transitions, recursion with caching, tabulation, and space optimization forms the core of advanced algorithm design. After Dynamic Programming, students study Segment Trees, which support efficient range queries and updates that cannot be handled efficiently using Prefix Sum alone.

The roadmap also includes Dijkstra's Algorithm for shortest path computation in weighted graphs, Huffman Coding for greedy optimization and data compression, and advanced recursion techniques such as Recursion Trees for complexity analysis. These topics expose students to algorithmic thinking beyond simple implementation and introduce methods commonly used in competitive programming and large-scale software systems.

By completing these topics, students become capable of solving complex optimization problems, designing efficient algorithms, and understanding the mathematical reasoning behind advanced DSA techniques. This roadmap prepares learners for difficult coding interviews, competitive programming contests, and real-world algorithm engineering tasks.`

  },

  {
    title: "Why are these advanced topics important?",
    content: `The topics included in the Advanced Roadmap have been selected because they represent the algorithms and data structures that distinguish strong problem solvers from average programmers. Beginner and Intermediate topics teach how data is stored and manipulated, but advanced topics teach how to optimize solutions when straightforward approaches become too slow.

Dynamic Programming is included because many difficult problems cannot be solved efficiently using recursion or brute force alone. It teaches students how to identify repeated subproblems, define states, and reuse previous computations to transform exponential algorithms into polynomial-time solutions. Segment Trees extend the concept of efficient querying by supporting both updates and range operations in logarithmic time.

Graph optimization algorithms such as Dijkstra's Algorithm are essential because many real-world applications involve shortest paths, routing, scheduling, and network analysis. Huffman Coding demonstrates how greedy algorithms can produce mathematically optimal solutions for compression problems while introducing practical applications used in communication systems.

Another reason these topics are grouped together is that they require strong analytical thinking rather than memorization. Students learn to model problems mathematically, derive efficient state transitions, and justify algorithm correctness. These skills are required not only for coding interviews but also for designing efficient software systems where performance directly impacts scalability and user experience.`

  },

  {
    title: "How do these topics prepare you for product-based company interviews?",
    content: `Advanced DSA topics appear frequently in interviews conducted by leading technology companies because they evaluate analytical thinking rather than simple implementation ability. Companies are interested in candidates who can recognize optimization opportunities, reduce unnecessary computations, and explain why a particular algorithm is the most efficient solution.

Dynamic Programming questions are common because they require identifying states, transitions, and overlapping subproblems instead of simply writing loops. Segment Trees evaluate whether candidates understand advanced data structures capable of handling both queries and updates efficiently. Graph algorithms such as Dijkstra's Algorithm test knowledge of weighted graph traversal and shortest path optimization.

Interviewers also expect candidates to compare multiple approaches. Rather than immediately presenting the optimal solution, a strong candidate explains the brute-force approach, identifies its limitations, and then gradually improves it using advanced techniques. This demonstrates genuine problem-solving ability instead of memorized knowledge.

Beyond technical interviews, these algorithms prepare students for designing scalable software systems. Modern applications process enormous datasets where inefficient algorithms quickly become unacceptable. Understanding optimization techniques enables developers to write software that remains fast, efficient, and maintainable even as data size grows significantly. This is why advanced DSA plays such an important role in software engineering careers.`

  },

  {
    title: "How should you practice the Advanced Roadmap effectively?",
    content: `Practicing advanced topics requires a different strategy compared with beginner concepts. Simply implementing algorithms is no longer enough. Students must understand why an optimization works, derive complexity mathematically, and recognize the underlying pattern when solving unfamiliar problems.

For Dynamic Programming, begin by writing the recursive solution before adding memoization and finally converting it into tabulation. This progression helps develop intuition instead of memorizing DP formulas. While studying Segment Trees, manually trace tree construction, range queries, and updates on small arrays before implementing the complete structure. Similarly, practice Dijkstra's Algorithm by drawing weighted graphs and following every priority queue operation step by step.

After understanding each algorithm, solve progressively harder coding problems. Begin with medium-level questions, then gradually attempt difficult interview problems where multiple concepts are combined. Every solution should include complexity analysis, reasoning behind algorithm selection, and comparison with alternative approaches.

Regular revision becomes even more important at this level because advanced algorithms contain many subtle implementation details. Revisiting concepts every few weeks and explaining algorithms aloud significantly improves retention. Consistent practice with difficult problems eventually develops the intuition required to recognize optimization opportunities almost immediately during interviews.`

  },

  {
    title: "What should you achieve after completing the Advanced Roadmap?",
    content: `Completing the Advanced Roadmap represents a major milestone in DSA learning. At this stage, students should be capable of solving most medium-level interview questions confidently and approaching many difficult problems using systematic reasoning instead of trial and error. The emphasis shifts from learning individual algorithms to selecting the correct algorithm for each situation.

Students should understand advanced optimization techniques such as Dynamic Programming, Memoization, Segment Trees, Dijkstra's Algorithm, Huffman Coding, and complexity analysis through Recursion Trees. More importantly, they should know why these techniques are required, what limitations they overcome, and how they compare with simpler approaches learned earlier.

Another important achievement is the ability to explain algorithms clearly during technical interviews. Strong candidates not only write correct code but also justify correctness, analyze time and space complexity, discuss trade-offs, and propose possible optimizations. These communication skills often distinguish successful candidates from equally knowledgeable programmers.

After mastering this roadmap, learners are prepared for high-level coding interviews at product-based companies, advanced competitive programming, open-source algorithm development, and large-scale software engineering projects. Although learning never truly ends in computer science, completing this roadmap provides a comprehensive understanding of the core algorithms and data structures expected from a professional software engineer.`
  }
];
export default function AdvancedRoadmap() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Advanced DSA Roadmap - DSA Visualizer"
        description="Master advanced DSA topics like graphs, BFS, DFS, Dijkstra, dynamic programming, memoization, backtracking, segment tree, and Huffman coding."
        keywords="advanced DSA roadmap, graph algorithms, dynamic programming, backtracking, segment tree, Dijkstra algorithm"
        url="https://dsasimulator.com/roadmap/advanced"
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
            <span className="text-teal-400">Advanced Roadmap</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4 mb-5">
                <Mountain className="w-11 h-11 text-teal-400" />
                <h1 className="text-4xl md:text-5xl font-extrabold text-white">
                  Advanced Roadmap
                </h1>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-md mb-8">
                Move into advanced DSA concepts with graph algorithms, dynamic programming, backtracking, and range query structures.
              </p>

              <div className="w-56 rounded-2xl border border-white/10 bg-card/60 p-5">
                <div className="flex items-center gap-4">
                  <CalendarDays className="w-10 h-10 text-teal-400" />
                  <div>
                    <p className="text-muted-foreground">Total Topics</p>
                    <p className="text-3xl font-extrabold text-teal-400">9</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 relative min-h-[1120px]">
              <svg
                className="absolute left-1/2 top-0 h-[1080px] w-[360px] -translate-x-1/2 z-0"
                viewBox="0 0 360 1080"
                fill="none"
              >
                <path
                  d="M180 20 C120 55 120 125 180 165 C250 215 250 285 180 330 C105 380 105 455 180 505 C255 555 255 630 180 675 C105 725 105 800 180 845 C255 895 255 970 180 1035"
                  stroke="#2dd4bf"
                  strokeWidth="82"
                  strokeOpacity="0.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M180 20 C120 55 120 125 180 165 C250 215 250 285 180 330 C105 380 105 455 180 505 C255 555 255 630 180 675 C105 725 105 800 180 845 C255 895 255 970 180 1035"
                  stroke="#2dd4bf"
                  strokeWidth="80"
                  strokeOpacity="0.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M180 20 C120 55 120 125 180 165 C250 215 250 285 180 330 C105 380 105 455 180 505 C255 555 255 630 180 675 C105 725 105 800 180 845 C255 895 255 970 180 1035"
                  stroke="#101827"
                  strokeWidth="76"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M180 20 C120 55 120 125 180 165 C250 215 250 285 180 330 C105 380 105 455 180 505 C255 555 255 630 180 675 C105 725 105 800 180 845 C255 895 255 970 180 1035"
                  stroke="#101827"
                  strokeWidth="52"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M180 20 C120 55 120 125 180 165 C250 215 250 285 180 330 C105 380 105 455 180 505 C255 555 255 630 180 675 C105 725 105 800 180 845 C255 895 255 970 180 1035"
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
  blocks={advancedInfoBlocks}
  prev={{ label: "Previous: Intermediate Roadmap", path: "/roadmap/intermediate" }}
  next={{ label: "Next: Interview Roadmap", path: "/roadmap/interview" }}
/>

          <div className="max-w-xl rounded-2xl border border-teal-500/30 bg-card/60 p-5 flex items-center gap-5 mt-6">
            <Mountain className="w-10 h-10 text-teal-400" />
            <div>
              <h3 className="text-teal-400 font-bold mb-1">Learning Tip</h3>
              <p className="text-muted-foreground">
                Advanced topics need repeated revision. Learn the concept, visualize it, then solve related coding problems.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}