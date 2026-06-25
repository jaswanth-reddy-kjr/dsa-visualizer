import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function SelectionSortTheory() {
  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of Selection Sort is O(n²). Even if the array is already completely sorted, the algorithm still scans the remaining unsorted portion during every iteration to verify that the current element is the smallest. Unlike Bubble Sort or Insertion Sort, Selection Sort cannot stop early because it has no mechanism to detect that the array is already sorted. As a result, the number of comparisons remains the same regardless of the input order.",

    average: "The average-case time complexity of Selection Sort is O(n²). For each position in the array, the algorithm searches the remaining unsorted portion to find the smallest element. This requires approximately n + (n−1) + (n−2) + ... + 1 comparisons, which simplifies to quadratic complexity. The number of swaps remains relatively small, but comparisons dominate the running time.",

    worst: "The worst-case time complexity of Selection Sort is O(n²). Even if the array is reverse sorted or randomly ordered, the algorithm must still scan the entire unsorted portion to locate the minimum element during every iteration. Since the number of comparisons never changes, the worst-case performance is identical to the best and average cases."
  },

  space: {
    best: "The best-case space complexity of Selection Sort is O(1). The algorithm sorts the array in-place and requires only a few temporary variables for storing the current minimum index and performing swaps. No additional array proportional to the input size is created.",

    average: "The average-case space complexity remains O(1). Regardless of how many comparisons are performed, Selection Sort continues to use only constant auxiliary memory. All operations occur directly within the original array.",

    worst: "The worst-case space complexity is also O(1). Even when the array requires the maximum number of comparisons, the algorithm still performs sorting in-place using only a small number of temporary variables. Therefore, auxiliary memory remains constant."
  }
}}

