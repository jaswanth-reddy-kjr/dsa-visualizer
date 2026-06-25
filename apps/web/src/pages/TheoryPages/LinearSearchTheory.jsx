import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function LinearSearchTheory() {
  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of Linear Search is O(1). This occurs when the target element is present at the very first position of the array or list. The algorithm performs only one comparison before finding the required element and immediately terminates. Since no additional elements are checked, the running time remains constant regardless of the input size.",

    average: "The average-case time complexity of Linear Search is O(n). On average, the target element is expected to appear somewhere near the middle of the array. Therefore, approximately half of the elements must be examined before the target is found. Although not every element is checked in most cases, the number of comparisons still increases proportionally with the input size, resulting in linear complexity.",

    worst: "The worst-case time complexity of Linear Search is O(n). This happens when the target element is located at the last position of the array or when the target does not exist at all. In both situations, every element must be examined before the algorithm can return the correct result. Since every element may require one comparison, the running time grows linearly with the number of elements."
  },

  space: {
    best: "The best-case space complexity of Linear Search is O(1). The algorithm requires only a few temporary variables such as the loop index and the target value. No additional arrays, recursion, or auxiliary data structures are used during execution, making the memory usage constant.",

    average: "The average-case space complexity remains O(1). Regardless of how many comparisons are performed, the algorithm continues to use only a fixed amount of extra memory. All searching takes place directly on the original array without allocating additional storage.",

    worst: "The worst-case space complexity is also O(1). Even if every element must be examined before the algorithm finishes, no additional memory proportional to the input size is required. This makes Linear Search one of the most memory-efficient searching algorithms."
  }
}}

complexitySummary={{
  performance: `Linear Search is the simplest searching algorithm and works by checking each element one by one until the required value is found or until every element has been examined. Unlike Binary Search, Linear Search does not require the input data to be sorted. This makes it extremely flexible and suitable for searching unsorted arrays, linked lists, and other sequential data structures.

The algorithm begins at the first element and compares it with the target value. If the values match, the search immediately stops and returns the position of the element. Otherwise, the algorithm continues checking the next element until either the target is found or the end of the collection is reached.

The best-case time complexity is O(1) because the target may appear as the very first element. However, this situation is uncommon and cannot be relied upon for performance analysis. In the average case, roughly half of the elements must be examined before the target is found, giving O(n) complexity. In the worst case, every element must be checked, which also results in O(n) time.

Although Linear Search is not efficient for large datasets, it performs well for very small collections and unsorted data. Since it requires no preprocessing or sorting, it is often the simplest and fastest solution when only a few searches are needed. This simplicity makes Linear Search one of the first algorithms learned in Data Structures and Algorithms.`,

  tradeoff: `The biggest advantage of Linear Search is its simplicity. It can search any collection regardless of whether the elements are sorted. This makes it suitable for arrays, linked lists, vectors, files, and many other sequential data structures. No preprocessing is required before searching begins.

Another important advantage is constant auxiliary space. Linear Search performs all comparisons directly on the original data and requires only a few variables for indexing and comparison. This gives O(1) extra memory regardless of the number of elements.

However, the main disadvantage is poor scalability. As the number of elements increases, the running time increases linearly because every element may need to be examined. For very large datasets, algorithms such as Binary Search become much more efficient if the data is sorted.

Another trade-off is preprocessing versus searching speed. Linear Search requires no preparation, while Binary Search requires sorted data. If only one or two searches are needed on an unsorted dataset, Linear Search is often the better choice because sorting the entire array first would take additional O(n log n) time. If many repeated searches are required, investing time to sort the data becomes worthwhile because Binary Search can then perform each search in O(log n).`,

  interview: `Linear Search is one of the most fundamental algorithms discussed during technical interviews because it introduces sequential searching and complexity analysis. Interviewers often begin with Linear Search before asking candidates to optimize the solution using Binary Search or Hash Maps.

A strong interview explanation should describe that the algorithm compares each element sequentially until either the target is found or the collection ends. Since there is no ordering requirement, the algorithm works correctly on both sorted and unsorted data.

When discussing complexity, explain why the best case is O(1), the average case is O(n), and the worst case is also O(n). Do not simply memorize these values. Instead, justify them by describing how many elements may need to be examined in each situation.

Interviewers frequently ask candidates when Linear Search should be preferred over Binary Search. A good answer is that Linear Search should be used for very small datasets, unsorted collections, linked lists where random access is unavailable, or situations where only a few searches are required. Mentioning these practical scenarios demonstrates understanding beyond theoretical complexity.

Although Linear Search is simple, it forms the foundation for understanding more advanced searching techniques. Learning why Linear Search becomes inefficient for large datasets naturally motivates the study of Binary Search, Hash Maps, Binary Search Trees, and other optimized searching algorithms.`
}}
      title="Linear Search"
      description="A straightforward search algorithm that checks each element in a sequence sequentially until a match is found or the end is reached."
      visualizerRoute="/linear-search"
      algorithm={[
        "Start at the first element of the array.",
        "Compare the current element with the target value.",
        "If they match, return the current index.",
        "If they do not match, move to the next element.",
        "Repeat until the target is found or the array ends.",
        "If the end is reached without a match, return -1."
      ]}
      stepByStep={[
        { title: "Initialization", description: "Set an index pointer i = 0.", visual: "Array: [4, 2, 9], Target: 9. i = 0." },
        { title: "Iteration", description: "Check if Array[i] == Target.", visual: "Array[0] is 4. 4 != 9. i becomes 1." },
        { title: "Match Found", description: "When Array[i] equals Target, stop and return.", visual: "Array[2] is 9. 9 == 9. Return 2." }
      ]}
      codeImplementations={{
        cpp: `int linearSearch(vector<int>& arr, int target) {\n    for(int i=0; i<arr.size(); i++) {\n        if(arr[i] == target) return i;\n    }\n    return -1;\n}`,
        java: `public int linearSearch(int[] arr, int target) {\n    for(int i=0; i<arr.length; i++) {\n        if(arr[i] == target) return i;\n    }\n    return -1;\n}`,
        python: `def linear_search(arr, target):\n    for i in range(len(arr)):\n        if arr[i] == target:\n            return i\n    return -1`,
        c: `int linearSearch(int arr[], int n, int target) {\n    for(int i=0; i<n; i++) {\n        if(arr[i] == target) return i;\n    }\n    return -1;\n}`
      }}
      timeComplexityData={[
        { operation: "Search", best: "O(1)", average: "O(N)", worst: "O(N)" }
      ]}
      spaceComplexityData={{ best: "O(1)", average: "O(1)", worst: "O(1)" }}
      realWorldApplications={[
  "Linear Search is used when datasets are small and unsorted.",
  "It is commonly used for searching through simple lists and arrays.",
  "Many real-world applications use linear scanning for quick lookups in small collections.",
  "It is often the first approach used before applying advanced search techniques."
]}

