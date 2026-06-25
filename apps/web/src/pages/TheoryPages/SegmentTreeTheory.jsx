import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function SegmentTreeTheory() {
  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of Segment Tree operations depends on the operation being performed. Building the Segment Tree always requires O(n) time because every array element contributes to exactly one leaf node, and all internal nodes are computed once. After construction, a range query or point update may finish very quickly if the requested range exactly matches a stored segment. In such cases, only a few nodes are visited, giving logarithmic performance.",
    
    average: "The average-case time complexity of Segment Tree range queries and point updates is O(log n). During a query, the algorithm recursively visits only those segments that overlap with the requested range. Instead of scanning every element, it combines results from a small number of relevant nodes. Similarly, updating a single element only affects nodes along one root-to-leaf path, resulting in logarithmic complexity.",
    
    worst: "The worst-case time complexity is O(n) for building the tree and O(log n) for both range queries and point updates. Even when a query overlaps multiple segments, the algorithm visits only a limited number of nodes proportional to the tree height. Since the height of a Segment Tree is logarithmic, operations remain efficient even for very large arrays."
  },

  space: {
    best: "The best-case space complexity of a Segment Tree is O(n). Although the tree contains internal nodes in addition to the original array elements, the total number of nodes remains proportional to the input size. Most implementations allocate approximately four times the array size to simplify indexing and ensure sufficient storage.",
    
    average: "The average-case space complexity remains O(n). The tree stores leaf nodes representing array elements and internal nodes representing combined information for ranges. During queries and updates, only a small recursion stack of O(log n) is used, while the main memory requirement comes from the tree itself.",
    
    worst: "The worst-case space complexity is O(n). Regardless of the number of operations performed, the Segment Tree structure stores only a linear number of nodes. Recursive query and update operations may additionally require O(log n) stack space, but this is much smaller than the memory used by the tree itself."
  }
}}

