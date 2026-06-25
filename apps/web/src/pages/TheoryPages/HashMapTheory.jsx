import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function HashMapTheory() {
  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of Hash Map operations such as insertion, search, and deletion is O(1). This happens when the hash function distributes keys evenly and the required key is placed directly in its computed bucket without collisions. In that situation, the operation can be completed with a constant number of steps.",
    average: "The average-case time complexity of Hash Map operations is O(1). In normal conditions, a good hash function spreads keys across buckets, keeping collisions low. Even when some collisions occur, resizing and load factor management help keep the number of elements per bucket small, so operations remain close to constant time.",
    worst: "The worst-case time complexity can become O(n) when many keys collide into the same bucket or when the hash function performs poorly. If several keys map to the same location, the Hash Map may need to scan multiple entries to find, insert, or delete a key. Some implementations reduce this risk using balanced trees inside buckets."
  },
  space: {
    best: "The best-case space complexity is O(n) because a Hash Map must store key-value pairs. Even if operations are very fast, the data structure needs memory for all inserted entries and its internal bucket array.",
    average: "The average-case space complexity is O(n). The Hash Map stores n key-value pairs and also maintains internal buckets. Extra memory is used to reduce collisions and keep operations efficient. This additional storage is the reason Hash Maps provide fast average-case access.",
    worst: "The worst-case space complexity is O(n). Even if many collisions occur, the Hash Map still stores all keys and values. Additional overhead may come from bucket structures, linked lists, tree nodes, resizing, and load factor management, but the growth is still proportional to the number of stored entries."
  }
}}

