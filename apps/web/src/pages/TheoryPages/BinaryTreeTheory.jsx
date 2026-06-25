import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function BinaryTreeTheory() {
  return <TheoryPageTemplate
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
    title="Binary Tree"
    description="A hierarchical data structure where each node has at most two children, commonly referred to as the left child and the right child."
    visualizerRoute="/binary-tree-visualizer"
    algorithm={[
      "Create the root node of the tree.",
      "Insert child nodes as left or right children of existing nodes.",
      "Each node can have at most two children.",
      "Store data inside every node.",
      "Connect nodes using left and right pointers/references.",
      "Traverse the tree using a traversal technique.",
      "For Inorder Traversal, visit Left → Root → Right.",
      "For Preorder Traversal, visit Root → Left → Right.",
      "For Postorder Traversal, visit Left → Right → Root.",
      "Continue traversal until every node is visited.",
      "Perform required operations such as search, count, height calculation, or deletion.",
      "Repeat recursively for all subtrees."
    ]}
    stepByStep={[
      {
        title: "Create Root Node",
        description: "Every Binary Tree starts with a single root node.",
        visual: "10"
      },
      {
        title: "Add Left Child",
        description: "Attach a node as the left child of the root.",
        visual: "    10\n   /\n  5"
      },
      {
        title: "Add Right Child",
        description: "Attach a node as the right child of the root.",
        visual: "    10\n   /  \\\n  5   15"
      },
      {
        title: "Expand the Tree",
        description: "Each child node can further have its own left and right children.",
        visual: "       10\n      /  \\\n     5   15\n    / \\    \\\n   2   7   20"
      },
      {
        title: "Understand Node Structure",
        description: "Every node stores data and pointers to its left and right children.",
        visual: "[ Left Pointer | Data | Right Pointer ]"
      },
      {
        title: "Inorder Traversal",
        description: "Visit Left Subtree, then Root, then Right Subtree.",
        visual: "2 → 5 → 7 → 10 → 15 → 20"
      },
      {
        title: "Preorder Traversal",
        description: "Visit Root first, then Left Subtree, then Right Subtree.",
        visual: "10 → 5 → 2 → 7 → 15 → 20"
      },
      {
        title: "Postorder Traversal",
        description: "Visit Left Subtree, then Right Subtree, then Root.",
        visual: "2 → 7 → 5 → 20 → 15 → 10"
      },
      {
        title: "Calculate Height",
        description: "Height is the longest path from root to any leaf node.",
        visual: "Height = 3 Levels"
      },
      {
        title: "Search for a Node",
        description: "Traverse through nodes until the target value is found.",
        visual: "Search 20\n10 → 15 → 20 ✓"
      },
      {
        title: "Leaf Nodes",
        description: "Nodes with no children are called leaf nodes.",
        visual: "Leaf Nodes: 2, 7, 20"
      },
      {
        title: "Complete Binary Tree Structure",
        description: "All nodes together form the final Binary Tree.",
        visual: "       10\n      /  \\\n     5   15\n    / \\    \\\n   2   7   20"
      }
    ]}
    codeImplementations={{
      cpp: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;

    Node(int val) {
        data = val;
        left = right = NULL;
    }
};

int main() {
    Node* root = new Node(10);
    root->left = new Node(5);
    root->right = new Node(15);
    return 0;
}`,

      java: `class Node {
    int data;
    Node left, right;

    Node(int data) {
        this.data = data;
        left = right = null;
    }
}

public class BinaryTree {
    public static void main(String[] args) {
        Node root = new Node(10);
        root.left = new Node(5);
        root.right = new Node(15);
    }
}`,

      python: `class Node:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None

root = Node(10)
root.left = Node(5)
root.right = Node(15)`,

      c: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* left;
    struct Node* right;
};

struct Node* createNode(int value) {
    struct Node* node =
        (struct Node*)malloc(sizeof(struct Node));

    node->data = value;
    node->left = NULL;
    node->right = NULL;

    return node;
}

int main() {
    struct Node* root = createNode(10);
    root->left = createNode(5);
    root->right = createNode(15);

    return 0;
}`
    }}
    realWorldApplications={[
  "Binary Trees are used to represent hierarchical data such as file systems, organizational structures, and XML/HTML documents.",
  "Expression Trees, a special type of Binary Tree, are used by compilers to evaluate mathematical expressions.",
  "Binary Trees form the foundation for advanced structures such as Binary Search Trees, Heaps, Segment Trees, and Huffman Trees.",
  "Many AI, database, and operating system applications use tree-based structures for efficient storage and retrieval."
]}

