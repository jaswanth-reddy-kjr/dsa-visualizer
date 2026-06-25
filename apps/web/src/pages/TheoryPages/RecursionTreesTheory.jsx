import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';
import TopicNavigation from '@/components/TopicNavigation.jsx';

export default function RecursionTreesTheory() {
  return (
    <>
      <TheoryPageTemplate
      complexityExplanation={{
  time: {
    best: "The best-case time complexity of Recursion Trees depends on how quickly the recursion reaches its base case. If the input size is already very small or the base condition is satisfied immediately, only one or a few recursive calls are made. In such cases, the recursion tree has very few nodes, so the total amount of work is small.",
    
    average: "The average-case time complexity depends on the branching factor, recursion depth, and amount of work done at each level. A recursion tree visualizes recursive calls as nodes, where each level represents one stage of recursion. To calculate average complexity, we usually add the work done across all levels of the tree.",
    
    worst: "The worst-case time complexity occurs when recursion expands fully until the deepest possible level. If each call creates multiple recursive calls, the recursion tree can grow very quickly. For example, two recursive calls at each level may produce exponential growth, while divide-and-conquer recursion may produce logarithmic depth with linear work per level."
  },
  space: {
    best: "The best-case space complexity occurs when recursion stops quickly and only a few function calls are stored on the call stack. If the base case is reached immediately, the recursion depth remains very small, so stack usage is minimal.",
    
    average: "The average-case space complexity is usually determined by recursion depth. Even if the recursion tree contains many total calls, not all calls are stored in memory at the same time. The call stack stores only the active path from the current function call back to the original call.",
    
    worst: "The worst-case space complexity occurs when recursion reaches maximum depth. If recursion is linear, the stack can grow to O(n). If recursion divides input in half each time, stack depth may be O(log n). If recursion creates many branches, the total calls may be large, but stack space still depends mainly on the deepest active path unless results are stored."
  }
}}

complexitySummary={{
  performance: `Recursion Trees are a visual and analytical method used to understand the time complexity of recursive algorithms. Instead of only looking at the recurrence relation, a recursion tree expands every recursive call into a tree structure. Each node represents one function call, each branch represents a recursive call made by that function, and each level represents one stage of the recursive process.

The main purpose of a recursion tree is to calculate the total work done by a recursive algorithm. To do this, we analyze how much work is done at each level and then add the work across all levels. For example, in Merge Sort, each level performs O(n) total work, and there are O(log n) levels, so the total time complexity becomes O(n log n). In Fibonacci recursion, each call creates two more calls, causing the recursion tree to grow exponentially.

The best-case performance occurs when the base case is reached quickly or when only a small number of recursive calls are made. The average and worst cases depend on how many calls each function creates and how deep the recursion goes. If every call creates multiple new calls without memoization, the number of nodes in the recursion tree can grow very fast.

Recursion Trees are especially useful for understanding divide-and-conquer algorithms, exponential recursion, branching recursion, and recurrence relations. They help students see why some recursive algorithms are efficient while others become slow due to repeated subproblems or excessive branching.`,

  tradeoff: `The main advantage of using Recursion Trees is clarity. They make recursive complexity easier to understand by showing how work expands across levels. Instead of memorizing formulas, students can visually count the number of calls, the work per call, and the number of levels. This is especially helpful for algorithms like Merge Sort, Binary Search, Fibonacci recursion, and Backtracking.

However, recursion trees can become large and difficult to draw for complex algorithms. If a recurrence has many branches or uneven subproblem sizes, manually expanding the tree may be confusing. In such cases, other methods like the Master Theorem, substitution method, or mathematical recurrence solving may be more efficient.

From a memory point of view, recursion trees show total calls, but space complexity is usually based on recursion depth, not total number of nodes. This is an important distinction. An algorithm may make many total recursive calls, but the call stack stores only the current active path. Therefore, time complexity may be exponential while space complexity may be linear or logarithmic.

Recursion Trees are best used as a learning and analysis tool. They help build intuition about recursive algorithms, but for large or complex recurrences, they should be combined with formal recurrence-solving methods.`,

  interview: `In interviews, Recursion Trees are useful when explaining the time complexity of recursive algorithms. Interviewers may ask why a recursive solution is O(log n), O(n log n), O(2^n), or O(n!). A recursion tree helps justify the answer by showing the number of recursive calls and the work done at each level.

A strong explanation should identify three things: the number of branches from each recursive call, the depth of recursion, and the work done inside each call. For example, Binary Search has one recursive call and the input size is halved each time, so the depth is O(log n). Merge Sort has two recursive calls at each level, but the total work per level is O(n), giving O(n log n). Naive Fibonacci creates two calls repeatedly and recomputes many values, causing exponential time.

Candidates should also explain that recursion stack space depends on the maximum depth, not the total number of calls. This is a common interview confusion. For example, Fibonacci recursion has exponential time because it creates many calls, but its recursion stack depth is O(n).

A good interview answer should use recursion trees to explain complexity clearly instead of simply stating Big O notation. This shows that you understand how recursive calls expand, why repeated work happens, and how optimizations such as memoization reduce the number of computed states.`
}}
        topicId="recursion"
        title="Recursion & Call Stack"
        description="A programming technique where a function calls itself repeatedly until a base condition is reached, using the system call stack."
        visualizerRoute="/recursion-visualizer"
        keyPoints={[
          "Every recursion must have a base case",
          "Uses system call stack for function calls",
          "Each call stores state in stack memory",
          "Useful for tree, graph, and divide & conquer problems",
          "Can cause stack overflow if depth is too large"
        ]}
        algorithm={[
          "Define a base case to stop recursion.",
          "Check if current input matches base case.",
          "If yes, return result immediately.",
          "If no, make recursive call with smaller input.",
          "Push current function state to call stack.",
          "Wait for recursive call to return result.",
          "Combine result while unwinding stack.",
          "Pop stack frame after execution completes.",
          "Repeat until base case is reached.",
          "Return final computed result."
        ]}
        stepByStep={[
          {
            title: "Initial Call",
            description: "Function is called with initial input.",
            visual: "factorial(4)"
          },
          {
            title: "Check Base Case",
            description: "Verify if input meets stopping condition.",
            visual: "4 > 1 → continue"
          },
          {
            title: "Recursive Call",
            description: "Call function with smaller input.",
            visual: "4 * factorial(3)"
          },
          {
            title: "Next Call",
            description: "Function calls itself again.",
            visual: "3 * factorial(2)"
          },
          {
            title: "Stack Growth",
            description: "Each call is pushed onto stack.",
            visual: "factorial(4) → factorial(3) → factorial(2)"
          },
          {
            title: "Base Case Reached",
            description: "Stop recursion when condition is met.",
            visual: "factorial(1) = 1"
          },
          {
            title: "Stack Unwinding",
            description: "Return values start propagating back.",
            visual: "2 → 3 → 4"
          },
          {
            title: "Combine Results",
            description: "Multiply results while returning.",
            visual: "2 * 3 * 4"
          },
          {
            title: "Final Result",
            description: "Final computed value returned.",
            visual: "24"
          },
          {
            title: "Execution Complete",
            description: "All stack frames are cleared.",
            visual: "Call Stack Empty"
          }
        ]}
        codeImplementations={{
          cpp: `int factorial(int n) {\n    if (n <= 1)\n        return 1;\n\n    return n * factorial(n - 1);\n}`,
          java: `int factorial(int n) {\n    if (n <= 1)\n        return 1;\n\n    return n * factorial(n - 1);\n}`,
          python: `def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)`,
          c: `int factorial(int n) {\n    if (n <= 1)\n        return 1;\n\n    return n * factorial(n - 1);\n}`
        }}
        realWorldApplications={[
  "Recursion is used in tree traversal, graph traversal, backtracking, and divide-and-conquer algorithms.",
  "Compilers use recursion while parsing nested expressions and syntax trees.",
  "File system traversal often uses recursion to explore folders and subfolders.",
  "Recursive thinking is essential for solving problems involving repeated smaller subproblems."
]}

whenToUse={[
  "Use Recursion when a problem can be divided into smaller versions of itself.",
  "Use it for tree, graph, backtracking, and divide-and-conquer problems.",
  "Use recursion when it makes the logic clearer than iteration.",
  "Use it when base cases and recursive cases are easy to define."
]}

whenNotToUse={[
  "Avoid recursion when it causes excessive stack depth.",
  "Do not use recursion when a simple loop is clearer and safer.",
  "Avoid it when repeated subproblems exist without memoization.",
  "Do not use recursion if base cases are difficult to define correctly."
]}

commonMistakes={[
  "Missing or incorrect base case.",
  "Not reducing the problem size.",
  "Creating infinite recursion.",
  "Ignoring stack overflow risks.",
  "Confusing recursion with iteration."
]}

interviewTips={[
  "Always explain the base case first.",
  "Clearly define what each recursive call represents.",
  "Use recursion trees to visualize the process.",
  "Discuss stack space complexity.",
  "Practice converting recursive solutions to iterative ones."
]}

relatedTopics={[
  { title: "Backtracking", path: "/theory/backtracking" },
  { title: "Dynamic Programming", path: "/theory/dynamic-programming" },
  { title: "Memoization", path: "/memoization-theory" },
  { title: "DFS", path: "/dfs-theory" },
  { title: "Binary Tree", path: "/theory/binary-tree" }
]}
        interviewQuestions={interviewQuestions["Recursion"] || []}
        timeComplexityData={[
          { operation: 'Factorial', best: 'O(N)', average: 'O(N)', worst: 'O(N)' }
        ]}
        spaceComplexityData={{
          best: 'O(N)',
          average: 'O(N)',
          worst: 'O(N)'
        }}
        complexityGraphData={{
          labels: [1, 2, 3, 4, 5],
          datasets: [
            {
              label: 'Recursive Calls',
              data: [1, 2, 6, 24, 120],
              borderColor: '#ef4444',
              backgroundColor: '#ef4444'
            }
          ]
        }}
        topicIntroduction="A Recursion Tree is a visual and analytical tool used to calculate the total time complexity of a recursive algorithm. It diagrams the execution path of a recursive function as an architectural tree, where each node represents a specific subproblem cost. By calculating the work done at a single tree level and summing it across the entire depth of the tree, developers can mathematically deduce complex running times, making it an excellent alternative to the Master Theorem."

advantages={[
  "It provides an intuitive, step-by-step visual map of how a recursive function splits and expands.",
  "It is highly versatile, successfully analyzing non-uniform recurrence relations where the Master Theorem completely fails.",
  "It makes tracking the total number of subproblems and their individual size breakdowns clear.",
  "It helps students identify patterns in how work scales or diminishes as recursion runs deeper.",
  "It simplifies the process of proving time complexities during technical design evaluations."
]}

disadvantages={[
  "Drawing out full recursion trees for highly deep or erratic algorithms can become messy and unmanageable.",
  "Calculating the exact mathematical summation of all node levels requires strong algebraic and geometric series foundations.",
  "It can be prone to minor counting mistakes if individual tree level widths are calculated incorrectly.",
  "It acts primarily as an analytical modeling tool rather than a deployed code data structure.",
  "It does not easily account for minor compiler optimizations or shifting runtime hardware contexts."
]}

faqs={[
  {
    question: "Why is a Recursion Tree important in DSA?",
    answer: "A Recursion Tree deconstructs the abstract nature of recursive scaling. It allows students to visually audit how much computation is happening inside the system call stack across all split paths."
  },
  {
    question: "How do you calculate the total work from a recursion tree?",
    answer: "You calculate the total work by first determining the computational cost at a single general level 'i', finding the total depth of the tree until the base cases are hit, and then summing the work across all levels from 0 to that maximum depth."
  },
  {
    question: "What does the root of a recursion tree represent?",
    answer: "The root node represents the initial function call, housing the entire original problem size 'n' along with the non-recursive work cost required to split it."
  },
  {
    question: "When should I use a Recursion Tree instead of the Master Theorem?",
    answer: "Use a Recursion Tree when the subproblems are divided unevenly (e.g., T(n) = T(n/3) + T(2n/3) + O(n)), or when dealing with highly unique recursive boundaries that do not fit standard Master Theorem formats."
  }
]}
      />
      <div className="container mx-auto px-4 pb-8">
        <TopicNavigation currentTopicId="recursion" isTheory={true} />
      </div>
    </>
  );
}