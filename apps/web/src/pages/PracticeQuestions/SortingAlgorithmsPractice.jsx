import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Code2, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const problems = [
  {
    id: "1",
    title: "Sort Array by Parity",
    difficulty: "Easy",
    statement: "Given an integer array nums, move all the even integers at the beginning of the array followed by all the odd integers. Return any array that satisfies this condition.",
    inputFormat: "An array of integers `nums`.",
    outputFormat: "An array of integers.",
    constraints: "1 <= nums.length <= 5000\n0 <= nums[i] <= 5000",
    sampleInput: "nums = [3,1,2,4]",
    sampleOutput: "[2,4,3,1]",
    explanation: "The outputs [4,2,3,1], [2,4,1,3], and [4,2,1,3] would also be accepted.",
    hints: [
      "Think about using a two-pointer approach.",
      "Place one pointer at the start and one at the end of the array.",
      "Swap elements if the left pointer points to an odd number and the right pointer points to an even number."
    ]
  },
  {
    id: "2",
    title: "Merge Intervals",
    difficulty: "Medium",
    statement: "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
    inputFormat: "A 2D array of integers `intervals`.",
    outputFormat: "A 2D array of merged intervals.",
    constraints: "1 <= intervals.length <= 10^4\nintervals[i].length == 2\n0 <= starti <= endi <= 10^4",
    sampleInput: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
    sampleOutput: "[[1,6],[8,10],[15,18]]",
    explanation: "Since intervals [1,3] and [2,6] overlap, merge them into [1,6].",
    hints: [
      "How can sorting help identify overlapping intervals?",
      "Sort the intervals based on their start times.",
      "Iterate through the sorted intervals and compare the current interval's start time with the previous merged interval's end time."
    ]
  },
  {
    id: "3",
    title: "Maximum Gap",
    difficulty: "Hard",
    statement: "Given an integer array nums, return the maximum difference between two successive elements in its sorted form. If the array contains less than two elements, return 0. You must write an algorithm that runs in linear time and uses linear extra space.",
    inputFormat: "An array of integers `nums`.",
    outputFormat: "An integer representing the maximum gap.",
    constraints: "1 <= nums.length <= 10^5\n0 <= nums[i] <= 10^9",
    sampleInput: "nums = [3,6,9,1]",
    sampleOutput: "3",
    explanation: "The sorted form of the array is [1,3,6,9], either (3,6) or (6,9) has the maximum difference 3.",
    hints: [
      "Since we need O(n) time, comparison-based sorting (O(n log n)) is not allowed.",
      "Consider using Radix Sort or Bucket Sort principles.",
      "Calculate the minimum possible maximum gap, then create buckets of that size to distribute the numbers."
    ]
  }
];

const DifficultyBadge = ({ level }) => {
  const colors = {
    Easy: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800",
    Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
    Hard: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800"
  };
  
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colors[level]}`}>
      {level}
    </span>
  );
};

const SortingAlgorithmsPractice = () => {
  return (
    <>
      <Helmet>
        <meta name="google-site-verification" content="tSJu_5N8f-g4aVcW3-Ksx6R6vfuxK8td2u8-6dH4Qkg" />
        <title>Sorting Algorithms Practice Questions - DSA Visualizer</title>
        <meta name="description" content="Practice sorting algorithm problems. Test your skills with easy, medium, and hard coding interview questions." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <Link to="/blog/sorting-algorithms" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Article
            </Link>

            <header className="mb-12 pb-8 border-b flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                  Sorting Algorithms Practice
                </h1>
                <p className="text-lg text-muted-foreground">
                  Test your knowledge with these hand-picked interview questions.
                </p>
              </div>
              <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white shrink-0">
                <Link to="/sorting-algorithm-visualizer">
                  <Play className="w-4 h-4 mr-2" />
                  Open Visualizer
                </Link>
              </Button>
            </header>

            <div className="space-y-6">
              <Accordion type="single" collapsible className="w-full space-y-4">
                {problems.map((problem, index) => (
                  <AccordionItem key={problem.id} value={problem.id} className="bg-card border rounded-xl overflow-hidden shadow-sm px-2">
                    <AccordionTrigger className="hover:no-underline py-6 px-4">
                      <div className="flex items-center gap-4 text-left">
                        <span className="text-muted-foreground font-mono text-lg">{index + 1}.</span>
                        <span className="text-lg font-semibold">{problem.title}</span>
                        <DifficultyBadge level={problem.difficulty} />
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-6 pt-2">
                      <div className="space-y-6 text-base text-muted-foreground">
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Problem Statement</h4>
                          <p>{problem.statement}</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="bg-muted/50 p-4 rounded-lg border">
                            <h4 className="font-semibold text-foreground mb-2 text-sm">Input Format</h4>
                            <p className="text-sm font-mono">{problem.inputFormat}</p>
                          </div>
                          <div className="bg-muted/50 p-4 rounded-lg border">
                            <h4 className="font-semibold text-foreground mb-2 text-sm">Output Format</h4>
                            <p className="text-sm font-mono">{problem.outputFormat}</p>
                          </div>
                        </div>

                        <div className="bg-zinc-950 text-zinc-50 p-4 rounded-lg font-mono text-sm shadow-inner">
                          <div className="mb-2"><span className="text-zinc-400">Input:</span> {problem.sampleInput}</div>
                          <div className="mb-2"><span className="text-zinc-400">Output:</span> {problem.sampleOutput}</div>
                          <div><span className="text-zinc-400">Explanation:</span> {problem.explanation}</div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Constraints</h4>
                          <pre className="bg-muted/50 p-3 rounded-lg border text-sm font-mono whitespace-pre-wrap">
                            {problem.constraints}
                          </pre>
                        </div>

                        <div className="pt-6 border-t space-y-3">
                          <h4 className="font-semibold text-foreground mb-4">Need help?</h4>
                          <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="hint-1" className="border-b-0 mb-2">
                              <AccordionTrigger className="bg-muted/30 px-4 py-3 rounded-lg border hover:bg-muted/50 transition-colors text-sm">
                                Hint 1 (General Approach)
                              </AccordionTrigger>
                              <AccordionContent className="px-4 py-3 text-sm">
                                {problem.hints[0]}
                              </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="hint-2" className="border-b-0 mb-2">
                              <AccordionTrigger className="bg-muted/30 px-4 py-3 rounded-lg border hover:bg-muted/50 transition-colors text-sm">
                                Hint 2 (Specific Technique)
                              </AccordionTrigger>
                              <AccordionContent className="px-4 py-3 text-sm">
                                {problem.hints[1]}
                              </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="hint-3" className="border-b-0">
                              <AccordionTrigger className="bg-muted/30 px-4 py-3 rounded-lg border hover:bg-muted/50 transition-colors text-sm">
                                Hint 3 (Implementation Detail)
                              </AccordionTrigger>
                              <AccordionContent className="px-4 py-3 text-sm">
                                {problem.hints[2]}
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default SortingAlgorithmsPractice;