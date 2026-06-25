import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';

export default function HeapTheory() {
  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of basic Heap operations depends on the operation. Accessing the minimum element in a min heap or maximum element in a max heap is O(1) because the highest-priority element is always stored at the root. However, insertion and deletion usually require maintaining the heap property, so they may still take logarithmic time.",
    average: "The average-case time complexity for insertion and deletion in a Binary Heap is O(log n). After inserting a new element, the heap may need to move it upward using heapify-up. After deleting the root, the replacement element may need to move downward using heapify-down. Since the height of a complete binary heap is O(log n), these operations are logarithmic.",
    worst: "The worst-case time complexity for insertion and deletion is O(log n). This happens when the inserted element must move from the last position to the root, or when the replacement root must move all the way down to a leaf after deletion. Even in the worst case, the heap remains efficient because its height is logarithmic."
  },
  space: {
    best: "The best-case space complexity for heap operations is O(1) auxiliary space when the heap is already stored in an array and operations are performed in-place. Only a few temporary variables are needed for swapping and index calculations.",
    average: "The average-case space complexity is O(1) auxiliary space for normal heap operations, excluding the array used to store the heap itself. The heap structure stores n elements, so total storage is O(n), but insertion and deletion do not usually require extra memory proportional to n.",
    worst: "The worst-case space complexity is O(n) for storing all heap elements. Auxiliary space can remain O(1) for iterative heapify operations. If heap operations are implemented recursively, the recursion stack may use O(log n) space, but iterative implementations are commonly used to keep extra memory constant."
  }
}}

