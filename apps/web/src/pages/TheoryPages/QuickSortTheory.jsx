import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function QuickSortTheory() {
  return <TheoryPageTemplate
  complexityExplanation={{
  time: {
    best: "The best-case time complexity of Quick Sort is O(n log n). This occurs when the chosen pivot divides the array into two nearly equal halves during every partition. Each partition processes all elements once, contributing O(n) work, while the balanced recursive divisions create approximately log₂n levels of recursion. Since every recursion level performs linear work and there are logarithmic levels, the overall complexity becomes O(n log n).",

    average: "The average-case time complexity of Quick Sort is O(n log n). For random input or when a good pivot selection strategy such as random pivot or median-of-three is used, the partitions are usually close to balanced. Although the partitions are not perfectly equal every time, the recursion depth remains close to logarithmic. As a result, Quick Sort performs efficiently for most practical datasets and is considered one of the fastest comparison-based sorting algorithms.",

    worst: "The worst-case time complexity of Quick Sort is O(n²). This happens when the pivot repeatedly becomes the smallest or largest element, causing one partition to contain almost all remaining elements while the other contains very few or none. Such highly unbalanced partitions produce approximately n recursion levels, and each level still performs O(n) partitioning work, resulting in quadratic running time. This situation commonly occurs when the first or last element is always selected as the pivot for an already sorted or reverse sorted array."
  },

  space: {
    best: "The best-case space complexity of Quick Sort is O(log n). When partitions remain balanced, the recursion depth also remains logarithmic. Since each recursive call stores only a few local variables, the recursion stack grows to approximately log₂n levels.",

    average: "The average-case space complexity is O(log n). In most practical situations, the recursive partitions remain reasonably balanced, keeping the recursion depth logarithmic. Unlike Merge Sort, Quick Sort does not require an additional array for merging, making it more memory-efficient.",

    worst: "The worst-case space complexity is O(n). If partitions become highly unbalanced, recursion depth may grow to n levels because each recursive call processes only one fewer element than the previous call. This large recursion stack significantly increases memory usage and is one of the main disadvantages of poor pivot selection."
  }
}}

complexitySummary={{
  performance: `Quick Sort is one of the most widely used comparison-based sorting algorithms because of its excellent average-case performance and practical efficiency. It follows the Divide and Conquer paradigm by selecting a pivot element, partitioning the array into elements smaller and larger than the pivot, and then recursively sorting the resulting partitions. Unlike Merge Sort, Quick Sort performs partitioning directly inside the original array, making it an in-place sorting algorithm.

The efficiency of Quick Sort depends almost entirely on pivot selection. If the pivot divides the array into nearly equal halves, each recursive level processes all n elements once, while the recursion depth remains approximately log₂n. This produces the well-known O(n log n) best and average-case time complexity. Because of its excellent cache locality and low constant factors, Quick Sort is often faster than other O(n log n) algorithms in real-world applications.

However, poor pivot selection can significantly reduce performance. If the pivot repeatedly creates highly unbalanced partitions, the recursion depth increases dramatically and the running time degrades to O(n²). Modern implementations reduce this risk by using randomized pivot selection, median-of-three pivot selection, or hybrid sorting strategies such as IntroSort.

Quick Sort performs particularly well for arrays because partitioning happens in-place and nearby memory locations are accessed frequently, improving cache performance. This practical efficiency explains why many programming language libraries use Quick Sort or Quick Sort–based hybrid algorithms for array sorting despite its theoretical worst-case limitation.`,

  tradeoff: `The biggest advantage of Quick Sort is its excellent practical performance. Although Merge Sort and Heap Sort also achieve O(n log n) average complexity, Quick Sort usually performs fewer memory operations and benefits from superior cache locality. Since partitioning occurs within the original array, data movement is efficient and additional memory allocation is minimized.

The primary trade-off is reliability versus speed. Merge Sort guarantees O(n log n) time regardless of input order, while Quick Sort can degrade to O(n²) if poor pivots are repeatedly selected. Therefore, Quick Sort provides better average performance but weaker worst-case guarantees.

Another advantage is low auxiliary memory. Quick Sort requires only recursion stack space rather than a full temporary array. Balanced recursion results in O(log n) auxiliary space, making it significantly more memory-efficient than Merge Sort, which requires O(n) additional memory. However, extremely unbalanced recursion can increase stack usage to O(n).

Quick Sort is also not a stable sorting algorithm. Equal elements may change their original relative order during partitioning. If stability is important, Merge Sort is generally preferred. Therefore, choosing between Quick Sort, Merge Sort, and Heap Sort depends on the application's priorities, including memory usage, stability, average performance, and worst-case guarantees.`,

  interview: `Quick Sort is one of the most frequently asked sorting algorithms in coding interviews because it combines recursion, partitioning, and divide-and-conquer techniques. A strong explanation should begin by describing how a pivot element is selected and how partitioning places smaller elements to the left and larger elements to the right. Once the pivot reaches its correct position, the same process is recursively applied to both partitions.

When discussing complexity, clearly explain why balanced partitions produce O(n log n) time. Each recursion level performs O(n) partitioning work, and the recursion depth remains approximately log₂n. Then explain why highly unbalanced partitions increase recursion depth to n, producing O(n²) worst-case performance. Connecting complexity directly to partition balance demonstrates a deep understanding of the algorithm.

Interviewers often ask how the worst case can be avoided. Good answers include randomized pivot selection, median-of-three pivot selection, and hybrid algorithms such as IntroSort, which switches to Heap Sort when recursion becomes too deep. Mentioning these optimizations shows knowledge beyond the basic textbook algorithm.

Candidates should also compare Quick Sort with Merge Sort and Heap Sort. Explain that Quick Sort is usually the fastest in practice because of excellent cache locality and low overhead, Merge Sort is stable with guaranteed O(n log n) time but requires O(n) extra memory, and Heap Sort provides guaranteed O(n log n) worst-case performance with O(1) auxiliary space but often performs slower in practice. Demonstrating these comparisons shows a complete understanding of modern sorting algorithms and their real-world applications.`
}}
    title="Quick Sort"
    description="A highly efficient divide-and-conquer sorting algorithm that partitions arrays around a pivot element."
    visualizerRoute="/quick-sort"
    keyPoints={[
      "Choose a pivot element from the array.",
      "Partition the array so smaller elements go left of the pivot.",
      "Place larger elements to the right of the pivot.",
      "Recursively apply Quick Sort to the left subarray.",
      "Recursively apply Quick Sort to the right subarray.",
      "Continue until all subarrays contain zero or one element."
    ]}
    stepByStep={[
      {
        title: "Initial Array",
        description: "Start with an unsorted array. Choose the last element as the pivot.",
        visual: "[10, 80, 30, 90, 40]\nPivot = 40"
      },
      {
        title: "Compare First Element",
        description: "Compare 10 with pivot 40. Since 10 is smaller than 40, keep it on the left side.",
        visual: "[10, 80, 30, 90, 40]\n10 < 40 ✓"
      },
      {
        title: "Compare Second Element",
        description: "Compare 80 with pivot 40. Since 80 is greater than 40, it should remain on the right side.",
        visual: "[10, 80, 30, 90, 40]\n80 > 40 ✓"
      },
      {
        title: "Compare Third Element",
        description: "Compare 30 with pivot 40. Since 30 is smaller than 40, move it to the left partition.",
        visual: "[10, 30, 80, 90, 40]\n30 < 40 ✓"
      },
      {
        title: "Compare Fourth Element",
        description: "Compare 90 with pivot 40. Since 90 is greater than 40, it stays in the right partition.",
        visual: "[10, 30, 80, 90, 40]\n90 > 40 ✓"
      },
      {
        title: "Place Pivot in Correct Position",
        description: "After all comparisons, place the pivot between the smaller and larger elements.",
        visual: "[10, 30, 40, 90, 80]\nPivot 40 is now in its final sorted position."
      },
      {
        title: "Create Left and Right Subarrays",
        description: "The pivot splits the array into two smaller subarrays that can be sorted independently.",
        visual: "Left Subarray  = [10, 30]\nPivot = [40]\nRight Subarray = [90, 80]"
      },
      {
        title: "Sort Left Subarray",
        description: "Apply Quick Sort recursively on the left subarray. It is already sorted.",
        visual: "[10, 30] → [10, 30]"
      },
      {
        title: "Sort Right Subarray",
        description: "Apply Quick Sort recursively on the right subarray. Choose 80 as pivot and partition.",
        visual: "[90, 80]\nPivot = 80\nResult → [80, 90]"
      },
      {
        title: "Combine Results",
        description: "Combine the sorted left subarray, pivot, and sorted right subarray.",
        visual: "[10, 30] + [40] + [80, 90]"
      },
      {
        title: "Final Sorted Array",
        description: "All recursive calls are complete. The array is now fully sorted.",
        visual: "[10, 30, 40, 80, 90]"
      }
    ]}
    codeImplementations={{
      cpp: "int partition(int arr[], int low, int high) {\n  int pivot = arr[high], i = (low - 1);\n  for (int j = low; j <= high - 1; j++) {\n    if (arr[j] < pivot) swap(arr[++i], arr[j]);\n  }\n  swap(arr[i + 1], arr[high]);\n  return (i + 1);\n}\nvoid quickSort(int arr[], int low, int high) {\n  if (low < high) {\n    int pi = partition(arr, low, high);\n    quickSort(arr, low, pi - 1);\n    quickSort(arr, pi + 1, high);\n  }\n}",
      java: "int partition(int arr[], int low, int high) {\n  int pivot = arr[high], i = (low - 1);\n  for (int j = low; j <= high - 1; j++) {\n    if (arr[j] < pivot) { i++; int t = arr[i]; arr[i] = arr[j]; arr[j] = t; }\n  }\n  int t = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = t;\n  return (i + 1);\n}\nvoid quickSort(int arr[], int low, int high) {\n  if (low < high) {\n    int pi = partition(arr, low, high);\n    quickSort(arr, low, pi - 1);\n    quickSort(arr, pi + 1, high);\n  }\n}",
      python: "def partition(arr, low, high):\n  pivot = arr[high]\n  i = low - 1\n  for j in range(low, high):\n    if arr[j] < pivot:\n      i += 1\n      arr[i], arr[j] = arr[j], arr[i]\n  arr[i+1], arr[high] = arr[high], arr[i+1]\n  return i + 1\n\ndef quickSort(arr, low, high):\n  if low < high:\n    pi = partition(arr, low, high)\n    quickSort(arr, low, pi - 1)\n    quickSort(arr, pi + 1, high)",
      c: "#include <stdio.h>\n\nvoid swap(int* a, int* b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint partition(int arr[], int low, int high) {\n    int pivot = arr[high];\n    int i = low - 1;\n\n    for (int j = low; j < high; j++) {\n        if (arr[j] < pivot) {\n            i++;\n            swap(&arr[i], &arr[j]);\n        }\n    }\n\n    swap(&arr[i + 1], &arr[high]);\n    return i + 1;\n}\n\nvoid quickSort(int arr[], int low, int high) {\n    if (low < high) {\n        int pi = partition(arr, low, high);\n\n        quickSort(arr, low, pi - 1);\n        quickSort(arr, pi + 1, high);\n    }\n}"
    }}
    realWorldApplications={[
  "Quick Sort is used in many practical sorting systems because of its excellent average-case performance.",
  "Programming language libraries often use Quick Sort variants for efficient in-memory sorting.",
  "It is useful in systems where fast sorting is needed and extra memory usage should be low.",
  "Quick Sort concepts are used in partition-based problems such as finding the kth smallest or kth largest element."
]}

whenToUse={[
  "Use Quick Sort when fast average-case sorting is required.",
  "Use it when in-place sorting is preferred.",
  "Use it when memory usage should be lower than Merge Sort.",
  "Use it for partition-based problems."
]}

whenNotToUse={[
  "Avoid Quick Sort when stable sorting is required.",
  "Do not use poorly implemented Quick Sort on already sorted data.",
  "Avoid it when worst-case O(n²) performance is unacceptable.",
  "Do not use it when recursion depth may become a serious issue."
]}

commonMistakes={[
  "Choosing a bad pivot repeatedly.",
  "Incorrect partition logic.",
  "Not handling duplicate values properly.",
  "Wrong recursive boundaries.",
  "Forgetting worst-case complexity."
]}

interviewTips={[
  "Understand partitioning very clearly.",
  "Know different pivot selection strategies.",
  "Compare Quick Sort with Merge Sort and Heap Sort.",
  "Mention average-case O(n log n) and worst-case O(n²).",
  "Practice dry running partition logic."
]}

relatedTopics={[
  { title: "Merge Sort", path: "/merge-sort-theory" },
  { title: "Heap Sort", path: "/heap-sort-theory" },
  { title: "Binary Search", path: "/theory/binary-search" },
  { title: "Recursion", path: "/theory/recursion-trees" },
  { title: "Selection Sort", path: "/selection-sort-theory" }
]}

    interviewQuestions={interviewQuestions["Quick Sort"] || []}
    timeComplexityData={[{ operation: 'Sort', best: 'O(N log N)', average: 'O(N log N)', worst: 'O(N^2)' }]}
    spaceComplexityData={{ best: 'O(log N)', average: 'O(log N)', worst: 'O(N)' }}
    complexityGraphData={{ labels: [10, 50, 100], datasets: [{ label: 'O(N log N)', data: [33, 282, 664], borderColor: '#eab308', backgroundColor: '#eab308' }] }}
    topicIntroduction="Quick Sort is a highly efficient, comparison-based sorting algorithm that operates on the divide-and-conquer strategy. It works by selecting a specific element from the array as a 'pivot' and partitioning the remaining elements into two sub-arrays according to whether they are less than or greater than the pivot. The algorithm then recursively sorts these sub-arrays, resulting in an incredibly fast sorted array in practice."

advantages={[
  "It is exceptionally fast in real-world scenarios, outperforming most other O(n log n) algorithms due to excellent cache locality.",
  "It operates in-place, meaning it requires minimal extra memory space overhead of O(log n) for the recursive call stack.",
  "It avoids the heavy array-copying overhead that algorithms like Merge Sort require during execution.",
  "It can be easily tailored to pick different pivot strategies (like randomized pivots) to consistently avoid performance traps.",
  "It forms the algorithmic basis for standard sorting libraries in many modern programming languages."
]}

disadvantages={[
  "Its worst-case time complexity degrades to a slow O(n^2) if the pivot choices are poor (e.g., picking the minimum or maximum element of an already sorted array).",
  "It is an unstable sorting algorithm, which means it can change the relative order of duplicate elements during partitioning swaps.",
  "The heavy reliance on recursion means that highly unbalanced partitions can trigger a stack overflow on massive arrays.",
  "Its performance is highly sensitive to the initial distribution of the input data and the chosen pivot selection method.",
  "Implementing it correctly with strict dual pointers can be tricky and prone to subtle off-by-one index errors."
]}

faqs={[
  {
    question: "Why is Quick Sort important in DSA?",
    answer: "Quick Sort is a classic study in algorithmic efficiency and structural partitioning. It teaches how choosing an effective pivot completely dictates the structural balancing and overall speed of divide-and-conquer workflows."
  },
  {
    question: "How does the partitioning process work in Quick Sort?",
    answer: "The partitioning routine arranges the array such that all elements smaller than the pivot are moved to its left, and all elements larger than the pivot are moved to its right. The pivot then sits in its final, perfectly sorted position."
  },
  {
    question: "How can you prevent the O(n^2) worst-case scenario?",
    answer: "You can drastically minimize the chances of hitting the worst-case scenario by using randomized pivot selection (choosing a random index as pivot) or the Median-of-Three method (using the median of the first, middle, and last elements)."
  },
  {
    question: "Why is Quick Sort preferred over Merge Sort for standard arrays?",
    answer: "Quick Sort works in-place and accesses contiguous memory blocks sequentially, which aligns perfectly with modern CPU caching mechanisms. Merge Sort requires creating entirely new temporary helper arrays, adding massive memory allocation overhead."
  }
]}
  />;
}