complexitySummary={{
  performance: `Segment Tree is an advanced tree-based data structure designed to answer range queries efficiently while also supporting fast updates. Unlike Prefix Sum, which handles range queries efficiently but struggles with frequent updates, Segment Trees provide a balanced solution by allowing both operations to be performed in logarithmic time.

The construction of a Segment Tree requires O(n) time because every array element becomes a leaf node, and each internal node stores information computed from its children. Once the tree is built, range queries no longer examine every element individually. Instead, the algorithm visits only the tree nodes whose ranges overlap with the requested interval. Since the tree height is O(log n), only a limited number of nodes need to be processed.

Point updates are equally efficient. When an element changes, only the nodes along the path from that leaf to the root require recomputation. There is no need to rebuild the entire tree, making updates much faster than rebuilding structures such as Prefix Sum arrays after every modification.

Segment Trees are widely used in competitive programming and real-world systems that require repeated range operations on changing data. Common applications include range sum queries, range minimum queries, range maximum queries, range greatest common divisor, interval processing, scheduling systems, gaming leaderboards, and financial data analysis. Their combination of fast queries and efficient updates makes them one of the most powerful data structures for interval-based problems.`,

  tradeoff: `The biggest advantage of a Segment Tree is its ability to efficiently support both range queries and updates. Prefix Sum can answer range sum queries in O(1), but updating an element requires rebuilding much of the prefix array, which takes O(n). Segment Tree sacrifices some query speed by making queries O(log n), but it dramatically improves update performance to O(log n) as well.

This improved flexibility comes at the cost of additional memory. A Segment Tree usually requires around four times the size of the original array to store all tree nodes. Although this is still linear memory complexity, it is significantly larger than the original array alone. Developers must therefore balance memory usage against query and update efficiency.

Another trade-off is implementation complexity. Prefix Sum is straightforward to implement, while Segment Trees require recursive construction, recursive querying, and recursive updates. Beginners often find tree indexing and overlapping range logic more difficult than simple array techniques. However, once understood, the structure becomes highly reusable across many different problems.

Segment Trees are also highly flexible because the stored operation can easily be changed. Instead of storing sums, the same tree can store minimum values, maximum values, greatest common divisors, XOR values, or many other associative operations. This flexibility is one of the reasons Segment Trees appear frequently in advanced DSA interviews and competitive programming contests.`,

  interview: `Segment Tree is one of the most common advanced data structures asked in coding interviews, especially for candidates applying to product-based companies. Interviewers usually begin with simple range sum problems and then introduce update operations. This naturally leads to the need for Segment Trees because Prefix Sum becomes inefficient when values change frequently.

A strong interview explanation should begin by describing the tree structure. Each node represents a continuous range of the array. The root represents the entire array, while child nodes represent smaller subranges. Queries recursively visit only the nodes whose ranges overlap with the requested interval, and updates modify only the nodes lying on the path from the updated element to the root.

When discussing complexity, clearly separate the three major operations. Building the tree requires O(n), while both range queries and point updates require O(log n). Explain that the logarithmic complexity comes from the height of the balanced binary tree. This reasoning is much stronger than simply memorizing the complexity values.

Interviewers often compare Segment Trees with Prefix Sum and Fenwick Trees. Prefix Sum provides O(1) queries but O(n) updates. Segment Trees provide O(log n) for both queries and updates while supporting many different operations beyond sums. Fenwick Trees are simpler and use less memory but mainly support prefix-based operations. Understanding these comparisons demonstrates that you know not only how Segment Trees work but also when they are the correct choice for solving range query problems.`
}}
      title="Segment Tree"
      description="A highly efficient binary tree data structure used for range queries and updates in logarithmic time."

      visualizerRoute="/segment-tree-visualizer"

      keyPoints={[
        "Used for range queries like sum, min, max",
        "Supports updates in O(log N)",
        "Built using a binary tree structure",
        "Each node represents an interval",
        "Efficient for static and dynamic arrays"
      ]}

      algorithm={[
        "Start with the input array.",
        "Build a binary tree recursively.",
        "Each leaf node stores array element.",
        "Internal nodes store merged results.",
        "Split array into two halves repeatedly.",
        "Compute left and right child nodes.",
        "Merge results at parent node.",
        "For queries, traverse only relevant segments.",
        "Skip non-overlapping segments.",
        "Return combined result from valid nodes."
      ]}

      stepByStep={[
        {
          title: "Start with Array",
          description: "Take input array to build segment tree.",
          visual: "[1, 3, 5, 7]"
        },
        {
          title: "Divide Array",
          description: "Split array into two halves.",
          visual: "[1,3] | [5,7]"
        },
        {
          title: "Build Leaf Nodes",
          description: "Each element becomes a leaf node.",
          visual: "1   3   5   7"
        },
        {
          title: "Merge Step",
          description: "Combine child nodes.",
          visual: "4     12"
        },
        {
          title: "Build Root",
          description: "Root stores total sum.",
          visual: "16"
        },
        {
          title: "Query Range",
          description: "Select partial segments only.",
          visual: "Query [1,3]"
        },
        {
          title: "Skip Irrelevant Nodes",
          description: "Ignore non-overlapping ranges.",
          visual: "Only relevant nodes used"
        },
        {
          title: "Combine Result",
          description: "Merge partial answers.",
          visual: "Result = 10"
        },
        {
          title: "Update Value",
          description: "Update leaf and propagate changes.",
          visual: "Update 3 → 10"
        },
        {
          title: "Tree Updated",
          description: "All affected nodes updated.",
          visual: "New root value computed"
        }
      ]}

      codeImplementations={{
        cpp: `void build(int node, int start, int end, vector<int>& tree, vector<int>& arr) {
    if (start == end) {
        tree[node] = arr[start];
        return;
    }

    int mid = (start + end) / 2;

    build(2 * node, start, mid, tree, arr);
    build(2 * node + 1, mid + 1, end, tree, arr);

    tree[node] = tree[2 * node] + tree[2 * node + 1];
}`,

        java: `void build(int node, int start, int end) {
    if (start == end) {
        tree[node] = arr[start];
        return;
    }

    int mid = (start + end) / 2;

    build(2 * node, start, mid);
    build(2 * node + 1, mid + 1, end);

    tree[node] = tree[2 * node] + tree[2 * node + 1];
}`,

        python: `def build(node, start, end):
    if start == end:
        tree[node] = arr[start]
        return

    mid = (start + end) // 2

    build(2*node, start, mid)
    build(2*node+1, mid+1, end)

    tree[node] = tree[2*node] + tree[2*node+1]`,

        c: `void build(int node, int start, int end) {
    if (start == end) {
        tree[node] = arr[start];
        return;
    }

    int mid = (start + end) / 2;

    build(2 * node, start, mid);
    build(2 * node + 1, mid + 1, end);

    tree[node] = tree[2 * node] + tree[2 * node + 1];
}`
      }}
      realWorldApplications={[
  "Segment Trees are used in database systems for fast range query processing.",
  "Competitive programming frequently uses Segment Trees for range sum, minimum, and maximum queries.",
  "Gaming leaderboards use Segment Tree concepts for efficient updates and queries.",
  "Financial systems use range query data structures for analytics on large datasets."
]}

whenToUse={[
  "Use Segment Tree when range queries and updates must both be efficient.",
  "Use it for sum, minimum, maximum, and gcd range queries.",
  "Use it when Prefix Sum becomes inefficient because updates occur frequently.",
  "Use it for large datasets requiring multiple range operations."
]}

