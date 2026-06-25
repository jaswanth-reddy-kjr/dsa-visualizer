import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function HuffmanCodingTheory() {
  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of Huffman Coding is usually O(n log n), where n is the number of unique characters or symbols. Even when frequencies are simple or already known, the algorithm still needs to build a priority queue and repeatedly combine the two lowest-frequency nodes until one Huffman tree remains.",
    average: "The average-case time complexity is O(n log n). Huffman Coding inserts all unique characters into a priority queue based on frequency. Then it repeatedly removes the two minimum-frequency nodes and inserts their combined node back into the queue. Each priority queue operation takes O(log n), and this process continues until the tree is complete.",
    worst: "The worst-case time complexity is O(n log n). Regardless of the frequency distribution, the algorithm must process all unique symbols and repeatedly perform heap operations to build the Huffman tree. If the input contains many unique symbols, the priority queue operations dominate the total running time."
  },
  space: {
    best: "The best-case space complexity is O(n) because Huffman Coding must store frequency information for each unique character and create tree nodes for the Huffman tree. Even for simple inputs, memory is needed for the frequency table, priority queue, and final code mapping.",
    average: "The average-case space complexity is O(n). The algorithm stores a frequency map, a priority queue of tree nodes, the Huffman tree itself, and a table of generated binary codes. The memory usage grows with the number of unique symbols rather than the total length of the original text.",
    worst: "The worst-case space complexity is O(n), where n is the number of unique symbols. If many different characters appear, the frequency table, priority queue, tree nodes, and code table all grow. The encoded output itself is separate and depends on the total input length and generated code sizes."
  }
}}

