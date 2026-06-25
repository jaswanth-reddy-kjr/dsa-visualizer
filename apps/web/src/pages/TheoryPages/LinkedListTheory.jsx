import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function LinkedListTheory() {
  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of Linked List operations depends on the operation. Insertion or deletion at the head is O(1) because only the head pointer needs to be updated. Searching can also be O(1) if the required element is present at the first node.",
    average: "The average-case time complexity for searching or accessing a specific value in a Linked List is O(n). Since nodes are connected using pointers and not stored in continuous memory, the list must be traversed node by node. On average, around half of the nodes may need to be checked.",
    worst: "The worst-case time complexity is O(n) for searching, accessing by position, or deleting a node when its previous node is not directly known. This happens when the target node is at the end of the list or not present at all. Every node may need to be visited before completing the operation."
  },
  space: {
    best: "The best-case space complexity for basic Linked List operations is O(1) auxiliary space because only a few pointer variables are needed. Inserting or deleting a node does not require an additional array or large data structure.",
    average: "The average-case auxiliary space complexity remains O(1) for iterative operations. However, the Linked List itself requires O(n) total storage because each node stores data and at least one pointer to the next node.",
    worst: "The worst-case auxiliary space complexity is O(1) for iterative traversal, insertion, and deletion. If recursive traversal is used, the call stack can take O(n) space in the worst case because each recursive call waits until the next call finishes."
  }
}}

