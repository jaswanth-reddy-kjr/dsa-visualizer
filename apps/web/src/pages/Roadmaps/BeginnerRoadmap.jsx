import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home, Sprout, CalendarDays, BarChart3, Layers, ArrowRight,
  Search, Binary, Link as LinkIcon, Database, List, Flag
} from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SEO from '@/components/SEO.jsx';
import RoadmapInfoBlocks from '@/components/RoadmapInfoBlocks.jsx';

const topics = [
  { n: 1, title: 'Bubble Sort', icon: BarChart3, visualizer: '/bubble-sort', theory: '/bubble-sort-theory', side: 'right', top: 20 },
  { n: 2, title: 'Selection Sort', icon: Layers, visualizer: '/selection-sort', theory: '/selection-sort-theory', side: 'left', top: 130 },
  { n: 3, title: 'Insertion Sort', icon: ArrowRight, visualizer: '/insertion-sort', theory: '/insertion-sort-theory', side: 'right', top: 240 },
  { n: 4, title: 'Merge Sort', icon: ArrowRight, visualizer: '/merge-sort', theory: '/merge-sort-theory', side: 'left', top: 355 },
  { n: 5, title: 'Quick Sort', icon: ArrowRight, visualizer: '/quick-sort', theory: '/quick-sort-theory', side: 'right', top: 470 },
  { n: 6, title: 'Linear Search', icon: Search, visualizer: '/linear-search', theory: '/linear-search-theory', side: 'left', top: 585 },
  { n: 7, title: 'Binary Search', icon: Binary, visualizer: '/binary-search-visualizer', theory: '/theory/binary-search', side: 'right', top: 700 },
  { n: 8, title: 'Linked List', icon: LinkIcon, visualizer: '/linked-list-simulator', theory: '/theory/linked-list', side: 'left', top: 815 },
  { n: 9, title: 'Stack', icon: Database, visualizer: '/stack-visualizer', theory: '/theory/stack', side: 'right', top: 930 },
  { n: 10, title: 'Queue', icon: List, visualizer: '/queue-visualizer', theory: '/theory/queue', side: 'left', top: 1045 }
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
const beginnerInfoBlocks = [
  {
    title: "What topics should you learn in the Beginner Roadmap?",
    content: `The Beginner Roadmap is designed to build the strongest possible foundation in Data Structures and Algorithms before moving to advanced problem-solving. The roadmap starts with Linear Search and Binary Search because these teach how to efficiently locate elements in data. Next, you should learn the basic sorting algorithms such as Bubble Sort, Selection Sort, and Insertion Sort. These algorithms explain how data can be rearranged and introduce concepts like comparisons, swapping, stability, adaptiveness, and in-place sorting.

After understanding searching and sorting, the next step is learning the fundamental linear data structures including Arrays, Linked Lists, Stacks, and Queues. These structures are used in almost every software application and are essential for understanding memory organization and data manipulation. You should then study Recursion because it forms the basis for many advanced algorithms including Divide and Conquer, Backtracking, and Dynamic Programming.

Finally, the roadmap introduces basic algorithmic techniques such as Prefix Sum, Two Pointers, and Sliding Window. These techniques teach students how to optimize brute-force solutions into efficient algorithms. Completing these topics gives you the knowledge required to confidently begin solving coding interview problems and prepares you for more advanced DSA concepts in the next roadmap.`
  },

  {
    title: "Why does this roadmap start with these topics only?",
    content: `Every topic in the Beginner Roadmap has been selected in a specific order because each concept builds directly on the previous one. Learning advanced algorithms without first understanding the basic data structures usually leads to confusion and memorization instead of genuine understanding. For example, Dynamic Programming depends heavily on recursion, and Graph algorithms rely on queues, stacks, and trees. Therefore, learning the basics first makes advanced topics much easier.

Searching and Sorting algorithms are introduced early because they develop logical thinking and teach students how to analyze algorithm efficiency using time and space complexity. Linear data structures such as Arrays, Linked Lists, Stacks, and Queues then help students understand how information is stored and manipulated in memory. These concepts appear repeatedly throughout software development and coding interviews.

The roadmap also includes fundamental problem-solving techniques like Prefix Sum, Sliding Window, and Two Pointers because these techniques allow beginners to solve many array and string problems efficiently without learning complicated algorithms. Instead of overwhelming students with difficult concepts, the roadmap gradually increases the level of difficulty. This structured progression helps learners develop confidence while building strong analytical skills that will be required in later stages of DSA learning.`
  },

  {
    title: "How will these topics help you become a better programmer?",
    content: `The topics in the Beginner Roadmap improve much more than your ability to solve coding problems. They teach you how to think systematically, analyze different approaches, and choose efficient solutions based on problem constraints. Instead of writing code that simply works, you begin writing code that performs well even for large inputs.

Searching and Sorting algorithms improve your understanding of efficiency and algorithm analysis. Linear data structures teach memory organization and efficient data manipulation. Recursion develops logical thinking by teaching how complex problems can be divided into smaller subproblems. Prefix Sum, Sliding Window, and Two Pointers demonstrate how recognizing patterns can dramatically reduce unnecessary computations.

These concepts also appear frequently in real software development. Databases search records efficiently, browsers manage navigation history using stacks, operating systems schedule tasks using queues, and many applications process arrays and strings using optimization techniques similar to Sliding Window and Two Pointers. By mastering these beginner topics, you not only prepare for coding interviews but also develop the problem-solving mindset used by professional software engineers. This strong conceptual foundation makes learning advanced algorithms much easier because every new topic builds upon ideas already learned here.`
  },

  {
    title: "How should you practice this roadmap for maximum improvement?",
    content: `Simply reading theory is not enough to master Data Structures and Algorithms. The most effective learning process is to study one topic at a time and immediately practice several problems related to that concept. After understanding the theory, implement every algorithm yourself without copying code. Writing the implementation from memory helps strengthen your understanding and improves coding speed.

Once implementation is complete, solve easy problems first before gradually moving to medium difficulty questions. Focus on understanding why a solution works instead of memorizing patterns. Whenever you solve a problem, analyze its time complexity and space complexity before looking at editorial solutions. If you struggle with a question, revisit the theory instead of immediately checking the answer.

Revision is equally important. Regularly revisit previously learned topics because DSA concepts build upon each other. Try explaining each algorithm in your own words as if teaching another student. This method quickly exposes gaps in understanding. Consistent daily practice, even for one or two hours, produces much better long-term improvement than irregular study sessions. Building strong fundamentals during this roadmap will significantly reduce the difficulty of advanced DSA topics later.`
  },

  {
    title: "What should you achieve before moving to the Intermediate Roadmap?",
    content: `Before starting the Intermediate Roadmap, you should feel comfortable implementing every algorithm in this roadmap without relying on reference material. You should understand how each data structure works internally, when it should be used, and what its time and space complexities are. Being able to explain these concepts clearly is just as important as writing correct code.

You should also be able to solve most beginner-level coding problems involving arrays, strings, stacks, queues, linked lists, searching, sorting, recursion, Prefix Sum, Sliding Window, and Two Pointers. During problem solving, your goal should be recognizing the appropriate technique rather than trying random approaches. This ability develops only through consistent practice and careful analysis.

Another important milestone is understanding complexity analysis. You should confidently explain why one algorithm is faster than another and identify situations where different approaches are more appropriate. Once you can independently solve beginner problems, understand algorithm trade-offs, and explain your solutions logically, you are fully prepared for the Intermediate Roadmap. At that stage, learning advanced data structures and algorithms becomes much easier because the strong foundation built here supports every future concept in Data Structures and Algorithms.`
  }
];
export default function BeginnerRoadmap() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Beginner DSA Roadmap - DSA Visualizer"
        description="Follow the beginner DSA roadmap with sorting, searching, linked list, stack, and queue."
        keywords="beginner DSA roadmap, DSA learning path, data structures beginner roadmap"
        url="https://dsasimulator.com/roadmap/beginner"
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
            <span className="text-teal-400">Beginner Roadmap</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4 mb-5">
                <Sprout className="w-11 h-11 text-teal-400" />
                <h1 className="text-4xl md:text-5xl font-extrabold text-white">
                  Beginner Roadmap
                </h1>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-md mb-8">
                Start your DSA journey with the basics. Learn fundamental concepts step by step and build a strong foundation.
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
  <defs>
    <filter id="glow">
      <feGaussianBlur stdDeviation="5" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <path
    d="
      M180 20
      C120 55 120 125 180 165
      C250 215 250 285 180 330
      C105 380 105 455 180 505
      C255 555 255 630 180 675
      C105 725 105 800 180 845
      C255 895 255 970 180 1015
      C125 1055 125 1120 180 1160
    "
    stroke="#2dd4bf"
    strokeWidth="82"
    strokeOpacity="0.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    
  />
  <path
  d="
      M180 20
      C120 55 120 125 180 165
      C250 215 250 285 180 330
      C105 380 105 455 180 505
      C255 555 255 630 180 675
      C105 725 105 800 180 845
      C255 895 255 970 180 1015
      C125 1055 125 1120 180 1160
    "
  stroke="#2dd4bf"
  strokeWidth="80"
  strokeOpacity="0.3"
  strokeLinecap="round"
  strokeLinejoin="round"
/>

<path
  d="
      M180 20
      C120 55 120 125 180 165
      C250 215 250 285 180 330
      C105 380 105 455 180 505
      C255 555 255 630 180 675
      C105 725 105 800 180 845
      C255 895 255 970 180 1015
      C125 1055 125 1120 180 1160
    "
  stroke="#101827"
  strokeWidth="76"
  strokeLinecap="round"
  strokeLinejoin="round"
/>

  
  <path
    d="
      M180 20
      C120 55 120 125 180 165
      C250 215 250 285 180 330
      C105 380 105 455 180 505
      C255 555 255 630 180 675
      C105 725 105 800 180 845
      C255 895 255 970 180 1015
      C125 1055 125 1120 180 1160
    "
    stroke="#101827"
    strokeWidth="52"
    strokeLinecap="round"
    strokeLinejoin="round"
  />

  <path
    d="
      M180 20
      C120 55 120 125 180 165
      C250 215 250 285 180 330
      C105 380 105 455 180 505
      C255 555 255 630 180 675
      C105 725 105 800 180 845
      C255 895 255 970 180 1015
      C125 1055 125 1120 180 1160
    "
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
  blocks={beginnerInfoBlocks}
  next={{ label: "Next: Intermediate Roadmap", path: "/roadmap/intermediate" }}
/>
          <div className="max-w-xl rounded-2xl border border-teal-500/30 bg-card/60 p-5 flex items-center gap-5 mt-6">
            <Sprout className="w-10 h-10 text-teal-400" />
            <div>
              <h3 className="text-teal-400 font-bold mb-1">Learning Tip</h3>
              <p className="text-muted-foreground">
                Follow the sequence and try solving problems after learning each topic.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}