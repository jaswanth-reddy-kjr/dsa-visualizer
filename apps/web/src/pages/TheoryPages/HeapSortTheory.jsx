import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function HeapSortTheory() {
  return <TheoryPageTemplate
  complexityExplanation={{
  time: {
    best: "The best-case time complexity of Heap Sort is O(n log n). Unlike Bubble Sort or Insertion Sort, Heap Sort always builds a heap and repeatedly extracts the maximum or minimum element regardless of the initial order of the input. Even if the array is already sorted, the same heap construction and heapify operations must still be performed.",
    average: "The average-case time complexity is O(n log n). Heap construction takes O(n), and each extraction of the root element requires heapify, which takes O(log n). Since this operation is repeated for all elements, the overall complexity remains O(n log n).",
    worst: "The worst-case time complexity is also O(n log n). Heap Sort does not depend on input arrangement because every element participates in heap construction and extraction. This guaranteed upper bound makes Heap Sort reliable for performance-critical applications where consistent execution time is important."
  },
  space: {
    best: "The best-case space complexity is O(1) because Heap Sort performs sorting in-place. The heap is built inside the original array without allocating another array proportional to input size. Only a few temporary variables are required for swapping and indexing.",
    average: "The average-case space complexity remains O(1). Heap Sort continuously rearranges elements inside the same array. No additional storage proportional to the input size is required, making it a memory-efficient comparison sort.",
    worst: "The worst-case space complexity is O(1). Regardless of input arrangement, Heap Sort performs all heap operations directly inside the original array. Some recursive implementations of heapify may use O(log n) recursion stack space, but iterative implementations maintain constant auxiliary memory."
  }
}}

complexitySummary={{
  performance: `Heap Sort is a comparison-based sorting algorithm that uses the Binary Heap data structure. The algorithm first converts the array into a max heap so that the largest element appears at the root. It then repeatedly swaps the root with the last unsorted element, reduces the heap size, and restores the heap property through heapify. This process continues until the entire array becomes sorted.

One of the biggest strengths of Heap Sort is that its time complexity remains O(n log n) in the best, average, and worst cases. Unlike Quick Sort, whose worst case can degrade to O(n²), Heap Sort always provides predictable performance. This consistency makes it attractive for systems where guaranteed execution time is more important than average-case speed.

Heap construction itself requires only O(n) time, which is more efficient than repeatedly inserting elements into an empty heap. After the heap is built, each extraction requires O(log n), and this operation is performed n times. Combining these operations gives the overall O(n log n) complexity.

Although Heap Sort is efficient, it generally performs more comparisons than Quick Sort in practice because of frequent heapify operations. Therefore, many standard libraries prefer Quick Sort or hybrid algorithms for average performance, while Heap Sort remains valuable when worst-case guarantees are important.`,

  tradeoff: `The primary advantage of Heap Sort is its combination of O(n log n) worst-case performance and O(1) auxiliary space. Unlike Merge Sort, which requires additional memory proportional to the input size, Heap Sort performs sorting directly inside the original array. This makes it an excellent choice when memory usage is limited.

However, Heap Sort is not a stable sorting algorithm. Equal elements may change their relative order during heap operations. If stability is required, Merge Sort is often preferred even though it requires additional memory.

Another trade-off involves cache performance. Heap operations access elements at different locations within the array, which can reduce cache efficiency compared with algorithms like Quick Sort that often process nearby elements. As a result, Quick Sort frequently performs faster in real-world applications despite having the same average time complexity.

Heap Sort is therefore chosen when guaranteed O(n log n) performance and low memory usage are more important than stability or practical average-case speed. Understanding these trade-offs helps developers select the most appropriate sorting algorithm for different applications.`,

  interview: `Heap Sort is a common interview topic because it combines heap concepts with sorting algorithms. Candidates should first explain what a Binary Heap is and why the largest element always appears at the root of a max heap. The explanation should then describe the two main phases: heap construction and repeated extraction with heapify.

When discussing complexity, mention that heap construction takes O(n), while each heapify operation takes O(log n). Since heapify is performed for each extracted element, the total complexity becomes O(n log n). Unlike Quick Sort, this complexity remains the same even in the worst case.

Interviewers also expect candidates to compare Heap Sort with Merge Sort and Quick Sort. Heap Sort is in-place like Quick Sort but has a guaranteed O(n log n) worst case. However, it is not stable and often performs slower than Quick Sort because of heap maintenance overhead.

A strong interview answer should also mention practical applications of heaps, such as priority queues, scheduling systems, Dijkstra's Algorithm, and task management. Understanding the relationship between Binary Heap and Heap Sort demonstrates a solid grasp of heap-based algorithms beyond simple sorting.`
}}
    title="Heap Sort"
    description="A comparison-based sorting algorithm that uses a binary heap data structure to build a sorted array."
    visualizerRoute="/heap-sort"
    algorithm={[
      "Build a Max Heap from the given unsorted array.",
      "Ensure the root node contains the largest element.",
      "Swap the root element with the last element of the heap.",
      "Reduce the heap size by one.",
      "Restore the Max Heap property using heapify.",
      "Move the next largest element to the root.",
      "Again swap the root with the last unsorted element.",
      "Repeat heapify after every extraction.",
      "Continue until only one element remains in the heap.",
      "The array becomes completely sorted in ascending order."
    ]}
    stepByStep={[
      {
        title: "Initial Unsorted Array",
        description: "Start with an unsorted array that needs to be sorted.",
        visual: "[4, 10, 3, 5, 1]"
      },
      {
        title: "Represent as Binary Tree",
        description: "Treat the array as a complete binary tree.",
        visual: "        4\n      /   \\\n    10     3\n   /  \\\n  5    1"
      },
      {
        title: "Build Max Heap",
        description: "Heapify all non-leaf nodes so every parent becomes larger than its children.",
        visual: "        10\n      /    \\\n     5      3\n    / \\\n   4   1"
      },
      {
        title: "Largest Element at Root",
        description: "The root of the Max Heap always contains the largest element.",
        visual: "Root = 10"
      },
      {
        title: "Swap Root with Last Element",
        description: "Move the largest element to its correct final position.",
        visual: "[1, 5, 3, 4, 10]"
      },
      {
        title: "Reduce Heap Size",
        description: "Exclude the last element because it is already sorted.",
        visual: "Heap Size = 4\nSorted Part = [10]"
      },
      {
        title: "Heapify Again",
        description: "Restore the Max Heap property in the remaining heap.",
        visual: "        5\n      /   \\\n     4     3\n    /\n   1"
      },
      {
        title: "Extract Next Maximum",
        description: "Swap the root with the last element of the current heap.",
        visual: "[1, 4, 3, 5, 10]"
      },
      {
        title: "Repeat Process",
        description: "Continue extracting maximum elements and heapifying.",
        visual: "[1, 3, 4, 5, 10]"
      },
      {
        title: "Sorted Array Obtained",
        description: "After all extractions, the array becomes completely sorted.",
        visual: "[1, 3, 4, 5, 10]"
      }
    ]}
    codeImplementations={{
      cpp: `#include <iostream>
using namespace std;

void heapify(int arr[], int n, int i) {

    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if(left < n && arr[left] > arr[largest])
        largest = left;

    if(right < n && arr[right] > arr[largest])
        largest = right;

    if(largest != i) {

        swap(arr[i], arr[largest]);

        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {

    for(int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    for(int i = n - 1; i > 0; i--) {

        swap(arr[0], arr[i]);

        heapify(arr, i, 0);
    }
}`,

      java: `class HeapSort {

    void heapify(int arr[], int n, int i) {

        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if(left < n && arr[left] > arr[largest])
            largest = left;

        if(right < n && arr[right] > arr[largest])
            largest = right;

        if(largest != i) {

            int temp = arr[i];
            arr[i] = arr[largest];
            arr[largest] = temp;

            heapify(arr, n, largest);
        }
    }

    void heapSort(int arr[]) {

        int n = arr.length;

        for(int i = n / 2 - 1; i >= 0; i--)
            heapify(arr, n, i);

        for(int i = n - 1; i > 0; i--) {

            int temp = arr[0];
            arr[0] = arr[i];
            arr[i] = temp;

            heapify(arr, i, 0);
        }
    }
}`,

      python: `def heapify(arr, n, i):

    largest = i
    left = 2 * i + 1
    right = 2 * i + 2

    if left < n and arr[left] > arr[largest]:
        largest = left

    if right < n and arr[right] > arr[largest]:
        largest = right

    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)

def heapSort(arr):

    n = len(arr)

    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)

    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)`,

      c: `#include <stdio.h>

void swap(int *a, int *b) {

    int temp = *a;
    *a = *b;
    *b = temp;
}

void heapify(int arr[], int n, int i) {

    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if(left < n && arr[left] > arr[largest])
        largest = left;

    if(right < n && arr[right] > arr[largest])
        largest = right;

    if(largest != i) {

        swap(&arr[i], &arr[largest]);

        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {

    for(int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    for(int i = n - 1; i > 0; i--) {

        swap(&arr[0], &arr[i]);

        heapify(arr, i, 0);
    }
}`
    }}
    realWorldApplications={[
  "Heap Sort is used in systems where guaranteed O(n log n) performance is required.",
  "Priority queue implementations rely heavily on heap structures.",
  "Operating systems use heaps for task scheduling and resource management.",
  "Heap-based techniques are common in real-time systems and event processing."
]}

whenToUse={[
  "Use Heap Sort when consistent O(n log n) performance is needed.",
  "Use it when memory efficiency is important because it sorts in-place.",
  "Use Heap Sort when working with heap-based data structures.",
  "Use it when worst-case guarantees are required."
]}

whenNotToUse={[
  "Do not use Heap Sort when stability is required.",
  "Avoid it when Quick Sort performs better in practice.",
  "Do not use Heap Sort for very small datasets.",
  "Avoid it when preserving original order of equal elements matters."
]}

commonMistakes={[
  "Building the heap incorrectly.",
  "Confusing max-heap and min-heap behavior.",
  "Forgetting to reduce heap size after extraction.",
  "Incorrect heapify implementation.",
  "Misunderstanding Heap Sort stability."
]}

interviewTips={[
  "Understand heap construction thoroughly.",
  "Be able to explain heapify step by step.",
  "Know why Heap Sort is not stable.",
  "Compare Heap Sort with Quick Sort and Merge Sort.",
  "Practice heap-based coding problems."
]}

relatedTopics={[
  { title: "Heap", path: "/heap-theory" },
  { title: "Priority Queue", path: "/heap-theory" },
  { title: "Quick Sort", path: "/quick-sort-theory" },
  { title: "Merge Sort", path: "/merge-sort-theory" },
  { title: "Selection Sort", path: "/selection-sort-theory" }
]}
    interviewQuestions={interviewQuestions["Heap Sort"] || []}
    timeComplexityData={[{ operation: 'Sort', best: 'O(N log N)', average: 'O(N log N)', worst: 'O(N log N)' }]}
    spaceComplexityData={{ best: 'O(1)', average: 'O(1)', worst: 'O(1)' }}
    complexityGraphData={{ labels: [10, 50, 100], datasets: [{ label: 'O(N log N)', data: [33, 282, 664], borderColor: '#eab308', backgroundColor: '#eab308' }] }}
  />;
}