complexitySummary={{
  performance: `Huffman Coding is a greedy algorithm used for lossless data compression. Its main idea is to assign shorter binary codes to more frequent characters and longer binary codes to less frequent characters. This reduces the total number of bits needed to represent the original data while still allowing the exact original data to be reconstructed.

The performance of Huffman Coding depends mainly on the number of unique symbols. First, the algorithm counts the frequency of each symbol. Then it builds a priority queue where the least frequent symbols have the highest priority. The two lowest-frequency nodes are repeatedly removed, combined into a new parent node, and inserted back into the priority queue. This process continues until only one tree remains.

The standard time complexity is O(n log n), where n is the number of unique symbols. The logarithmic factor comes from priority queue operations. Each removal and insertion into the heap costs O(log n), and these operations are repeated while constructing the tree.

Huffman Coding performs well when some symbols appear much more frequently than others. In such cases, frequent symbols receive very short codes, producing strong compression. If all symbols have similar frequencies, compression may be less effective, but the algorithm still produces a valid prefix-free code.`,

  tradeoff: `The main trade-off in Huffman Coding is between compression efficiency and the overhead of building and storing the code table. The algorithm can reduce file size by giving shorter codes to frequent symbols, but it must also store or transmit the Huffman tree or code table so that decoding is possible.

Huffman Coding is lossless, which means no information is lost during compression. This is a major advantage for text, files, and data where exact reconstruction is required. However, it may not always produce the smallest possible compression compared with more advanced compression techniques that consider longer patterns or context.

The algorithm also depends heavily on frequency distribution. If the input has repeated characters with uneven frequencies, Huffman Coding works very well. If all characters occur almost equally, the generated codes may have similar lengths, so compression benefit becomes smaller.

Memory usage is O(n) for storing the frequency table, priority queue, tree, and code map. This is efficient when the number of unique symbols is limited, but for very large alphabets or complex symbol sets, the supporting structures can become larger. Therefore, Huffman Coding is most effective when the alphabet size is manageable and symbol frequencies are uneven.`,

  interview: `In interviews, Huffman Coding is usually used to test greedy algorithms, priority queues, binary trees, and compression logic. A strong explanation should start with the goal: assign shorter codes to frequent characters and longer codes to rare characters. Then explain how the priority queue helps repeatedly choose the two lowest-frequency nodes.

You should clearly mention that Huffman Coding builds a binary tree. Leaf nodes represent characters, and paths from the root to leaves form binary codes. Moving left can represent 0 and moving right can represent 1. Because every character is stored at a leaf, no code becomes the prefix of another code. This prefix-free property allows unambiguous decoding.

When discussing complexity, explain that building the frequency table depends on the input length, while building the Huffman tree depends on the number of unique symbols. The tree-building phase is O(n log n) because priority queue operations are repeated for n unique symbols.

Common interview follow-ups include explaining why Huffman Coding is greedy, why the two least frequent nodes are combined first, how decoding works, and why prefix-free codes are important. A good answer should also mention that Huffman Coding is lossless and that compression effectiveness depends on frequency distribution.`
}}
      title="Huffman Coding"
      description="Huffman Coding is a greedy algorithm used for lossless data compression by assigning variable-length codes based on character frequencies."

      visualizerRoute="/huffman-coding"

      algorithm={[
        "Count frequency of each character in the input string.",
        "Create a leaf node for each character and insert into a min-heap (priority queue).",
        "While heap size > 1:",
        "  - Extract two nodes with smallest frequency.",
        "  - Create a new internal node with frequency = sum of both.",
        "  - Assign left and right children.",
        "  - Insert new node back into heap.",
        "The remaining node is the root of Huffman Tree.",
        "Traverse the tree:",
        "  - Left edge = 0",
        "  - Right edge = 1",
        "Generate binary codes for all characters.",
        "Replace original text using generated codes (compression)."
      ]}

      stepByStep={[
        {
          title: "Step 1 - Frequency Count",
          description: "Count occurrences of each character.",
          visual: "A:5, B:2, C:1, D:3"
        },
        {
          title: "Step 2 - Build Min Heap",
          description: "Insert all characters into priority queue.",
          visual: "[C(1), B(2), D(3), A(5)]"
        },
        {
          title: "Step 3 - First Merge",
          description: "Remove two smallest nodes.",
          visual: "C(1) + B(2) → Node(3)"
        },
        {
          title: "Step 4 - Second Merge",
          description: "Merge new node with next smallest.",
          visual: "Node(3) + D(3) → Node(6)"
        },
        {
          title: "Step 5 - Final Merge",
          description: "Merge remaining nodes.",
          visual: "Node(6) + A(5) → Root(11)"
        },
        {
          title: "Step 6 - Assign Codes",
          description: "Traverse tree and assign binary codes.",
          visual: "A=0, B=110, C=111, D=10"
        },
        {
          title: "Step 7 - Compression",
          description: "Replace characters with codes.",
          visual: "Original → Compressed binary string"
        }
      ]}

      codeImplementations={{
        cpp: `#include <bits/stdc++.h>
using namespace std;

struct Node {
    char ch;
    int freq;
    Node *left, *right;
    Node(char c, int f) {
        ch = c;
        freq = f;
        left = right = NULL;
    }
};

struct compare {
    bool operator()(Node* a, Node* b) {
        return a->freq > b->freq;
    }
};

void printCodes(Node* root, string str) {
    if(!root) return;

    if(root->ch != '$')
        cout << root->ch << ": " << str << endl;

    printCodes(root->left, str + "0");
    printCodes(root->right, str + "1");
}`,

        java: `import java.util.*;

class Node {
    char ch;
    int freq;
    Node left, right;

    Node(char c, int f) {
        ch = c;
        freq = f;
    }
}

public class Huffman {
    public void printCodes(Node root, String str) {
        if(root == null) return;

        if(root.ch != '$')
            System.out.println(root.ch + ":" + str);

        printCodes(root.left, str + "0");
        printCodes(root.right, str + "1");
    }
}`,

        python: `import heapq

class Node:
    def __init__(self, char, freq):
        self.char = char
        self.freq = freq
        self.left = None
        self.right = None

def print_codes(root, s=""):
    if root is None:
        return

    if root.char != '$':
        print(root.char, ":", s)

    print_codes(root.left, s + "0")
    print_codes(root.right, s + "1")`,

        c: `// Huffman Coding requires tree + heap implementation
// Typically implemented using struct + priority queue logic
// See full implementation in C++ version`
      }}

      timeComplexityData={[
        {
          operation: "Build Huffman Tree",
          best: "O(n log n)",
          average: "O(n log n)",
          worst: "O(n log n)"
        },
        {
          operation: "Encoding",
          best: "O(n)",
          average: "O(n)",
          worst: "O(n)"
        }
      ]}

      spaceComplexityData={{
        best: "O(n)",
        average: "O(n)",
        worst: "O(n)"
      }}
      realWorldApplications={[
  "Huffman Coding is used in ZIP compression utilities.",
  "Image formats such as JPEG use Huffman Coding for compression.",
  "Audio and video compression standards use Huffman Coding techniques.",
  "It helps reduce storage requirements and transmission costs."
]}

