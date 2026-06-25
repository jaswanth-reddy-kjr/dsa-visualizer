import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function MergeSortTheory() {
  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of Merge Sort is O(n log n). Even if the input array is already sorted, Merge Sort still divides the array into smaller subarrays until each subarray contains only one element. After the division phase, it merges the subarrays back together while comparing elements. Since both the dividing and merging phases always occur regardless of the input order, the running time remains O(n log n).",

    average: "The average-case time complexity of Merge Sort is O(n log n). During every level of recursion, the algorithm processes all n elements while merging sorted subarrays. Because the array is repeatedly divided into halves, there are approximately log₂n levels of recursion. Multiplying n work per level by log₂n levels gives the total complexity of O(n log n).",

    worst: "The worst-case time complexity of Merge Sort is O(n log n). Unlike algorithms such as Quick Sort, Merge Sort's performance does not depend on the arrangement of the input data. Every element participates in every merge level exactly once, resulting in consistent logarithmic-depth recursion and linear merging work at each level."
  },

  space: {
    best: "The best-case space complexity of Merge Sort is O(n). During the merge process, an additional temporary array is required to store merged elements before copying them back into the original array. This extra memory is needed even if the array is already sorted because the merging process still occurs.",

    average: "The average-case space complexity remains O(n). Merge Sort requires an auxiliary array proportional to the input size for merging operations. In addition, recursive function calls consume O(log n) stack space, but the temporary array dominates the overall auxiliary memory requirement.",

    worst: "The worst-case space complexity is O(n). Regardless of the input arrangement, Merge Sort always allocates temporary storage for merging. Recursive calls contribute O(log n) stack space, but since O(n) is larger, the total auxiliary space complexity is considered O(n)."
  }
}}

