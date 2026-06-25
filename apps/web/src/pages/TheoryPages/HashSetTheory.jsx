import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function HashSetTheory() {
  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of Hash Set operations such as insertion, search, and deletion is O(1). This occurs when the hash function distributes elements uniformly and the required element maps directly to an empty or easily accessible bucket. Since no collision handling is required, the operation completes in constant time regardless of the number of stored elements.",
    average: "The average-case time complexity is O(1). Modern hash table implementations use efficient hash functions and dynamic resizing to keep the load factor low. As a result, most insertions, searches, and deletions require only a constant number of operations even as the set grows. This makes Hash Set one of the fastest data structures for membership testing.",
    worst: "The worst-case time complexity becomes O(n) when many elements collide into the same bucket. In such situations, the algorithm may need to scan multiple elements before finding the required value or determining that it does not exist. Although good implementations reduce the chance of this happening, it remains the theoretical worst case."
  },
  space: {
    best: "The best-case space complexity is O(n) because every inserted element must be stored inside the hash table. Even when collisions are minimal, memory is still required for the internal bucket structure and the stored values.",
    average: "The average-case space complexity is O(n). Besides storing the actual elements, the Hash Set maintains additional bucket space to reduce collisions and improve lookup speed. This extra memory allows constant-time average performance.",
    worst: "The worst-case space complexity is O(n). Even when collisions occur, every unique element must still be stored. Additional memory may be used for collision-handling structures and resizing, but the overall growth remains proportional to the number of stored elements."
  }
}}

complexitySummary={{
  performance: `A Hash Set is a data structure that stores only unique elements and provides extremely fast insertion, search, and deletion operations. Unlike a Hash Map, which stores key-value pairs, a Hash Set stores only keys. Its performance comes from the use of a hash function that converts each element into an index within an internal bucket array. When the hash function distributes elements uniformly, operations can usually be completed in constant time.

The average time complexity of O(1) makes Hash Set one of the most commonly used data structures for checking whether an element already exists. Instead of scanning an array linearly, the algorithm directly computes the bucket location and checks only a small number of entries. This improvement often reduces brute-force O(n²) algorithms to O(n) solutions.

Although Hash Set performs extremely well in practice, its theoretical worst case is O(n). This occurs when many elements produce the same hash value and are placed in the same bucket. Modern implementations minimize this situation through good hash functions, resizing, and efficient collision handling.

Hash Set is widely used in duplicate detection, visited-node tracking in graph algorithms, removing repeated values, finding unique elements, and solving membership-related interview problems. Because of its speed and simplicity, it is one of the first optimization techniques considered when repeated lookups are required.`,

  tradeoff: `The biggest trade-off of a Hash Set is memory in exchange for speed. To achieve O(1) average lookup, additional memory is required for buckets and internal hash table structures. Although this increases memory usage compared with simple arrays, it dramatically improves search efficiency.

Another important trade-off is that Hash Set does not preserve sorted order. If elements need to be processed in increasing or decreasing order, other data structures such as balanced trees or sorting algorithms should be used instead. Hash Set focuses entirely on fast membership operations rather than ordering.

Resizing is another factor that affects performance. As more elements are inserted, the hash table periodically expands and rehashes existing elements. Although resizing is expensive at that moment, the average cost of insertions across many operations remains constant.

Hash Set is therefore most suitable when uniqueness and fast lookup are more important than ordering. If duplicate values are allowed or associated values must also be stored, a Hash Map or another structure may be more appropriate.`,

  interview: `Hash Set is one of the most frequently used optimization tools in coding interviews. Interviewers expect candidates to recognize situations where repeated membership checking can be replaced by constant-time lookup. Problems involving duplicates, visited elements, cycle detection, longest consecutive sequence, and graph traversal often become much simpler using a Hash Set.

When discussing complexity, always explain that insertion, search, and deletion are O(1) on average but O(n) in the worst case because of collisions. Mentioning collision handling demonstrates a deeper understanding of hash-based data structures.

Candidates should also know the difference between Hash Set and Hash Map. A Hash Set stores only unique values, while a Hash Map stores key-value pairs. Choosing the correct structure based on the problem requirements is an important interview skill.

A strong interview answer should also mention that Hash Set sacrifices ordering in exchange for speed. Explaining this trade-off shows that you understand not only how the structure works but also when it should and should not be used in real applications.`
}}
      title="Hash Set"
      description="A Hash Set is a data structure that stores only unique elements and provides fast insertion, deletion, and lookup using hashing internally."

      visualizerRoute="/hash-set"

      algorithm={[
        "Take the element and compute its hash code.",
        "Map the hash code to a bucket index using modulo operation.",
        "Check the bucket to see if the element already exists.",
        "If it exists → ignore insertion (ensures uniqueness).",
        "If it does not exist → insert element into the bucket.",
        "Lookup and deletion work by directly accessing the bucket.",
        "Average time complexity for all operations is O(1)."
      ]}

      stepByStep={[
        {
          title: "Step 1 - Hash Computation",
          description: "Convert element into a numeric hash value.",
          visual: "hash('apple') → 5123"
        },
        {
          title: "Step 2 - Bucket Mapping",
          description: "Convert hash into valid index.",
          visual: "5123 % 5 = Bucket 3"
        },
        {
          title: "Step 3 - Check Uniqueness",
          description: "Check if element already exists in bucket.",
          visual: "Bucket[3] → check 'apple'"
        },
        {
          title: "Step 4 - Insert or Ignore",
          description: "If not present, insert. Otherwise ignore duplicate.",
          visual: "Insert only unique elements into set"
        },
        {
          title: "Step 5 - Lookup Operation",
          description: "Directly access bucket instead of scanning full array.",
          visual: "Search 'apple' → Bucket 3 → found instantly"
        }
      ]}

      codeImplementations={{
        cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    unordered_set<string> st;

    st.insert("apple");
    st.insert("banana");

    if(st.count("apple")) {
        cout << "Found";
    }
}`,

        java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        HashSet<String> set = new HashSet<>();

        set.add("apple");
        set.add("banana");

        if(set.contains("apple")) {
            System.out.println("Found");
        }
    }
}`,

        python: `# Hash Set using Python set

st = set()

st.add("apple")
st.add("banana")

if "apple" in st:
    print("Found")`,

        c: `// C does not support HashSet natively
// Must be implemented using arrays + hashing + linked lists`
      }}

      timeComplexityData={[
        {
          operation: "Insert",
          best: "O(1)",
          average: "O(1)",
          worst: "O(N)"
        },
        {
          operation: "Search",
          best: "O(1)",
          average: "O(1)",
          worst: "O(N)"
        },
        {
          operation: "Delete",
          best: "O(1)",
          average: "O(1)",
          worst: "O(N)"
        }
      ]}

      spaceComplexityData={{
        best: "O(N)",
        average: "O(N)",
        worst: "O(N)"
      }}
      realWorldApplications={[
  "Hash Sets are used to quickly detect duplicates in large datasets.",
  "Search engines use set-like structures to store unique indexed terms.",
  "Social media platforms use sets to track unique followers or connections.",
  "Hash Sets are widely used in caching, membership testing, and data validation systems."
]}

