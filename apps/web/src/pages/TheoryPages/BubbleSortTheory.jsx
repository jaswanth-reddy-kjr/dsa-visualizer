import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function BubbleSortTheory() {
  return <TheoryPageTemplate
  complexityExplanation={{
  time: {
    best: "The best-case time complexity of Bubble Sort is O(n) when the array is already sorted and the optimized version uses a swapped flag. During the first pass, the algorithm compares adjacent elements and finds that no swaps are needed. Since the swapped flag remains false, the algorithm stops early instead of performing unnecessary remaining passes.",
    average: "The average-case time complexity of Bubble Sort is O(n²). For a randomly arranged array, the algorithm repeatedly compares adjacent elements and swaps them if they are in the wrong order. Multiple passes are required because each pass moves only one large element toward its correct position. As the number of elements increases, the number of comparisons grows quadratically.",
    worst: "The worst-case time complexity of Bubble Sort is O(n²). This happens when the array is sorted in reverse order. In that case, almost every adjacent pair must be swapped, and the algorithm needs many passes to move each element to its correct position. The number of comparisons and swaps becomes very high."
  },
  space: {
    best: "The best-case space complexity of Bubble Sort is O(1) because it sorts the array in-place. Even when the array is already sorted, the algorithm only uses a few temporary variables such as loop counters and a swapped flag.",
    average: "The average-case space complexity is O(1) because Bubble Sort does not create any extra array or data structure. It repeatedly swaps adjacent elements inside the original array. The memory usage remains constant regardless of input size.",
    worst: "The worst-case space complexity is also O(1). Even when the array is reverse sorted and many swaps are required, those swaps are performed in-place using only a temporary variable. Therefore, Bubble Sort is memory-efficient even though it is not time-efficient."
  }
}}

complexitySummary={{
  performance: `Bubble Sort is one of the simplest sorting algorithms. It works by repeatedly comparing adjacent elements and swapping them if they are in the wrong order. After each pass, the largest unsorted element moves toward its correct position at the end of the array. This repeated movement is why the algorithm is called Bubble Sort.

The best case occurs when the array is already sorted and the optimized version uses a swapped flag. In that situation, Bubble Sort can finish after one pass because no swaps are performed. This gives O(n) best-case time complexity. Without the swapped flag optimization, even a sorted array would still go through unnecessary passes and take O(n²) time.

The average and worst-case time complexities are O(n²) because the algorithm uses nested passes and repeated adjacent comparisons. For large arrays, this becomes inefficient very quickly. If the array is reverse sorted, Bubble Sort performs the maximum number of swaps, making the worst case especially slow.

Bubble Sort is mainly used for learning rather than real-world high-performance sorting. It helps beginners understand comparisons, swaps, loops, in-place sorting, and optimization through early stopping. However, for large datasets, algorithms like Merge Sort, Quick Sort, or Heap Sort are much better choices.`,

  tradeoff: `The biggest advantage of Bubble Sort is simplicity and constant extra space. It sorts the array in-place, which means it does not require another array proportional to input size. The auxiliary space complexity is O(1), making it memory-efficient.

However, this memory efficiency comes with poor time performance. Bubble Sort may perform many comparisons and swaps, especially when the input is randomly arranged or reverse sorted. For n elements, the number of comparisons grows roughly with n², which makes the algorithm unsuitable for large inputs.

Another trade-off is that Bubble Sort can be adaptive if the swapped flag optimization is used. An adaptive algorithm performs better when the input is already partially sorted. In such cases, Bubble Sort may stop earlier than expected. But even with this optimization, its average and worst-case performance remain O(n²).

Bubble Sort is also stable because equal elements do not need to be swapped. Stability means that equal elements keep their original relative order. This can be useful in some sorting contexts, but Bubble Sort is rarely chosen only for stability because other stable algorithms such as Merge Sort are much more efficient.`,

  interview: `In interviews, Bubble Sort is usually asked to test basic understanding of sorting, loops, swapping, and time complexity. You should explain that the algorithm compares adjacent elements and pushes the largest unsorted element to the end after each pass.

When discussing complexity, clearly mention the difference between normal Bubble Sort and optimized Bubble Sort. Normal Bubble Sort has O(n²) time even for sorted input, while optimized Bubble Sort with a swapped flag has O(n) best-case time. This distinction shows deeper understanding.

A strong Bubble Sort explanation should include why the average and worst cases are O(n²), why the space complexity is O(1), and why the algorithm is stable. You should also mention that Bubble Sort is not preferred for large datasets because it performs too many comparisons and swaps.

Bubble Sort is important for beginners because it builds the foundation for understanding sorting mechanics. Even though it is inefficient, learning it helps students compare simple sorting algorithms like Selection Sort and Insertion Sort and understand why advanced sorting algorithms are necessary.`
}}
    title="Bubble Sort"
    description="The simplest sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order."
    visualizerRoute="/bubble-sort"
    algorithm={[
      "Start from the first element of the array.",
      "Compare the current element with the adjacent element.",
      "If the left element is greater than the right element, swap them.",
      "Move to the next pair of adjacent elements.",
      "Continue until the end of the array is reached.",
      "After the first pass, the largest element moves to its correct position.",
      "Repeat the process for the remaining unsorted part of the array.",
      "Ignore the elements already placed in their correct positions.",
      "Continue performing passes until no swaps are required.",
      "When no swaps occur in a complete pass, the array is sorted."
    ]}
    stepByStep={[
      {
        title: "Initial Unsorted Array",
        description: "Start with an unsorted array.",
        visual: "[5, 3, 8, 4, 2]"
      },
      {
        title: "Compare First Pair",
        description: "Compare 5 and 3. Since 5 is greater than 3, swap them.",
        visual: "[3, 5, 8, 4, 2]"
      },
      {
        title: "Compare Next Pair",
        description: "Compare 5 and 8. No swap is needed because they are already in order.",
        visual: "[3, 5, 8, 4, 2]"
      },
      {
        title: "Compare Third Pair",
        description: "Compare 8 and 4. Swap because 8 is greater than 4.",
        visual: "[3, 5, 4, 8, 2]"
      },
      {
        title: "Compare Fourth Pair",
        description: "Compare 8 and 2. Swap because 8 is greater than 2.",
        visual: "[3, 5, 4, 2, 8]\n8 is now fixed."
      },
      {
        title: "Second Pass Begins",
        description: "Repeat the process for the remaining unsorted portion.",
        visual: "[3, 5, 4, 2, 8]"
      },
      {
        title: "Swap 5 and 4",
        description: "Compare 5 and 4. Swap them.",
        visual: "[3, 4, 5, 2, 8]"
      },
      {
        title: "Swap 5 and 2",
        description: "Compare 5 and 2. Swap them.",
        visual: "[3, 4, 2, 5, 8]\n5 is now fixed."
      },
      {
        title: "Third Pass",
        description: "Continue sorting the remaining unsorted elements.",
        visual: "[3, 4, 2, 5, 8]"
      },
      {
        title: "Swap 4 and 2",
        description: "Compare 4 and 2. Swap them.",
        visual: "[3, 2, 4, 5, 8]"
      },
      {
        title: "Final Pass",
        description: "Compare 3 and 2. Swap them to complete sorting.",
        visual: "[2, 3, 4, 5, 8]"
      },
      {
        title: "Array Sorted",
        description: "No more swaps are needed. The array is completely sorted.",
        visual: "[2, 3, 4, 5, 8] ✓"
      }
    ]}
    codeImplementations={{
      cpp: `#include <iostream>
using namespace std;

void bubbleSort(int arr[], int n) {
    for(int i = 0; i < n - 1; i++) {
        for(int j = 0; j < n - i - 1; j++) {
            if(arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}

int main() {
    int arr[] = {5, 3, 8, 4, 2};
    int n = sizeof(arr) / sizeof(arr[0]);

    bubbleSort(arr, n);

    for(int i = 0; i < n; i++)
        cout << arr[i] << " ";

    return 0;
}`,

      java: `class BubbleSort {
    static void bubbleSort(int arr[]) {
        int n = arr.length;

        for(int i = 0; i < n - 1; i++) {
            for(int j = 0; j < n - i - 1; j++) {
                if(arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }

    public static void main(String[] args) {
        int arr[] = {5, 3, 8, 4, 2};

        bubbleSort(arr);

        for(int num : arr)
            System.out.print(num + " ");
    }
}`,

      python: `def bubble_sort(arr):
    n = len(arr)

    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]

arr = [5, 3, 8, 4, 2]
bubble_sort(arr)

print(arr)`,

      c: `#include <stdio.h>

void bubbleSort(int arr[], int n) {
    for(int i = 0; i < n - 1; i++) {
        for(int j = 0; j < n - i - 1; j++) {
            if(arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}

int main() {
    int arr[] = {5, 3, 8, 4, 2};
    int n = sizeof(arr) / sizeof(arr[0]);

    bubbleSort(arr, n);

    for(int i = 0; i < n; i++)
        printf("%d ", arr[i]);

    return 0;
}`
    }}
    realWorldApplications={[
  "Bubble Sort is mainly used for educational purposes to teach sorting fundamentals and swapping techniques.",
  "It helps beginners understand array traversal, comparisons, and sorting logic.",
  "Bubble Sort can be useful when the dataset is very small and simplicity is more important than performance.",
  "It is often used in academic demonstrations and visualization tools to explain sorting concepts."
]}

whenToUse={[
  "Use Bubble Sort when learning sorting algorithms for the first time.",
  "Use it when the input size is extremely small.",
  "Use it when code simplicity is more important than efficiency.",
  "Use the optimized version when the array is nearly sorted."
]}

whenNotToUse={[
  "Do not use Bubble Sort for large datasets.",
  "Avoid it in competitive programming when faster algorithms are available.",
  "Do not use it when O(N log N) algorithms such as Merge Sort or Quick Sort are more suitable.",
  "Avoid Bubble Sort in performance-critical applications."
]}

commonMistakes={[
  "Forgetting to reduce the comparison range after each pass.",
  "Not using the swapped flag optimization.",
  "Using incorrect loop boundaries.",
  "Confusing Bubble Sort with Selection Sort.",
  "Ignoring its poor worst-case performance."
]}

interviewTips={[
  "Explain how the largest element moves to the end after each pass.",
  "Mention the optimized version using a swapped flag.",
  "Discuss why Bubble Sort is rarely used in production systems.",
  "Clearly state the O(N²) time complexity.",
  "Compare Bubble Sort with Selection Sort and Insertion Sort."
]}

relatedTopics={[
  { title: "Selection Sort", path: "/selection-sort-theory" },
  { title: "Insertion Sort", path: "/insertion-sort-theory" },
  { title: "Merge Sort", path: "/merge-sort-theory" },
  { title: "Quick Sort", path: "/quick-sort-theory" },
  { title: "Heap Sort", path: "/heap-sort-theory" }
]}
    interviewQuestions={interviewQuestions["Bubble Sort"] || []}
    timeComplexityData={[{ operation: 'Sort', best: 'O(N)', average: 'O(N^2)', worst: 'O(N^2)' }]}
    spaceComplexityData={{ best: 'O(1)', average: 'O(1)', worst: 'O(1)' }}
    complexityGraphData={{ labels: [10, 50, 100], datasets: [{ label: 'O(N^2)', data: [100, 2500, 10000], borderColor: '#ef4444', backgroundColor: '#ef4444' }] }}
    topicIntroduction="Bubble Sort is a simple, comparison-based sorting algorithm that works by repeatedly stepping through the list, comparing adjacent elements, and swapping them if they are in the wrong order. This pass-through process is repeated until the entire list is sorted. The algorithm gets its name because smaller or larger elements 'bubble' to the top of the list with each iteration, making it an excellent introductory concept for understanding sorting logic."

advantages={[
  "It is extremely simple to understand and implement, making it ideal for beginners.",
  "It is an in-place sorting algorithm, requiring a constant memory space overhead of O(1).",
  "It is a stable sort, meaning it preserves the original relative order of equal elements.",
  "It can be optimized to stop early if the array becomes sorted before finishing all passes.",
  "It requires zero complex data structures or advanced pointer manipulations to execute."
]}

disadvantages={[
  "It is highly inefficient for large datasets, with an average and worst-case time complexity of O(n^2).",
  "It performs a massive number of unnecessary element swaps, which slows down execution significantly.",
  "It scales poorly compared to advanced sorting algorithms like Merge Sort or Quick Sort.",
  "It moves elements by only one position at a time, making it slow at handling elements that are far from their correct spot.",
  "Even when optimized, its practical real-world use cases are virtually nonexistent outside of teaching."
]}

faqs={[
  {
    question: "Why is Bubble Sort important in DSA?",
    answer: "Bubble Sort is important because it introduces the core mechanics of array manipulation, loops, and conditional swaps. It provides a baseline performance metric to appreciate why faster algorithms are necessary."
  },
  {
    question: "What is the best-case time complexity of optimized Bubble Sort?",
    answer: "The best-case time complexity is O(n), which happens when the array is already fully sorted and the algorithm is optimized with a flag to break early after the first pass."
  },
  {
    question: "What does it mean that Bubble Sort is a stable sort?",
    answer: "It means that if two elements have the same value, their relative order in the sorted output will be exactly the same as it was in the original unsorted input."
  },
  {
    question: "How does the early-stop optimization work in Bubble Sort?",
    answer: "By tracking whether any swaps occurred during a pass using a boolean flag. If a full pass completes without a single swap, it means the array is sorted, and the outer loop can exit immediately."
  }
]}
  />;
}