complexitySummary={{
  performance: `Merge Sort is a highly efficient comparison-based sorting algorithm that follows the Divide and Conquer paradigm. Instead of sorting the entire array directly, it repeatedly divides the array into two equal halves until every subarray contains only one element. Since a single element is already sorted, the algorithm then begins merging adjacent subarrays while maintaining sorted order. This process continues until the original array becomes completely sorted.

The most important advantage of Merge Sort is its guaranteed O(n log n) time complexity in the best, average, and worst cases. Unlike Bubble Sort, Selection Sort, or Insertion Sort, whose running time can become quadratic for large datasets, Merge Sort always maintains logarithmic recursion depth and linear merging work at each level. This predictable performance makes it one of the most reliable general-purpose sorting algorithms.

The dividing phase contributes the logarithmic factor because the array size is halved repeatedly until individual elements remain. The merging phase contributes the linear factor because every element is copied and compared exactly once at each recursion level. Combining these two phases results in the overall O(n log n) running time.

Merge Sort performs especially well on large datasets where predictable performance is more important than minimizing memory usage. It is also highly suitable for external sorting, linked lists, and parallel processing because different subarrays can be processed independently before being merged together.`,

  tradeoff: `The biggest advantage of Merge Sort is its guaranteed performance. Regardless of whether the input array is already sorted, reverse sorted, or randomly ordered, the algorithm always performs O(n log n) work. This consistency makes Merge Sort more reliable than Quick Sort when worst-case performance guarantees are important.

However, this reliability comes at the cost of additional memory. Merge Sort requires an auxiliary array to temporarily store merged elements before copying them back into the original array. As a result, the auxiliary space complexity becomes O(n). For very large datasets where memory is limited, this additional storage may become a disadvantage.

Another important advantage is stability. Merge Sort preserves the relative order of equal elements during sorting. Stable sorting becomes important when records contain multiple fields and earlier sorting decisions must remain unchanged. Because of this property, Merge Sort is commonly used in database systems and applications involving multi-level sorting.

Merge Sort also performs well on linked lists because merging linked lists can be done without repeatedly shifting elements. However, for arrays, the extra memory requirement often causes Quick Sort to perform faster in practice despite having the same average time complexity. Therefore, choosing between Merge Sort and Quick Sort depends on whether guaranteed performance, stability, or memory efficiency is the primary requirement.`,

  interview: `Merge Sort is one of the most frequently asked Divide and Conquer algorithms in coding interviews. A strong explanation should begin by describing the divide phase, where the array is recursively split into two halves until only single elements remain. Next, explain the conquer phase, where sorted subarrays are merged back together while maintaining sorted order.

When discussing complexity, clearly explain why the recursion depth is O(log n). Since the array size is halved during every recursive call, the number of levels grows logarithmically. At every recursion level, all n elements participate in merging, producing O(n) work per level. Multiplying O(n) by O(log n) gives the final O(n log n) time complexity.

Candidates should also mention that Merge Sort is stable and requires O(n) auxiliary space because of the temporary merge array. Explaining why Merge Sort cannot be performed entirely in-place for arrays demonstrates a deeper understanding of the algorithm's memory requirements.

Interviewers often ask candidates to compare Merge Sort with Quick Sort and Heap Sort. Merge Sort provides guaranteed O(n log n) performance and stability but requires extra memory. Quick Sort is usually faster in practice and uses less memory but can degrade to O(n²) in the worst case. Heap Sort provides O(n log n) worst-case performance with O(1) auxiliary space but is not stable. Understanding these trade-offs helps demonstrate complete knowledge of comparison-based sorting algorithms and their practical applications.`
}}
      title="Merge Sort"
      description="A divide-and-conquer sorting algorithm that splits the array into halves, sorts them, and merges them back in sorted order."
      visualizerRoute="/merge-sort"

      keyPoints={[
        "Divide and Conquer approach",
        "Stable sorting algorithm",
        "Guaranteed O(N log N) time complexity",
        "Requires extra space O(N)",
        "Best for large datasets and linked lists"
      ]}

      algorithm={[
        "Divide the array into two halves.",
        "Recursively divide each half until single elements remain.",
        "Treat single elements as sorted arrays.",
        "Merge two sorted halves into one sorted array.",
        "Compare elements from both halves during merge.",
        "Place smaller element into result array first.",
        "Repeat merging until full array is reconstructed.",
        "Maintain order stability during merging.",
        "Continue combining recursively upward.",
        "Return fully sorted array."
      ]}

      stepByStep={[
        {
          title: "Initial Array",
          description: "Start with unsorted array.",
          visual: "[38, 27, 43, 3]"
        },
        {
          title: "Divide Array",
          description: "Split into two halves.",
          visual: "[38, 27] + [43, 3]"
        },
        {
          title: "Further Split",
          description: "Break into single elements.",
          visual: "[38] [27] [43] [3]"
        },
        {
          title: "Start Merging",
          description: "Compare and merge first pairs.",
          visual: "[27, 38] and [3, 43]"
        },
        {
          title: "Merge Left Half",
          description: "Sorted left side formed.",
          visual: "[27, 38]"
        },
        {
          title: "Merge Right Half",
          description: "Sorted right side formed.",
          visual: "[3, 43]"
        },
        {
          title: "Final Merge Step",
          description: "Combine both sorted halves.",
          visual: "[3, 27, 38, 43]"
        },
        {
          title: "Element Comparison",
          description: "Compare elements step by step during merge.",
          visual: "27 > 3 → pick 3 first"
        },
        {
          title: "Sorted Result",
          description: "Final merged sorted array.",
          visual: "[3, 27, 38, 43]"
        },
        {
          title: "Completed",
          description: "Sorting complete using divide and conquer.",
          visual: "Fully Sorted Array"
        }
      ]}

      codeImplementations={{
        cpp: `void merge(int arr[], int l, int m, int r) {
    int n1 = m - l + 1;
    int n2 = r - m;

    int L[n1], R[n2];

    for(int i = 0; i < n1; i++)
        L[i] = arr[l + i];

    for(int j = 0; j < n2; j++)
        R[j] = arr[m + 1 + j];

    int i = 0, j = 0, k = l;

    while(i < n1 && j < n2) {
        if(L[i] <= R[j]) arr[k++] = L[i++];
        else arr[k++] = R[j++];
    }

    while(i < n1) arr[k++] = L[i++];
    while(j < n2) arr[k++] = R[j++];
}

void mergeSort(int arr[], int l, int r) {
    if(l < r) {
        int m = l + (r - l) / 2;

        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);

        merge(arr, l, m, r);
    }
}`,

        java: `void merge(int arr[], int l, int m, int r) {
    int n1 = m - l + 1;
    int n2 = r - m;

    int[] L = new int[n1];
    int[] R = new int[n2];

    for(int i = 0; i < n1; i++)
        L[i] = arr[l + i];

    for(int j = 0; j < n2; j++)
        R[j] = arr[m + 1 + j];

    int i = 0, j = 0, k = l;

    while(i < n1 && j < n2) {
        if(L[i] <= R[j]) arr[k++] = L[i++];
        else arr[k++] = R[j++];
    }

    while(i < n1) arr[k++] = L[i++];
    while(j < n2) arr[k++] = R[j++];
}

void mergeSort(int arr[], int l, int r) {
    if(l < r) {
        int m = l + (r - l) / 2;

        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);

        merge(arr, l, m, r);
    }
}`,

        python: `def mergeSort(arr):
    if len(arr) > 1:
        mid = len(arr)//2
        L = arr[:mid]
        R = arr[mid:]

        mergeSort(L)
        mergeSort(R)

        i = j = k = 0

        while i < len(L) and j < len(R):
            if L[i] <= R[j]:
                arr[k] = L[i]
                i += 1
            else:
                arr[k] = R[j]
                j += 1
            k += 1

        while i < len(L):
            arr[k] = L[i]
            i += 1
            k += 1

        while j < len(R):
            arr[k] = R[j]
            j += 1
            k += 1`,

        c: `void merge(int arr[], int l, int m, int r) {
    int n1 = m - l + 1;
    int n2 = r - m;

    int L[n1], R[n2];

    for(int i = 0; i < n1; i++)
        L[i] = arr[l + i];

    for(int j = 0; j < n2; j++)
        R[j] = arr[m + 1 + j];

    int i = 0, j = 0, k = l;

    while(i < n1 && j < n2) {
        if(L[i] <= R[j]) arr[k++] = L[i++];
        else arr[k++] = R[j++];
    }

    while(i < n1) arr[k++] = L[i++];
    while(j < n2) arr[k++] = R[j++];
}`
      }}
      realWorldApplications={[
  "Merge Sort is used in external sorting for huge datasets.",
  "Database systems use Merge Sort concepts while processing large records.",
  "It is useful when stable sorting is required.",
  "Many divide-and-conquer applications use Merge Sort internally."
]}