complexitySummary={{
  performance: `A Linked List is a linear data structure where elements are stored in nodes, and each node points to the next node in the sequence. Unlike arrays, Linked List nodes are not required to be stored in continuous memory locations. This makes insertion and deletion flexible because elements can be connected or disconnected by changing pointers.

The performance of a Linked List depends strongly on the operation. Insertion at the beginning is O(1) because the new node can be connected directly before the current head. Deletion at the head is also O(1) because the head pointer can simply move to the next node. These operations are very efficient compared with arrays, where inserting or deleting at the beginning may require shifting many elements.

However, searching and accessing by index are slower in a Linked List. Since there is no direct indexing like arrays, the algorithm must start from the head and move node by node until it reaches the desired value or position. This gives O(n) time for search and random access.

Linked Lists are useful when frequent insertions and deletions are required, especially near the beginning or when the node position is already known. They are also important in implementing stacks, queues, adjacency lists, hash table chaining, memory management systems, and many pointer-based algorithms.`,

  tradeoff: `The main trade-off of a Linked List is flexible memory usage and efficient insertion or deletion versus slower access. Arrays provide O(1) random access because elements are stored continuously and can be accessed directly using an index. Linked Lists do not provide this advantage because each node only knows the location of the next node.

On the other hand, Linked Lists are better when the size changes frequently. In arrays, inserting or deleting in the middle may require shifting many elements. In a Linked List, if the position or previous node is already known, insertion or deletion can be done by changing pointers in O(1) time.

Linked Lists also use extra memory because each node stores pointer information in addition to the actual data. A singly linked list stores one pointer per node, while a doubly linked list stores two pointers per node. This makes Linked Lists less memory-efficient than arrays for storing simple data.

Another trade-off is cache performance. Arrays usually perform better in practice because continuous memory improves cache locality. Linked Lists may be slower because nodes can be scattered in memory. Therefore, Linked Lists are best when pointer flexibility is more important than fast indexing and cache-friendly traversal.`,

  interview: `In interviews, Linked List questions test pointer handling, edge cases, and careful state updates. A strong explanation should begin with the idea that each node contains data and a reference to the next node. For doubly linked lists, each node also stores a reference to the previous node.

When discussing complexity, clearly explain that insertion and deletion at the head are O(1), while search and access by index are O(n). This difference is important because many beginners wrongly assume Linked Lists are always faster than arrays. In reality, Linked Lists are faster only for certain operations.

Common interview problems include reversing a linked list, detecting a cycle, finding the middle node, merging two sorted lists, removing the nth node from the end, checking palindrome linked list, and finding the intersection point of two lists. Many of these problems use pointer techniques such as fast and slow pointers, dummy nodes, and previous-current-next tracking.

A good interview answer should always handle edge cases such as an empty list, a single-node list, deleting the head, deleting the tail, and updating pointers safely. Linked List problems are often less about complex formulas and more about precision. One wrong pointer update can break the entire structure, so dry-running with small examples is very important.`
}}
      title="Linked List"
      description="A linear data structure where elements are stored in nodes and connected using pointers instead of contiguous memory."
      visualizerRoute="/linked-list-simulator"

      keyPoints={[
        "Dynamic size allocation at runtime",
        "Efficient insertion/deletion at head (O(1))",
        "No direct random access like arrays",
        "Each node contains data and pointer",
        "Used as base for stacks, queues, graphs"
      ]}

      algorithm={[
        "Create a node containing data and next pointer.",
        "Initialize head pointer as NULL.",
        "Allocate memory dynamically for new node.",
        "Store data inside the new node.",
        "Set next pointer to NULL initially.",
        "If inserting at head, point new node to current head.",
        "Update head to new node.",
        "For insertion in middle, traverse to correct position.",
        "Update pointers to maintain chain connection.",
        "Ensure last node points to NULL."
      ]}

      stepByStep={[
        {
          title: "Create First Node",
          description: "A node is created with data and next pointer.",
          visual: "[10 | NULL]"
        },
        {
          title: "Initialize Head",
          description: "Head pointer points to first node.",
          visual: "HEAD → [10 | NULL]"
        },
        {
          title: "Insert Second Node",
          description: "Create new node with value 20.",
          visual: "[20 | NULL]"
        },
        {
          title: "Link Nodes",
          description: "Connect first node to second node.",
          visual: "[10 | *] → [20 | NULL]"
        },
        {
          title: "Insert at Head",
          description: "New node becomes new head.",
          visual: "HEAD → [5 | *] → [10 | 20]"
        },
        {
          title: "Traverse List",
          description: "Move from head to last node sequentially.",
          visual: "HEAD → 5 → 10 → 20"
        },
        {
          title: "Insert in Middle",
          description: "Insert node between existing nodes.",
          visual: "5 → 10 → 15 → 20"
        },
        {
          title: "Update Pointers",
          description: "Adjust links to maintain structure.",
          visual: "[10 | *] → [15 | *] → [20 | NULL]"
        },
        {
          title: "Delete Node",
          description: "Remove a node by changing links.",
          visual: "5 → 10 → 20"
        },
        {
          title: "Final Linked List",
          description: "All nodes properly connected.",
          visual: "HEAD → 5 → 10 → 20 → NULL"
        }
      ]}

      codeImplementations={{
        cpp: `struct Node {
    int data;
    Node* next;
};

Node* head = NULL;

void insertAtHead(int value) {
    Node* newNode = new Node();
    newNode->data = value;
    newNode->next = head;
    head = newNode;
}`,

        java: `class Node {
    int data;
    Node next;

    Node(int data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    Node head;

    void insertAtHead(int value) {
        Node newNode = new Node(value);
        newNode.next = head;
        head = newNode;
    }
}`,

        python: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


class LinkedList:
    def __init__(self):
        self.head = None

    def insert_at_head(self, value):
        new_node = Node(value)
        new_node.next = self.head
        self.head = new_node`,

        c: `struct Node {
    int data;
    struct Node* next;
};

struct Node* head = NULL;

void insertAtHead(int value) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = value;
    newNode->next = head;
    head = newNode;
}`
      }}
      realWorldApplications={[
  "Linked Lists are used in browser history navigation.",
  "Operating systems use linked structures for memory management.",
  "Music playlists often use linked-list style navigation.",
  "Many cache and queue implementations rely on linked lists."
]}

whenToUse={[
  "Use Linked Lists when frequent insertions and deletions are required.",
  "Use them when dynamic memory allocation is needed.",
  "Use them when array resizing is expensive.",
  "Use them for stack and queue implementations."
]}

whenNotToUse={[
  "Do not use Linked Lists when random access is required.",
  "Avoid them when memory usage must be minimized.",
  "Do not use them when arrays provide better cache performance.",
  "Avoid them for frequent index-based operations."
]}

commonMistakes={[
  "Losing node references during insertion.",
  "Incorrect pointer updates.",
  "Forgetting to handle null pointers.",
  "Creating memory leaks.",
  "Ignoring edge cases involving head and tail nodes."
]}

interviewTips={[
  "Master reversing a linked list.",
  "Practice fast and slow pointer problems.",
  "Understand insertion and deletion thoroughly.",
  "Be comfortable with singly and doubly linked lists.",
  "Always draw node diagrams during explanations."
]}

relatedTopics={[
  { title: "Stack", path: "/theory/stack" },
  { title: "Queue", path: "/theory/queue" },
  { title: "Fast & Slow Pointers", path: "/theory/fast-slow-pointers" },
  { title: "Recursion", path: "/theory/recursion-trees" },
  { title: "Hash Map", path: "/hash-map-theory" }
]}
      interviewQuestions={interviewQuestions["Linked List"] || []}

      timeComplexityData={[
        { operation: 'Access/Search', best: 'O(1)', average: 'O(N)', worst: 'O(N)' },
        { operation: 'Insertion', best: 'O(1)', average: 'O(N)', worst: 'O(N)' },
        { operation: 'Deletion', best: 'O(1)', average: 'O(N)', worst: 'O(N)' }
      ]}

      spaceComplexityData={{
        best: 'O(N)',
        average: 'O(N)',
        worst: 'O(N)'
      }}

      complexityGraphData={{
        labels: [10, 50, 100],
        datasets: [
          {
            label: 'O(N)',
            data: [10, 50, 100],
            borderColor: '#eab308',
            backgroundColor: '#eab308'
          }
        ]
      }}
      topicIntroduction="A Linked List is a linear data structure where elements are not stored at contiguous memory locations. Instead, each element is a separate object called a node, which contains two fields: the data itself and a reference (or pointer) to the next node in the sequence. The entry point of a linked list is called the head, and the last node points to null, signaling the end of the chain. This dynamic structure allows for efficient insertions and deletions without rearranging the entire collection."

advantages={[
  "It is dynamically sized, meaning it allocates memory at runtime and can grow or shrink indefinitely without reallocation overhead.",
  "Insertion and deletion operations are highly efficient and take O(1) time if you already have a reference to the target position.",
  "It eliminates memory fragmentation because nodes do not require a single, massive block of contiguous memory space.",
  "It forms the foundational backbone for implementing advanced structures like dynamic stacks, queues, and adjacency lists.",
  "It allows you to inject or remove structural nodes seamlessly without shifting elements forward or backward."
]}

disadvantages={[
  "It does not support random access, meaning you cannot jump directly to an index and must traverse from the head sequentially, taking O(n) time.",
  "It incurs extra memory overhead because every single node must store additional pointers alongside its actual data load.",
  "Traversing a linked list exhibits poor cache locality because elements are scattered arbitrarily across memory addresses.",
  "Iterating backward through a standard Singly Linked List is impossible without converting it into a Doubly Linked List.",
  "Implementing list manipulations is highly error-prone due to the risk of creating accidental cycles or dereferencing null pointers."
]}

faqs={[
  {
    question: "Why is a Linked List important in DSA?",
    answer: "A Linked List introduces students to explicit pointer manipulation and dynamic memory management. It shifts algorithmic thinking away from static array boundaries toward structural, connected object nodes."
  },
  {
    question: "What is the difference between an Array and a Linked List?",
    answer: "An array uses contiguous memory blocks and supports ultra-fast constant time random indexing, but has a fixed size. A Linked List uses scattered memory nodes connected by references, supporting dynamic resizing but requiring sequential traversal."
  },
  {
    question: "What is a Doubly Linked List?",
    answer: "A Doubly Linked List is a more advanced variant where each node contains two distinct pointer references: one pointing to the next node in the chain and another pointing to the previous node, allowing bidirectional traversal."
  },
  {
    question: "How do you detect a loop or cycle in a Linked List?",
    answer: "A cycle can be detected efficiently by using Floyd's Cycle-Finding Algorithm (Fast and Slow Pointers), where a fast pointer moves two steps at a time and a slow pointer moves one step. If a loop exists, they will eventually collide."
  }
]}
    />
  );
}