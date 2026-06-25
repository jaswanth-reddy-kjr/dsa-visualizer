import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function QueueTheory() {
  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of Queue operations such as enqueue, dequeue, front, and peek is O(1). This happens because a properly implemented queue keeps direct access to both the front and rear positions. Adding an element at the rear or removing an element from the front can be done immediately without shifting other elements.",
    
    average: "The average-case time complexity of standard Queue operations is O(1). Whether the queue contains a few elements or many elements, enqueue and dequeue only update pointers or indexes. The algorithm does not need to scan the entire queue for normal insertion and removal operations.",
    
    worst: "The worst-case time complexity of enqueue and dequeue is O(1) in a correctly implemented queue using a linked list, circular array, or deque structure. However, if a queue is implemented using a simple array and elements are shifted after every dequeue, removal can become O(n). A proper queue avoids this by moving the front pointer instead of shifting elements."
  },
  space: {
    best: "The best-case space complexity is O(1) auxiliary space for individual queue operations. Enqueue and dequeue need only a few pointer or index updates. However, the queue itself stores elements, so total storage depends on the number of elements present.",
    
    average: "The average-case space complexity of a Queue is O(n), where n is the number of elements stored. Each element must be kept until it is removed. For array-based queues, space is used by the internal array. For linked-list queues, each node also stores pointer information.",
    
    worst: "The worst-case space complexity is O(n) because a queue may need to store all inserted elements before they are removed. In algorithms like BFS or level-order traversal, the queue can grow large when many nodes are waiting to be processed."
  }
}}