whenToUse={[
  "Use Merge Sort when stable sorting is required.",
  "Use it for large datasets.",
  "Use it when guaranteed O(n log n) performance is needed.",
  "Use it for linked list sorting problems."
]}

whenNotToUse={[
  "Avoid Merge Sort when memory usage is critical.",
  "Do not use it when O(1) extra space sorting is required.",
  "Avoid it for very small datasets where simpler algorithms perform better.",
  "Do not use it when in-place sorting is mandatory."
]}

commonMistakes={[
  "Incorrect merge implementation.",
  "Wrong midpoint calculation.",
  "Forgetting base conditions in recursion.",
  "Using extra memory inefficiently.",
  "Creating off-by-one indexing errors."
]}

interviewTips={[
  "Master the merge process thoroughly.",
  "Understand divide-and-conquer recursion trees.",
  "Know why Merge Sort is stable.",
  "Compare Merge Sort with Quick Sort.",
  "Practice counting inversions using Merge Sort."
]}

relatedTopics={[
  { title: "Quick Sort", path: "/quick-sort-theory" },
  { title: "Heap Sort", path: "/heap-sort-theory" },
  { title: "Recursion", path: "/theory/recursion-trees" },
  { title: "Binary Search", path: "/theory/binary-search" },
  { title: "Dynamic Programming", path: "/theory/dynamic-programming" }
]}
      interviewQuestions={interviewQuestions["Merge Sort"] || []}

      timeComplexityData={[
        { operation: 'Sort', best: 'O(N log N)', average: 'O(N log N)', worst: 'O(N log N)' }
      ]}

      spaceComplexityData={{
        best: 'O(N)',
        average: 'O(N)',
        worst: 'O(N)'
      }}

      complexityGraphData={{
        labels: [10, 50, 100],
        datasets: [
          {
            label: 'O(N log N)',
            data: [33, 282, 664],
            borderColor: '#eab308',
            backgroundColor: '#eab308'
          }
        ]
      }}
      topicIntroduction="Merge Sort is an efficient, stable, comparison-based sorting algorithm that operates on the divide-and-conquer paradigm. It works by recursively splitting an unsorted array into two equal halves until each subarray contains exactly one element (which is inherently sorted). The algorithm then systematically merges those sorted individual pieces back together in a structured fashion, creating larger sorted subarrays until the entire collection is fully rebuilt."

advantages={[
  "It guarantees a highly consistent and completely predictable time complexity of O(n log n) across all cases.",
  "It is a stable sorting algorithm, which ensures that elements with duplicate values maintain their original relative input order.",
  "It is highly optimized for sorting massive datasets that cannot fit entirely into external main RAM memory (External Sorting).",
  "The divide-and-conquer architecture makes it highly receptive to parallel processing configurations.",
  "It works exceptionally well on data structures without constant time index access, like linked lists."
]}

disadvantages={[
  "It is not an in-place sorting algorithm; it requires a temporary auxiliary storage space footprint of O(n) to conduct the merge phase.",
  "The extra memory allocation actions can make it run noticeably slower in practice than Quick Sort for standard, random in-memory arrays.",
  "It completely runs through its entire divide-and-merge process even if the array is already fully sorted from the start.",
  "Implementing it cleanly requires double the array management logic compared to simple algorithms like insertion sort.",
  "For highly memory-constrained embedded systems, the linear O(n) storage overhead can be an immediate dealbreaker."
]}

faqs={[
  {
    question: "Why is Merge Sort important in DSA?",
    answer: "Merge Sort provides the classic, foundational template for understanding recursive divide-and-conquer logic. It teaches how to mathematically isolate individual problem components and safely reconcile them."
  },
  {
    question: "What is the core function of the merge step?",
    answer: "The merge step combines two pre-sorted arrays into a single, fully sorted array. It maintains two pointer tracks at the start of each subarray, compares the values, and copies the smaller item into a temporary holding array step-by-step."
  },
  {
    question: "Why is Merge Sort preferred for sorting Linked Lists?",
    answer: "Linked lists lack direct index access, making pivot operations in Quick Sort highly inefficient. Merge Sort is perfect because it can divide the list in half using slow/fast pointers and merge elements by simply breaking and relinking existing node pointers without creating heavy auxiliary arrays."
  },
  {
    question: "How much total auxiliary space complexity does Merge Sort require?",
    answer: "It requires an auxiliary space complexity of O(n) because it needs to generate temporary placeholder arrays to properly align and sort elements during the tracking merge phase."
  }
]}
    />
  );
}