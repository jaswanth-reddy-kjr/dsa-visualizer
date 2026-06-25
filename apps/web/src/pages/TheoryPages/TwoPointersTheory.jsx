import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';
import TopicNavigation from '@/components/TopicNavigation.jsx';

export default function TwoPointersTheory() {
  return (
    <>
      <TheoryPageTemplate
      complexityExplanation={{
  time: {
    best: "The best-case time complexity of the Two Pointers technique is O(n). Even if the required answer is found very early, the algorithm usually continues processing until the stopping condition is satisfied or until all necessary comparisons have been completed. Each pointer moves through the data structure only in the forward direction or toward each other, ensuring that every element is visited only a limited number of times.",

    average: "The average-case time complexity of Two Pointers is O(n). Instead of using nested loops to compare every pair of elements, two pointers move strategically based on the problem conditions. Since each pointer advances without repeatedly revisiting previous positions, the total number of pointer movements remains proportional to the input size. This optimization converts many quadratic brute-force algorithms into linear-time solutions.",

    worst: "The worst-case time complexity remains O(n). Even if both pointers move across the entire array before finding the answer or determining that no valid solution exists, each pointer moves at most n positions. Because no pointer moves backward repeatedly, the total work performed is still linear."
  },

  space: {
    best: "The best-case space complexity of the Two Pointers technique is O(1). The algorithm requires only two pointer variables and a few temporary variables for comparisons or calculations. No additional arrays or complex data structures are required.",

    average: "The average-case space complexity remains O(1). Regardless of the input size, the algorithm stores only a constant number of variables. Since all processing occurs directly on the original array or string, auxiliary memory does not increase with the number of elements.",

    worst: "The worst-case space complexity is also O(1). Even when both pointers traverse the complete input, no additional memory proportional to the input size is allocated. This makes the Two Pointers technique both time-efficient and memory-efficient."
  }
}}

complexitySummary={{
  performance: `The Two Pointers technique is an optimization strategy used to solve array, string, and linked list problems efficiently by maintaining two moving positions instead of repeatedly scanning the entire input. Rather than comparing every possible pair of elements, the algorithm intelligently moves the pointers based on the current condition until the desired result is obtained.

The technique is commonly used in two different ways. In the first approach, one pointer starts from the beginning while the other starts from the end, and both gradually move toward each other. This method is widely used in problems such as Pair Sum in Sorted Array, Container With Most Water, Trapping Rain Water, and palindrome checking. In the second approach, both pointers start from the beginning, but one pointer moves ahead of the other. This variation is useful for removing duplicates, partitioning arrays, merging sorted arrays, and many sequence-processing problems.

The major performance advantage comes from avoiding repeated comparisons. A brute-force solution often uses nested loops, resulting in O(n²) time complexity. The Two Pointers technique ensures that each pointer moves only forward or inward without revisiting the same positions unnecessarily. As a result, every element is processed only a small number of times, giving an overall time complexity of O(n).

The Two Pointers technique is one of the most widely used optimization patterns in Data Structures and Algorithms. It appears in numerous interview problems because it combines simplicity, efficiency, and constant auxiliary memory. Understanding when two pointers can replace nested loops is an important skill for solving array and string problems optimally.`,

  tradeoff: `The greatest advantage of the Two Pointers technique is its ability to reduce unnecessary repeated work. Many brute-force algorithms compare every pair of elements independently, leading to quadratic running time. Two Pointers eliminates these repeated comparisons by maintaining two intelligently moving positions that gradually narrow the search space.

Another important advantage is constant auxiliary memory. Since only two pointers and a few helper variables are required, the technique uses O(1) extra space. Unlike Hash Maps or auxiliary arrays, no additional storage proportional to the input size is needed. This makes the algorithm highly memory-efficient while still providing significant performance improvements.
However, the technique has limitations. It works only when the problem possesses properties that allow pointer movement without losing correctness. For example, many Two Pointer algorithms require the input to be sorted. If the array is unsorted, sorting may first be required, increasing the total complexity to O(n log n). In other problems, maintaining two pointers may not preserve enough information, making Hash Maps, Sliding Window, Dynamic Programming, or Binary Search more suitable.

Another trade-off is problem recognition. Although the implementation is often short, identifying that a problem can be solved using Two Pointers requires practice. Candidates who immediately recognize sorted arrays, opposite-direction movement, or same-direction traversal opportunities can often produce highly optimized solutions that avoid nested loops entirely.`,

  interview: `The Two Pointers technique is one of the highest-frequency interview patterns because it appears across arrays, strings, and linked lists. Interviewers usually expect candidates to begin with a brute-force solution and then recognize that repeated comparisons can be avoided by maintaining two moving pointers instead of nested loops.

A strong interview explanation should first identify why two pointers are appropriate. If the array is sorted, explain how comparing the current pair allows one pointer to move without missing the optimal answer. For example, if the current sum is too small, the left pointer moves right. If the sum is too large, the right pointer moves left. This reasoning demonstrates correctness rather than simple memorization.

When discussing complexity, clearly explain why the running time is O(n). Although two pointers are moving, each pointer advances only forward or inward and never repeatedly revisits previous positions. Therefore, the total number of pointer movements is proportional to the input size instead of its square. Also mention that only constant auxiliary memory is required.

Common interview problems involving Two Pointers include Two Sum II, Remove Duplicates from Sorted Array, Move Zeroes, Container With Most Water, Trapping Rain Water, Valid Palindrome, Merge Sorted Arrays, Three Sum, Four Sum, and many linked list problems. A strong candidate should also recognize when Two Pointers should not be used and explain why another approach such as Sliding Window, Hash Map, Binary Search, or Dynamic Programming is more appropriate. Demonstrating this decision-making ability shows a deep understanding of algorithm selection rather than simply memorizing a single technique.`
}}
        topicId="two-pointers"
        title="Two Pointers Technique"
        description="An optimization technique that uses two indices to process arrays efficiently, often reducing O(N²) solutions to O(N)."
        visualizerRoute="/two-pointer-visualizer"
        keyPoints={[
          "Works best on sorted arrays or structured sequences",
          "Uses two indices (left and right pointers)",
          "Can move in same or opposite directions",
          "Reduces time complexity from O(N²) to O(N)",
          "Uses constant extra space O(1)",
          "Common in searching pairs, palindromes, and subarrays"
        ]}
        algorithm={[
          "Initialize two pointers (left = 0, right = n - 1)",
          "Check condition using elements at both pointers",
          "If condition is satisfied, return result",
          "If sum is too small, move left pointer forward",
          "If sum is too large, move right pointer backward",
          "Repeat until pointers cross each other",
          "Stop when valid pair is found or search space ends",
          "Return final result"
        ]}
        stepByStep={[
          {
            title: "Initialize Pointers",
            description: "Set left pointer at start and right pointer at end of array.",
            visual: "L → [1, 3, 5, 8] ← R"
          },
          {
            title: "Check Sum",
            description: "Compute sum of values at both pointers.",
            visual: "1 + 8 = 9 (Target = 8)"
          },
          {
            title: "Adjust Right Pointer",
            description: "Since sum is greater than target, move right pointer left.",
            visual: "R-- → [1, 3, 5] ← R"
          },
          {
            title: "Check Again",
            description: "Recalculate sum with updated pointers.",
            visual: "1 + 5 = 6 (Too small)"
          },
          {
            title: "Move Left Pointer",
            description: "Increase left pointer to increase sum.",
            visual: "L++ → [3, 5]"
          },
          {
            title: "Continue Process",
            description: "Repeat until condition is met.",
            visual: "3 + 5 = 8 (Match Found!)"
          },
          {
            title: "Result Found",
            description: "Pair satisfying the condition is returned.",
            visual: "(3, 5)"
          },
          {
            title: "End",
            description: "Stop when pointers cross or solution is found.",
            visual: "Search Complete"
          }
        ]}
        codeImplementations={{
          cpp: `bool hasPairWithSum(int arr[], int n, int target) {\n    int left = 0, right = n - 1;\n\n    while (left < right) {\n        int sum = arr[left] + arr[right];\n\n        if (sum == target) return true;\n        else if (sum < target) left++;\n        else right--;\n    }\n\n    return false;\n}`,
          java: `boolean hasPairWithSum(int[] arr, int target) {\n    int left = 0, right = arr.length - 1;\n\n    while (left < right) {\n        int sum = arr[left] + arr[right];\n\n        if (sum == target) return true;\n        else if (sum < target) left++;\n        else right--;\n    }\n\n    return false;\n}`,
          python: `def hasPairWithSum(arr, target):\n    left, right = 0, len(arr) - 1\n\n    while left < right:\n        total = arr[left] + arr[right]\n\n        if total == target:\n            return True\n        elif total < target:\n            left += 1\n        else:\n            right -= 1\n\n    return False`,
          c: `int hasPairWithSum(int arr[], int n, int target) {\n    int left = 0, right = n - 1;\n\n    while (left < right) {\n        int sum = arr[left] + arr[right];\n\n        if (sum == target) return 1;\n        else if (sum < target) left++;\n        else right--;\n    }\n\n    return 0;\n}`
        }}
        realWorldApplications={[
  "Two Pointers is used in problems involving sorted arrays, pair searching, and range-based comparisons.",
  "It is useful in text processing, array manipulation, and duplicate removal problems.",
  "Many interview problems use Two Pointers to reduce nested loops into linear-time solutions.",
  "It is commonly used in problems like two sum in sorted arrays, container with most water, and palindrome checking."
]}

whenToUse={[
  "Use Two Pointers when working with sorted arrays or linked sequences.",
  "Use it when two positions need to move toward each other or in the same direction.",
  "Use it to optimize brute-force pair checking problems.",
  "Use it when the solution depends on comparing elements from two ends or two moving positions."
]}

whenNotToUse={[
  "Do not use Two Pointers when the data has no useful order or movement pattern.",
  "Avoid it when random access is impossible and pointer movement does not help.",
  "Do not use it when all combinations must truly be checked.",
  "Avoid forcing Two Pointers when Hash Map or Sliding Window gives a clearer solution."
]}

commonMistakes={[
  "Moving the wrong pointer after comparison.",
  "Using Two Pointers on unsorted data when sorting is required.",
  "Confusing Two Pointers with Sliding Window.",
  "Missing edge cases with duplicate values.",
  "Writing loop conditions that skip valid pairs."
]}

interviewTips={[
  "First explain why two pointers reduce the search space.",
  "Mention whether pointers move inward or in the same direction.",
  "For sorted arrays, clearly explain how order helps pointer movement.",
  "Compare Two Pointers with brute force to show optimization.",
  "Dry run with a small example to justify pointer updates."
]}

relatedTopics={[
  { title: "Sliding Window", path: "/theory/sliding-window" },
  { title: "Binary Search", path: "/theory/binary-search" },
  { title: "Fast & Slow Pointers", path: "/theory/fast-slow-pointers" },
  { title: "Prefix Sum", path: "/prefix-sum-theory" },
  { title: "Hash Map", path: "/hash-map-theory" }
]}
        interviewQuestions={interviewQuestions["Two Pointers"] || []}
        timeComplexityData={[
          {
            operation: "Search Pair",
            best: "O(N)",
            average: "O(N)",
            worst: "O(N)"
          }
        ]}
        spaceComplexityData={{
          best: "O(1)",
          average: "O(1)",
          worst: "O(1)"
        }}
        complexityGraphData={{
          labels: [10, 50, 100],
          datasets: [
            {
              label: "O(N)",
              data: [10, 50, 100],
              borderColor: "#22c55e",
              backgroundColor: "#22c55e"
            }
          ]
        }}
        topicIntroduction="The Two Pointers technique is a classic algorithmic pattern that uses two reference indices to traverse a linear data structure simultaneously. Most commonly applied to sorted arrays or lists, the pointers can either move toward each other from opposite ends (converging pointers) or move at different paces from the same starting point (fast and slow pointers). This coordinated dual-tracking allows algorithms to process data pairs and check conditions without expensive nested looping."

advantages={[
  "It transforms slow, quadratic O(n^2) nested search operations into crisp linear O(n) passes.",
  "It avoids extra memory allocations entirely, maintaining a constant auxiliary space complexity of O(1).",
  "It minimizes unnecessary element tracking by using sorted data rules to confidently skip irrelevant segments.",
  "It provides clean, highly scannable loop mechanics that are incredibly lightweight to execute.",
  "It works beautifully across multiple standard interview categories, including string reversals, target-sum pairs, and container sizing."
]}

disadvantages={[
  "The converging variant strictly mandates that the underlying data must be pre-sorted to yield accurate decisions.",
  "Sorting an unsorted array up front introduces an O(n log n) time overhead, which might not be worth it for single lookups.",
  "It is limited to linear data configurations where elements can be continuously indexed or sequentialized.",
  "Handling edge conditions (such as pointer crossings or off-by-one bounds checks) requires precision to avoid runtime errors.",
  "It is ineffective for processing unstructured multi-dimensional datasets without adding nested matrix indexes."
]}

faqs={[
  {
    question: "Why is the Two Pointers technique important in DSA?",
    answer: "It highlights the power of structured navigation. It shows students how structural properties (like sorting or relative speed) can be harnessed to find pair coordinates with perfect memory efficiency."
  },
  {
    question: "What is the difference between Two Pointers and the Sliding Window technique?",
    answer: "The Two Pointers technique typically focuses on inspecting distinct individual pairs or specific standalone indices (often from opposite ends). The Sliding Window technique focuses on managing and computing a contiguous range of elements trapped between the two pointers."
  },
  {
    question: "How do converging pointers work to find a target sum in a sorted array?",
    answer: "Place one pointer at the start (left) and one at the end (right). If the sum of their elements is too large, you decrement the right pointer to pick a smaller value. If the sum is too small, you increment the left pointer to pick a larger value, repeating until a match is found."
  },
  {
    question: "Can the Two Pointers technique be used on Linked Lists?",
    answer: "Yes, specifically using the fast and slow pointer variant (such as finding the middle of a linked list or checking for a cycle), since you cannot easily traverse backward from the end of a singly linked list."
  }
]}
      />
      <div className="container mx-auto px-4 pb-8">
        <TopicNavigation currentTopicId="two-pointers" isTheory={true} />
      </div>
    </>
  );
}