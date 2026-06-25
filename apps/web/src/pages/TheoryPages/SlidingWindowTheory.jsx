import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';
import TopicNavigation from '@/components/TopicNavigation.jsx';

export default function SlidingWindowTheory() {

  // SAFE KEY HANDLING (prevents empty questions bug)
  const slidingWindowQuestions =
    interviewQuestions?.["Sliding Window"] ||
    interviewQuestions?.slidingWindow ||
    [];

  return (
    <>
      <TheoryPageTemplate
      complexityExplanation={{
  time: {
    best: "The best-case time complexity of the Sliding Window technique is O(n). Even if the desired answer is found very early, the algorithm generally continues processing the remaining elements to ensure that no better valid window exists. Each element enters the window once and leaves the window at most once. Since every element is processed a constant number of times, the total running time remains linear.",

    average: "The average-case time complexity of Sliding Window is O(n). The left and right pointers move through the array without repeatedly visiting the same positions. Although the window expands and shrinks dynamically, every element is added to the window once and removed once. This eliminates the nested-loop behavior of brute-force solutions and makes the technique highly efficient for contiguous subarray and substring problems.",

    worst: "The worst-case time complexity is O(n). Even if the window expands and contracts frequently because of changing conditions, the two pointers together move forward at most 2n times. Since neither pointer moves backward, the total number of operations remains proportional to the input size, giving linear performance."
  },

  space: {
    best: "The best-case space complexity is O(1) for fixed-size Sliding Window problems because only a few variables are needed to maintain the current window sum, count, or pointers. No additional memory proportional to the input size is required.",

    average: "The average-case space complexity depends on the problem. For many fixed-size window problems, the auxiliary space remains O(1). For variable-size window problems involving character frequencies or distinct elements, a Hash Map or frequency array may be used, resulting in O(k) space, where k is the number of unique elements stored inside the current window.",

    worst: "The worst-case space complexity is O(k), where k represents the maximum number of distinct elements stored in the current window. If every element is unique, the Hash Map or frequency table may temporarily store many entries. Despite this, the memory usage is still much smaller than storing every possible subarray."
  }
}}

complexitySummary={{
  performance: `Sliding Window is one of the most important optimization techniques used for problems involving contiguous subarrays or substrings. Instead of repeatedly examining every possible range, the algorithm maintains a window that expands and shrinks while processing the input only once. This significantly reduces unnecessary repeated calculations and often converts quadratic brute-force solutions into linear-time solutions.

The main idea is to maintain two pointers representing the left and right boundaries of the current window. As the right pointer moves forward, new elements enter the window. When the current window no longer satisfies the required condition, the left pointer moves forward to shrink the window until the condition becomes valid again. Since both pointers move only in the forward direction, every element is processed only a limited number of times.

For fixed-size window problems, the algorithm usually updates the window by adding the new element entering the window and removing the element leaving the window. This avoids recalculating the entire window sum or value repeatedly. For variable-size windows, the algorithm dynamically adjusts the window size based on problem-specific constraints such as distinct characters, target sums, or frequency limits.

Sliding Window is widely used in problems involving maximum or minimum subarray sums, longest substring without repeating characters, minimum window substring, permutation matching, fixed-size averages, anagram detection, and many optimization problems involving continuous sequences. Its ability to reduce repeated computation makes it one of the most frequently used techniques in coding interviews and competitive programming.`,

  tradeoff: `The greatest advantage of Sliding Window is its ability to eliminate unnecessary repeated work. A brute-force solution often examines every possible subarray independently, resulting in O(n²) or even O(n³) time complexity. Sliding Window reuses information from the previous window instead of recomputing everything from scratch, reducing the running time to O(n) for many problems.

Another major advantage is its simplicity once the correct window condition is identified. Fixed-size windows require only a few variables to update the current answer, while variable-size windows use two pointers to maintain validity. This leads to highly efficient implementations that require very little additional memory.

However, Sliding Window cannot be applied to every problem. The technique works only when the problem involves contiguous portions of an array or string and when expanding or shrinking the window preserves useful information. Problems involving arbitrary subsets, non-contiguous selections, or complex dependencies usually require different approaches such as Dynamic Programming, Prefix Sum, Binary Search, or Backtracking.

For many variable-size problems, Sliding Window uses a Hash Map or frequency array to track character counts or element frequencies. This increases auxiliary space from O(1) to O(k), where k is the number of distinct elements currently stored. Even with this additional memory, the overall performance improvement compared with brute force is usually substantial.`,

  interview: `Sliding Window is one of the highest-frequency interview techniques because it appears in a wide variety of array and string problems. Interviewers often expect candidates to first describe the brute-force approach and then recognize that repeated calculations can be avoided by maintaining a moving window.

A strong interview explanation should begin by identifying whether the problem requires a fixed-size or variable-size window. Fixed-size windows move one position at a time while maintaining a constant length. Variable-size windows expand until a condition becomes invalid and then shrink until validity is restored. Correctly identifying this distinction is often the key to solving the problem efficiently.

When discussing complexity, clearly explain why both pointers together move only O(n) times. Although there appear to be two loops in many implementations, each pointer advances only forward and never moves backward. Therefore, the total number of pointer movements remains proportional to the input size, producing O(n) time complexity instead of O(n²).

Common interview problems include Maximum Sum Subarray of Size K, Longest Substring Without Repeating Characters, Minimum Window Substring, Longest Repeating Character Replacement, Permutation in String, Fruits Into Baskets, Subarray Product Less Than K, and many others. A strong candidate should also recognize when Sliding Window is not applicable and explain why another technique such as Prefix Sum, Two Pointers, or Dynamic Programming is more appropriate. Demonstrating this decision-making ability shows a deep understanding of algorithm selection rather than simply memorizing one pattern.`
}}
        topicId="sliding-window"
        title="Sliding Window Technique"
        description="A powerful algorithmic paradigm that replaces nested loops with a dynamic window to reduce time complexity to O(N)."
        visualizerRoute="/sliding-window-visualizer"
        keyPoints={[
          "Optimizes O(N^2) algorithms to O(N)",
          "Uses two pointers to define a 'window'",
          "Window can be fixed or dynamically sized",
          "Perfect for contiguous subarray problems",
          "Heavy state caching prevents redundant work"
        ]}
        algorithm={[
          "Initialize two pointers L and R at the start of array.",
          "Expand the right pointer to include new elements.",
          "Add the new element to current window sum/state.",
          "Check if window violates constraints.",
          "If violated, shrink window from left side.",
          "Remove left element from current state.",
          "Move left pointer forward.",
          "Continue expanding R until end of array.",
          "Track maximum/minimum result during process.",
          "Return final computed answer."
        ]}
        stepByStep={[
          {
            title: "Initialize Window",
            description: "Set Left and Right pointers at start.",
            visual: "L=0, R=0, Sum = arr[0]"
          },
          {
            title: "Expand Window",
            description: "Move R pointer to include more elements.",
            visual: "R++ → include arr[R]"
          },
          {
            title: "Update State",
            description: "Add new element to window sum/state.",
            visual: "Sum += arr[R]"
          },
          {
            title: "Check Constraint",
            description: "Verify if window condition is valid.",
            visual: "if (Sum > Target)"
          },
          {
            title: "Shrink Window",
            description: "Remove elements from left if needed.",
            visual: "Sum -= arr[L]; L++"
          },
          {
            title: "Continue Process",
            description: "Repeat until R reaches end.",
            visual: "L → → → R"
          },
          {
            title: "Track Result",
            description: "Store best answer during traversal.",
            visual: "maxSum updated continuously"
          },
          {
            title: "Final Answer",
            description: "Return computed optimal result.",
            visual: "Return maxSum"
          }
        ]}
        codeImplementations={{
          cpp: `int maxSubArraySum(int arr[], int n, int k) {\n    int windowSum = 0, maxSum = 0;\n\n    for (int i = 0; i < k; i++)\n        windowSum += arr[i];\n\n    maxSum = windowSum;\n\n    for (int i = k; i < n; i++) {\n        windowSum += arr[i] - arr[i - k];\n        maxSum = max(maxSum, windowSum);\n    }\n\n    return maxSum;\n}`,
          java: `int maxSubArraySum(int arr[], int n, int k) {\n    int windowSum = 0, maxSum = 0;\n\n    for (int i = 0; i < k; i++)\n        windowSum += arr[i];\n\n    maxSum = windowSum;\n\n    for (int i = k; i < n; i++) {\n        windowSum += arr[i] - arr[i - k];\n        maxSum = Math.max(maxSum, windowSum);\n    }\n\n    return maxSum;\n}`,
          python: `def max_sum(arr, k):\n    n = len(arr)\n    if n < k:\n        return -1\n\n    window_sum = sum(arr[:k])\n    max_sum = window_sum\n\n    for i in range(n - k):\n        window_sum = window_sum - arr[i] + arr[i + k]\n        max_sum = max(max_sum, window_sum)\n\n    return max_sum`,
          c: `int maxSubArraySum(int arr[], int n, int k) {\n    int windowSum = 0, maxSum = 0;\n\n    for (int i = 0; i < k; i++)\n        windowSum += arr[i];\n\n    maxSum = windowSum;\n\n    for (int i = k; i < n; i++) {\n        windowSum += arr[i] - arr[i - k];\n        maxSum = (windowSum > maxSum) ? windowSum : maxSum;\n    }\n\n    return maxSum;\n}`
        }}
        realWorldApplications={[
  "Sliding Window is used in network traffic monitoring systems.",
  "Streaming platforms use window-based analytics for real-time data processing.",
  "Text processing applications use Sliding Window for substring analysis.",
  "Many optimization problems involving contiguous subarrays use Sliding Window."
]}

whenToUse={[
  "Use Sliding Window when dealing with contiguous subarrays or substrings.",
  "Use it when a fixed-size or variable-size window can represent the solution.",
  "Use it to reduce nested loops into linear-time solutions.",
  "Use it for optimization problems involving ranges."
]}

whenNotToUse={[
  "Avoid Sliding Window when elements are not contiguous.",
  "Do not use it when random access patterns dominate the solution.",
  "Avoid it when the problem requires global rather than local information.",
  "Do not force Sliding Window when Prefix Sum or Hashing is more appropriate."
]}

commonMistakes={[
  "Expanding the window incorrectly.",
  "Forgetting to shrink the window when conditions fail.",
  "Incorrect window size maintenance.",
  "Missing edge cases involving empty windows.",
  "Using Sliding Window where it does not apply."
]}

interviewTips={[
  "Identify whether the window is fixed or variable size.",
  "Track window updates carefully.",
  "Practice longest substring problems.",
  "Combine Sliding Window with HashMap when necessary.",
  "Always explain why the complexity becomes O(n)."
]}

relatedTopics={[
  { title: "Two Pointers", path: "/theory/two-pointers" },
  { title: "Prefix Sum", path: "/prefix-sum-theory" },
  { title: "Hash Map", path: "/hash-map-theory" },
  { title: "Kadane's Algorithm", path: "/kadane-theory" },
  { title: "Fast & Slow Pointers", path: "/theory/fast-slow-pointers" }
]}
        interviewQuestions={slidingWindowQuestions}
        timeComplexityData={[
          { operation: 'Process Array', best: 'O(N)', average: 'O(N)', worst: 'O(N)' }
        ]}
        spaceComplexityData={{
          best: 'O(1)',
          average: 'O(1)',
          worst: 'O(1)'
        }}
        complexityGraphData={{
          labels: [10, 50, 100],
          datasets: [
            {
              label: 'O(N)',
              data: [10, 50, 100],
              borderColor: '#22c55e',
              backgroundColor: '#22c55e'
            }
          ]
        }}
        topicIntroduction="The Sliding Window technique is a powerful algorithmic design pattern used to optimize problems involving subarrays, subsegments, or substrings. Instead of running redundant nested loops to recalculate values over overlapping segments, the technique maintains a single 'window' bounded by a left and right pointer. As the right pointer expands to intake new data, the left pointer contracts to discard stale history, effectively sliding the evaluation window across the structure in a single linear pass."

advantages={[
  "It drastically reduces time complexity, typically dropping nested loop operations from O(n^2) down to a fast linear O(n).",
  "It eliminates duplicate recalculations by dynamically reusing the computational work done in previous overlapping windows.",
  "It operates with excellent space efficiency, using simple pointer variables to achieve O(1) auxiliary space.",
  "It is highly adaptable, seamlessly handling both fixed-size boundaries and dynamic, constraint-based boundaries.",
  "It simplifies complex sequence tracking problems into clean, linear collection traversals."
]}

disadvantages={[
  "It is strictly restricted to contiguous data segments like arrays, strings, or contiguous lists.",
  "It cannot be easily applied if the underlying problem requires tracking elements scattered across non-adjacent positions.",
  "Formulating the exact mathematical conditions for when the window should expand versus contract can be highly error-prone.",
  "It is less effective if the data collection is constantly mutating or re-sorting during execution.",
  "Debugging boundary states can become confusing when managing multiple variable thresholds inside the loop."
]}

faqs={[
  {
    question: "Why is the Sliding Window technique important in DSA?",
    answer: "It introduces a vital optimization paradigm: avoiding redundant work by using a running state cache. It is one of the most frequently tested concepts in modern software engineering interviews."
  },
  {
    question: "What is the difference between a Fixed and a Dynamic sliding window?",
    answer: "A Fixed Window maintains a constant width throughout the traversal (e.g., find the maximum sum of any subarray of size K). A Dynamic Window expands or shrinks its boundaries fluidly based on specific matching constraints (e.g., find the shortest subarray whose sum is greater than X)."
  },
  {
    question: "How do you know if a problem can be solved using a Sliding Window?",
    answer: "Look for clues like 'contiguous subarray', 'longest substring', or 'maximum segment' paired with a request to optimize a specific threshold or running calculation."
  },
  {
    question: "What is the time complexity of a dynamic sliding window where the inner loop also moves a pointer?",
    answer: "The total time complexity remains a clean O(n). Even though there is an inner loop, the left and right pointers each step forward a maximum of n times across the entire algorithm, resulting in at most 2n operations."
  }
]}
      />
      <div className="container mx-auto px-4 pb-8">
        <TopicNavigation currentTopicId="sliding-window" isTheory={true} />
      </div>
    </>
  );
}