complexitySummary={{
  performance: `Selection Sort is a simple comparison-based sorting algorithm that repeatedly selects the smallest element from the unsorted portion of the array and places it in its correct position. Instead of repeatedly swapping adjacent elements like Bubble Sort, Selection Sort performs only one swap during each iteration after identifying the minimum element.

The algorithm divides the array into two parts: a sorted portion at the beginning and an unsorted portion at the end. During every iteration, it scans the unsorted part to find the smallest element. After the minimum element is found, it is swapped with the first element of the unsorted portion. This process continues until the entire array becomes sorted.

One of the most important characteristics of Selection Sort is that its time complexity remains O(n²) in the best, average, and worst cases. This is because the algorithm always performs the same number of comparisons regardless of whether the input is already sorted or completely random. Unlike Bubble Sort and Insertion Sort, Selection Sort cannot detect an already sorted array and therefore gains no performance improvement in the best case.

Although Selection Sort is inefficient for large datasets, it performs a relatively small number of swaps compared with other simple sorting algorithms. Since only one swap occurs during each pass, it may be useful when swapping elements is expensive but comparisons are relatively inexpensive. However, for large inputs, algorithms such as Merge Sort, Heap Sort, and Quick Sort are significantly more efficient.`,

  tradeoff: `The biggest advantage of Selection Sort is its simplicity and low number of swaps. During each iteration, only one swap is required after the minimum element has been identified. This makes Selection Sort useful in situations where writing data is expensive or memory devices have limited write cycles. Compared with Bubble Sort, which may perform many unnecessary swaps, Selection Sort minimizes data movement.

Another important advantage is constant auxiliary space. Selection Sort performs sorting directly inside the original array without allocating additional memory. The algorithm requires only a few temporary variables, making it an in-place sorting algorithm with O(1) auxiliary space.

The primary disadvantage is poor time complexity. Since the algorithm always scans the remaining unsorted elements to locate the minimum, it performs O(n²) comparisons regardless of input arrangement. This makes Selection Sort unsuitable for large datasets where more efficient O(n log n) algorithms are available.

Selection Sort is also not stable in its standard implementation because equal elements may change their original relative order after swapping. If stability is required, additional modifications must be made. Therefore, Selection Sort is mainly used for educational purposes and situations where minimizing swaps is more important than minimizing comparisons.`,

  interview: `Selection Sort is commonly asked during interviews to evaluate a candidate's understanding of basic sorting concepts. A strong explanation should begin by describing how the algorithm repeatedly selects the smallest element from the unsorted portion and places it into its correct position at the beginning of the array.

When discussing complexity, clearly explain why all three cases are O(n²). Unlike Bubble Sort or Insertion Sort, Selection Sort always scans the remaining unsorted elements completely before making a decision. Since this behavior never changes, the number of comparisons remains identical for sorted, random, and reverse-sorted inputs.

Interviewers often ask candidates to compare Selection Sort with Bubble Sort and Insertion Sort. A good answer is that Bubble Sort performs many swaps but can achieve O(n) best-case performance with optimization. Insertion Sort performs well for nearly sorted arrays because it shifts elements only when necessary. Selection Sort performs the fewest swaps but always requires O(n²) comparisons regardless of input order.

Candidates should also mention that Selection Sort is an in-place but unstable sorting algorithm. Understanding these properties helps explain where the algorithm is useful and where more advanced algorithms such as Merge Sort, Heap Sort, or Quick Sort should be preferred. Although Selection Sort is rarely used in production systems, it remains an important algorithm for learning sorting fundamentals and analyzing algorithmic trade-offs.`
}}
      title="Selection Sort"
      description="A simple in-place comparison sorting algorithm that repeatedly selects the smallest element from the unsorted portion and places it at the beginning."

      visualizerRoute="/selection-sort"

      keyPoints={[
        "In-place comparison-based sorting",
        "Not stable by default",
        "Always O(N²) time complexity",
        "Minimizes number of swaps",
        "Simple but inefficient for large datasets"
      ]}

      algorithm={[
        "Start from the first element of the array.",
        "Assume current position is the minimum.",
        "Scan the remaining unsorted array.",
        "Find the smallest element in unsorted part.",
        "Swap it with the first unsorted position.",
        "Move boundary of sorted region one step right.",
        "Repeat until array is fully sorted.",
        "Reduce unsorted portion each iteration.",
        "Maintain two regions: sorted and unsorted.",
        "Stop when entire array is sorted."
      ]}

      stepByStep={[
        {
          title: "Initial Array",
          description: "Start with unsorted array.",
          visual: "[64, 25, 12, 22, 11]"
        },
        {
          title: "Find Minimum",
          description: "Scan entire array to find smallest element.",
          visual: "Minimum = 11"
        },
        {
          title: "Swap First Position",
          description: "Swap minimum with first element.",
          visual: "[11, 25, 12, 22, 64]"
        },
        {
          title: "Move Boundary",
          description: "First element is now sorted.",
          visual: "[11 | 25, 12, 22, 64]"
        },
        {
          title: "Find Next Minimum",
          description: "Search in remaining unsorted part.",
          visual: "Minimum = 12"
        },
        {
          title: "Swap Again",
          description: "Place next smallest element.",
          visual: "[11, 12, 25, 22, 64]"
        },
        {
          title: "Repeat Process",
          description: "Continue selecting minimum.",
          visual: "[11, 12, 22, 25, 64]"
        },
        {
          title: "Almost Sorted",
          description: "Only last element remains.",
          visual: "[11, 12, 22, 25, 64]"
        },
        {
          title: "Final Pass",
          description: "Last element is already correct.",
          visual: "No swap needed"
        },
        {
          title: "Sorted Array",
          description: "Array is fully sorted.",
          visual: "[11, 12, 22, 25, 64]"
        }
      ]}

      codeImplementations={{
        cpp: `void selectionSort(int arr[], int n) {
    for(int i = 0; i < n - 1; i++) {
        int min_idx = i;

        for(int j = i + 1; j < n; j++) {
            if(arr[j] < arr[min_idx])
                min_idx = j;
        }

        swap(arr[i], arr[min_idx]);
    }
}`,

        java: `void selectionSort(int arr[]) {
    int n = arr.length;

    for(int i = 0; i < n - 1; i++) {
        int min_idx = i;

        for(int j = i + 1; j < n; j++) {
            if(arr[j] < arr[min_idx])
                min_idx = j;
        }

        int temp = arr[i];
        arr[i] = arr[min_idx];
        arr[min_idx] = temp;
    }
}`,

        python: `def selectionSort(arr):
    n = len(arr)

    for i in range(n - 1):
        min_idx = i

        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j

        arr[i], arr[min_idx] = arr[min_idx], arr[i]`,

        c: `void selectionSort(int arr[], int n) {
    for(int i = 0; i < n - 1; i++) {
        int min_idx = i;

        for(int j = i + 1; j < n; j++) {
            if(arr[j] < arr[min_idx])
                min_idx = j;
        }

        int temp = arr[i];
        arr[i] = arr[min_idx];
        arr[min_idx] = temp;
    }
}`
      }}
      realWorldApplications={[
  "Selection Sort is mainly used for educational purposes to teach sorting concepts and minimum element selection.",
  "It helps beginners understand how sorted and unsorted portions of an array are maintained.",
  "Selection Sort is useful when the cost of swapping is high because it performs fewer swaps than Bubble Sort.",
  "It is commonly used in algorithm learning environments and coding demonstrations."
]}

