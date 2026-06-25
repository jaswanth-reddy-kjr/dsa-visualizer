import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';
import TopicNavigation from '@/components/TopicNavigation.jsx';

export default function MemoizationTheory() {
  return (
    <>
      <TheoryPageTemplate
      complexityExplanation={{
  time: {
    best: "The best-case time complexity of Memoization depends on how many subproblems are actually needed to reach the answer. If the required result is already stored in the memo table or the input quickly reaches a base case, the answer can be returned in O(1) time. However, during the first complete computation, the algorithm usually needs to solve each unique subproblem at least once.",
    average: "The average-case time complexity of Memoization is usually based on the number of unique states multiplied by the work done per state. Memoization avoids solving the same subproblem repeatedly by storing previously computed results. When the same state appears again, the stored answer is reused immediately instead of recalculating it.",
    worst: "The worst-case time complexity occurs when all possible states must be computed at least once. If there are n unique states and each state takes O(1) work, the complexity is O(n). If there are n × m states, the complexity becomes O(nm). If each state checks multiple choices, that transition cost must also be included."
  },
  space: {
    best: "The best-case space complexity can be O(1) when only a few states are computed or when the answer reaches a base case immediately. However, in most memoized solutions, some storage is needed to save computed results.",
    average: "The average-case space complexity depends on the number of states stored in the memo table. Memoization usually uses an array, map, object, or dictionary to remember subproblem answers. If there are n states, the memo table uses O(n) space. If there are n × m states, it uses O(nm) space.",
    worst: "The worst-case space complexity includes both the memo table and the recursion stack. If all states are computed, the memo table stores all of them. In recursive memoization, stack space also depends on recursion depth. Therefore, worst-case memory can be large for deep recursion or multi-dimensional DP states."
  }
}}

complexitySummary={{
  performance: `Memoization is a top-down optimization technique used to improve recursive solutions by storing the results of subproblems. In a normal recursive solution, the same subproblem may be solved again and again. Memoization avoids this repeated work by saving the result the first time a subproblem is solved and reusing that result whenever the same subproblem appears again.

The performance improvement can be very large. For example, naive recursive Fibonacci has exponential time complexity because it recalculates the same Fibonacci values many times. With memoization, each Fibonacci value is computed only once, reducing the time complexity to O(n). This same idea applies to many dynamic programming problems where repeated states occur.

The time complexity of memoization is usually calculated by counting the number of unique states and multiplying it by the work required for each state. If there are n unique states and each state takes constant time after recursive calls, the time complexity is O(n). If the state has two variables, such as index and capacity in knapsack, the number of states may become O(n × capacity).

Memoization performs best when the recursive solution has overlapping subproblems. If every recursive call produces completely new states that are never repeated, memoization will not provide much benefit and may only add storage overhead. Therefore, before applying memoization, it is important to identify whether repeated subproblems actually exist.`,

  tradeoff: `The main trade-off in memoization is using extra memory to reduce time. A plain recursive solution may use less storage but can be extremely slow because it repeats the same calculations. Memoization stores results in a table or map, which increases memory usage but prevents recomputation and greatly improves running time.

Memoization is usually easier to write than bottom-up tabulation because it follows the natural recursive structure of the problem. You can start with a brute-force recursive solution and then add a memo table to store answers. This makes memoization beginner-friendly and very useful during interviews.

However, memoization also has limitations. Since it uses recursion, it may consume recursion stack space. If recursion depth becomes very large, stack overflow can occur in some programming languages. In such cases, bottom-up dynamic programming may be safer because it avoids deep recursive calls.

Another trade-off is that memoization computes only the states that are actually needed, while tabulation often computes all states in a fixed order. This can make memoization more efficient when only a small part of the state space is required. But tabulation may be better when the state order is simple and recursion overhead should be avoided.`,

  interview: `In interviews, memoization is often the first major optimization step after writing a brute-force recursive solution. A strong explanation should start by identifying repeated subproblems. Then explain that each unique state will be stored after it is computed so that future calls can return the cached value immediately.

When discussing complexity, do not simply say that memoization makes the solution faster. You should explain exactly how many unique states exist. For example, if the recursive function depends only on index, there may be O(n) states. If it depends on index and target, there may be O(n × target) states. This state-counting method is essential for correct complexity analysis.

A good memoization answer should include the recursive function definition, base cases, memo table initialization, cache lookup, recursive transition, and storing the result before returning. These steps show that you understand both recursion and optimization.

Memoization appears in many common problems such as Fibonacci, climbing stairs, coin change, house robber, longest common subsequence, edit distance, knapsack, matrix paths, and partition problems. Interviewers often expect candidates to explain how memoization reduces exponential recursion into polynomial time by ensuring that each state is solved only once.`
}}
        topicId="memoization"
        title="Memoization (Top-Down Dynamic Programming)"
        description="Memoization is an optimization technique where we store results of expensive recursive function calls to avoid recomputation."
        visualizerRoute="/memoization"
        algorithm={[
          "Define the recursive function for the problem.",
          "Create a cache (array or hashmap) to store computed results.",
          "Before computing a state, check if it already exists in cache.",
          "If found, return cached result immediately (avoids recomputation).",
          "If not found, compute result using recursion.",
          "Store computed result in cache before returning it.",
          "Repeat until base cases are reached and recursion unwinds."
        ]}
        stepByStep={[
          {
            title: "Step 1 - First Call",
            description: "We call fib(4). It is not in cache, so computation begins.",
            visual: "fib(4) → needs fib(3) + fib(2)"
          },
          {
            title: "Step 2 - Recursive Expansion",
            description: "Function breaks into smaller subproblems.",
            visual: "fib(3) → fib(2) + fib(1)"
          },
          {
            title: "Step 3 - Base Case",
            description: "fib(1) and fib(0) return directly.",
            visual: "fib(1)=1, fib(0)=0"
          },
          {
            title: "Step 4 - Store Results",
            description: "Store computed values in cache.",
            visual: "cache: {0:0, 1:1, 2:1}"
          },
          {
            title: "Step 5 - Cache Hit",
            description: "When fib(2) is needed again, it is directly fetched.",
            visual: "fib(2) fetched from cache in O(1)"
          },
          {
            title: "Step 6 - Final Answer",
            description: "Combine stored results to compute final answer.",
            visual: "fib(4) = 3"
          }
        ]}
        codeImplementations={{
          cpp: `#include <bits/stdc++.h>\nusing namespace std;\n\nint fib(int n, unordered_map<int,int>& memo) {\n    if(n <= 1) return n;\n\n    if(memo.find(n) != memo.end())\n        return memo[n];\n\n    return memo[n] = fib(n-1, memo) + fib(n-2, memo);\n}`,
          java: `import java.util.*;\n\npublic class Memoization {\n    public int fib(int n, HashMap<Integer,Integer> memo) {\n        if(n <= 1) return n;\n\n        if(memo.containsKey(n))\n            return memo.get(n);\n\n        int res = fib(n-1, memo) + fib(n-2, memo);\n        memo.put(n, res);\n\n        return res;\n    }\n}`,
          python: `def fib(n, memo=None):\n    if memo is None:\n        memo = {}\n\n    if n <= 1:\n        return n\n\n    if n in memo:\n        return memo[n]\n\n    memo[n] = fib(n-1, memo) + fib(n-2, memo)\n    return memo[n]`,
          c: `#include <stdio.h>\n#define MAX 100\nint memo[MAX];\n\nint fib(int n) {\n    if(n <= 1) return n;\n\n    if(memo[n] != -1)\n        return memo[n];\n\n    return memo[n] = fib(n-1) + fib(n-2);\n}`
        }}
        timeComplexityData={[
          {
            operation: "Memoized Fibonacci",
            best: "O(N)",
            average: "O(N)",
            worst: "O(N)"
          }
        ]}
        spaceComplexityData={{
          best: "O(N)",
          average: "O(N)",
          worst: "O(N)"
        }}
        realWorldApplications={[
  "Memoization is widely used in dynamic programming problems to avoid repeated calculations.",
  "It is used in route optimization, game theory, and AI algorithms.",
  "Compilers use memoization-like techniques to optimize repeated computations.",
  "Many recursive mathematical computations become practical through memoization."
]}

whenToUse={[
  "Use Memoization when recursive calls solve the same subproblem repeatedly.",
  "Use it to optimize exponential recursive solutions.",
  "Use it in Dynamic Programming problems with overlapping subproblems.",
  "Use it when caching previous results can save computation time."
]}

whenNotToUse={[
  "Do not use Memoization when subproblems are unique.",
  "Avoid it when memory usage is highly restricted.",
  "Do not use it when iterative DP provides a cleaner solution.",
  "Avoid unnecessary caching for very small inputs."
]}

commonMistakes={[
  "Forgetting to store computed results.",
  "Using incorrect cache keys.",
  "Not checking the cache before recursion.",
  "Consuming excessive memory with large state spaces.",
  "Confusing Memoization with Tabulation."
]}

interviewTips={[
  "Identify overlapping subproblems first.",
  "Explain brute force before introducing Memoization.",
  "Discuss time complexity improvement clearly.",
  "Know the difference between Memoization and Tabulation.",
  "Practice classic DP problems using Memoization."
]}

relatedTopics={[
  { title: "Dynamic Programming", path: "/theory/dynamic-programming" },
  { title: "Recursion", path: "/theory/recursion-trees" },
  { title: "Backtracking", path: "/theory/backtracking" },
  { title: "Binary Search", path: "/theory/binary-search" },
  { title: "Prefix Sum", path: "/prefix-sum-theory" }
]}
        interviewQuestions={
          interviewQuestions["Memoization"] || [
            "What is memoization?",
            "Difference between memoization and tabulation?",
            "Why does memoization improve recursion?",
            "What data structure is best for memoization?"
          ]
        }
        topicIntroduction="Memoization is an optimization technique used primarily in dynamic programming to speed up recursive algorithms. It works by capturing and caching the results of expensive function calls inside a lookup table (such as a hash map or an array) using the function's input arguments as keys. When the function is invoked with the same parameters again, the algorithm completely bypasses the execution logic and instantly returns the pre-calculated value from the cache."

advantages={[
  "It effortlessly converts slow, exponential time recursive functions into highly efficient linear or polynomial solutions.",
  "It allows developers to preserve an intuitive, top-down recursive mindset while eliminating its structural performance penalties.",
  "It eliminates repetitive evaluations of identical sub-branches within massive execution decision trees.",
  "It allocates cache memory dynamically on demand, storing data only for the specific subproblems that are actually encountered.",
  "It is remarkably easy to implement on top of an existing recursive function by adding a simple cache checking block."
]}

disadvantages={[
  "It requires extra memory space to house the cache lookup array or hash map, adding to the total space complexity.",
  "It still relies heavily on the system call stack, which can risk a stack overflow error if the recursion depth gets too large.",
  "If the underlying function is pure but rarely encounters matching repeating arguments, memoization adds unnecessary lookup overhead.",
  "Debugging complex memoized code can be highly abstract since certain recursive calls are skipped during execution tracking.",
  "It is strictly ineffective for impure functions whose return values depend on shifting global states or external variables."
]}

faqs={[
  {
    question: "Why is Memoization important in DSA?",
    answer: "It serves as the definitive gateway to Top-Down Dynamic Programming. It bridges the conceptual gap between raw recursive search paradigms and highly structured state-caching optimizations."
  },
  {
    question: "How does Memoization differ from Tabulation?",
    answer: "Memoization is a top-down approach that starts at the main target and computes subproblems on-demand using recursion and caching. Tabulation is a bottom-up approach that systematically resolves all base cases first and builds up to the target iteratively using loops."
  },
  {
    question: "What type of lookup tables are commonly used for a memoization cache?",
    answer: "For functions with simple, contiguous integer inputs, a 1D or 2D array is preferred due to its extreme lookup speed. For complex parameters, non-contiguous ranges, or string inputs, a Hash Map is generally chosen."
  },
  {
    question: "What happens to the time complexity of the Fibonacci calculation when memoization is added?",
    answer: "It completely alters the landscape, crushing a highly inefficient exponential time complexity of O(2^n) down to an incredibly fast linear time complexity of O(n)."
  }
]}
      />
      <div className="container mx-auto px-4 pb-8">
        <TopicNavigation currentTopicId="memoization" isTheory={true} />
      </div>
    </>
  );
}