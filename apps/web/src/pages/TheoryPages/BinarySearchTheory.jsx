import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function BinarySearchTheory() {
  return <TheoryPageTemplate
  complexityExplanation={{
  time: {
    best: "The best-case time complexity of Binary Search is O(1). This happens when the target element is found at the middle position during the first comparison itself. Since Binary Search always checks the middle element first, if that middle element is the required answer, the algorithm finishes immediately without continuing to the left or right half.",
    average: "The average-case time complexity of Binary Search is O(log n). In most cases, the target is not found in the first comparison, so the algorithm repeatedly divides the search space into two halves. After each comparison, half of the remaining elements are discarded. Because the input size keeps reducing by half, the number of comparisons grows logarithmically.",
    worst: "The worst-case time complexity of Binary Search is O(log n). This happens when the target is located after several divisions, or when the target is not present in the array. Even in the worst case, Binary Search does not scan all elements. It keeps halving the search space until only one element remains or the search range becomes empty."
  },
  space: {
    best: "The best-case space complexity of iterative Binary Search is O(1) because it only uses a few variables such as low, high, and mid. No extra array or large data structure is created. If the target is found immediately, the memory usage remains constant.",
    average: "The average-case space complexity is O(1) for iterative Binary Search because the same fixed number of variables is used throughout the algorithm. The input array is not copied, and the search is performed using index boundaries. If recursive Binary Search is used, the average space becomes O(log n) due to recursive calls.",
    worst: "The worst-case space complexity is O(1) for iterative Binary Search and O(log n) for recursive Binary Search. In the iterative version, memory usage does not increase with input size. In the recursive version, each recursive call is stored on the call stack until the search finishes."
  }
}}

complexitySummary={{
  performance: `Binary Search is one of the most efficient searching algorithms for sorted data. Its main strength comes from the divide-and-conquer idea. Instead of checking every element one by one, Binary Search checks the middle element and removes half of the remaining search space after every comparison. This is why its average and worst-case time complexity are O(log n).

The best case is O(1) because the target may be found at the middle position immediately. However, this is only the ideal case and should not be used to judge the full performance of the algorithm. In practical analysis, O(log n) is considered the important complexity because most searches require multiple divisions of the array.

Binary Search performs extremely well for large sorted arrays. For example, with one million elements, a linear search may require up to one million comparisons, but Binary Search needs only around twenty comparisons. This huge difference shows why logarithmic complexity is very powerful.

The most important condition for Binary Search is that the data must be sorted. If the array is not sorted, Binary Search may give incorrect results because the decision to move left or right depends completely on sorted order. Therefore, Binary Search is best suited for problems where sorted data is already available or where sorting once allows many efficient searches later.`,

  tradeoff: `The main trade-off in Binary Search is that it gives excellent search performance only when the data is sorted. If the array is already sorted, Binary Search is much faster than Linear Search. But if the data is unsorted and only one search is needed, sorting the array first may not always be worth it because sorting itself usually takes O(n log n) time.

Binary Search is very memory-efficient when implemented iteratively. It only needs a few variables such as low, high, and mid, so the auxiliary space is O(1). This makes it suitable for large arrays where extra memory should be avoided. The recursive version is easier for some students to understand, but it uses O(log n) stack space because each recursive call is stored until the base case is reached.

Another important trade-off is correctness versus simplicity. Binary Search looks simple, but small mistakes in boundary updates can cause infinite loops or missed answers. For example, using mid incorrectly, updating low and high wrongly, or not handling duplicate values carefully can produce bugs.

In real programming, iterative Binary Search is usually preferred because it is space-efficient and avoids recursion overhead. However, recursive Binary Search is useful for understanding divide-and-conquer thinking.`,

  interview: `In interviews, Binary Search is not limited to finding an element in a sorted array. It is also used as a problem-solving pattern called "binary search on answer." This pattern is used when the answer range is ordered and we can check whether a candidate answer is possible. Problems involving minimum maximum value, capacity, speed, allocation, and optimization often use this technique.

A strong Binary Search explanation should include the sorted condition, the low and high pointers, the mid calculation, and the reason for discarding one half of the search space. You should clearly explain why the time complexity is O(log n): because the search space becomes half after every step.

Interviewers often test edge cases in Binary Search. Important cases include empty arrays, one-element arrays, target smaller than all elements, target greater than all elements, duplicate elements, first occurrence, last occurrence, lower bound, and upper bound. Candidates should also avoid integer overflow by calculating mid as low + (high - low) / 2 instead of (low + high) / 2.

Mastering Binary Search helps in many advanced DSA problems because the core idea is not just searching, but reducing a sorted or monotonic search space efficiently.`
}}
    title="Binary Search"
    description="A highly efficient algorithm for finding an item from a sorted list of items by repeatedly halving the search interval."
    visualizerRoute="/binary-search-visualizer"
    algorithm={[
  "Start with two pointers: left = 0 and right = n - 1.",
  "Find the middle index using mid = left + (right - left) / 2.",
  "Compare the target element with the middle element.",
  "If the middle element equals the target, return its index.",
  "If the target is smaller than the middle element, move right to mid - 1.",
  "If the target is greater than the middle element, move left to mid + 1.",
  "Repeat the process on the remaining half of the array.",
  "Continue until the target is found or left becomes greater than right.",
  "If the search space becomes empty, return -1 indicating the element is not present."
]}
    stepByStep={[
  {
    title: "Initial Sorted Array",
    description: "Binary Search works only on a sorted array. Start with the entire array as the search space.",
    visual: "Array: [2, 5, 7, 10, 15, 18, 22]\nTarget = 15\nLeft = 0, Right = 6"
  },
  {
    title: "Find Middle Element",
    description: "Calculate the middle index and compare it with the target.",
    visual: "Mid = (0 + 6) / 2 = 3\narr[3] = 10"
  },
  {
    title: "Compare With Target",
    description: "Since 15 is greater than 10, the target cannot exist in the left half.",
    visual: "Target 15 > 10\nDiscard Left Half"
  },
  {
    title: "Move Left Pointer",
    description: "Move the left pointer to mid + 1 and search only in the right half.",
    visual: "Left = 4\nRight = 6\nRemaining: [15, 18, 22]"
  },
  {
    title: "Find New Middle",
    description: "Calculate the middle element again within the reduced search space.",
    visual: "Mid = (4 + 6) / 2 = 5\narr[5] = 18"
  },
  {
    title: "Compare Again",
    description: "Since 15 is smaller than 18, the target must be in the left portion of the remaining range.",
    visual: "Target 15 < 18\nDiscard Right Portion"
  },
  {
    title: "Move Right Pointer",
    description: "Move the right pointer to mid - 1.",
    visual: "Left = 4\nRight = 4"
  },
  {
    title: "Single Element Remaining",
    description: "Only one element remains in the search space.",
    visual: "arr[4] = 15"
  },
  {
    title: "Target Found",
    description: "The middle element matches the target value.",
    visual: "15 == 15\nElement Found at Index 4"
  },
  {
    title: "Search Complete",
    description: "Return the index of the target and terminate the algorithm.",
    visual: "Return 4"
  }
]}
    codeImplementations={{
      cpp: "int binarySearch(int arr[], int l, int r, int x) {\n  while (l <= r) {\n    int m = l + (r - l) / 2;\n    if (arr[m] == x) return m;\n    if (arr[m] < x) l = m + 1;\n    else r = m - 1;\n  }\n  return -1;\n}",
      java: "int binarySearch(int arr[], int x) {\n  int l = 0, r = arr.length - 1;\n  while (l <= r) {\n    int m = l + (r - l) / 2;\n    if (arr[m] == x) return m;\n    if (arr[m] < x) l = m + 1;\n    else r = m - 1;\n  }\n  return -1;\n}",
      python: "def binarySearch(arr, x):\n  l, r = 0, len(arr) - 1\n  while l <= r:\n    mid = l + (r - l) // 2\n    if arr[mid] == x: return mid\n    elif arr[mid] < x: l = mid + 1\n    else: r = mid - 1\n  return -1",
      c: `#include <stdio.h>

int binarySearch(int arr[], int l, int r, int x) {
    while (l <= r) {
        int mid = l + (r - l) / 2;

        if (arr[mid] == x)
            return mid;

        if (arr[mid] < x)
            l = mid + 1;
        else
            r = mid - 1;
    }

    return -1;
}

int main() {
    int arr[] = {2, 5, 7, 10, 15, 18, 22};
    int n = sizeof(arr) / sizeof(arr[0]);
    int target = 15;

    int result = binarySearch(arr, 0, n - 1, target);

    if (result != -1)
        printf("Element found at index %d", result);
    else
        printf("Element not found");

    return 0;
}`
    }}
    realWorldApplications={[
  "Binary Search is used in systems where fast searching is required on sorted data.",
  "It is used in databases, dictionaries, search suggestions, and sorted file lookups.",
  "Binary Search is also used in optimization problems where the answer space is sorted or monotonic.",
  "It helps reduce search time from linear O(N) to logarithmic O(log N)."
]}

whenToUse={[
  "Use Binary Search when the array or search space is sorted.",
  "Use it when the problem asks for first occurrence, last occurrence, lower bound, or upper bound.",
  "Use it when the answer follows a monotonic pattern such as possible/not possible.",
  "Use Binary Search when O(N) search is too slow for large input sizes."
]}

whenNotToUse={[
  "Do not use Binary Search on unsorted data unless you sort it first.",
  "Avoid it when data changes frequently and maintaining sorted order is expensive.",
  "Do not use it when the search condition is not monotonic.",
  "Avoid Binary Search if a hash map gives simpler O(1) lookup."
]}

commonMistakes={[
  "Using wrong loop condition such as left < right instead of left <= right.",
  "Forgetting to update mid correctly.",
  "Creating infinite loops by not moving left or right properly.",
  "Not handling duplicate values correctly.",
  "Confusing normal Binary Search with Binary Search on answer."
]}

interviewTips={[
  "Always mention that Binary Search needs sorted or monotonic data.",
  "Explain how the search space is reduced by half each step.",
  "Be careful with boundary conditions.",
  "For advanced problems, identify the monotonic condition before writing code.",
  "Dry run with small arrays of even and odd length."
]}

relatedTopics={[
  { title: "Linear Search", path: "/linear-search-theory" },
  { title: "Two Pointers", path: "/theory/two-pointers" },
  { title: "Sliding Window", path: "/theory/sliding-window" },
  { title: "Arrays", path: "/theory/sorting" },
  { title: "Dynamic Programming", path: "/theory/dynamic-programming" }
]}
    interviewQuestions={interviewQuestions["Binary Search"] || []}
    timeComplexityData={[{ operation: 'Search', best: 'O(1)', average: 'O(log N)', worst: 'O(log N)' }]}
    spaceComplexityData={{ best: 'O(1)', average: 'O(1)', worst: 'O(1)' }}
    complexityGraphData={{ labels: [10, 50, 100, 500], datasets: [{ label: 'O(log N)', data: [3.3, 5.6, 6.6, 8.9], borderColor: '#22c55e', backgroundColor: '#22c55e' }] }}
    topicIntroduction="Binary Search is an efficient, divide-and-conquer algorithm used to find the position of a target value within a sorted array. It works by repeatedly dividing the search interval in half. It compares the target value to the middle element of the array; if they are not equal, the half in which the target cannot exist is eliminated, and the search continues on the remaining half. This logarithmic reduction makes it incredibly fast compared to a linear scan."

advantages={[
  "It is exceptionally fast with a logarithmic time complexity of O(log n).",
  "It is highly efficient for extremely large datasets where linear search becomes impractical.",
  "It requires a constant amount of extra memory space, making it O(1) in auxiliary space complexity.",
  "It can be adapted to solve optimization problems (e.g., finding the minimum or maximum valid value under constraints).",
  "It can find first occurrences, last occurrences, or the closest element to a target value."
]}

disadvantages={[
  "It strictly requires the underlying dataset or array to be sorted beforehand.",
  "Sorting the array first adds an O(nlog n) time overhead, which isn't worth it if you only search once.",
  "It requires random access to elements, meaning it works poorly with linked lists.",
  "Implementing it cleanly can be error-prone due to subtle off-by-one errors in boundary conditions (like `low <= high` vs `low < high`).",
  "Elements must be stored in contiguous memory to achieve true constant time middle-element access."
]}

faqs={[
  {
    question: "Why is Binary Search important in DSA?",
    answer: "Binary Search shifts the paradigm from checking every single element to cutting the problem space in half. Master it allows you to solve advanced 'Binary Search on Answer' optimization problems frequently asked in interviews."
  },
  {
    question: "Can Binary Search be applied to an unsorted array?",
    answer: "No, the array must be sorted. If it is unsorted, the relationship between the middle element and the target cannot accurately tell you which half of the array to eliminate."
  },
  {
    question: "How do you avoid integer overflow when calculating the mid point?",
    answer: "Instead of writing `mid = (low + high) / 2`, you should use `mid = low + (high - low) / 2` to prevent potential integer overflow bugs in languages like Java, C++, or Go."
  },
  {
    question: "What is the performance difference between Linear Search and Binary Search?",
    answer: "For an array of 1 million elements, Linear Search takes up to 1,000,000 operations (O(n)), while Binary Search takes a maximum of only about 20 operations (O(log n))."
  }
]}
  />;
}