whenToUse={[
  "Use Selection Sort when the dataset is very small.",
  "Use it when minimizing the number of swaps is important.",
  "Use it for learning sorting fundamentals and comparison-based sorting.",
  "Use it when simplicity is more important than performance."
]}

whenNotToUse={[
  "Do not use Selection Sort for large datasets.",
  "Avoid it when faster algorithms such as Merge Sort or Quick Sort are available.",
  "Do not use it in performance-critical applications.",
  "Avoid it when stability of sorting is required."
]}

commonMistakes={[
  "Swapping elements inside the inner loop instead of after finding the minimum.",
  "Using incorrect minimum index updates.",
  "Confusing Selection Sort with Bubble Sort.",
  "Forgetting that Selection Sort is generally not stable.",
  "Assuming fewer swaps means faster execution for large datasets."
]}

interviewTips={[
  "Explain how the smallest element is selected and placed in the correct position.",
  "Mention that Selection Sort performs O(N²) comparisons.",
  "Discuss its advantage of performing fewer swaps.",
  "Compare it with Bubble Sort and Insertion Sort.",
  "Clearly explain why it is rarely used in real-world systems."
]}

relatedTopics={[
  { title: "Bubble Sort", path: "/bubble-sort-theory" },
  { title: "Insertion Sort", path: "/insertion-sort-theory" },
  { title: "Merge Sort", path: "/merge-sort-theory" },
  { title: "Quick Sort", path: "/quick-sort-theory" },
  { title: "Heap Sort", path: "/heap-sort-theory" }
]}
      interviewQuestions={interviewQuestions["Selection Sort"] || []}

      timeComplexityData={[
        { operation: 'Find Minimum', best: 'O(N²)', average: 'O(N²)', worst: 'O(N²)' },
        { operation: 'Sorting', best: 'O(N²)', average: 'O(N²)', worst: 'O(N²)' }
      ]}

      spaceComplexityData={{
        best: 'O(1)',
        average: 'O(1)',
        worst: 'O(1)'
      }}

      complexityGraphData={{
        labels: [10, 50, 100, 500],
        datasets: [
          {
            label: 'Selection Sort Complexity',
            data: [100, 2500, 10000, 250000],
            borderColor: '#ef4444',
            backgroundColor: '#ef4444'
          }
        ]
      }}
      topicIntroduction="Selection Sort is a simple, comparison-based sorting algorithm that works by dividing the input array into two sections: a sorted portion at the front and an unsorted portion at the back. The algorithm repeatedly scans the unsorted section to find the absolute smallest (or largest) element, and then swaps it with the first element of the unsorted section. This process moves the boundary of the sorted region forward by one element at a time until the full list is arranged."

advantages={[
  "It is highly intuitive, making it exceptionally easy to understand, teach, and implement.",
  "It is an in-place sorting algorithm, keeping its auxiliary memory footprint at a constant O(1).",
  "It performs remarkably well on small lists where sorting overhead needs to be minimized.",
  "It minimizes the total number of array write operations, performing a maximum of exactly n-1 swaps.",
  "It does not require advanced data structures or complex memory pointers to operate."
]}

disadvantages={[
  "It is highly inefficient for large datasets, suffering from a slow average and worst-case time complexity of O(n^2).",
  "It is an unstable sorting algorithm, meaning it can inadvertently alter the original relative order of duplicate items during swaps.",
  "It does not adapt to the initial state of the data; it takes just as long to process a fully pre-sorted array as a completely random one.",
  "It performs an immense number of comparisons, O(n^2), regardless of whether the elements are already in place.",
  "Advanced divide-and-conquer alternatives like Quick Sort or Merge Sort heavily outperform it as datasets grow."
]}

faqs={[
  {
    question: "Why is Selection Sort important in DSA?",
    answer: "Selection Sort introduces students to the core mechanic of scanning an entire array space to isolate an extreme value. It provides an excellent structural counter-study to Insertion Sort."
  },
  {
    question: "What is the primary advantage of Selection Sort over Bubble Sort?",
    answer: "Selection Sort performs a maximum of O(n) element swaps, whereas Bubble Sort can perform up to O(n^2) swaps. This makes Selection Sort more efficient if writing to memory is an expensive operation."
  },
  {
    question: "Why is Selection Sort considered an unstable sorting algorithm?",
    answer: "Because the long-range swapping mechanism can jump a smaller element over an identical element further down the array, switching their original relative order."
  },
  {
    question: "Can Selection Sort be optimized to run faster than O(n^2)?",
    answer: "Not within a standard array structure. Its core logic mandates looking at every unsorted element to verify the true minimum, making the quadratic time complexity unavoidable."
  }
]}
    />
  );
}