complexitySummary={{
  performance: `A Heap is a complete binary tree-based data structure commonly implemented using an array. It follows the heap property: in a max heap, every parent is greater than or equal to its children, and in a min heap, every parent is smaller than or equal to its children. Because of this property, the highest-priority element is always available at the root.

The most important performance advantage of a Heap is efficient priority access. Getting the minimum from a min heap or maximum from a max heap takes O(1) time because the element is stored at the root. Insertion and deletion take O(log n) because the heap property may need to be restored by moving an element up or down the tree.

A Binary Heap stays efficient because it is a complete binary tree. This means all levels are filled except possibly the last, and nodes are filled from left to right. As a result, the height of the heap is O(log n). Since heapify operations move along the height of the tree, insertion and deletion remain logarithmic.

Heaps are widely used in priority queues, scheduling systems, Dijkstra’s Algorithm, Prim’s Algorithm, Heap Sort, median finding, and top-k problems. They are especially useful when the problem repeatedly needs access to the smallest or largest element without fully sorting the data.`,

  tradeoff: `The main trade-off of a Heap is that it provides fast access to only the highest-priority element, not fast searching for arbitrary elements. Finding the minimum in a min heap or maximum in a max heap is O(1), but searching for a random value can take O(n) because the heap does not maintain a fully sorted order.

Compared with a sorted array, a Heap is better for repeated insertion and extraction because both operations can be handled efficiently. In a sorted array, insertion may require shifting elements. In a Heap, insertion takes O(log n). However, if the goal is to access all elements in sorted order repeatedly, a fully sorted structure may be more suitable.

A Heap is memory-efficient because it is usually stored in an array without explicit child pointers. Parent and child positions are calculated using index formulas. This reduces pointer overhead compared with linked tree implementations.

The limitation is that the internal heap array is not sorted. It only guarantees the heap property between parent and child nodes. Therefore, a Heap is excellent for priority-based access but not ideal when complete ordering or fast search by value is required.`,

  interview: `In interviews, Heap questions usually test priority queue understanding. You should explain that a Heap is a complete binary tree and that it is commonly represented using an array. For a node at index i, the left child is usually at 2i + 1, the right child at 2i + 2, and the parent at Math.floor((i - 1) / 2).

When discussing complexity, clearly explain that peek is O(1), insertion is O(log n), and deletion or extraction is O(log n). The reason is that insertion may require heapify-up, and deletion may require heapify-down. Both operations travel at most the height of the heap, which is O(log n).

Common interview problems include kth largest element, top k frequent elements, merge k sorted lists, find median from data stream, task scheduling, minimum cost to connect ropes, and shortest path algorithms. Many of these problems are not asking for Heap directly, but a Heap becomes the best tool because repeated minimum or maximum access is needed.

A strong answer should also compare Heap with sorting. Sorting all elements may take O(n log n), but if only the top k elements are needed, a Heap can often solve the problem more efficiently. This ability to choose Heap based on repeated priority access is very important in interviews.`
}}
      title="Heap"
      topicId="heap"
      description="A complete binary tree-based data structure that follows the heap property (Max Heap or Min Heap)."
      visualizerRoute="/heap-visualizer"

      algorithm={[
        "Create a complete binary tree structure.",
        "Insert elements level by level from left to right.",
        "Maintain heap property after each insertion.",
        "In Max Heap, parent is always greater than children.",
        "In Min Heap, parent is always smaller than children.",
        "Use heapify to restore heap property.",
        "Insert new element at the last position.",
        "Swap upward if heap property is violated (heapify up).",
        "Remove root for extract operation.",
        "Re-heapify using heapify down after deletion."
      ]}

      stepByStep={[
        {
          title: "Start with Empty Heap",
          description: "Heap initially has no elements.",
          visual: "[]"
        },
        {
          title: "Insert First Element",
          description: "First element becomes root.",
          visual: "10"
        },
        {
          title: "Insert More Elements",
          description: "Insert level by level.",
          visual: "   10\n  /\n 5"
        },
        {
          title: "Maintain Heap Property",
          description: "Ensure parent-child rules are followed.",
          visual: "Max Heap Rule: Parent ≥ Children"
        },
        {
          title: "Heapify Up",
          description: "Swap upward if needed.",
          visual: "Insert 15 → moves to root"
        },
        {
          title: "Final Heap",
          description: "Heap is fully balanced.",
          visual: "   15\n  /  \\\n 10   5"
        },
        {
          title: "Extract Root",
          description: "Remove max/min element.",
          visual: "Remove 15"
        },
        {
          title: "Heapify Down",
          description: "Restore structure after removal.",
          visual: "Swap downward"
        },
        {
          title: "Restored Heap",
          description: "Heap property restored.",
          visual: "   10\n  /  \\\n 5"
        },
        {
          title: "Final State",
          description: "Heap ready for operations.",
          visual: "Valid Heap Structure"
        }
      ]}

      codeImplementations={{
        cpp: `#include <iostream>
#include <vector>
using namespace std;

class MaxHeap {
    vector<int> heap;

public:
    void insert(int val) {
        heap.push_back(val);
        int i = heap.size() - 1;

        while(i > 0 && heap[(i-1)/2] < heap[i]) {
            swap(heap[i], heap[(i-1)/2]);
            i = (i-1)/2;
        }
    }
};`,

        java: `import java.util.*;

class MaxHeap {
    ArrayList<Integer> heap = new ArrayList<>();

    void insert(int val) {
        heap.add(val);
        int i = heap.size() - 1;

        while(i > 0 && heap.get((i-1)/2) < heap.get(i)) {
            Collections.swap(heap, i, (i-1)/2);
            i = (i-1)/2;
        }
    }
}`,

        python: `class MaxHeap:
    def __init__(self):
        self.heap = []

    def insert(self, val):
        self.heap.append(val)
        i = len(self.heap) - 1

        while i > 0 and self.heap[(i-1)//2] < self.heap[i]:
            self.heap[i], self.heap[(i-1)//2] = self.heap[(i-1)//2], self.heap[i]
            i = (i-1)//2`,

        c: `#include <stdio.h>

int heap[100];
int size = 0;

void insert(int val) {
    heap[size] = val;
    int i = size;
    size++;

    while(i > 0 && heap[(i-1)/2] < heap[i]) {
        int temp = heap[i];
        heap[i] = heap[(i-1)/2];
        heap[(i-1)/2] = temp;
        i = (i-1)/2;
    }
}`
      }}

      timeComplexityData={[
        { operation: 'Insert', best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' },
        { operation: 'Delete Root', best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' }
      ]}

      spaceComplexityData={{
        best: 'O(n)',
        average: 'O(n)',
        worst: 'O(n)'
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
topicIntroduction="Heap Sort is a highly efficient, comparison-based sorting algorithm that leverages the structural properties of a Binary Heap data structure. It works by first visualizing the input array as a complete binary tree and reshaping it into a Max-Heap (where every parent node is greater than or equal to its children). The algorithm then repeatedly extracts the maximum element from the root, places it at the end of the array, and reconstructs the remaining heap until the entire array is sorted."

advantages={[
  "It guarantees a consistent and predictable time complexity of O(n log n) across best, worst, and average cases.",
  "It is an in-place sorting algorithm, meaning it requires minimal extra memory space overhead of O(1).",
  "It avoids the worst-case degradation pitfalls that algorithms like Quick Sort can experience on poorly distributed data.",
  "It is excellent for sorting massive systems where memory allocation limits are strictly enforced.",
  "The underlying max-heap logic makes it incredibly easy to adapt for finding the 'K-th' largest elements in a stream."
]}

disadvantages={[
  "It is an unstable sort, meaning it can alter the original relative positioning of elements that share equal values.",
  "It exhibits poor cache locality because its heap operations jump around widely separate indexes in memory rather than reading linearly.",
  "In practice, it is usually slower than Quick Sort or Merge Sort because of the heavy pointer movements required to 'heapify' elements.",
  "It cannot be easily optimized to stop early if an array happens to be mostly pre-sorted.",
  "It is more complex to conceptualize and write cleanly compared to basic algorithms like Insertion Sort."
]}

faqs={[
  {
    question: "Why is Heap Sort important in DSA?",
    answer: "Heap Sort demonstrates the perfect marriage between a highly structured abstract data type (the Heap) and a fast sorting routine. It teaches optimal tree manipulation within a flat array layout."
  },
  {
    question: "What does the 'heapify' process do?",
    answer: "Heapify is the core adjustment step. When an element breaks the heap rule (e.g., a parent is smaller than its child in a Max-Heap), heapify compares and swaps it downward recursively until the correct structural order is restored."
  },
  {
    question: "Why is Heap Sort preferred over Quick Sort in safety-critical systems?",
    answer: "Quick Sort can degrade to a sluggish O(n^2) performance if pivot choices are poor. Heap Sort is preferred when absolute predictability is mandatory because it mathematically guarantees an O(n log n) execution ceiling regardless of data distribution."
  },
  {
    question: "How is a complete binary tree mapped onto a flat array in Heap Sort?",
    answer: "For any node sitting at index 'i', its left child can be found mathematically at index '2i + 1', its right child is located at index '2i + 2', and its parent node resides at index '(i - 1) / 2'."
  }
]}
    />
  );
}