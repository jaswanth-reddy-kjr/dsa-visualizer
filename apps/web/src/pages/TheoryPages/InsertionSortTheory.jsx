import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function InsertionSortTheory() {
  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of Insertion Sort is O(n). This occurs when the array is already sorted in ascending order. During each iteration, the current element is compared with the previous element only once and is immediately found to be in its correct position. Since no shifting of elements is required, the algorithm performs only one comparison for each element after the first. As a result, the total number of comparisons grows linearly with the input size, making the algorithm highly efficient for already sorted or nearly sorted data.",

    average: "The average-case time complexity of Insertion Sort is O(n²). In a randomly ordered array, every element is expected to move some distance toward its correct position. For each insertion, several larger elements may need to be shifted to create space for the current element. Although not every element moves to the beginning of the array, the total number of comparisons and shifts grows approximately proportional to n². Therefore, the average performance becomes quadratic as the input size increases.",

    worst: "The worst-case time complexity of Insertion Sort is O(n²). This happens when the input array is sorted in reverse order. Every new element being inserted is smaller than all previously sorted elements, forcing all those elements to shift one position to the right before insertion. As the array size increases, the number of comparisons and shifts increases rapidly, resulting in quadratic running time."
  },

  space: {
    best: "The best-case space complexity of Insertion Sort is O(1). The algorithm performs sorting directly within the original array and requires only a temporary variable to hold the current element during insertion. No additional array or auxiliary data structure proportional to the input size is created.",

    average: "The average-case space complexity remains O(1). Regardless of how many comparisons or shifts are performed, the algorithm continues to use only a fixed number of variables. Since all rearrangement happens inside the original array, memory usage does not grow with the number of elements.",

    worst: "The worst-case space complexity is also O(1). Even when every insertion requires shifting many elements, all operations are performed in-place using constant extra memory. This makes Insertion Sort one of the most memory-efficient comparison-based sorting algorithms."
  }
}}

