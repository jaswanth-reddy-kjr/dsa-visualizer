import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home, Target, CalendarDays, Binary, SplitSquareHorizontal,
  ArrowRight, Grid, Share2, Type, Database, Flag
} from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SEO from '@/components/SEO.jsx';
import RoadmapInfoBlocks from '@/components/RoadmapInfoBlocks.jsx';

const topics = [
  { n: 1, title: 'Binary Search', icon: Binary, visualizer: '/binary-search-visualizer', theory: '/theory/binary-search', side: 'right', top: 20 },
  { n: 2, title: 'Two Pointers', icon: ArrowRight, visualizer: '/two-pointer-visualizer', theory: '/theory/two-pointers', side: 'left', top: 130 },
  { n: 3, title: 'Sliding Window', icon: SplitSquareHorizontal, visualizer: '/sliding-window-visualizer', theory: '/theory/sliding-window', side: 'right', top: 240 },
  { n: 4, title: 'Prefix Sum', icon: Binary, visualizer: '/prefix-sum', theory: '/prefix-sum-theory', side: 'left', top: 355 },
  { n: 5, title: "Kadane's Algorithm", icon: ArrowRight, visualizer: '/kadane', theory: '/kadane-theory', side: 'right', top: 470 },
  { n: 6, title: 'Hash Map', icon: Database, visualizer: '/hash-map', theory: '/hash-map-theory', side: 'left', top: 585 },
  { n: 7, title: 'Dynamic Programming', icon: Grid, visualizer: '/dynamic-programming-visualizer', theory: '/theory/dynamic-programming', side: 'right', top: 700 },
  { n: 8, title: 'Graph Theory', icon: Share2, visualizer: '/graph-visualizer', theory: '/theory/graph', side: 'left', top: 815 },
  { n: 9, title: 'Trie', icon: Type, visualizer: '/trie-visualizer', theory: '/theory/trie', side: 'right', top: 930 },
  { n: 10, title: 'Heap', icon: Database, visualizer: '/heap-visualizer', theory: '/theory/heap', side: 'left', top: 1045 }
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
const interviewInfoBlocks = [
  {
    title: "What should you focus on during the Interview Preparation Roadmap?",
    content: `The Interview Preparation Roadmap is the final stage of your DSA journey. At this point, the objective is no longer learning new algorithms but mastering everything you have already studied. Most candidates lose interviews not because they lack knowledge, but because they cannot recognize patterns quickly, explain their reasoning clearly, or solve problems efficiently under time pressure.

The first priority is systematic revision. Revisit every important data structure and algorithm including Arrays, Strings, Linked Lists, Trees, Graphs, Dynamic Programming, Backtracking, Greedy Algorithms, Sliding Window, Two Pointers, Prefix Sum, Segment Trees, and Hashing. Focus on understanding why each technique works, when it should be applied, and what its limitations are.

After revision, begin solving interview-style problems rather than topic-specific questions. Most interview problems combine multiple concepts together, requiring careful algorithm selection instead of straightforward implementation. You should also review complexity analysis, edge cases, and common implementation mistakes because interviewers often evaluate these areas.

Finally, practice writing clean, readable code while explaining every decision aloud. Strong communication skills, structured thinking, and confident explanations are just as important as finding the correct solution. The Interview Roadmap transforms technical knowledge into interview-ready problem-solving ability.`

  },

  {
    title: "Why is revision more important than learning new topics before interviews?",
    content: `Many students believe that continuously learning new algorithms improves interview performance. In reality, interview success depends much more on how well you understand existing concepts than on how many topics you have studied. A deep understanding of twenty algorithms is usually far more valuable than superficial knowledge of fifty algorithms.

During interviews, companies rarely expect candidates to know every advanced algorithm. Instead, they evaluate whether the candidate can analyze a problem, identify patterns, explain trade-offs, and build an optimized solution step by step. These abilities come from repeated revision and problem-solving practice rather than constantly learning new material.

Revision also strengthens long-term memory. Concepts that are not revisited gradually become difficult to recall under interview pressure. Reviewing algorithms regularly helps you remember implementation details, recognize patterns quickly, and avoid common mistakes such as incorrect pointer movement, missing edge cases, or inefficient complexity.

Another major benefit of revision is confidence. Candidates who have repeatedly practiced the same concepts feel more comfortable discussing their reasoning and adapting to follow-up questions. Rather than worrying about forgotten syntax or algorithms, they can focus entirely on solving the interviewer's problem. This confidence often has a significant impact on overall interview performance.`

  },

  {
    title: "How should you practice coding interviews effectively?",
    content: `Interview preparation should closely resemble the actual interview environment. Instead of solving problems casually without time limits, schedule dedicated practice sessions where you attempt one or two questions within a fixed duration. This develops time management, decision-making speed, and the ability to remain calm under pressure.

Before writing code, spend several minutes understanding the problem and discussing possible approaches. Start with the brute-force solution, explain its complexity, identify its weaknesses, and then gradually optimize it. This structured approach closely matches what interviewers expect during technical interviews.

After solving a problem, carefully review your solution. Analyze its time complexity, space complexity, readability, and possible optimizations. Compare your implementation with high-quality editorial solutions to identify alternative approaches and better coding practices. Learning from multiple solutions broadens your problem-solving ability.

Mock interviews are also extremely valuable. Practice explaining algorithms aloud, defending your complexity analysis, and answering follow-up questions. Many technically strong candidates struggle because they cannot communicate their thinking clearly. Regular mock interviews improve both technical accuracy and communication skills, making you much more comfortable during actual interviews.`

  },

  {
    title: "What additional skills do interviewers evaluate besides coding?",
    content: `Technical interviews evaluate much more than programming ability. Interviewers carefully observe how candidates think, communicate, and respond to unfamiliar situations. Even if a candidate cannot completely solve a problem, demonstrating logical reasoning and systematic problem-solving often leaves a positive impression.

Communication is one of the most important skills. Candidates should clearly explain their approach before writing code, discuss alternative solutions, justify algorithm selection, and analyze complexity after implementation. Interviewers prefer candidates who think aloud because it allows them to understand the reasoning process behind every decision.

Problem decomposition is another essential skill. Difficult problems should be divided into smaller, manageable parts before attempting implementation. Candidates who organize their thoughts logically usually make fewer mistakes and produce cleaner code. Attention to edge cases, input validation, and testing also demonstrates maturity as a software engineer.

Interviewers additionally evaluate code quality. Variable names should be meaningful, functions should remain organized, unnecessary repetition should be avoided, and formatting should be clean. Writing maintainable code while simultaneously explaining your reasoning demonstrates professional software engineering skills beyond simply producing the correct output.`

  },

  {
    title: "What should you achieve before attending your first technical interview?",
    content: `Before attending your first coding interview, you should be comfortable solving most easy problems and a large number of medium-level problems independently. Hard problems should not be your primary focus unless you are specifically targeting highly competitive companies. Strong fundamentals consistently outperform memorizing rare algorithms.

You should confidently explain the working principle, time complexity, space complexity, advantages, disadvantages, and practical applications of every major data structure and algorithm. Interviewers frequently ask follow-up questions after the coding portion, so conceptual understanding is just as important as implementation ability.

Another important milestone is recognizing algorithmic patterns quickly. Within a few minutes of reading a problem, you should be able to identify whether it requires Binary Search, Sliding Window, Two Pointers, Hashing, Trees, Graph Traversal, Dynamic Programming, Greedy Algorithms, or Backtracking. This pattern recognition significantly reduces solution time during interviews.

Finally, you should enter the interview with confidence rather than fear. Mistakes are completely normal, and interviewers usually value structured thinking over immediate correctness. If you can analyze problems logically, communicate clearly, write clean code, and optimize your solutions systematically, you will be well prepared for technical interviews at product-based companies and software engineering roles.`
  }
];
export default function InterviewRoadmap() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="DSA Interview Preparation Roadmap - DSA Visualizer"
        description="Prepare for coding interviews with important DSA patterns including binary search, two pointers, sliding window, prefix sum, DP, graphs, trie, and heap."
        keywords="DSA interview roadmap, coding interview preparation, DSA patterns, interview DSA topics"
        url="https://dsasimulator.com/roadmap/interview"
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
            <span className="text-teal-400">Interview Preparation Roadmap</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4 mb-5">
                <Target className="w-11 h-11 text-teal-400" />
                <h1 className="text-4xl md:text-5xl font-extrabold text-white">
                  Interview Preparation Roadmap
                </h1>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-md mb-8">
                Focus on the highest-value DSA patterns commonly asked in coding interviews and placement tests.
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
  blocks={interviewInfoBlocks}
  prev={{ label: "Previous: Advanced Roadmap", path: "/roadmap/advanced" }}
/>
          <div className="max-w-xl rounded-2xl border border-teal-500/30 bg-card/60 p-5 flex items-center gap-5 mt-6">
            <Target className="w-10 h-10 text-teal-400" />
            <div>
              <h3 className="text-teal-400 font-bold mb-1">Learning Tip</h3>
              <p className="text-muted-foreground">
                Revise these patterns repeatedly and solve at least 5–10 problems from each topic.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}