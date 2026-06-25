import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function StackTheory() {

  // SAFE KEY HANDLING (prevents 0 questions issue)
  const stackQuestions =
    interviewQuestions?.["Stack"] ||
    interviewQuestions?.stack ||
    [];

  return (
    <TheoryPageTemplate
    complexityExplanation={{
  time: {
    best: "The best-case time complexity of Stack operations such as push, pop, and peek is O(1). These operations are performed only at the top of the stack, so no traversal or shifting of elements is required. Whether the stack contains one element or thousands of elements, inserting, removing, or accessing the top element always takes constant time.",

    average: "The average-case time complexity of Stack operations remains O(1). Since every operation is performed directly on the top of the stack, the number of stored elements does not affect execution time. The algorithm simply updates the top pointer or index without scanning the remaining elements.",

    worst: "The worst-case time complexity of push, pop, and peek is O(1) for a properly implemented stack using an array or linked list. Even in the worst situation, only the top element is accessed or modified. If a dynamic array needs resizing during insertion, one push operation may temporarily take O(n), but the amortized complexity still remains O(1)."
  },

  space: {
    best: "The best-case space complexity is O(1) auxiliary space for individual stack operations because only a few variables such as the top pointer or index are updated. However, the stack itself stores all inserted elements, so total storage depends on the number of elements currently present.",

    average: "The average-case space complexity of a Stack is O(n), where n represents the number of stored elements. Each pushed element remains inside the stack until it is popped. An array-based stack stores elements in continuous memory, while a linked-list stack additionally stores pointer information for each node.",

    worst: "The worst-case space complexity is O(n). If every inserted element remains in the stack before removal, memory usage grows linearly with the number of elements. Recursive algorithms also use the system call stack, which may consume O(n) memory if recursion depth becomes very large."
  }
}}

complexitySummary={{
  performance: `A Stack is a linear data structure that follows the Last In First Out principle, commonly called LIFO. This means the most recently inserted element is always the first one to be removed. The structure behaves like a stack of books or plates where only the top item can be added or removed. Because every operation occurs at one end, Stack operations are extremely efficient.

The primary operations of a Stack are push, pop, peek (or top), isEmpty, and sometimes size. Push inserts an element onto the top of the stack, pop removes the top element, and peek returns the current top element without removing it. In a proper implementation, all these operations execute in constant time because they only modify or access the top position.

The performance of a Stack is independent of the number of stored elements. Whether the stack contains ten elements or one million elements, push and pop still require only one insertion or removal at the top. This makes Stack one of the simplest and fastest data structures for maintaining ordered processing where the most recent item must be handled first.

Stacks are widely used in recursion, function call management, expression evaluation, parentheses matching, browser history, undo-redo operations, syntax parsing, depth-first search, backtracking, compiler design, and many parsing algorithms. Their predictable LIFO behavior makes them one of the fundamental data structures in computer science.`,

  tradeoff: `The greatest advantage of a Stack is its simplicity and efficiency. Since insertion and deletion always occur at the top, push and pop operations require constant time and very little overhead. This makes stacks ideal whenever the most recently processed item must be accessed first.

However, Stack has an important limitation. Only the top element is directly accessible. Elements below the top cannot be accessed or removed without first popping all elements above them. If random access or searching is frequently required, an array or another data structure is generally more suitable.

The implementation also influences memory behavior. An array-based stack is simple and cache-friendly but may require resizing if capacity is exceeded. A linked-list implementation grows dynamically without fixed capacity, but each node stores an additional pointer, increasing memory usage. Choosing between these implementations depends on the application requirements.

Another important consideration is recursion. Every recursive function call is automatically stored on the system call stack. Deep recursion can therefore consume significant stack memory and may even cause stack overflow if the recursion depth becomes too large. Understanding this relationship between recursion and stack memory is essential for writing efficient recursive algorithms.`,

  interview: `Stack is one of the most frequently tested data structures in technical interviews because many algorithms naturally follow Last In First Out processing. A strong explanation should begin by stating that insertion and deletion both occur only at the top of the stack. This immediately distinguishes Stack from Queue, where insertion and deletion happen at opposite ends.

When discussing complexity, clearly explain that push, pop, and peek all require O(1) time because they only modify or access the top element. Also mention that the stack stores n elements, giving O(n) space complexity. If using a dynamic array, explain that resizing may occasionally require O(n) time, but the amortized complexity of push remains O(1).

Common interview problems involving Stack include Valid Parentheses, Min Stack, Next Greater Element, Daily Temperatures, Largest Rectangle in Histogram, Evaluate Reverse Polish Notation, Stock Span Problem, Decode String, Basic Calculator, and implementing a Queue using two Stacks. Many advanced algorithms also use a monotonic stack to solve range and nearest-element problems efficiently.

A strong interview answer should also compare Stack with Queue. A Stack follows LIFO, while a Queue follows FIFO. Stacks are ideal for recursion, undo operations, DFS, and expression evaluation, whereas Queues are better for scheduling, BFS traversal, and level-order processing. Demonstrating these practical differences shows a solid understanding of when Stack should be chosen over other linear data structures.`
}}
      title="Stack"
      description="A linear data structure operating under the LIFO (Last In First Out) principle, commonly used for parsing and state tracking."

      visualizerRoute="/stack-visualizer"

      keyPoints={[
        "LIFO (Last In First Out)",
        "O(1) Push operation",
        "O(1) Pop operation",
        "Implemented via Array or Linked List",
        "Used in Undo systems and Call Stacks"
      ]}

      algorithm={[
        "Initialize an empty stack.",
        "Push elements one by one onto the stack.",
        "Top element represents the most recent entry.",
        "For removal, pop from the top.",
        "Check if stack is empty before popping.",
        "Process elements in reverse order of insertion.",
        "Use stack for backtracking or recursion simulation.",
        "Repeat until stack becomes empty.",
        "Maintain LIFO order throughout operations.",
        "Return final processed result."
      ]}

      stepByStep={[
        {
          title: "Push Operation",
          description: "Add element to the top of stack.",
          visual: "Stack: [5]"
        },
        {
          title: "Push More Elements",
          description: "Add elements one by one.",
          visual: "Stack: [5, 10, 15]"
        },
        {
          title: "Top Element",
          description: "Most recent element is at top.",
          visual: "Top = 15"
        },
        {
          title: "Pop Operation",
          description: "Remove top element.",
          visual: "Pop → 15 removed"
        },
        {
          title: "After Pop",
          description: "Stack updates after removal.",
          visual: "Stack: [5, 10]"
        },
        {
          title: "Continue Pop",
          description: "Remove remaining elements.",
          visual: "Pop → 10 → 5"
        },
        {
          title: "Empty Stack",
          description: "No elements left.",
          visual: "Stack: []"
        },
        {
          title: "LIFO Behavior",
          description: "Last inserted is first removed.",
          visual: "Order: 5 → 10 → 15 (reversed removal)"
        },
        {
          title: "Use Case",
          description: "Used in recursion, undo, expression evaluation.",
          visual: "Applications: Undo, DFS, Call Stack"
        },
        {
          title: "Final State",
          description: "Stack operations complete.",
          visual: "Execution finished"
        }
      ]}

      codeImplementations={{
        cpp: `#include <stack>
using namespace std;

int main() {
    stack<int> s;

    s.push(10);
    s.push(20);
    s.pop();

    return 0;
}`,

        java: `import java.util.Stack;

public class Main {
    public static void main(String[] args) {
        Stack<Integer> stack = new Stack<>();

        stack.push(10);
        stack.push(20);
        stack.pop();
    }
}`,

        python: `stack = []

stack.append(10)
stack.append(20)
stack.pop()`,

        c: `#include <stdio.h>

int stack[100];
int top = -1;

void push(int x) {
    stack[++top] = x;
}

void pop() {
    if (top >= 0)
        top--;
}`
      }}
      realWorldApplications={[
  "Stacks are used for function call management in programming languages.",
  "Browser back and forward navigation relies on stack behavior.",
  "Undo and redo features in editors use stacks.",
  "Expression evaluation and syntax parsing heavily depend on stacks."
]}

whenToUse={[
  "Use Stack when Last-In First-Out (LIFO) processing is required.",
  "Use it for recursion simulation.",
  "Use it for expression conversion and evaluation.",
  "Use it for backtracking and undo operations."
]}

whenNotToUse={[
  "Do not use Stack when FIFO behavior is required.",
  "Avoid it when random access is necessary.",
  "Do not use it when priority-based processing is needed.",
  "Avoid it when queue structures fit the problem better."
]}

commonMistakes={[
  "Confusing Stack with Queue.",
  "Not handling stack underflow.",
  "Incorrect push and pop operations.",
  "Ignoring empty stack conditions.",
  "Forgetting stack space complexity."
]}

interviewTips={[
  "Master push, pop, peek, and isEmpty operations.",
  "Practice Next Greater Element problems.",
  "Understand Monotonic Stack concepts.",
  "Know how recursion internally uses stacks.",
  "Practice expression evaluation problems."
]}

relatedTopics={[
  { title: "Queue", path: "/theory/queue" },
  { title: "Linked List", path: "/theory/linked-list" },
  { title: "Recursion", path: "/theory/recursion-trees" },
  { title: "DFS", path: "/dfs-theory" },
  { title: "Binary Tree", path: "/theory/binary-tree" }
]}
      interviewQuestions={stackQuestions}

      timeComplexityData={[
        { operation: 'Push/Pop', best: 'O(1)', average: 'O(1)', worst: 'O(1)' }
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
      topicIntroduction="A Stack is a fundamental linear data structure that operates strictly on the Last In, First Out (LIFO) principle. This means that the last element added to the stack will be the very first one to be removed, identical to a physical stack of dinner plates where you can only add or remove from the very top. It supports two primary operations: push, which places an item onto the top of the stack, and pop, which removes the most recent item from the top."

advantages={[
  "It enforces a strict, highly controlled data access pattern that prevents out-of-order execution anomalies.",
  "Core management routines (push, pop, peek) are highly optimized, running in absolute constant O(1) time.",
  "It naturally supports backtracking mechanics, making it perfect for reversing history or unwinding operations.",
  "It provides the precise structural architecture needed to manage nested syntaxes, such as brackets or function calls.",
  "It features zero memory fragmentation issues when backed by a standard dynamic linear array."
]}

disadvantages={[
  "It completely lacks random access capabilities; you cannot read or mutate a middle element without popping off everything above it.",
  "A fixed-size array implementation of a stack can trigger a stack overflow if data limits are calculated poorly.",
  "Dynamic pointer variations introduce extra structural memory allocation overhead to track individual links.",
  "It is inherently single-ended, restricting multi-directional queuing operations.",
  "Managing deeply nested processes can consume substantial system stack memory space quickly."
]}

faqs={[
  {
    question: "Why is a Stack important in DSA?",
    answer: "A Stack provides the logical foundation for tracking states and historical dependency trees. It is the core motor driving recursion, expression parsing, and deep structural search behaviors."
  },
  {
    question: "What are some classic real-world applications of a Stack?",
    answer: "Stacks power the 'Undo/Redo' feature in text editors, the 'Back' button routing history in web browsers, expression evaluation engines in calculators, and the system call stack in programming environments."
  },
  {
    question: "What is the difference between a Stack overflow and a Stack underflow?",
    answer: "A Stack Overflow occurs when you attempt to push an item onto a stack that has already reached its maximum allocated capacity. A Stack Underflow occurs when you attempt to pop or peek an item from an empty stack."
  },
  {
    question: "How can a Stack be used to reverse a string?",
    answer: "You push each character of the string onto the stack one by one from start to finish. Because of the LIFO property, when you pop the characters off the stack until it is empty, they emerge in exact reverse order."
  }
]}
    />
  );
}