complexitySummary={{
  performance: `Insertion Sort is a simple comparison-based sorting algorithm that builds the sorted portion of an array one element at a time. It starts by assuming that the first element is already sorted. Then, for every remaining element, it compares that element with the already sorted portion and inserts it into its correct position by shifting larger elements one position to the right.

The algorithm performs exceptionally well for small datasets and nearly sorted arrays. If the array is already sorted, each element requires only one comparison before being placed in its correct position. This gives a best-case time complexity of O(n), making Insertion Sort adaptive. Unlike Bubble Sort, which may still perform unnecessary comparisons, Insertion Sort immediately recognizes that elements are already correctly positioned.

For randomly ordered arrays, elements usually need to move several positions before reaching their correct location. This causes multiple comparisons and shifts during each insertion. Consequently, the average running time becomes O(n²). In the worst case, when the array is completely reverse sorted, every new element must move to the beginning of the sorted portion. This requires the maximum number of comparisons and shifts, resulting in O(n²) time complexity.

Although Insertion Sort is inefficient for very large datasets, it performs surprisingly well for small arrays because of its low constant factors and simple implementation. Many highly optimized sorting algorithms such as TimSort and IntroSort switch to Insertion Sort for very small partitions because its practical performance often exceeds more complex algorithms on tiny datasets.`,

  tradeoff: `The main advantage of Insertion Sort is its simplicity and excellent performance on nearly sorted data. Since it inserts elements directly into their correct position, only a few comparisons and shifts are required when the input is already almost sorted. This adaptive behavior makes it much more efficient than Bubble Sort for partially ordered datasets.

Another important advantage is its constant auxiliary space. Insertion Sort performs all operations inside the original array and requires only a single temporary variable during insertion. Therefore, the auxiliary space complexity remains O(1), making it suitable for memory-constrained environments.

However, this memory efficiency comes at the cost of quadratic time complexity for large unsorted arrays. Every insertion may require shifting many elements, causing the running time to increase rapidly as the input grows. Algorithms such as Merge Sort, Heap Sort, and Quick Sort are generally preferred for large datasets because they achieve O(n log n) performance.

Insertion Sort is also a stable sorting algorithm because equal elements maintain their original relative order. Stability becomes important when sorting records using multiple keys. Combined with its adaptive nature and in-place implementation, this makes Insertion Sort valuable despite its poor worst-case complexity.`,

  interview: `Insertion Sort is one of the most frequently discussed introductory sorting algorithms in technical interviews because it demonstrates important concepts such as comparisons, shifting, stability, adaptiveness, and in-place sorting. Interviewers often ask candidates to explain why the algorithm is adaptive and why its best-case complexity is O(n).

A strong interview explanation should clearly describe that the algorithm maintains a sorted portion on the left and repeatedly inserts the next element into its correct position. Instead of swapping repeatedly like Bubble Sort, Insertion Sort shifts larger elements one position to the right until the correct location is found. This shifting process is the key characteristic that differentiates it from many other sorting algorithms.

When discussing complexity, explain that the best case occurs when no shifting is required, resulting in O(n) time. The average and worst cases become O(n²) because each insertion may require moving many elements. Also mention that the algorithm uses O(1) auxiliary space because sorting happens directly inside the original array.

Interviewers may also ask where Insertion Sort is used in practice. A good answer is that modern hybrid sorting algorithms often switch to Insertion Sort for very small partitions because its overhead is extremely low and its performance is excellent on nearly sorted data. Mentioning stability, adaptiveness, and in-place sorting demonstrates a complete understanding of the algorithm beyond simply memorizing its complexity.`
}}
      title="Insertion Sort"
      description="A simple sorting algorithm that builds the final sorted array one element at a time, similar to sorting playing cards in hand."
      visualizerRoute="/insertion-sort"

      algorithm={[
        "Start with the second element assuming first element is sorted.",
        "Pick the current element as the key.",
        "Compare key with elements before it.",
        "Shift all larger elements one position to the right.",
        "Find the correct position for the key.",
        "Insert the key into its correct position.",
        "Repeat for all remaining elements.",
        "Maintain a sorted subarray on the left side.",
        "Grow the sorted portion step by step.",
        "Stop when entire array is sorted."
      ]}

      stepByStep={[
        {
          title: "Start with First Element",
          description: "Consider first element as already sorted.",
          visual: "[5, 2, 4, 6]"
        },
        {
          title: "Pick Second Element",
          description: "Take 2 as the key element.",
          visual: "Key = 2"
        },
        {
          title: "Compare with Previous",
          description: "Compare 2 with 5.",
          visual: "5 > 2 → shift 5"
        },
        {
          title: "Insert Key",
          description: "Insert 2 at correct position.",
          visual: "[2, 5, 4, 6]"
        },
        {
          title: "Next Key",
          description: "Pick next element 4.",
          visual: "Key = 4"
        },
        {
          title: "Shift Elements",
          description: "Shift 5 to right.",
          visual: "[2, 5, 5, 6]"
        },
        {
          title: "Insert 4",
          description: "Place 4 in correct position.",
          visual: "[2, 4, 5, 6]"
        },
        {
          title: "Next Element",
          description: "Pick last element 6.",
          visual: "Key = 6"
        },
        {
          title: "Already Sorted",
          description: "6 is already in correct position.",
          visual: "[2, 4, 5, 6]"
        },
        {
          title: "Final Sorted Array",
          description: "Array is fully sorted.",
          visual: "[2, 4, 5, 6]"
        }
      ]}

      codeImplementations={{
        cpp: `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;

        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }
}`,

        java: `void insertionSort(int arr[]) {
    int n = arr.length;

    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;

        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }
}`,

        python: `def insertionSort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1

        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1

        arr[j + 1] = key`,

        c: `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;

        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }
}`
      }}
      realWorldApplications={[
  "Heaps are widely used to implement Priority Queues in operating systems and scheduling systems.",
  "Search engines and recommendation systems use heaps to find top-k results efficiently.",
  "Heaps are used in graph algorithms such as Dijkstra's Algorithm and Prim's Algorithm.",
  "Real-time event processing systems use heaps to process highest-priority tasks first."
]}