complexitySummary={{
  performance: `A Queue is a linear data structure that follows the First In First Out principle, commonly called FIFO. This means the element inserted first will be removed first. The structure behaves like a real-world line where people enter from the rear and leave from the front. Because of this ordering rule, Queue is useful whenever tasks must be processed in the same order in which they arrive.

The main operations of a Queue are enqueue, dequeue, front or peek, and isEmpty. Enqueue adds a new element at the rear of the queue. Dequeue removes the element from the front. Peek returns the front element without removing it. In a proper implementation, all these operations take O(1) time because the queue keeps track of front and rear positions directly.

The performance of a Queue depends heavily on implementation. A linked-list queue can perform insertion and deletion in O(1) time by updating node references. A circular-array queue can also achieve O(1) operations by reusing empty spaces through modular arithmetic. However, a poor array implementation that shifts elements after every dequeue can make deletion O(n), which should be avoided.

Queues are widely used in scheduling, buffering, printer tasks, CPU process management, BFS graph traversal, tree level-order traversal, and producer-consumer systems. Their predictable FIFO behavior makes them essential in both algorithmic problems and real-world software systems.`,

  tradeoff: `The main advantage of a Queue is predictable order and efficient processing. Since elements are removed in the same order they are inserted, queues are ideal when fairness or arrival order matters. This makes them useful in task scheduling, request handling, message queues, and breadth-first traversal.

The trade-off is that Queue does not provide fast access to arbitrary elements. Unlike arrays, where an index can directly access any element, a queue mainly allows access to the front and rear. If the problem requires frequent searching, random access, or removal from the middle, a queue is not the best structure.

Implementation also affects memory behavior. A linked-list queue grows dynamically and does not require fixed capacity, but each node uses extra memory for pointers. An array-based circular queue is more memory-efficient but may require a fixed size or resizing when capacity is exceeded. Choosing between them depends on whether dynamic growth or compact storage is more important.

In algorithms like BFS, a queue may hold many elements at once. This gives systematic level-by-level processing, but it also means memory usage can become large. Therefore, queues provide excellent operational simplicity and O(1) basic operations, but they should be used when FIFO order matches the problem requirement.`,

  interview: `In interviews, Queue questions usually test whether you understand FIFO behavior and how queue operations differ from stack operations. A strong explanation should clearly say that insertion happens at the rear and deletion happens at the front. This is the core rule behind every queue-based algorithm.

When discussing complexity, explain that enqueue and dequeue are O(1) in a correct implementation. Also mention that a simple array implementation with shifting is inefficient because dequeue can become O(n). This shows that you understand not only the abstract data structure but also implementation details.

Common interview problems involving Queue include implementing a queue using arrays or linked lists, implementing a queue using stacks, BFS traversal, level-order traversal of a binary tree, rotten oranges, number of islands variations, sliding window maximum with deque, and task scheduling problems.

A good interview answer should also explain when to use a normal queue, circular queue, priority queue, or deque. A normal queue is used for FIFO processing. A circular queue avoids wasted array space. A priority queue removes elements based on priority instead of arrival order. A deque allows insertion and deletion from both ends. Understanding these differences helps choose the correct structure for each problem.`
}}
      title="Queue"
      description="A linear data structure that follows FIFO (First In First Out) principle where insertion happens at rear and deletion happens at front."
      visualizerRoute="/queue-visualizer"

      keyPoints={[
        "FIFO (First In First Out) principle",
        "Insertion happens at rear (enqueue)",
        "Deletion happens at front (dequeue)",
        "Can be implemented using arrays or linked lists",
        "Used in scheduling, BFS, buffering systems"
      ]}

      algorithm={[
        "Initialize an empty queue.",
        "Set front and rear pointers to -1 or NULL.",
        "Insert element at rear using enqueue operation.",
        "If queue is empty, set front and rear to 0.",
        "For enqueue, increment rear and insert element.",
        "For dequeue, remove element from front.",
        "Increment front pointer after deletion.",
        "If front exceeds rear, reset queue to empty state.",
        "Check overflow condition in array-based implementation.",
        "Maintain FIFO order throughout operations."
      ]}

      stepByStep={[
        {
          title: "Initialize Queue",
          description: "Start with an empty queue.",
          visual: "Front = Rear = NULL"
        },
        {
          title: "First Enqueue",
          description: "Insert first element into queue.",
          visual: "Front → [10] ← Rear"
        },
        {
          title: "Second Enqueue",
          description: "Insert next element at rear.",
          visual: "Front → [10, 20] ← Rear"
        },
        {
          title: "Third Enqueue",
          description: "Continue adding elements at rear.",
          visual: "Front → [10, 20, 30] ← Rear"
        },
        {
          title: "First Dequeue",
          description: "Remove element from front.",
          visual: "Removed 10 → [20, 30]"
        },
        {
          title: "Second Dequeue",
          description: "Next front element is removed.",
          visual: "Removed 20 → [30]"
        },
        {
          title: "Queue State",
          description: "Current queue after operations.",
          visual: "Front → [30] ← Rear"
        },
        {
          title: "Empty Queue Condition",
          description: "Queue becomes empty after all deletions.",
          visual: "Front = Rear = NULL"
        },
        {
          title: "Overflow Condition",
          description: "Queue is full in fixed-size array implementation.",
          visual: "Queue Full"
        },
        {
          title: "Final State",
          description: "Queue maintains FIFO ordering.",
          visual: "All operations complete"
        }
      ]}

      codeImplementations={{
        cpp: `#include <queue>
using namespace std;

queue<int> q;

void example() {
    q.push(10);  // Enqueue
    q.push(20);
    q.pop();     // Dequeue
}`,

        java: `import java.util.*;

Queue<Integer> q = new LinkedList<>();

void example() {
    q.add(10);   // Enqueue
    q.add(20);
    q.remove();  // Dequeue
}`,

        python: `from collections import deque

q = deque()

q.append(10)   # Enqueue
q.append(20)

q.popleft()    # Dequeue`,

        c: `#include <stdio.h>

#define SIZE 100

int queue[SIZE];
int front = -1, rear = -1;

void enqueue(int value) {
    if(rear == SIZE - 1) return; // Overflow

    if(front == -1) front = 0;

    queue[++rear] = value;
}

void dequeue() {
    if(front == -1 || front > rear) return; // Underflow

    front++;
    if(front > rear) {
        front = rear = -1;
    }
}`
      }}
      realWorldApplications={[
  "Queues are used in CPU scheduling systems.",
  "Printer task management relies on queue structures.",
  "Breadth First Search uses queues internally.",
  "Network packet processing often follows queue behavior."
]}