whenToUse={[
  "Use Binary Trees when data naturally forms a parent-child hierarchy.",
  "Use them when recursive traversal and divide-and-conquer approaches simplify the solution.",
  "Use Binary Trees for problems involving traversal, depth, height, ancestors, descendants, and path calculations.",
  "Use them as the foundation for more advanced tree-based data structures."
]}

whenNotToUse={[
  "Do not use a Binary Tree when simple arrays or linked lists solve the problem efficiently.",
  "Avoid Binary Trees when direct indexing is required frequently.",
  "Do not use unbalanced trees for large datasets where performance is critical.",
  "Avoid Binary Trees when graph structures with multiple connections are needed."
]}

commonMistakes={[
  "Confusing Binary Trees with Binary Search Trees.",
  "Using incorrect traversal order while solving problems.",
  "Forgetting base cases in recursive tree functions.",
  "Not handling null nodes properly.",
  "Miscalculating tree height, depth, or leaf node conditions."
]}

interviewTips={[
  "Draw the tree before writing code.",
  "Clearly identify whether preorder, inorder, postorder, or level-order traversal is required.",
  "Explain recursive solutions first, then discuss iterative alternatives.",
  "Always consider edge cases such as empty trees and single-node trees.",
  "Practice visualizing recursive calls because many Binary Tree problems depend on recursion."
]}

relatedTopics={[
  { title: "Binary Search Tree", path: "/binary-search-tree-theory" },
  { title: "DFS", path: "/dfs-theory" },
  { title: "BFS", path: "/bfs-theory" },
  { title: "Heap", path: "/heap-theory" },
  { title: "Segment Tree", path: "/segment-tree-theory" }
]}
    interviewQuestions={interviewQuestions["Binary Tree"] || []}
    timeComplexityData={[{ operation: 'Traversal', best: 'O(N)', average: 'O(N)', worst: 'O(N)' }]}
    spaceComplexityData={{ best: 'O(log N)', average: 'O(log N)', worst: 'O(N)' }}
    complexityGraphData={{ labels: [10, 50, 100], datasets: [{ label: 'O(N)', data: [10, 50, 100], borderColor: '#eab308', backgroundColor: '#eab308' }] }}
    topicIntroduction="A Binary Tree is a hierarchical data structure in which each node has at most two children, referred to as the left child and the right child. Unlike arrays or linked lists, which are linear, a binary tree represents data in a parent-child relationship. It forms the foundational basis for many advanced tree-based structures and is widely used to represent hierarchical relationships, such as file systems or expression evaluation trees."

advantages={[
  "It provides a clear hierarchical structure for organizing data naturally.",
  "It is highly flexible, allowing nodes to be easily inserted or deleted without shifting all elements like an array.",
  "It forms the baseline for building more efficient, specialized structures like BSTs, Heaps, and AVL trees.",
  "It makes traversal algorithms like Pre-order, In-order, and Post-order highly intuitive through recursion.",
  "It is efficient for evaluating mathematical expressions and parsing code in compilers."
]}

disadvantages={[
  "Searching, insertion, and deletion can become slow, dropping to O(n) time complexity if the tree becomes skewed.",
  "It does not enforce any strict ordering of elements, making random data retrieval inefficient.",
  "It requires extra memory space overhead to store pointers or references for the left and right children.",
  "Implementing non-recursive traversals can be complex and requires extra stack space.",
  "Unbalanced trees provide no performance advantage over a standard linked list."
]}

faqs={[
  {
    question: "Why is a Binary Tree important in DSA?",
    answer: "A Binary Tree is essential because it introduces students to hierarchical data logic. It serves as the gateway to understanding advanced concepts like graph theory, priority queues, and abstract syntax trees."
  },
  {
    question: "What is the maximum number of nodes at level 'L' in a binary tree?",
    answer: "The maximum number of nodes at any level L is 2 raised to the power of L, assuming the root node is at level 0."
  },
  {
    question: "What is a skewed binary tree?",
    answer: "A skewed binary tree is a tree where every node has only one child, either always on the left or always on the right, effectively turning the tree into a linear linked list."
  },
  {
    question: "What are the common ways to traverse a Binary Tree?",
    answer: "The common ways are Depth-First traversals (Pre-order, In-order, Post-order) and Breadth-First traversal (Level-Order traversal)."
  }
]}
  />;
}