whenToUse={[
  "Use Heaps when repeatedly accessing the minimum or maximum element.",
  "Use them when implementing Priority Queues.",
  "Use Heaps for Top-K problems.",
  "Use them in graph algorithms requiring efficient priority management."
]}

whenNotToUse={[
  "Do not use Heaps when sorted traversal is frequently required.",
  "Avoid them when direct searching is more important than min/max access.",
  "Do not use Heaps when balanced trees provide better functionality.",
  "Avoid unnecessary heap operations on small datasets."
]}

commonMistakes={[
  "Confusing Min Heap and Max Heap behavior.",
  "Incorrect parent-child index calculations.",
  "Forgetting heapify after insertion or deletion.",
  "Using heaps when a simple array is sufficient.",
  "Not understanding heap property maintenance."
]}

interviewTips={[
  "Master heap insertion and deletion operations.",
  "Understand heapify thoroughly.",
  "Practice Top-K and Priority Queue problems.",
  "Know how heaps are represented using arrays.",
  "Compare Heaps with BSTs and Sorted Arrays."
]}

relatedTopics={[
  { title: "Heap Sort", path: "/heap-sort-theory" },
  { title: "Dijkstra's Algorithm", path: "/dijkstra-theory" },
  { title: "Graph", path: "/theory/graph" },
  { title: "Priority Queue", path: "/theory/heap" },
  { title: "Binary Tree", path: "/theory/binary-tree" }
]}
      interviewQuestions={interviewQuestions["Insertion Sort"] || []}

      timeComplexityData={[
        { operation: 'Sort', best: 'O(N)', average: 'O(N^2)', worst: 'O(N^2)' }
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
            label: 'O(N^2)',
            data: [100, 2500, 10000],
            borderColor: '#ef4444',
            backgroundColor: '#ef4444'
          }
        ]
      }}
      topicIntroduction="Insertion Sort is a simple, intuitive comparison-based sorting algorithm that builds the final sorted array one element at a time. It works similarly to the way you might sort a hand of playing cards: the array is virtually split into a sorted region and an unsorted region. Elements from the unsorted section are picked one by one and inserted into their exact relative position within the sorted section, shifting larger elements out of the way as needed."

advantages={[
  "It is highly efficient for small datasets where advanced algorithm overhead isn't justified.",
  "It is an adaptive algorithm, meaning it runs incredibly fast if the input dataset is already mostly or fully sorted.",
  "It is a stable sorting algorithm, preserving the original relative order of equal items.",
  "It operates completely in-place, using a constant auxiliary memory footprint of O(1).",
  "It can sort a streaming data feed continuously as items arrive, without needing the full dataset up front."
]}

disadvantages={[
  "It performs poorly on large datasets due to its average and worst-case time complexity of O(n^2).",
  "It involves a high number of element-shifting actions inside the array, which burns processing cycles.",
  "It scales quadratically, making it completely unfeasible for sorting modern database-scale workloads.",
  "It moves elements by only one position at a time during the inner shift routine, lacking long-range jumps.",
  "Advanced divide-and-conquer alternatives like Quick Sort or Merge Sort thoroughly outperform it as array sizes grow."
]}

faqs={[
  {
    question: "Why is Insertion Sort important in DSA?",
    answer: "It provides a clear model of incremental problem-solving. It is also an essential practical optimization brick, used as the fallback routine for quick sort or merge sort when sub-arrays shrink to a small size."
  },
  {
    question: "What is the best-case time complexity of Insertion Sort?",
    answer: "The best-case time complexity is O(n), which happens when the array is already fully sorted. The inner loop condition fails immediately on each element, requiring only a single comparison per item."
  },
  {
    question: "How does Insertion Sort differ from Selection Sort?",
    answer: "Selection Sort searches the unsorted pool for the minimum element and swaps it to the front. Insertion Sort takes the next immediate unsorted element and scans backward into the sorted pool to find its correct home, shifting elements as it goes."
  },
  {
    question: "Why is Insertion Sort considered stable?",
    answer: "Because when it encounters an element equal to an item already in the sorted section, it places the new element immediately after the identical item rather than jumping past it, preserving their original order."
  }
]}
    />
  );
}