import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function PrefixSumTheory() {
  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of the Prefix Sum technique is O(1) for answering a range sum query after the prefix sum array has already been constructed. Once preprocessing is complete, the sum of any subarray can be calculated using only one subtraction operation. This allows queries to be answered instantly without traversing the array again. However, the preprocessing step itself always requires O(n) time because every element must contribute to the prefix array.",

    average: "The average-case time complexity is O(n) for preprocessing and O(1) for each range query. During preprocessing, every element is visited exactly once to build the prefix sum array. After that, each query simply subtracts two prefix values to obtain the answer. Since every query avoids scanning the actual subarray, multiple queries become extremely efficient.",

    worst: "The worst-case time complexity remains O(n) for building the prefix sum array and O(1) per query. Even if the array is very large, each element is processed only once during preprocessing. Every subsequent query still requires only constant-time arithmetic regardless of the size of the queried range."
  },

  space: {
    best: "The best-case space complexity is O(n) because a prefix sum array of the same size as the input array is usually created. Even if only one query is performed, the preprocessing structure must store cumulative sums for all positions.",

    average: "The average-case space complexity is O(n). Besides the original input array, an additional prefix sum array stores the cumulative sum up to every index. This extra memory allows future range queries to be answered in constant time.",

    worst: "The worst-case space complexity is also O(n). The prefix sum array grows directly with the number of input elements. No recursion, stacks, queues, or additional complex data structures are required, so the auxiliary memory remains linear."
  }
}}