whenToUse={[
  "Use Hash Sets when you only need unique elements.",
  "Use them for duplicate detection problems.",
  "Use Hash Sets for fast membership checking.",
  "Use them when insertion, deletion, and lookup need to be efficient."
]}

whenNotToUse={[
  "Do not use Hash Sets when ordering of elements matters.",
  "Avoid them when duplicate values must be preserved.",
  "Do not use Hash Sets when indexed access is required.",
  "Avoid them if memory consumption is a major concern."
]}

commonMistakes={[
  "Confusing Hash Set with Hash Map.",
  "Expecting elements to remain sorted.",
  "Forgetting that duplicate values are automatically removed.",
  "Using Hash Sets when ordered traversal is needed.",
  "Ignoring memory overhead."
]}

interviewTips={[
  "Always explain why Hash Set provides average O(1) operations.",
  "Know the difference between Hash Set and Hash Map.",
  "Practice duplicate detection and membership-checking problems.",
  "Mention average versus worst-case complexity.",
  "Consider edge cases involving empty sets."
]}

relatedTopics={[
  { title: "Hash Map", path: "/hash-map-theory" },
  { title: "Arrays", path: "/sorting-theory" },
  { title: "Sliding Window", path: "/sliding-window-technique-theory" },
  { title: "Two Pointers", path: "/two-pointers-technique-theory" },
  { title: "Trie", path: "/trie-theory" }
]}
      interviewQuestions={
        interviewQuestions["Hash Set"] || [
          "What is the difference between HashSet and HashMap?",
          "How does HashSet ensure uniqueness?",
          "What happens during a collision in HashSet?",
          "Why is average time complexity O(1)?",
          "Can HashSet store duplicate elements?"
        ]
      }
      topicIntroduction="A Hash Set is a data structure that stores a collection of unique items, completely preventing duplicate entries. Under the hood, a Hash Set is typically implemented using a Hash Map mechanism, where the elements of the set act as the keys, and a dummy value is assigned to them. It uses hashing to instantly determine whether an element is already present, making it the definitive choice for membership testing and duplicate filtering."

advantages={[
  "It provides extremely fast lookup, insertion, and removal of elements, averaging O(1) time complexity.",
  "It automatically handles uniqueness by rejecting duplicate insertions without throwing manual errors.",
  "It is highly efficient for set operations like unions, intersections, and finding differences between collections.",
  "It eliminates the overhead of tracking associated values when you only care about the existence of the keys.",
  "It drastically speeds up algorithms that require tracking an item's 'visited' status."
]}

disadvantages={[
  "It does not preserve the insertion order of elements, meaning iterating through it returns items unpredictably.",
  "It uses more memory than a standard array or list due to the empty slots needed to minimize hash collisions.",
  "Performance can degrade to O(n) if a poorly designed hash function causes excessive collisions.",
  "It lacks index-based random access, meaning you cannot retrieve the 'third' element directly like an array.",
  "It adds system overhead for small datasets where a simple array scan might practically be faster."
]}

faqs={[
  {
    question: "Why is a Hash Set important in DSA?",
    answer: "A Hash Set is the ultimate tool for handling uniqueness and existence checks. It allows you to clean data or track visited states in linear time without nesting loops."
  },
  {
    question: "What is the main difference between a Hash Map and a Hash Set?",
    answer: "A Hash Map stores data as key-value pairs, mapping a unique key to a specific value. A Hash Set only stores single, unique elements as keys and does not map them to external values."
  },
  {
    question: "Can a Hash Set contain null or empty values?",
    answer: "Yes, most programming languages allow a Hash Set to hold a null or empty value, but it can only contain exactly one null value because duplicates are strictly forbidden."
  },
  {
    question: "How does a Hash Set check for duplicates internally?",
    answer: "When you try to insert an item, the set runs the item through a hash function to find its slot. It checks if an identical item exists at that slot using an equality check; if a match is found, the insertion is ignored."
  }
]}
    />
  );
}