whenNotToUse={[
  "Avoid Segment Tree for very small datasets.",
  "Do not use it when there are only queries and no updates (Prefix Sum may be simpler).",
  "Avoid it when memory usage is highly constrained.",
  "Do not use it if a simpler data structure solves the problem."
]}

commonMistakes={[
  "Incorrect tree indexing.",
  "Wrong overlap condition handling.",
  "Building the tree incorrectly.",
  "Off-by-one range errors.",
  "Forgetting update propagation."
]}

interviewTips={[
  "Understand complete overlap, partial overlap, and no overlap.",
  "Practice range sum query problems.",
  "Know the O(log n) update and query complexities.",
  "Compare Segment Tree with Prefix Sum.",
  "Learn Lazy Propagation basics."
]}

relatedTopics={[
  { title: "Prefix Sum", path: "/prefix-sum-theory" },
  { title: "Binary Tree", path: "/theory/binary-tree" },
  { title: "Dynamic Programming", path: "/theory/dynamic-programming" },
  { title: "Heap", path: "/theory/heap" },
  { title: "Binary Search", path: "/theory/binary-search" }
]}
      interviewQuestions={interviewQuestions["Segment Tree"] || []}

      timeComplexityData={[
        { operation: 'Build', best: 'O(N)', average: 'O(N)', worst: 'O(N)' },
        { operation: 'Query', best: 'O(log N)', average: 'O(log N)', worst: 'O(log N)' },
        { operation: 'Update', best: 'O(log N)', average: 'O(log N)', worst: 'O(log N)' }
      ]}

      spaceComplexityData={{
        best: 'O(N)',
        average: 'O(N)',
        worst: 'O(N)'
      }}

      complexityGraphData={{
        labels: [10, 50, 100, 500],
        datasets: [
          {
            label: 'Segment Tree Complexity',
            data: [10, 50, 100, 500],
            borderColor: '#22c55e',
            backgroundColor: '#22c55e'
          }
        ]
      }}
      topicIntroduction="A Segment Tree is an advanced, tree-based data structure used for storing information about intervals or segments. It allows for highly efficient querying of array ranges (such as finding range sums, minimums, or maximums) while simultaneously supporting rapid modifications of individual elements. Built as a complete binary tree over a base array, it achieves an optimal balance between preparation speed and execution performance for dynamic query systems."

advantages={[
  "It answers range queries exceptionally fast, completing evaluations in logarithmic O(log n) time.",
  "It updates individual array elements dynamically while keeping the rebuilding cost locked at O(log n).",
  "It is highly flexible, supporting diverse interval queries including Range Minimum Queries (RMQ), Range Sums, and Greatest Common Divisors (GCD).",
  "It completely bypasses the static constraints of Prefix Sum arrays, which fail when elements change frequently.",
  "It can be upgraded with 'Lazy Propagation' to update full intervals of data in logarithmic time."
]}

disadvantages={[
  "It is memory-intensive, requiring an auxiliary storage allocation array up to 4 times the size of the base array (4N space).",
  "It is highly complex to design, write cleanly, and debug compared to basic linear data configurations.",
  "Building the tree up front requires an O(n) computational investment, which isn't practical if data is rarely queried.",
  "It is less efficient than a Fenwick Tree (Binary Indexed Tree) for simple range sum calculations in terms of absolute memory footprint.",
  "Altering the fundamental size or structural bounds of the array after building the segment tree is highly complex."
]}

faqs={[
  {
    question: "Why is a Segment Tree important in DSA?",
    answer: "A Segment Tree represents the pinnacle of dynamic interval management. It demonstrates how organizing flat array values into contextual parent-child ranges handles heavy stream modifications without resetting historical calculations."
  },
  {
    question: "What does each node in a Segment Tree represent?",
    answer: "Each node represents a specific aggregated value (like a sum or minimum) computed over a specific contiguous range of the underlying array. The root node represents the entire array range, while leaf nodes represent individual individual array indices."
  },
  {
    question: "What is Lazy Propagation in a Segment Tree?",
    answer: "Lazy Propagation is an optimization technique used for range updates. Instead of immediately updating every child node down to the leaves when a full range changes, the updates are deferred and stored in a 'lazy array', then applied only when those specific nodes are accessed later."
  },
  {
    question: "When should I choose a Segment Tree over a Prefix Sum array?",
    answer: "Choose a Segment Tree when your dataset is highly dynamic, meaning you are constantly updating elements between running range queries. Choose Prefix Sum only if the array values are static and never change after initialization."
  }
]}
    />
  );
}