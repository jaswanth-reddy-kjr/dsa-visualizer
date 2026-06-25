import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function TrieTheory() {

  // SAFE QUESTION ACCESS (prevents empty UI issue)
  const trieQuestions =
    interviewQuestions?.["Trie"] ||
    interviewQuestions?.trie ||
    [];

  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of Trie operations can be O(1) when the word or prefix is empty, or when the operation fails immediately at the first character because the required path does not exist. In such cases, only one or very few nodes are checked before the algorithm stops.",
    
    average: "The average-case time complexity of Trie insertion, search, and prefix checking is O(L), where L is the length of the word or prefix. The algorithm processes one character at a time and moves through the Trie according to those characters. The number of stored words does not directly decide the operation time; the length of the input string does.",
    
    worst: "The worst-case time complexity is O(L), where L is the length of the word being inserted or searched. If every character exists and must be checked, the algorithm travels from the root through L levels. Even if the Trie contains many words, the operation depends mainly on word length, not the total number of words."
  },
  space: {
    best: "The best-case space complexity for inserting a word can be O(1) if all required characters already exist in the Trie and only the end-of-word marker needs to be updated. Searching or prefix checking also uses O(1) auxiliary space when implemented iteratively.",
    
    average: "The average-case space complexity for storing words in a Trie is O(total characters). Each unique character path may require a new node. If many words share common prefixes, memory is saved because the shared prefix is stored only once.",
    
    worst: "The worst-case space complexity is O(N × L), where N is the number of words and L is the average or maximum word length. This happens when very few prefixes are shared between words, causing many separate nodes to be created. Each node may also store child references, increasing memory usage."
  }
}}