whenToUse={[
  "Use Linear Search when data is unsorted.",
  "Use it for small datasets.",
  "Use it when implementing a quick and simple search solution.",
  "Use it when preprocessing for sorting is not worthwhile."
]}

whenNotToUse={[
  "Do not use Linear Search on very large datasets.",
  "Avoid it when Binary Search can be applied.",
  "Do not use it when frequent searches are required.",
  "Avoid it when optimized indexing structures are available."
]}

commonMistakes={[
  "Not checking all elements properly.",
  "Stopping the search too early.",
  "Ignoring edge cases such as empty arrays.",
  "Using Linear Search when more efficient algorithms are available.",
  "Returning incorrect indices."
]}

interviewTips={[
  "Know its O(n) time complexity.",
  "Compare it with Binary Search.",
  "Explain why sorting affects search efficiency.",
  "Be comfortable implementing it from memory.",
  "Discuss best-case and worst-case scenarios."
]}

relatedTopics={[
  { title: "Binary Search", path: "/theory/binary-search" },
  { title: "Hash Map", path: "/hash-map-theory" },
  { title: "Hash Set", path: "/hash-set-theory" },
  { title: "Arrays", path: "/bubble-sort-theory" },
  { title: "Prefix Sum", path: "/prefix-sum-theory" }
]}
      interviewQuestions={interviewQuestions['Linear Search'] || []}
      topicIntroduction="Linear Search (also known as Sequential Search) is the most basic search algorithm used to find a target value within a collection. It works by starting at the very beginning of the dataset and comparing the target value against each element sequentially, one after the other, until a match is found or the end of the collection is reached. Because it relies on no structural assumptions, it functions universally on any list regardless of order."

advantages={[
  "It requires absolutely no sorting or preparation of the data before execution.",
  "It is incredibly easy to understand, implement, and debug, requiring only a simple loop structure.",
  "It works flawlessly on data structures that lack random memory indexing, such as singly linked lists.",
  "It is highly efficient in practice for very small arrays where complex algorithmic overhead is unnecessary.",
  "It has an optimal auxiliary space complexity of O(1), requiring no extra helper variables or arrays."
]}

disadvantages={[
  "It is highly inefficient for large datasets, as it exhibits a slow linear time complexity of O(n).",
  "In the worst-case scenario (item at the end or missing), it is forced to scan every single element in the structure.",
  "It scales poorly compared to logarithmic searches like Binary Search on sorted data.",
  "It performs unnecessary work on highly organized structures that could otherwise support faster jump mechanics.",
  "It does not store or leverage structural search context across multiple consecutive lookups."
]}

faqs={[
  {
    question: "Why is Linear Search important in DSA?",
    answer: "It sets the baseline standard for searching operations. It introduces the fundamental concepts of worst-case scanning paths and demonstrates why structured data arrays are worth creating for faster access."
  },
  {
    question: "What is the average and worst-case time complexity of Linear Search?",
    answer: "Both the average and worst-case time complexities are O(n), where n represents the total number of elements in the collection."
  },
  {
    question: "When is Linear Search preferred over Binary Search?",
    answer: "Linear Search is preferred when the dataset is unsorted and you only need to run a search a few times, or when the data is structured as a linked list where jumping directly to a middle element is impossible."
  },
  {
    question: "Can Linear Search be optimized?",
    answer: "Yes, it can be slightly optimized using techniques like the 'Move-to-Front' heuristic (moving an item to the front of the array whenever it is found) so that frequently searched items are discovered much faster in subsequent lookups."
  }
]}
    />
  );
}