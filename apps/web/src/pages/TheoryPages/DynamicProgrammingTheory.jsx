import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';
import TopicNavigation from '@/components/TopicNavigation.jsx';

export default function DynamicProgrammingTheory() {
  return (
    <>
      <TheoryPageTemplate
      complexityExplanation={{
  time: {
    best: "The best-case time complexity of Dynamic Programming depends on the specific problem and the number of states that must be computed. In some problems, if the required answer is already known, cached, or can be derived from a small base case, only a few states may be processed. However, for most standard DP solutions, the algorithm must compute all required states at least once.",
    average: "The average-case time complexity of Dynamic Programming is usually based on the number of states multiplied by the work done per state. DP improves performance by avoiding repeated calculations. Instead of solving the same subproblem many times, each unique subproblem is solved once and stored for reuse.",
    worst: "The worst-case time complexity occurs when all DP states must be computed. If there are n states and each state takes O(1) work, the complexity is O(n). If there are n × m states, the complexity may be O(nm). If each state performs additional loops, that cost must also be multiplied with the number of states."
  },
  space: {
    best: "The best-case space complexity occurs when only a few variables are needed, such as in optimized Fibonacci or simple one-dimensional DP problems. If previous states can be compressed, the algorithm may use O(1) extra space instead of storing the entire DP table.",
    average: "The average-case space complexity depends on how many states are stored. Memoization stores computed subproblems in a map or array, while tabulation stores values in a table. For one-dimensional DP, this may be O(n). For two-dimensional DP, this may be O(nm).",
    worst: "The worst-case space complexity occurs when the algorithm stores all states and also uses recursion stack space. In top-down memoization, memory includes both the memo table and recursion stack. In bottom-up tabulation, memory mainly comes from the DP table. Some problems can be optimized, but not all states can always be removed safely."
  }
}}

complexitySummary={{
  performance: `Dynamic Programming is a powerful optimization technique used when a problem has overlapping subproblems and optimal substructure. Overlapping subproblems mean the same smaller problems are solved again and again in a naive recursive solution. Optimal substructure means the final answer can be built from the answers of smaller subproblems.

The main performance improvement of DP comes from storing answers to subproblems. Once a subproblem is solved, its result is reused instead of recomputed. This can reduce exponential recursive solutions to polynomial time. For example, a naive recursive Fibonacci solution has exponential time because it recalculates the same values many times, while a DP solution computes each value once.

The time complexity of a DP solution is usually calculated as number of states multiplied by transition cost. If there are n states and each state takes O(1) work, the complexity is O(n). If there are n × m states and each state takes O(1), the complexity is O(nm). If each state loops over k choices, the complexity becomes O(nmk) or similar depending on the problem.

DP is not a single algorithm but a problem-solving method. It appears in problems involving sequences, grids, subsets, choices, optimization, counting, and decision making. Correctly identifying the state, transition, base case, and final answer is the most important part of DP performance analysis.`,

  tradeoff: `The main trade-off in Dynamic Programming is using extra memory to save time. A naive recursive solution may use little memory but repeat the same computations many times. DP stores those computed results in a memo table or tabulation table, which avoids recomputation and greatly improves time complexity.

This extra memory can be significant. A one-dimensional DP array may use O(n) space, while a two-dimensional DP table may use O(nm) space. In some problems, this is acceptable because the time improvement is much more important. In memory-limited environments, however, storing a large DP table can become a problem.

Many DP problems allow space optimization. If the current state depends only on a few previous states, the full table is not needed. For example, Fibonacci can be optimized from O(n) space to O(1), and some grid DP problems can be optimized from O(nm) to O(m). But space optimization should be done carefully because removing states incorrectly can break the transition logic.

DP also has a trade-off between top-down and bottom-up approaches. Top-down memoization is often easier to write because it follows natural recursion. Bottom-up tabulation avoids recursion stack space and can be more efficient in practice. Choosing between them depends on the problem, constraints, and clarity of implementation.`,

  interview: `In interviews, Dynamic Programming questions test whether you can convert a recursive idea into an optimized solution. A strong DP explanation should include the state definition, base cases, transition formula, order of computation, and final answer. Without these parts, the solution may look memorized instead of understood.

When explaining complexity, do not simply say "DP is O(n)" or "DP is O(n²)." You should justify it by counting states and the work done per state. For example, if there are n × m states and each state is computed once with O(1) transition, the time is O(nm). If each state checks multiple choices, include that extra factor.

Common DP interview problems include Fibonacci, climbing stairs, house robber, coin change, longest common subsequence, longest increasing subsequence, knapsack, edit distance, matrix chain multiplication, grid paths, and partition problems. These problems may look different, but most follow the same pattern of state, transition, and reuse.

A good interview answer should also mention whether the solution uses memoization or tabulation, whether recursion stack space is included, and whether space optimization is possible. DP is one of the most important DSA topics because it teaches how to avoid repeated work and build efficient solutions from smaller answers.`
}}
        topicId="dp"
        title="Dynamic Programming"
        description="An optimization technique that caches previously computed results to dramatically speed up recursive algorithms."
        visualizerRoute="/dynamic-programming-visualizer"
        algorithm={[
          "Identify the problem and check for overlapping subproblems.",
          "Verify that the problem has optimal substructure.",
          "Define a state that uniquely represents a subproblem.",
          "Determine the base cases.",
          "Create a recurrence relation (state transition).",
          "Store already computed results to avoid recomputation.",
          "Solve subproblems using Memoization or Tabulation.",
          "Build solutions from smaller states to larger states.",
          "Reuse previously computed values whenever needed.",
          "Return the final answer from the DP table."
        ]}
        stepByStep={[
          {
            title: "Identify Repeated Work",
            description: "Observe that the same subproblems are being solved multiple times in a recursive solution.",
            visual: "Fib(5)\n├─ Fib(4)\n│  ├─ Fib(3)\n│  └─ Fib(2)\n└─ Fib(3)  ← Repeated"
          },
          {
            title: "Define the State",
            description: "Choose a state that uniquely represents each subproblem.",
            visual: "dp[i] = Fibonacci value of i"
          },
          {
            title: "Determine Base Cases",
            description: "Initialize the smallest known answers.",
            visual: "dp[0] = 0\ndp[1] = 1"
          },
          {
            title: "Create Recurrence Relation",
            description: "Express the current state using previously solved states.",
            visual: "dp[i] = dp[i-1] + dp[i-2]"
          },
          {
            title: "Initialize Storage",
            description: "Create an array, table, or map to store computed values.",
            visual: "dp = [0, 1, _, _, _, _]"
          },
          {
            title: "Compute Small Subproblems",
            description: "Solve the smallest unsolved states first.",
            visual: "dp[2] = dp[1] + dp[0] = 1"
          },
          {
            title: "Build Larger Solutions",
            description: "Continue filling the table using previously computed results.",
            visual: "dp[3] = dp[2] + dp[1] = 2"
          },
          {
            title: "Fill Entire DP Table",
            description: "Repeat until all required states are computed.",
            visual: "dp = [0, 1, 1, 2, 3, 5]"
          },
          {
            title: "Retrieve Final Answer",
            description: "The final state contains the answer for the original problem.",
            visual: "Fib(5) = dp[5] = 5"
          },
          {
            title: "Optimization",
            description: "Sometimes only a few previous states are needed, allowing space optimization.",
            visual: "Store only prev1 and prev2 instead of entire DP array"
          }
        ]}
        codeImplementations={{
          cpp: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint fib(int n) {\n    if(n <= 1)\n        return n;\n\n    vector<int> dp(n + 1);\n\n    dp[0] = 0;\n    dp[1] = 1;\n\n    for(int i = 2; i <= n; i++) {\n        dp[i] = dp[i - 1] + dp[i - 2];\n    }\n\n    return dp[n];\n}`,
          java: `class DynamicProgramming {\n\n    static int fib(int n) {\n\n        if(n <= 1)\n            return n;\n\n        int[] dp = new int[n + 1];\n\n        dp[0] = 0;\n        dp[1] = 1;\n\n        for(int i = 2; i <= n; i++) {\n            dp[i] = dp[i - 1] + dp[i - 2];\n        }\n\n        return dp[n];\n    }\n}`,
          python: `def fib(n):\n\n    if n <= 1:\n        return n\n\n    dp = [0] * (n + 1)\n\n    dp[0] = 0\n    dp[1] = 1\n\n    for i in range(2, n + 1):\n        dp[i] = dp[i - 1] + dp[i - 2]\n\n    return dp[n]`,
          c: `#include <stdio.h>\n\nint fib(int n) {\n\n    if(n <= 1)\n        return n;\n\n    int dp[n + 1];\n\n    dp[0] = 0;\n    dp[1] = 1;\n\n    for(int i = 2; i <= n; i++) {\n        dp[i] = dp[i - 1] + dp[i - 2];\n    }\n\n    return dp[n];\n}`
        }}
        realWorldApplications={[
  "Dynamic Programming is used in route optimization, resource allocation, scheduling, and financial planning systems.",
  "It is widely used in AI, machine learning, bioinformatics, and operations research.",
  "Many real-world optimization problems can be solved efficiently using Dynamic Programming.",
  "DP helps eliminate repeated calculations and significantly improves performance."
]}

whenToUse={[
  "Use Dynamic Programming when a problem contains overlapping subproblems.",
  "Use it when the problem has optimal substructure.",
  "Use DP when recursion leads to repeated calculations.",
  "Use it for optimization, counting, and minimum/maximum value problems."
]}

whenNotToUse={[
  "Do not use Dynamic Programming if subproblems do not overlap.",
  "Avoid DP when a greedy solution is simpler and proven correct.",
  "Do not force DP into problems that can be solved directly.",
  "Avoid excessive DP states that consume too much memory."
]}

commonMistakes={[
  "Failing to identify the DP state correctly.",
  "Using recursion without memoization.",
  "Incorrect transition equations.",
  "Wrong base cases.",
  "Using excessive memory when optimization is possible."
]}

interviewTips={[
  "Start with recursion before converting to DP.",
  "Clearly define the state and transition.",
  "Explain memoization and tabulation approaches.",
  "Discuss time and space optimization.",
  "Practice classic DP patterns such as Knapsack, LCS, and LIS."
]}

relatedTopics={[
  { title: "Memoization", path: "/memoization-theory" },
  { title: "Recursion Trees", path: "/theory/recursion-trees" },
  { title: "Backtracking", path: "/theory/backtracking" },
  { title: "Kadane's Algorithm", path: "/kadane-algorithm-theory" },
  { title: "Prefix Sum", path: "/prefix-sum-theory" }
]}
        interviewQuestions={interviewQuestions["Dynamic Programming"] || []}
        timeComplexityData={[{ operation: 'Computation', best: 'O(N)', average: 'O(N^2)', worst: 'O(N^3)' }]}
        spaceComplexityData={{ best: 'O(N)', average: 'O(N^2)', worst: 'O(N^2)' }}
        complexityGraphData={{ labels: [10, 50, 100], datasets: [{ label: 'O(N)', data: [10, 50, 100], borderColor: '#22c55e', backgroundColor: '#22c55e' }] }}
        topicIntroduction="Dynamic Programming (DP) is an algorithmic paradigm that solves complex problems by breaking them down into simpler, overlapping subproblems. It computes the solution to each subproblem exactly once and stores the results—either using a top-down approach with memoization or a bottom-up approach with a table. By eliminating redundant calculations, DP transforms exponentially slow recursive algorithms into highly efficient polynomial-time solutions."

advantages={[
  "It dramatically reduces time complexity by ensuring overlapping subproblems are never solved more than once.",
  "It is highly effective for solving complex optimization problems, such as finding the maximum profit or minimum cost.",
  "The bottom-up approach completely eliminates recursive call overhead, saving system stack memory.",
  "It provides a structured, mathematical framework for breaking down complex decision-making processes.",
  "It optimizes problems that exhibit both optimal substructure and overlapping subproblems perfectly."
]}

disadvantages={[
  "It can consume significant memory space to maintain the storage tables or memoization maps.",
  "Identifying the recurrence relation and defining the state transitions can be highly difficult and unintuitive.",
  "If subproblems do not overlap or repeat, DP provides no advantage over standard recursion or brute force.",
  "Debugging complex multi-dimensional DP tables can be incredibly difficult when tracking down logic errors.",
  "It often requires an extra optimization pass (like space optimization) to reduce memory usage from O(n) to O(1)."
]}

faqs={[
  {
    question: "Why is Dynamic Programming important in DSA?",
    answer: "DP shifts the focus from brute-force exploration to smart caching. Mastering it is essential for passing top-tier technical interviews, where optimization problems are heavily emphasized."
  },
  {
    question: "What is the difference between Memoization and Tabulation?",
    answer: "Memoization is a top-down approach that caches recursive function results as they are encountered. Tabulation is a bottom-up approach that systematically fills a table iteratively from the smallest base cases up to the target solution."
  },
  {
    question: "What are the two core requirements for a problem to be solved using DP?",
    answer: "The problem must exhibit overlapping subproblems (the same smaller calculations are needed repeatedly) and optimal substructure (the global optimal solution can be constructed from optimal subproblem solutions)."
  },
  {
    question: "How can you optimize the space complexity of a DP solution?",
    answer: "If the current state only depends on a few previous states (e.g., the last two rows or columns), you can replace a full array or matrix with just a few variables, reducing space from O(n) down to O(1)."
  }
]}
      />
      <div className="container mx-auto px-4 pb-8">
        <TopicNavigation currentTopicId="dp" isTheory={true} />
      </div>
    </>
  );
}