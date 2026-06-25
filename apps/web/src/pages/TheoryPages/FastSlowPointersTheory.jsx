import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';
import TopicNavigation from '@/components/TopicNavigation.jsx';

export default function FastSlowPointersTheory() {
  return (
    <>
      <TheoryPageTemplate
      complexityExplanation={{
  time: {
    best: "The best-case time complexity of Fast and Slow Pointers occurs when the required condition is detected very early. For example, in a linked list cycle detection problem, if the cycle starts near the head or the structure is very small, the fast pointer may meet the slow pointer quickly. In such cases, only a few pointer movements are needed before the algorithm finishes.",
    average: "The average-case time complexity is usually O(n) because the algorithm moves through the linked list or sequence using two pointers at different speeds. Even though one pointer moves faster, the algorithm still processes nodes in a linear manner. It does not revisit the same work repeatedly, so the total number of pointer movements grows proportionally with input size.",
    worst: "The worst-case time complexity is O(n). This happens when the cycle is far from the head, when the meeting point occurs late, or when there is no cycle and the fast pointer must reach the end of the list. Even in the worst case, the algorithm does not use nested loops, so it remains linear."
  },
  space: {
    best: "The best-case space complexity is O(1) because the algorithm only uses two pointer variables, usually called slow and fast. Even if the answer is found early, no extra array, hash set, or large data structure is needed.",
    average: "The average-case space complexity is O(1) because memory usage does not grow with input size. The same two pointers are moved through the list or sequence, and only a few additional variables may be used for checking conditions.",
    worst: "The worst-case space complexity is also O(1). Even when the algorithm traverses the entire list, it still uses constant auxiliary memory. This is one of the biggest advantages of Fast and Slow Pointers compared with approaches that use a hash set to store visited nodes."
  }
}}

complexitySummary={{
  performance: `Fast and Slow Pointers is an efficient pointer-based technique commonly used in linked list and sequence problems. The idea is to move two pointers at different speeds. Usually, the slow pointer moves one step at a time, while the fast pointer moves two steps at a time. This speed difference helps detect patterns such as cycles, middle positions, and repeated movement inside a structure.

The standard time complexity is O(n) because the pointers move through the structure linearly. Even though the fast pointer moves faster, it does not make the algorithm superlinear. Each step brings the algorithm closer to an answer, and there are no nested traversals over the same input. In cycle detection, if a cycle exists, the fast pointer eventually catches the slow pointer. If no cycle exists, the fast pointer reaches the end.

The best case happens when the condition is detected early. For example, a very small list or an early cycle may allow the algorithm to finish quickly. The worst case happens when the list must be fully traversed or when the meeting point occurs late. Still, the time remains O(n), which makes this technique very efficient.

Fast and Slow Pointers is especially important because it solves some problems without using extra memory. Problems like detecting a cycle, finding the middle of a linked list, checking happy numbers, and finding the start of a cycle can be solved cleanly using this method.`,

  tradeoff: `The biggest advantage of Fast and Slow Pointers is constant space usage. A simpler cycle detection approach might store visited nodes in a hash set, which takes O(n) extra memory. Fast and Slow Pointers avoids that by using only two moving references. This makes the technique memory-efficient and suitable for linked list problems where modifying the structure is not allowed.

The trade-off is that the logic can be harder to understand than using a hash set. With a hash set, cycle detection is straightforward: if a node appears again, there is a cycle. With Fast and Slow Pointers, you must understand why two pointers moving at different speeds will eventually meet inside a cycle. This requires stronger conceptual understanding.

Another trade-off is that this technique is best suited only for specific patterns. It works well when movement through the structure is sequential and when two different speeds reveal useful information. It is not a general replacement for all two-pointer problems.

In interviews and real problem solving, Fast and Slow Pointers is preferred when the goal is to reduce memory from O(n) to O(1). It gives a clean and optimized solution, but it requires careful handling of null checks, pointer movement, and loop conditions to avoid runtime errors.`,

  interview: `In interviews, Fast and Slow Pointers is most commonly tested through linked list cycle detection. You should explain that the slow pointer moves one step while the fast pointer moves two steps. If a cycle exists, the fast pointer will eventually meet the slow pointer inside the cycle. If the fast pointer reaches null, there is no cycle.

A strong explanation should include why the algorithm is O(n) time and O(1) space. The time is linear because the pointers move through the list without nested repeated scanning. The space is constant because only pointer variables are used. You should also clearly mention null checks such as fast != null and fast.next != null before moving the fast pointer.

Interviewers may also ask follow-up problems such as finding the middle node, detecting the start of the cycle, checking whether a linked list is a palindrome, or solving happy number problems. These problems all use the same idea of different movement speeds or meeting points.

The key to mastering this pattern is to understand the relationship between pointer speed and structure behavior. Instead of memorizing only code, explain what each pointer represents and why their movement leads to the answer. This shows strong understanding of linked list traversal and optimized space usage.`
}}
        topicId="fast-slow-pointers"
        title="Fast & Slow Pointers"
        description="Also known as Floyd's Cycle Detection Algorithm, uses two pointers moving at different speeds to detect cycles."
        visualizerRoute="/fast-slow-pointer-visualizer"
        algorithm={[
          "Initialize two pointers, Slow and Fast, at the head of the linked list.",
          "Move Slow pointer one step forward.",
          "Move Fast pointer two steps forward.",
          "Continue traversing while Fast and Fast.next are not NULL.",
          "After each movement, compare Slow and Fast pointers.",
          "If Slow and Fast meet, a cycle exists in the linked list.",
          "If Fast reaches NULL, no cycle exists.",
          "For finding the middle node, continue until Fast reaches the end.",
          "When traversal stops, Slow will be positioned at the middle node.",
          "Return the detected result (cycle found, cycle not found, or middle node)."
        ]}
        stepByStep={[
          {
            title: "Initialize Both Pointers",
            description: "Start both Slow and Fast pointers from the head node.",
            visual: "1 → 2 → 3 → 4 → 5\n↑\nSlow, Fast"
          },
          {
            title: "First Movement",
            description: "Move Slow by one node and Fast by two nodes.",
            visual: "Slow = 2\nFast = 3"
          },
          {
            title: "Continue Traversal",
            description: "Repeat the movement pattern throughout the linked list.",
            visual: "Slow = 3\nFast = 5"
          },
          {
            title: "Cycle Example Setup",
            description: "Suppose the last node points back to an earlier node, creating a cycle.",
            visual: "1 → 2 → 3 → 4 → 5\n        ↑     ↓\n        ← ← ←"
          },
          {
            title: "Pointers Enter Cycle",
            description: "Eventually both pointers enter the cyclic region.",
            visual: "Slow = 4\nFast = 5"
          },
          {
            title: "Fast Gains on Slow",
            description: "Because Fast moves twice as quickly, it gradually catches up.",
            visual: "Slow = 5\nFast = 4"
          },
          {
            title: "Pointers Meet",
            description: "If a cycle exists, Fast and Slow will eventually point to the same node.",
            visual: "Slow = Fast = 3 ✓"
          },
          {
            title: "Cycle Detected",
            description: "Meeting of the two pointers confirms the presence of a cycle.",
            visual: "Cycle Exists → Return True"
          },
          {
            title: "No Cycle Case",
            description: "If Fast reaches NULL or Fast.next becomes NULL, the list has no cycle.",
            visual: "1 → 2 → 3 → 4 → NULL\nFast reaches NULL ❌"
          },
          {
            title: "Finding Middle Node",
            description: "The same technique can find the middle node of a linked list in one traversal.",
            visual: "1 → 2 → 3 → 4 → 5\n        ↑\n      Slow (Middle)"
          }
        ]}
        codeImplementations={{
          cpp: `#include <iostream>\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nbool detectCycle(Node* head) {\n\n    Node* slow = head;\n    Node* fast = head;\n\n    while(fast != NULL && fast->next != NULL) {\n\n        slow = slow->next;\n        fast = fast->next->next;\n\n        if(slow == fast)\n            return true;\n    }\n\n    return false;\n}`,
          java: `class Node {\n    int data;\n    Node next;\n}\n\nclass FastSlowPointers {\n\n    static boolean detectCycle(Node head) {\n\n        Node slow = head;\n        Node fast = head;\n\n        while(fast != null && fast.next != null) {\n\n            slow = slow.next;\n            fast = fast.next.next;\n\n            if(slow == fast)\n                return true;\n        }\n\n        return false;\n    }\n}`,
          python: `class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n\ndef detectCycle(head):\n\n    slow = head\n    fast = head\n\n    while fast and fast.next:\n\n        slow = slow.next\n        fast = fast.next.next\n\n        if slow == fast:\n            return True\n\n    return False`,
          c: `#include <stdio.h>\n\nstruct Node {\n    int data;\n    struct Node* next;\n};\n\nint detectCycle(struct Node* head) {\n\n    struct Node* slow = head;\n    struct Node* fast = head;\n\n    while(fast != NULL && fast->next != NULL) {\n\n        slow = slow->next;\n        fast = fast->next->next;\n\n        if(slow == fast)\n            return 1;\n    }\n\n    return 0;\n}`
        }}
        realWorldApplications={[
  "Fast & Slow Pointers are used in linked list cycle detection.",
  "They help find middle elements efficiently without extra memory.",
  "This technique is used in many interview problems involving pointers and traversal.",
  "It is useful for cycle-related problems in data structures and algorithms."
]}

whenToUse={[
  "Use Fast & Slow Pointers when detecting cycles.",
  "Use it to find the middle node of a linked list.",
  "Use it when comparing halves of a linked list.",
  "Use it when constant space solutions are required."
]}

whenNotToUse={[
  "Do not use this technique when random access is required.",
  "Avoid it when a simpler traversal already solves the problem.",
  "Do not use it for structures that are not sequentially connected.",
  "Avoid forcing this pattern into unrelated problems."
]}

commonMistakes={[
  "Not checking for null pointers.",
  "Incorrect pointer movement order.",
  "Forgetting cycle termination conditions.",
  "Using wrong loop conditions.",
  "Misunderstanding how the pointers eventually meet."
]}

interviewTips={[
  "Explain why the fast pointer eventually catches the slow pointer.",
  "Draw the linked list during explanation.",
  "Always discuss edge cases such as empty and single-node lists.",
  "Practice Floyd's Cycle Detection Algorithm.",
  "Remember common applications such as middle node and palindrome checks."
]}

relatedTopics={[
  { title: "Linked List", path: "/linked-list-theory" },
  { title: "Two Pointers", path: "/two-pointers-theory" },
  { title: "Recursion Trees", path: "/theory/recursion-trees" },
  { title: "Stack", path: "/stack-theory" },
  { title: "Queue", path: "/queue-theory" }
]}
        interviewQuestions={interviewQuestions["Fast Slow Pointers"] || []}
        timeComplexityData={[{ operation: 'Detect Cycle', best: 'O(N)', average: 'O(N)', worst: 'O(N)' }]}
        spaceComplexityData={{ best: 'O(1)', average: 'O(1)', worst: 'O(1)' }}
        complexityGraphData={{ labels: [10, 50, 100], datasets: [{ label: 'O(N)', data: [10, 50, 100], borderColor: '#22c55e', backgroundColor: '#22c55e' }] }}
        topicIntroduction="The Fast and Slow Pointers approach (also known as Floyd's Tortoise and Hare algorithm) is a pointer manipulation technique that uses two references moving through a linear data structure at different speeds. Typically, the slow pointer advances by one step at a time while the fast pointer advances by two steps. This unequal pacing creates a predictable gap that is exceptionally useful for detecting cycles, finding specific proportional nodes, or identifying loops in linear structures."

advantages={[
  "It is incredibly memory efficient, requiring only constant O(1) auxiliary space.",
  "It avoids the need to modify the data structure or store visited nodes in an external hash set.",
  "It detects loops or cycles in a single traversal pass, keeping the time complexity locked at a fast O(n).",
  "It is the cleanest approach for finding structural properties like midpoints without knowing the overall size of the dataset.",
  "It helps resolve common linear data structure interview questions with optimal efficiency parameters."
]}

disadvantages={[
  "It is strictly constrained to linear structures like linked lists or structured index arrays where step-based traversal exists.",
  "Implementing the fast pointer requires careful safety checks to avoid null-pointer crashes when accessing the next-to-next element.",
  "It can be conceptually tricky to prove mathematically why the pointers are guaranteed to meet in a cycle.",
  "It does not easily track or log the full history of visited nodes; it only detects the intersection point.",
  "It is not applicable to non-linear structures like trees or complex multi-directional graphs."
]}

faqs={[
  {
    question: "Why is Fast & Slow Pointers important in DSA?",
    answer: "It teaches advanced pointer tracking logic that achieves optimal O(1) space performance. It trains students to think about relative velocity and structural alignment inside linked nodes."
  },
  {
    question: "Why is it guaranteed that the fast and slow pointers will meet if a loop exists?",
    answer: "Because the relative speed between them is exactly 1 step per iteration. Once both pointers enter the loop, the distance between them shrinks by exactly 1 with every turn until it reduces to 0."
  },
  {
    question: "How do you find the middle of a Linked List using this method?",
    answer: "You start both pointers at the head node. Move the slow pointer by 1 step and the fast pointer by 2 steps. When the fast pointer reaches the end of the list, the slow pointer will be sitting exactly at the midpoint."
  },
  {
    question: "How do you find the starting node of a cycle after a collision?",
    answer: "Leave one pointer at the collision point and reset the other pointer to the head of the list. Move both pointers forward at the exact same speed of 1 step per turn. The exact node where they meet again is the start of the cycle."
  }
]}
      />
      <div className="container mx-auto px-4 pb-8">
        <TopicNavigation currentTopicId="fast-slow-pointers" isTheory={true} />
      </div>
    </>
  );
}