whenToUse={[
  "Use Queue when First-In First-Out processing is required.",
  "Use it for scheduling tasks.",
  "Use it in BFS graph traversal.",
  "Use it when requests must be processed in arrival order."
]}

whenNotToUse={[
  "Do not use Queue when Last-In First-Out behavior is needed.",
  "Avoid it when random access is required.",
  "Do not use it when priority-based ordering is necessary.",
  "Avoid it when stack operations fit better."
]}

commonMistakes={[
  "Incorrect front and rear updates.",
  "Overflow and underflow handling mistakes.",
  "Confusing Queue with Stack.",
  "Improper circular queue implementation.",
  "Ignoring empty queue conditions."
]}

interviewTips={[
  "Know array and linked list implementations.",
  "Understand Circular Queue concepts.",
  "Master BFS applications.",
  "Practice Queue using Stacks and Stack using Queues.",
  "Be comfortable analyzing queue complexity."
]}

relatedTopics={[
  { title: "Stack", path: "/theory/stack" },
  { title: "Linked List", path: "/theory/linked-list" },
  { title: "BFS", path: "/bfs-theory" },
  { title: "Heap", path: "/theory/heap" },
  { title: "Graph", path: "/theory/graph" }
]}
      interviewQuestions={interviewQuestions["Queue"] || []}

      timeComplexityData={[
        { operation: 'Enqueue', best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
        { operation: 'Dequeue', best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
        { operation: 'Peek', best: 'O(1)', average: 'O(1)', worst: 'O(1)' }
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
            label: 'O(1)',
            data: [1, 1, 1],
            borderColor: '#22c55e',
            backgroundColor: '#22c55e'
          }
        ]
      }}
      topicIntroduction="A Queue is a linear data structure that follows the First In, First Out (FIFO) principle. This means that the first element added to the queue will be the first one to be removed, mimicking real-world queues like people standing in line for a ticket counter. It supports two primary operations: enqueue, which adds an element to the rear (tail) of the queue, and dequeue, which removes an element from the front (head) of the queue."

advantages={[
  "It manages sequential data processing in an orderly, predictable first-come, first-served manner.",
  "Insertion and deletion operations are highly optimized, taking absolute constant O(1) time.",
  "It prevents data corruption or out-of-order execution in multi-threaded system tasks.",
  "It is highly effective for implementing asynchronous communication buffers and task serialization loops.",
  "It forms the architectural core for breadth-first searching systems and network routing pipes."
]}

disadvantages={[
  "A standard linear queue implemented with fixed arrays can run out of space even if slots at the front open up, requiring element shifting or resetting.",
  "It lacks index-based random access, meaning you cannot read or modify middle elements without emptying the queue.",
  "Implementing a dynamically resizing queue using pointers introduces extra memory tracking overhead.",
  "Determining maximum necessary queue capacities for traffic peaks can be difficult without wasting memory.",
  "It does not natively support prioritizing items; elements must wait their turn regardless of urgency."
]}

faqs={[
  {
    question: "Why is a Queue important in DSA?",
    answer: "A Queue introduces the concept of sequential resource scheduling. It is fundamental for managing shared system resources like CPU task scheduling, print queues, and networking data packet buffers."
  },
  {
    question: "What is a Circular Queue and why is it used?",
    answer: "A Circular Queue is an optimized queue variant where the last position is connected back to the first position to form a circle. This fixes the memory wasting flaw of linear array queues by recycling empty slots left behind by dequeued elements."
  },
  {
    question: "What is the difference between a Queue and a Stack?",
    answer: "A Queue operates on a FIFO (First In, First Out) pipeline where insertions happen at the rear and deletions at the front. A Stack operates on a LIFO (Last In, First Out) mechanism where both insertions and deletions occur at the same end (the top)."
  },
  {
    question: "What is a Deque (Double-Ended Queue)?",
    answer: "A Deque is a generalized queue structure that supports adding and removing elements from both the front and the rear ends with equal O(1) efficiency."
  }
]}
    />
  );
}