complexitySummary={{
  performance: `A Trie, also called a prefix tree, is a tree-based data structure designed for storing and searching strings efficiently. Each node represents a character, and paths from the root to nodes represent prefixes or complete words. Unlike a Hash Set or Hash Map, which usually checks the whole key through hashing, a Trie processes strings character by character.

The main performance advantage of a Trie is that operations depend on the length of the word or prefix, not directly on the number of stored words. Searching for a word of length L takes O(L) time because the algorithm checks one character at each level. Inserting a word also takes O(L) time because each character must be processed and possibly added as a new node.

Trie is especially powerful for prefix-based problems. Checking whether any word starts with a given prefix also takes O(P), where P is the prefix length. This makes Trie highly efficient for autocomplete systems, dictionary search, spell checking, contact search, search suggestions, and word games.

Compared with scanning a list of words, Trie gives much better performance for repeated prefix queries. Without a Trie, checking a prefix may require scanning many words. With a Trie, the algorithm simply follows the prefix path once. This makes Trie an excellent choice when many words are stored and prefix operations are frequent.`,

  tradeoff: `The main trade-off of Trie is memory usage. While Trie provides efficient prefix operations, it can use more memory than arrays, hash sets, or sorted lists. Each node may store multiple child references, an end-of-word flag, and sometimes additional metadata such as word count or prefix count. If the alphabet size is large, memory usage can become significant.

Trie becomes memory-efficient when many words share common prefixes. For example, words like "car", "card", "care", and "carry" reuse the same initial path. This sharing reduces duplicate storage. However, if words have very different prefixes, the Trie creates many separate branches and consumes more memory.

Another trade-off is implementation complexity. A Hash Set is usually simpler for checking whether a full word exists. But if the problem requires prefix search, autocomplete, lexicographical traversal, or word suggestions, Trie becomes much more suitable.

Trie also does not automatically provide constant-time operations like Hash Map average lookup. Its complexity is based on string length. This is beneficial when words are short and prefix operations matter, but for simple exact lookup only, Hash Set may be easier and more memory-friendly.`,

  interview: `In interviews, Trie questions usually appear when the problem involves strings, prefixes, dictionaries, or word search. A strong explanation should begin by saying that Trie stores characters level by level and that each root-to-node path represents a prefix. Complete words are usually marked using an isEnd or isWord flag.

When discussing complexity, clearly mention that insertion, search, and startsWith operations take O(L), where L is the length of the word or prefix. This is better than saying only O(n), because n may refer to the number of stored words. Trie complexity depends mainly on input string length.

Common interview problems involving Trie include Implement Trie, Word Search II, Search Suggestions System, Replace Words, Longest Word in Dictionary, Maximum XOR of Two Numbers, and Design Add and Search Words Data Structure. Some advanced Trie problems also combine DFS, backtracking, and prefix pruning.

A good interview answer should also discuss memory trade-offs. Trie can be faster for prefix problems but may use a lot of memory because each node stores child links. Explaining when to use Trie instead of Hash Set or sorting shows that you understand the data structure deeply and can choose it correctly based on problem requirements.`
}}
      topicId="trie"
      title="Trie (Prefix Tree)"
      description="A specialized tree data structure used to store dynamic sets of strings, where keys are distributed across nodes."

      visualizerRoute="/trie-visualizer"

      keyPoints={[
        "Efficient for prefix-based searches",
        "Stores characters instead of full strings",
        "Search time depends on string length O(M)",
        "Memory intensive due to branching nodes",
        "Used in autocomplete, spell checkers, dictionaries"
      ]}

      algorithm={[
        "Start with an empty root node.",
        "For each word, traverse character by character.",
        "Create new nodes if path does not exist.",
        "Mark last node as end of word.",
        "For search, traverse each character step-by-step.",
        "If path breaks, word does not exist.",
        "For prefix search, ensure path exists till prefix ends.",
        "Use children pointers to navigate tree.",
        "Repeat until all operations are completed.",
        "Return true if valid path or word found."
      ]}

      stepByStep={[
        {
          title: "Start with Root",
          description: "Trie starts with an empty root node.",
          visual: "Root"
        },
        {
          title: "Insert 'CAR'",
          description: "Create path for each character.",
          visual: "Root → C → A → R"
        },
        {
          title: "Mark End",
          description: "Mark last node as complete word.",
          visual: "R (End of Word)"
        },
        {
          title: "Insert Another Word",
          description: "Reuse existing prefix if available.",
          visual: "CAR + CART (shares CAR)"
        },
        {
          title: "Prefix Search",
          description: "Check if prefix exists.",
          visual: "Search 'CA' → Found"
        },
        {
          title: "Search Failure",
          description: "If path breaks, word not found.",
          visual: "Search 'CAT' → Not Found"
        },
        {
          title: "Shared Prefix",
          description: "Multiple words share same root path.",
          visual: "CAR → CART → CARE"
        },
        {
          title: "Traversal",
          description: "Move character by character.",
          visual: "C → A → R"
        },
        {
          title: "Optimization Use",
          description: "Used in autocomplete systems.",
          visual: "Google Search Suggestions"
        },
        {
          title: "Final Structure",
          description: "Trie stores multiple words efficiently.",
          visual: "Dictionary built successfully"
        }
      ]}

      codeImplementations={{
        cpp: `struct TrieNode {
    TrieNode* children[26];
    bool isEndOfWord;

    TrieNode() {
        isEndOfWord = false;
        for (int i = 0; i < 26; i++)
            children[i] = NULL;
    }
};`,

        java: `class TrieNode {
    TrieNode[] children = new TrieNode[26];
    boolean isEndOfWord;

    TrieNode() {
        isEndOfWord = false;
        for (int i = 0; i < 26; i++)
            children[i] = null;
    }
}`,

        python: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.isEndOfWord = False`,

        c: `struct TrieNode {
    struct TrieNode* children[26];
    int isEndOfWord;
};`
      }}
      realWorldApplications={[
  "Tries are used in autocomplete systems like Google Search.",
  "Dictionary applications use Tries for fast word lookup.",
  "Spell-checking systems use Trie structures.",
  "Search engines use Trie-like indexing for text processing."
]}

whenToUse={[
  "Use Trie when dealing with string prefixes.",
  "Use it for autocomplete functionality.",
  "Use it for fast dictionary lookups.",
  "Use it when multiple string searches are performed frequently."
]}

whenNotToUse={[
  "Avoid Trie when memory usage is limited.",
  "Do not use it for small datasets.",
  "Avoid it when hashing provides a simpler solution.",
  "Do not use it when prefix-based operations are unnecessary."
]}

commonMistakes={[
  "Incorrect node creation.",
  "Not marking end-of-word properly.",
  "Wasting memory with unnecessary nodes.",
  "Incorrect traversal logic.",
  "Forgetting to handle duplicate insertions."
]}

interviewTips={[
  "Master insertion, search, and prefix operations.",
  "Understand Trie node structure clearly.",
  "Practice autocomplete problems.",
  "Compare Trie with HashMap solutions.",
  "Know the memory-performance tradeoff."
]}

relatedTopics={[
  { title: "Hash Map", path: "/hash-map-theory" },
  { title: "DFS", path: "/dfs-theory" },
  { title: "Binary Search Tree", path: "/theory/binary-search-tree" },
  { title: "Recursion", path: "/theory/recursion-trees" },
  { title: "Graph", path: "/theory/graph" }
]}
      interviewQuestions={trieQuestions}

      timeComplexityData={[
        { operation: 'Search / Insert', best: 'O(M)', average: 'O(M)', worst: 'O(M)' }
      ]}

      spaceComplexityData={{
        best: 'O(N*M)',
        average: 'O(N*M)',
        worst: 'O(N*M)'
      }}

      complexityGraphData={{
        labels: [10, 50, 100],
        datasets: [
          {
            label: 'O(M)',
            data: [5, 5, 5],
            borderColor: '#22c55e',
            backgroundColor: '#22c55e'
          }
        ]
      }}
      topicIntroduction="A Trie (pronounced 'try', also known as a prefix tree) is a specialized, tree-like data structure used to store and manage a collection of strings. Unlike standard binary trees, nodes in a Trie do not store an entire word; instead, each node represents a single character, and the paths down the tree branches spell out full words. By sharing common character prefixes across paths, a Trie optimizes string lookups and facilitates incredibly fast prefix matching."

advantages={[
  "It delivers blindingly fast lookup speeds, searching for a word in O(k) time where k is the length of the string, completely independent of total database size.",
  "It handles prefix-matching operations natively, making it superior to standard hash tables for auto-complete systems.",
  "It saves substantial memory when storing large vocabularies with highly repetitive word prefixes.",
  "It avoids hash function dependencies and entirely eliminates the performance penalties caused by hash collisions.",
  "It easily organizes strings alphabetically through standard depth-first tree traversal paths."
]}

disadvantages={[
  "It can be exceptionally memory-heavy because every single node must allocate an array of pointers for every possible alphabet character.",
  "Implementing a clean, fully functional Trie requires intricate nested node creation logic and pointer tracking.",
  "It is highly specific to string data types or sequential character arrays, lacking general-purpose data versatility.",
  "For small, non-overlapping vocabularies, a standard hash map or sorted array will look up values with a much smaller memory profile.",
  "Deleting a word requires careful bottom-up pruning logic to avoid accidentally severing adjacent words that share identical prefixes."
]}

faqs={[
  {
    question: "Why is a Trie important in DSA?",
    answer: "A Trie demonstrates how to structuralize character sequences into a shared network matrix. It teaches advanced multi-way branching concepts that power modern text searching and parsing components."
  },
  {
    question: "How does a Trie know when a full word has been formed?",
    answer: "Each node contains a boolean flag (typically named 'isEndOfWord' or 'isTerminal'). When a word is fully inserted, this flag is set to true on the final character node to mark a complete valid term."
  },
  {
    question: "What are the common real-world use cases for a Trie?",
    answer: "Tries are the primary engine behind search engine auto-suggestions, dictionary spell-checkers, IP routing lookups, and word validation modules in crossword puzzle games."
  },
  {
    question: "How can you optimize the heavy memory footprint of a standard Trie node?",
    answer: "You can optimize memory by replacing the fixed alphabet pointer array inside each node with a dynamic Hash Map or Linked List, or by upgrading to a Radix Tree (compressed trie) where single-child node paths are merged into single nodes."
  }
]}
    />
  );
}