complexitySummary={{
  performance: `Prefix Sum is an optimization technique used to answer range sum queries efficiently. Instead of calculating the sum of a subarray every time by traversing its elements, Prefix Sum performs one preprocessing step that stores cumulative sums for every position in the array. Once this preprocessing is completed, the sum of any continuous subarray can be obtained using only a simple subtraction operation.

The preprocessing phase requires O(n) time because every element contributes exactly once to the prefix sum array. After this preprocessing, each range sum query requires only O(1) time. This represents a significant improvement compared with the brute-force approach, where every query may require O(n) time by scanning all elements within the requested range.

The performance advantage becomes more noticeable when multiple queries are performed on the same array. Without Prefix Sum, q range queries on an array of size n may require O(n × q) time. Using Prefix Sum, the total complexity becomes O(n + q), where O(n) is spent building the prefix array once and O(1) is spent answering each query. This dramatic reduction in repeated work makes Prefix Sum one of the most useful preprocessing techniques in Data Structures and Algorithms.

Prefix Sum is widely used not only for simple range sums but also as the foundation for many advanced algorithms involving cumulative frequencies, difference arrays, subarray sums, sliding windows, two-dimensional matrices, and hash-based prefix techniques. Because of its simplicity and efficiency, Prefix Sum is considered one of the fundamental optimization patterns in competitive programming and technical interviews.`,

  tradeoff: `The biggest advantage of Prefix Sum is its ability to answer repeated range queries in constant time after a single preprocessing step. This makes it ideal for problems where the input array remains unchanged while many queries must be answered efficiently. Instead of repeatedly scanning portions of the array, the algorithm simply performs arithmetic using previously computed cumulative sums.

The primary trade-off is additional memory usage. Prefix Sum requires an extra array whose size is proportional to the original input. Although this increases auxiliary space to O(n), the improvement in query performance usually outweighs the additional memory cost, especially when the number of queries is large.

Another important trade-off is that Prefix Sum works best for static arrays. If the array values change frequently, the prefix sum array must be rebuilt or updated, which can become expensive. For dynamic update problems involving frequent modifications, data structures such as Fenwick Trees or Segment Trees are often more appropriate because they support efficient updates along with range queries.

Prefix Sum also demonstrates the general principle of preprocessing. The algorithm intentionally spends additional time and memory at the beginning to make future operations significantly faster. This idea appears in many advanced algorithms and data structures where preprocessing transforms expensive repeated computations into constant-time lookups.`,

  interview: `Prefix Sum is one of the most frequently used optimization techniques in coding interviews because it converts many brute-force O(n²) solutions into O(n) or O(n + q) solutions. Interviewers often expect candidates to first identify the repeated computation and then recognize that cumulative sums can eliminate unnecessary recalculation.

A strong interview explanation should begin by defining the prefix sum array. Explain that each position stores the sum of all elements from the beginning of the array up to that index. Then show how the sum of any subarray from index l to r can be computed by subtracting the prefix value before l from the prefix value at r. This demonstrates why each query becomes O(1).

When discussing complexity, clearly separate preprocessing from querying. State that preprocessing requires O(n) time and O(n) space, while every range query requires only O(1) time. This distinction is very important because many candidates incorrectly mention only one complexity without considering both phases.

Common interview problems involving Prefix Sum include range sum queries, subarray sum equals k, continuous subarray sum, equilibrium index, product except self, difference arrays, two-dimensional prefix sums, and cumulative frequency calculations. Many advanced problems combine Prefix Sum with Hash Maps or Sliding Window techniques to achieve optimal performance.

A good interview answer should also explain when Prefix Sum should not be used. If the array changes frequently through updates, rebuilding the prefix array repeatedly becomes inefficient. In such situations, Segment Trees or Fenwick Trees provide better overall performance because they support both updates and queries efficiently. Understanding this limitation demonstrates a deeper understanding of algorithm selection rather than simply memorizing the Prefix Sum technique.`
}}
      title="Prefix Sum"
      description="A preprocessing technique that converts an array into cumulative sums, enabling fast range sum queries in O(1)."
      visualizerRoute="/prefix-sum"

      intuition={[
        "Instead of recomputing sums again and again, we store running totals.",
        "Each position stores sum from start → current index.",
        "This transforms O(N) queries into O(1) operations."
      ]}

      algorithm={[
        "Create prefix array P of same size as A",
        "Set P[0] = A[0]",
        "For each i from 1 to N-1: P[i] = P[i-1] + A[i]",
        "To find sum(L, R): use P[R] - P[L-1]",
        "If L = 0, answer is P[R]"
      ]}

      stepByStep={[
        {
          title: "Initialization",
          description: "Start building prefix array",
          visual: "A = [1, 2, 3, 4]"
        },
        {
          title: "First Element",
          description: "Base case copy",
          visual: "P[0] = 1"
        },
        {
          title: "Build Cumulative Sum",
          description: "Keep adding previous sum",
          visual: "P = [1, 3, 6, 10]"
        },
        {
          title: "Range Query Example",
          description: "Sum from index 1 to 3",
          visual: "P[3] - P[0] = 10 - 1 = 9"
        }
      ]}

      codeImplementations={{
        cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> buildPrefix(vector<int>& A) {
    int n = A.size();
    vector<int> P(n);

    P[0] = A[0];

    for(int i = 1; i < n; i++) {
        P[i] = P[i - 1] + A[i];
    }

    return P;
}`,

        java: `import java.util.*;

public class PrefixSum {

    public static int[] buildPrefix(int[] A) {
        int n = A.length;
        int[] P = new int[n];

        P[0] = A[0];

        for(int i = 1; i < n; i++) {
            P[i] = P[i - 1] + A[i];
        }

        return P;
    }
}`,

        python: `def build_prefix(A):
    n = len(A)
    P = [0] * n

    P[0] = A[0]

    for i in range(1, n):
        P[i] = P[i - 1] + A[i]

    return P`,

        c: `void buildPrefix(int A[], int P[], int n) {
    P[0] = A[0];

    for(int i = 1; i < n; i++) {
        P[i] = P[i - 1] + A[i];
    }
}`
      }}

      timeComplexityData={[
        {
          operation: "Build Prefix Array",
          best: "O(N)",
          average: "O(N)",
          worst: "O(N)"
        },
        {
          operation: "Range Sum Query",
          best: "O(1)",
          average: "O(1)",
          worst: "O(1)"
        }
      ]}

      spaceComplexityData={{
        best: "O(N)",
        average: "O(N)",
        worst: "O(N)"
      }}
      realWorldApplications={[
  "Prefix Sum is used in analytics systems for fast range queries.",
  "It is used in gaming applications to calculate cumulative scores.",
  "Database systems use cumulative aggregation techniques similar to Prefix Sum.",
  "Many competitive programming problems rely on Prefix Sum optimization."
]}

whenToUse={[
  "Use Prefix Sum when multiple range sum queries must be answered efficiently.",
  "Use it when cumulative information is needed.",
  "Use it to optimize repeated subarray calculations.",
  "Use it when O(1) query time is desired after preprocessing."
]}

whenNotToUse={[
  "Avoid Prefix Sum when updates occur frequently.",
  "Do not use it for complex dynamic range queries.",
  "Avoid it when preprocessing overhead is unnecessary.",
  "Do not use it when direct computation is already efficient."
]}

commonMistakes={[
  "Incorrect prefix array initialization.",
  "Off-by-one indexing errors.",
  "Wrong range sum formula.",
  "Ignoring boundary conditions.",
  "Confusing Prefix Sum with Sliding Window."
]}

interviewTips={[
  "Master range sum query formulas.",
  "Practice subarray sum problems.",
  "Understand how Prefix Sum reduces time complexity.",
  "Know 1D and 2D Prefix Sum variations.",
  "Learn Prefix Sum + HashMap combinations."
]}

relatedTopics={[
  { title: "Hash Map", path: "/hash-map-theory" },
  { title: "Sliding Window", path: "/theory/sliding-window" },
  { title: "Kadane's Algorithm", path: "/kadane-theory" },
  { title: "Dynamic Programming", path: "/theory/dynamic-programming" },
  { title: "Binary Search", path: "/theory/binary-search" }
]}
      interviewQuestions={interviewQuestions['Prefix Sum'] || []}
      topicIntroduction="Prefix Sum (also known as a cumulative sum) is a powerful precomputation technique used to optimize range query operations on an array. It involves constructing a secondary helper array where the element at any given index stores the cumulative total sum of all elements from the start of the original array up to that specific index. Once this prefix array is built, the sum of any arbitrary contiguous subarray range can be computed instantly in constant time."

advantages={[
  "It reduces the time complexity of range sum queries from a linear O(n) scan down to an instantaneous O(1) calculation.",
  "It is extremely easy to compute in a single initial pass, taking a swift O(n) precomputation time.",
  "It dramatically speeds up multi-query systems, where thousands of range computations are hitting a static dataset continuously.",
  "It serves as a core optimization mechanic for more advanced sliding window, hashing, and frequency tracking problems.",
  "It scales cleanly into two-dimensional configurations to facilitate instant region sum queries on matrices."
]}

disadvantages={[
  "It requires a secondary helper array, which adds an auxiliary memory space complexity overhead of O(n).",
  "It is poorly suited for dynamic arrays; if even a single element in the original array is modified, the entire prefix track must be recomputed.",
  "It only applies to associative operations that support inverse transformations (like addition/subtraction) and cannot handle range minimum queries.",
  "It introduces potential integer overflow issues because the values in the prefix array accumulate rapidly.",
  "The precomputation phase adds time and space overhead that isn't justified if you only plan to run a single range query."
]}

faqs={[
  {
    question: "Why is Prefix Sum important in DSA?",
    answer: "Prefix Sum shifts the algorithmic focus toward precomputation tradeoffs. It demonstrates how spending linear time and space up front can buy highly lucrative constant-time performance later."
  },
  {
    question: "How do you calculate the sum of elements between indices L and R using a prefix array?",
    answer: "If the prefix array is 0-indexed, the sum of elements from index L to R is calculated instantly using the formula: range_sum = prefix[R] - prefix[L - 1]. If L is 0, the range sum is simply prefix[R]."
  },
  {
    question: "Can Prefix Sum be applied to calculate products instead of sums?",
    answer: "Yes. By creating a prefix product array where each index stores the cumulative multiplication total, you can calculate range products using division: range_product = prefix[R] / prefix[L - 1], assuming no elements are zero."
  },
  {
    question: "What is the difference between a Prefix Sum array and a standard running total?",
    answer: "A running total simply keeps track of a single final sum up to the current moment. A Prefix Sum array explicitly indexes and preserves every intermediate cumulative checkpoint so that historical sub-ranges can be evaluated at any time."
  }
]}
    />
  );
}