whenToUse={[
  "Use Huffman Coding when lossless compression is required.",
  "Use it when symbol frequencies are known.",
  "Use it to minimize average encoding length.",
  "Use it in data compression systems."
]}

whenNotToUse={[
  "Do not use Huffman Coding when frequencies change frequently.",
  "Avoid it when fixed-length encoding is required.",
  "Do not use it when compression benefits are minimal.",
  "Avoid it for already highly compressed data."
]}

commonMistakes={[
  "Incorrect frequency calculation.",
  "Building the Huffman Tree incorrectly.",
  "Confusing encoding and decoding processes.",
  "Ignoring edge cases with a single symbol.",
  "Misunderstanding prefix-free codes."
]}

interviewTips={[
  "Understand greedy construction of the Huffman Tree.",
  "Know why Huffman Coding produces optimal prefix codes.",
  "Practice tree construction manually.",
  "Explain encoding and decoding clearly.",
  "Be comfortable using Priority Queues in the implementation."
]}

relatedTopics={[
  { title: "Heap", path: "/theory/heap" },
  { title: "Greedy Algorithms", path: "/theory/graph" },
  { title: "Binary Tree", path: "/theory/binary-tree" },
  { title: "Priority Queue", path: "/theory/heap" },
  { title: "Recursion Trees", path: "/theory/recursion-trees" }
]}
      interviewQuestions={
        interviewQuestions["Huffman Coding"] || [
          "Why is Huffman Coding optimal?",
          "Why use a min heap?",
          "Difference between Huffman and LZW?",
          "Is Huffman Coding stable for equal frequencies?"
        ]
      }
      topicIntroduction="Huffman Coding is a popular greedy algorithm used for lossless data compression. It assigns variable-length binary codes to characters based on their frequencies of occurrence in a given text. The most frequent characters are assigned the shortest codes, while the least frequent characters receive the longest codes. By structuring these codes using a binary tree, Huffman Coding ensures that no code is a prefix of another, making decompression efficient and unambiguous."

advantages={[
  "It provides excellent lossless compression ratios for data with highly unequal character distributions.",
  "It guarantees prefix-free codes, which means a sequence of encoded bits can be parsed uniquely without delimiters.",
  "It uses a deterministic, greedy framework that consistently builds an optimal structural tree.",
  "It is widely used as a core stage in mainstream compression standards like JPEG, MP3, and GZIP.",
  "It minimizes transmission bandwidth and storage overhead significantly for static files."
]}

disadvantages={[
  "It requires a two-pass process over the source data: one pass to calculate frequencies and a second pass to encode the file.",
  "The decoding process can be slow because it involves walking down a binary tree bit-by-bit.",
  "The overhead of storing or transmitting the huffman tree structure alongside the encoded data can offset compression gains for small files.",
  "It is poorly suited for real-world data streams where character frequencies change dynamically over time.",
  "Implementing the tree-building process involves complex coordination between priority queues, tree nodes, and bit manipulation."
]}

faqs={[
  {
    question: "Why is Huffman Coding important in DSA?",
    answer: "It is a prime example of a greedy choice property producing a globally optimal solution. It teaches students how to combine binary trees, hash maps, and priority queues to solve real-world system optimization constraints."
  },
  {
    question: "What is a prefix-free code?",
    answer: "A prefix-free code means that no character's binary code is a prefix (the start) of another character's code. For example, if 'A' is coded as 01, no other character code will begin with 01. This prevents ambiguity during decompression."
  },
  {
    question: "What data structures are needed to implement Huffman Coding?",
    answer: "It requires a frequency map (Hash Map) to count characters, a Min-Heap (Priority Queue) to repeatedly extract the lowest frequency nodes, and a Binary Tree to build the final structural hierarchy."
  },
  {
    question: "What is the time complexity of building the Huffman Tree?",
    answer: "The time complexity is O(n log n), where n is the number of unique characters. This is because we perform extract-min and insert operations on a priority queue of size n exactly n-1 times."
  }
]}
    />
  );
}