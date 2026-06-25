import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';
import TopicNavigation from '@/components/TopicNavigation.jsx';

export default function BinarySearchTreeTheory() {
  return (
    <>
      <TheoryPageTemplate
      complexityExplanation={{
  time: {
    best: "The best-case time complexity of Binary Search Tree operations such as search, insertion, and deletion is O(log n). This happens when the tree is balanced, meaning the left and right subtrees have nearly equal height. In a balanced BST, each comparison allows the algorithm to move either left or right and ignore almost half of the remaining nodes.",
    average: "The average-case time complexity of Binary Search Tree operations is O(log n) when the tree remains reasonably balanced. With random insertion order, the height of the tree is usually close to logarithmic. Since search, insertion, and deletion follow a path from root to leaf, the number of steps depends mainly on the height of the tree.",
    worst: "The worst-case time complexity of a Binary Search Tree is O(n). This happens when the tree becomes highly skewed, like a linked list. For example, inserting sorted values into a normal BST can create a chain where each node has only one child. In that case, search, insertion, and deletion may need to visit almost every node."
  },
  space: {
    best: "The best-case space complexity for iterative BST operations is O(1) because only a few pointer variables are needed while moving through the tree. If recursion is used, the best recursive space can be O(log n) for a balanced tree because the call stack follows the height of the tree.",
    average: "The average-case space complexity depends on whether the operation is implemented iteratively or recursively. Iterative search and insertion usually use O(1) extra space. Recursive operations use O(h) space, where h is the height of the tree. In an average balanced tree, this becomes O(log n).",
    worst: "The worst-case space complexity is O(n) for recursive BST operations when the tree becomes skewed. Since the height of a skewed BST can become n, the recursion stack may also grow up to n calls. Iterative operations still use O(1) auxiliary space, but the tree itself stores n nodes."
  }
}}

complexitySummary={{
  performance: `A Binary Search Tree is designed to keep data in an ordered structure so that searching, insertion, and deletion can be performed efficiently. The main rule of a BST is that values smaller than a node go to the left subtree, and values greater than the node go to the right subtree. Because of this ordering property, the algorithm can decide at each node whether to move left or right.

When the BST is balanced, its height is close to log n. This gives O(log n) time for search, insertion, and deletion because the algorithm follows only one path from the root to a target position. It does not need to scan all nodes. This makes BSTs much more efficient than unsorted arrays or linked lists for dynamic ordered data.

However, a normal BST does not automatically stay balanced. If elements are inserted in sorted or nearly sorted order, the tree can become skewed. A skewed BST behaves like a linked list, and operations become O(n). This is the biggest performance weakness of a basic BST.

Because of this, balanced BST variants such as AVL Trees and Red-Black Trees are used in real systems when guaranteed O(log n) performance is needed. Still, learning a basic BST is very important because it teaches ordered tree structure, recursive search logic, and the foundation for many advanced tree-based data structures.`,

  tradeoff: `The main trade-off in a Binary Search Tree is between efficient ordered operations and the risk of imbalance. A BST can support search, insertion, deletion, minimum, maximum, predecessor, successor, and sorted traversal efficiently when it is balanced. It is more flexible than a sorted array because insertion and deletion do not require shifting many elements.

However, this benefit depends heavily on tree height. If the tree remains balanced, operations are O(log n). If the tree becomes skewed, operations degrade to O(n). This means a normal BST is simple and useful for learning, but it may not be reliable for performance-critical applications unless balancing is handled.

Space complexity also depends on implementation. Iterative operations can use O(1) extra space, while recursive operations use stack space proportional to tree height. In a balanced tree, recursion stack space is O(log n), but in a skewed tree it can become O(n).

Another trade-off is memory overhead. Unlike arrays, each BST node stores data plus references to child nodes. This uses more memory per element, but it allows dynamic growth and efficient ordered operations without requiring continuous memory like arrays.`,

  interview: `In interviews, Binary Search Tree questions often test whether candidates understand the BST property deeply. You should always explain that for every node, all values in the left subtree are smaller and all values in the right subtree are larger. This property is the reason search, insertion, and deletion can avoid unnecessary branches.

A strong BST explanation should connect complexity directly to tree height. Instead of simply saying search is O(log n), you should say it is O(h), where h is the height of the tree. If the tree is balanced, h = log n. If the tree is skewed, h = n. This explanation shows that you understand both average and worst-case behavior.

Common interview problems include searching in a BST, inserting a node, deleting a node, validating a BST, finding minimum or maximum, lowest common ancestor, kth smallest element, range search, and converting a sorted array to a balanced BST.

Deletion is often the most difficult BST operation because it has three cases: deleting a leaf node, deleting a node with one child, and deleting a node with two children. For two children, the node is usually replaced with its inorder successor or inorder predecessor. Explaining these cases clearly is very important in interviews.

BST is also important because inorder traversal of a BST gives values in sorted order. This property is frequently used in coding problems and helps connect trees with sorting and ordered data processing.`
}}
        topicId="bst"
        title="Binary Search Tree"
        description="A node-based binary tree where left subtree contains only nodes with keys lesser than the root, and right subtree contains keys greater."
        visualizerRoute="/binary-search-tree-visualizer"
        algorithm={[
          "Create the root node if the tree is empty.",
          "To insert a value, start from the root node.",
          "Compare the value with the current node.",
          "If the value is smaller, move to the left subtree.",
          "If the value is greater, move to the right subtree.",
          "Repeat the comparison until a NULL position is found.",
          "Insert the new node at the NULL position.",
          "To search a value, compare it with the current node.",
          "Move left if the value is smaller, otherwise move right.",
          "Continue until the value is found or a NULL node is reached.",
          "For deletion, first locate the target node.",
          "If the node has no children, remove it directly.",
          "If the node has one child, replace it with its child.",
          "If the node has two children, replace it with its inorder successor.",
          "Repeat the BST property after every operation."
        ]}
        stepByStep={[
          {
            title: "Start with Empty Tree",
            description: "Initially the Binary Search Tree is empty.",
            visual: "NULL"
          },
          {
            title: "Insert Root Node",
            description: "The first inserted element becomes the root node.",
            visual: "Insert 10\n\n    10"
          },
          {
            title: "Insert Smaller Element",
            description: "If the new value is smaller than the root, move to the left side.",
            visual: "Insert 5\n\n    10\n   /\n  5"
          },
          {
            title: "Insert Larger Element",
            description: "If the new value is greater than the root, move to the right side.",
            visual: "Insert 15\n\n    10\n   /  \\\n  5   15"
          },
          {
            title: "Continue Recursive Insertion",
            description: "Keep comparing until a suitable empty position is found.",
            visual: "Insert 7\n\n      10\n     /  \\\n    5   15\n     \\\n      7"
          },
          {
            title: "Searching an Element",
            description: "Compare the target value with the current node and move accordingly.",
            visual: "Search 7\n10 → Go Left\n5 → Go Right\n7 → Found"
          },
          {
            title: "Inorder Traversal",
            description: "Visit Left → Root → Right. This produces elements in sorted order.",
            visual: "5 → 7 → 10 → 15"
          },
          {
            title: "Delete Leaf Node",
            description: "A node with no children can be removed directly.",
            visual: "Delete 7\n\n      10\n     /  \\\n    5   15"
          },
          {
            title: "Delete Node with One Child",
            description: "Replace the node with its only child.",
            visual: "Node → Child\nReplace Node by Child"
          },
          {
            title: "Delete Node with Two Children",
            description: "Replace the node with its inorder successor and delete the successor.",
            visual: "Find Smallest Node in Right Subtree\nReplace Current Node"
          },
          {
            title: "Maintain BST Property",
            description: "After every insertion or deletion, the BST property must remain valid.",
            visual: "Left < Parent < Right"
          }
        ]}
        codeImplementations={{
          cpp: "Node* insert(Node* node, int key) {\n  if (node == NULL) return new Node(key);\n  if (key < node->key) node->left = insert(node->left, key);\n  else if (key > node->key) node->right = insert(node->right, key);\n  return node;\n}",
          java: "Node insert(Node root, int key) {\n  if (root == null) { root = new Node(key); return root; }\n  if (key < root.key) root.left = insert(root.left, key);\n  else if (key > root.key) root.right = insert(root.right, key);\n  return root;\n}",
          python: "def insert(root, key):\n  if root is None: return Node(key)\n  else:\n    if root.val == key: return root\n    elif root.val < key: root.right = insert(root.right, key)\n    else: root.left = insert(root.left, key)\n  return root",
          c: `#include <stdio>\n#include <stdlib>\n\nstruct Node {\n    int key;\n    struct Node* left;\n    struct Node* right;\n};\n\nstruct Node* createNode(int key) {\n    struct Node* node = (struct Node*)malloc(sizeof(struct Node));\n    node->key = key;\n    node->left = NULL;\n    node->right = NULL;\n    return node;\n}\n\nstruct Node* insert(struct Node* node, int key) {\n    if(node == NULL)\n        return createNode(key);\n\n    if(key < node->key)\n        node->left = insert(node->left, key);\n    else if(key > node->key)\n        node->right = insert(node->right, key);\n\n    return node;\n}`
        }}
        realWorldApplications={[
  "Binary Search Trees are used when data needs to be stored in sorted order with efficient search, insertion, and deletion operations.",
  "They are useful in database indexing concepts, ordered maps, ordered sets, and range-based searching.",
  "BSTs help understand how sorted data can be organized hierarchically instead of using only arrays.",
  "Self-balancing BST variants such as AVL Trees and Red-Black Trees are used in many real-world libraries and systems."
]}

whenToUse={[
  "Use a Binary Search Tree when you need sorted data with faster search than a linked list.",
  "Use it when frequent insertion, deletion, and search operations are required.",
  "Use BST when inorder traversal should produce sorted output.",
  "Use it when range queries or ordered traversal are important."
]}

whenNotToUse={[
  "Do not use a normal BST when the tree can become highly unbalanced.",
  "Avoid BST if direct index-based access is required.",
  "Do not use BST when a Hash Map gives simpler average O(1) lookup.",
  "Avoid plain BST for production-level performance unless balancing is handled."
]}

commonMistakes={[
  "Confusing Binary Tree with Binary Search Tree.",
  "Forgetting that left subtree values must be smaller and right subtree values must be larger.",
  "Not handling duplicate values properly.",
  "Incorrectly deleting a node with two children.",
  "Assuming BST operations are always O(log N), even when the tree is skewed."
]}

interviewTips={[
  "Always mention the BST property clearly before solving.",
  "Use inorder traversal when sorted order is needed.",
  "For validation problems, use lower and upper bounds instead of checking only parent-child relation.",
  "Discuss worst-case O(N) time when the BST becomes skewed.",
  "Mention balanced BSTs when interviewers ask about performance improvement."
]}

relatedTopics={[
  { title: "Binary Tree", path: "/theory/binary-tree" },
  { title: "Binary Search", path: "/theory/binary-search" },
  { title: "Heap", path: "/theory/heap" },
  { title: "DFS", path: "/dfs-theory" },
  { title: "Segment Tree", path: "/theory/segment-tree" }
]}
        interviewQuestions={interviewQuestions["Binary Search Tree"] || []}
        timeComplexityData={[{ operation: 'Search', best: 'O(log N)', average: 'O(log N)', worst: 'O(N)' }]}
        spaceComplexityData={{ best: 'O(log N)', average: 'O(log N)', worst: 'O(N)' }}
        complexityGraphData={{ labels: [10, 50, 100], datasets: [{ label: 'O(log N)', data: [3.3, 5.6, 6.6], borderColor: '#22c55e', backgroundColor: '#22c55e' }] }}
        topicIntroduction="A Binary Search Tree (BST) is a variant of a binary tree that enforces a strict ordering rule: for any given node, the values of all nodes in its left subtree must be less than its own value, and the values of all nodes in its right subtree must be greater than its own value. This unique property allows for highly efficient searching, insertion, and deletion operations by cutting the potential search space in half with each step."

advantages={[
  "It offers fast search, insertion, and deletion operations, taking O(log n) time on average.",
  "An In-order traversal of a Binary Search Tree always produces the elements in sorted, ascending order.",
  "It maintains data in a dynamically sorted state without needing to re-sort the entire collection manually.",
  "It is highly efficient for range-query operations, such as finding all keys that fall between two given values.",
  "It uses memory dynamically, allocating space only when a new node is actually added."
]}

disadvantages={[
  "In the worst-case scenario (such as inserting sorted data), the tree becomes skewed, and operations degrade to a slow O(n) time complexity.",
  "It requires additional complex logic, like self-balancing algorithms (AVL or Red-Black trees), to guarantee optimal performance.",
  "It uses more memory than a standard array because every single node must store two pointers/references.",
  "Deleting a node with two children requires complex restructuring to maintain the BST properties.",
  "It does not allow constant time O(1) random access to elements by an index."
]}

faqs={[
  {
    question: "Why is a Binary Search Tree important in DSA?",
    answer: "A BST bridges the gap between fast searching (like a sorted array) and fast dynamic manipulation (like a linked list). It is the backbone of ordered sets, maps, and database indexing systems."
  },
  {
    question: "What is the time complexity of searching in a BST?",
    answer: "The average time complexity is O(log n) when the tree is reasonably balanced. However, the worst-case time complexity is O(n) if the tree degrades into a straight line."
  },
  {
    question: "How do you handle duplicate values in a BST?",
    answer: "Duplicates can be handled either by forbidding them entirely, keeping a frequency counter inside each node, or consistently placing them either always in the left subtree or always in the right subtree."
  },
  {
    question: "What is the difference between a Binary Tree and a Binary Search Tree?",
    answer: "A Binary Tree has no ordering constraints on its nodes. A Binary Search Tree strictly requires left children to be smaller than the parent and right children to be larger than the parent."
  }
]}
      />
      <div className="container mx-auto px-4 pb-8">
        <TopicNavigation currentTopicId="bst" isTheory={true} />
      </div>
    </>
  );
}