complexitySummary={{
  performance: `A Hash Map is a data structure that stores data in key-value pairs and allows fast insertion, search, and deletion. Its performance comes from using a hash function. The hash function converts a key into an index, and that index decides where the value should be stored. If the hash function distributes keys well, operations can be done in O(1) average time.

The best and average cases are O(1) because the key can usually be located directly using its hash value. This is why Hash Maps are widely used in coding interviews and real applications. They are excellent for frequency counting, lookup tables, caching, grouping, detecting duplicates, and storing relationships between values.

However, the worst case can become O(n) when many keys collide. A collision happens when different keys produce the same bucket index. If too many collisions happen in one bucket, the Hash Map may need to search through multiple entries. Modern implementations reduce this issue using resizing, better hashing, and sometimes tree-based buckets.

Hash Maps are powerful because they often reduce brute-force nested-loop solutions to linear time. For example, checking pairs, counting frequencies, or remembering previously seen values can often be solved efficiently using a Hash Map. This makes Hash Map one of the most useful DSA tools for optimization.`,

  tradeoff: `The main trade-off of a Hash Map is memory usage in exchange for speed. A Hash Map uses extra memory to store key-value pairs and internal bucket structures. This additional memory allows fast lookup and avoids repeated scanning. In many problems, using a Hash Map changes an O(n²) brute-force solution into an O(n) solution.

However, Hash Maps do not maintain sorted order by default. If order matters, a Tree Map, ordered map, or sorting step may be needed. Hash Maps are best when fast access is more important than sorted traversal. They are not ideal when the problem requires processing keys in increasing or decreasing order.

Another trade-off is dependency on hashing quality. A good hash function spreads keys evenly, giving O(1) average performance. A poor hash function can create many collisions and reduce efficiency. In most standard libraries, hashing is handled internally, but understanding collisions is still important for complexity analysis.

Hash Maps also have overhead from resizing. When the number of elements grows beyond a certain load factor, the table may resize and rehash entries. This operation can be expensive at that moment, but across many operations, the average cost remains O(1). This is called amortized constant time.`,

  interview: `In interviews, Hash Maps are one of the most important tools for optimizing solutions. They are commonly used when a problem requires fast lookup, counting, grouping, or checking whether something was seen before. Problems like Two Sum, group anagrams, longest substring without repeating characters, subarray sum equals k, and frequency counting often use Hash Maps.

A strong interview explanation should mention that insertion, search, and deletion are O(1) on average, but O(n) in the worst case due to collisions. You should also explain that the space complexity is O(n) because the map stores up to n key-value pairs.

Interviewers often expect candidates to identify when a Hash Map can replace a nested loop. For example, instead of comparing every pair of elements, you can store previously seen values and check complements in constant time. This shows that you understand how extra memory can improve time complexity.

A good Hash Map answer should also mention edge cases such as duplicate keys, updating counts, missing keys, collision handling, and whether order matters. If sorted order is required, Hash Map may not be the correct structure. Understanding this distinction helps choose the right data structure during interviews.`
}}
      title="Hash Map"
      description="A Hash Map is a data structure that stores key-value pairs and provides fast insertion, deletion, and lookup using a hash function."
      visualizerRoute="/hash-map"

      algorithm={[
        "Take the key and pass it through a hash function to generate a numeric hash code.",
        "Compress the hash code using modulo operation to map it into an array index (bucket).",
        "Store the key-value pair in that bucket.",
        "If multiple keys map to the same bucket, a collision occurs.",
        "Resolve collisions using chaining (linked list) or open addressing (probing).",
        "For searching, recompute hash and go directly to the bucket instead of scanning full data.",
        "This gives near O(1) average time complexity for operations."
      ]}

      stepByStep={[
        {
          title: "Step 1 - Hashing the Key",
          description: "Convert the key into a numeric hash value.",
          visual: "hash('apple') → 5123"
        },
        {
          title: "Step 2 - Index Mapping",
          description: "Compress hash into valid bucket range.",
          visual: "5123 % 5 = bucket index 3"
        },
        {
          title: "Step 3 - Insert into Bucket",
          description: "Store key-value pair in computed bucket.",
          visual: "Bucket[3] = { apple: 10 }"
        },
        {
          title: "Step 4 - Collision Handling",
          description: "If bucket already has elements, add using chaining.",
          visual: "Bucket[3] → [ {orange: 5}, {apple: 10} ]"
        },
        {
          title: "Step 5 - Search Operation",
          description: "Directly jump to bucket instead of full scan.",
          visual: "Search apple → go to bucket 3 → find instantly"
        }
      ]}

      codeImplementations={{
        cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    unordered_map<string, int> mp;

    mp["apple"] = 10;
    mp["banana"] = 20;

    cout << mp["apple"];
    return 0;
}`,

        java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        HashMap<String, Integer> map = new HashMap<>();

        map.put("apple", 10);
        map.put("banana", 20);

        System.out.println(map.get("apple"));
    }
}`,

        python: `# Hash Map using dictionary

mp = {}

mp["apple"] = 10
mp["banana"] = 20

print(mp["apple"])`,

        c: `// C does not have built-in hash map
// You must implement hashing manually using arrays + linked lists`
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
        "Hash Maps are used in databases for fast record retrieval.",
        "Caching systems use hash maps to store frequently accessed data.",
        "Compilers use hash maps for symbol tables and identifier lookup.",
        "Many real-world applications use hash maps for counting, indexing, and searching."
      ]}

      whenToUse={[
        "Use Hash Maps when fast key-value lookup is required.",
        "Use them for frequency counting problems.",
        "Use Hash Maps when searching repeatedly in large datasets.",
        "Use them when average O(1) access time is beneficial."
      ]}

      whenNotToUse={[
        "Do not use Hash Maps when ordering of elements is important.",
        "Avoid them when memory usage is a major concern.",
        "Do not use Hash Maps if simple arrays can solve the problem efficiently.",
        "Avoid using complex keys that require expensive hashing."
      ]}

      commonMistakes={[
        "Forgetting to check whether a key already exists.",
        "Confusing keys and values during implementation.",
        "Ignoring hash collisions.",
        "Using unnecessary Hash Maps where arrays are sufficient.",
        "Not considering memory overhead."
      ]}

      interviewTips={[
        "Always mention average and worst-case complexity.",
        "Practice frequency-counting problems.",
        "Know the difference between Hash Map and Hash Set.",
        "Explain collision handling techniques if asked.",
        "Consider edge cases involving duplicate keys."
      ]}

      relatedTopics={[
        { title: "Hash Set", path: "/hash-set-theory" },
        { title: "Arrays", path: "/sorting-theory" },
        { title: "Sliding Window", path: "/sliding-window-technique-theory" },
        { title: "Two Pointers", path: "/two-pointers-technique-theory" },
        { title: "Prefix Sum", path: "/prefix-sum-theory" }
      ]}

      interviewQuestions={
        interviewQuestions["Hash Map"] || [
          "What is a hash collision?",
          "How does a hash function work?",
          "Difference between HashMap and HashSet?",
          "Why is average time O(1)?",
          "What is load factor in hashing?"
        ]
      }

      topicIntroduction="A Hash Map (or Hash Table) is a data structure that stores key-value pairs, offering exceptionally fast data retrieval. It uses a mathematical function called a hash function to compute an index into an array of buckets or slots, from which the desired value can be found. By converting keys into specific array indices, a Hash Map can look up, insert, and delete elements in constant time on average, making it one of the most efficient structures for dictionary-like data retrieval."

      advantages={[
        "It offers incredibly fast search, insertion, and deletion operations, averaging O(1) time complexity.",
        "It is highly versatile, allowing almost any data type (strings, integers, custom objects) to be used as a key.",
        "It eliminates the need to scan through an entire collection linearly to find an item.",
        "It is ideal for implementing real-world caches, dictionaries, database indexes, and lookup registries.",
        "It simplifies tracking frequencies or occurrences of items in a dataset."
      ]}

      disadvantages={[
        "In the worst-case scenario where many keys map to the same index (high collisions), performance can degrade to O(n).",
        "It does not maintain any native ordering or sorting of its keys or values.",
        "It can consume significant memory because it requires a larger underlying array to keep collisions low.",
        "Designing a high-quality hash function that distributes keys uniformly can be mathematically complex.",
        "It does not support efficient range queries (e.g., finding all keys between value X and value Y)."
      ]}

      faqs={[
        {
          question: "Why is a Hash Map important in DSA?",
          answer: "A Hash Map fundamentally shifts how we approach data retrieval by trading a small amount of memory for unparalleled O(1) speed. It is arguably the most frequently used data structure in coding interviews to optimize nested loops."
        },
        {
          question: "What is a hash collision and how is it resolved?",
          answer: "A collision occurs when two distinct keys produce the exact same array index from the hash function. It is commonly resolved using Chaining (storing colliding items in a linked list or tree at that index) or Open Addressing (finding the next available empty slot in the array)."
        },
        {
          question: "What is the Load Factor in a Hash Map?",
          answer: "The load factor is the ratio of the number of stored elements to the total capacity of the hash map. When this ratio crosses a certain threshold (typically 0.75), the map automatically resizes its internal array and rehashes the elements to maintain fast performance."
        },
        {
          question: "What is the difference between a Hash Map and a standard Array?",
          answer: "An array requires integer indices to access elements directly. A Hash Map allows you to use customized, non-integer keys to instantly access associated data values."
        }
      ]}
    />
  );
}