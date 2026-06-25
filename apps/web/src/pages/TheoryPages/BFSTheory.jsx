import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';
import TopicNavigation from '@/components/TopicNavigation.jsx';

export default function BFSTheory() {
  return (
    <>
      <TheoryPageTemplate
      complexityExplanation={{
  time: {
    best: "The best-case time complexity of Breadth-First Search occurs when the required node or answer is found very close to the starting vertex. If BFS is used for searching and the target is the source node or one of its immediate neighbors, only a small number of vertices and edges need to be processed. In that situation, BFS can stop early without traversing the entire graph.",
    
    average: "The average-case time complexity of BFS depends on how many vertices and edges are reachable from the starting node. BFS explores the graph level by level, visiting each discovered vertex once and checking its adjacent edges. For a typical connected portion of a graph, BFS processes a large part of the graph, so the average behavior is usually close to O(V + E), where V is the number of vertices and E is the number of edges.",
    
    worst: "The worst-case time complexity of BFS is O(V + E) because every vertex may be visited and every edge may be examined. This happens when the target is far from the source, when no target exists, or when the task requires complete traversal of the graph. The visited structure ensures that each vertex is processed once, and the adjacency list traversal causes all edges to be checked."
  },
  space: {
    best: "The best-case space complexity of BFS occurs when only a few vertices are stored in the queue. If the graph is small or the search finishes near the source, the queue does not grow much. The visited structure may still be used, but the active memory required during traversal remains low because very few nodes are waiting to be processed.",
    
    average: "The average-case space complexity of BFS depends on the number of vertices discovered but not yet processed. Since BFS explores level by level, it may store many nodes from the same level in the queue at once. In addition to the queue, a visited array or set is usually required to avoid revisiting nodes and to prevent infinite loops in cyclic graphs.",
    
    worst: "The worst-case space complexity of BFS is O(V) because the queue can contain a large number of vertices, and the visited structure may need to store all vertices. This is especially common in wide graphs where one level contains many nodes. Even though BFS is efficient in time, it can use significant memory compared with DFS because BFS keeps track of frontier nodes level by level."
  }
}}

complexitySummary={{
  performance: `Breadth-First Search is one of the most important graph traversal algorithms because it explores vertices level by level from a starting node. Its standard time complexity is O(V + E), where V represents vertices and E represents edges. This complexity occurs because each vertex is visited at most once and each edge is checked during adjacency traversal.

The best-case performance can be much faster when BFS is used for searching and the target is found near the source. However, for complete graph traversal or shortest path discovery in an unweighted graph, BFS usually needs to process all reachable vertices and edges. This makes O(V + E) the correct general complexity.

BFS is especially useful for shortest path problems in unweighted graphs because it explores all nodes at distance 1 before distance 2, all nodes at distance 2 before distance 3, and so on. This level-order behavior guarantees that the first time BFS reaches a node, it has found the shortest number of edges from the source. This property makes BFS valuable in graph problems, tree level-order traversal, social network distance problems, grid shortest path problems, and connectivity analysis.`,

  tradeoff: `The main trade-off in BFS is memory usage. BFS achieves systematic level-by-level traversal by using a queue. The queue stores vertices that have been discovered but not yet processed. Along with the queue, BFS also needs a visited structure to avoid processing the same vertex repeatedly. This is especially important in graphs with cycles because without visited tracking, BFS could enter an infinite loop.

Compared with DFS, BFS can use more memory in wide graphs. DFS follows one path deeply before backtracking, while BFS stores many vertices from the same level at the same time. If a graph has a large branching factor, the BFS queue can grow quickly. Therefore, BFS is excellent when shortest path by number of edges is needed, but it may not be the best choice when memory is very limited.

The time-space trade-off is clear: BFS uses extra memory to guarantee level-order traversal and shortest path behavior in unweighted graphs. If shortest path is not needed and memory is a concern, DFS may sometimes be preferred. But when levels, minimum steps, or nearest target discovery are important, BFS is usually the correct approach.`,

  interview: `In interviews, BFS should always be explained using a queue and a visited structure. The queue controls the order of traversal, ensuring that nodes are processed level by level. The visited structure ensures that each node is processed only once. A strong BFS explanation should clearly mention initialization, pushing the source into the queue, marking nodes as visited, processing neighbors, and continuing until the queue becomes empty.

When discussing complexity, candidates should explain why the time complexity is O(V + E). The reason is that every vertex enters the queue at most once, and every edge is checked through the adjacency list. If the graph is represented using an adjacency matrix, the complexity can become O(V²), so representation also matters.

A good interview answer should also explain BFS applications. BFS is used for shortest path in unweighted graphs, level-order traversal in trees, finding connected components, solving grid problems, and finding the minimum number of moves or steps. Mentioning these practical uses shows that you understand not only the code but also when BFS should be applied.`
}}
        topicId="bfs"
        title="Breadth-First Search (BFS)"
        description="BFS is a graph traversal algorithm that explores all nodes level by level using a queue. It guarantees shortest path in unweighted graphs."
        visualizerRoute="/bfs"
        algorithm={[
          "Initialize a queue and a visited set/array.",
          "Push the starting node into the queue and mark it visited.",
          "While the queue is not empty, remove the front node.",
          "Process the current node (visit it).",
          "For every adjacent neighbor, check if it is unvisited.",
          "If unvisited, mark it visited and push it into the queue.",
          "Repeat until all reachable nodes are processed.",
          "BFS explores nodes in increasing distance (level by level)."
        ]}
        stepByStep={[
          {
            title: "Step 1 - Initialization",
            description: "Start BFS with source node added to queue.",
            visual: "Queue: [A], Visited: {A}"
          },
          {
            title: "Step 2 - First Expansion",
            description: "Remove A and add all its neighbors.",
            visual: "Queue: [B, C], Visited: {A, B, C}"
          },
          {
            title: "Step 3 - Level 2 Exploration",
            description: "Process B and enqueue its unvisited neighbors.",
            visual: "Queue: [C, D, E], Visited updated"
          },
          {
            title: "Step 4 - Continue Level Order",
            description: "Process remaining nodes level by level.",
            visual: "Nodes explored in BFS order"
          },
          {
            title: "Step 5 - Completion",
            description: "Queue becomes empty, traversal ends.",
            visual: "All reachable nodes visited"
          }
        ]}
        codeImplementations={{
          cpp: `#include <bits/stdc++.h>\nusing namespace std;\n\nvoid bfs(int start, vector<vector<int>>& adj) {\n    queue<int> q;\n    vector<bool> visited(adj.size(), false);\n\n    q.push(start);\n    visited[start] = true;\n\n    while(!q.empty()) {\n        int node = q.front();\n        q.pop();\n\n        for(int neighbor : adj[node]) {\n            if(!visited[neighbor]) {\n                visited[neighbor] = true;\n                q.push(neighbor);\n            }\n        }\n    }\n}`,
          java: `import java.util.*;\n\npublic class BFS {\n    public void bfs(int start, List<List<Integer>> adj) {\n        Queue<Integer> q = new LinkedList<>();\n        boolean[] visited = new boolean[adj.size()];\n\n        q.add(start);\n        visited[start] = true;\n\n        while(!q.isEmpty()) {\n            int node = q.poll();\n\n            for(int neighbor : adj.get(node)) {\n                if(!visited[neighbor]) {\n                    visited[neighbor] = true;\n                    q.add(neighbor);\n                }\n            }\n        }\n    }\n}`,
          python: `from collections import deque\n\ndef bfs(start, adj):\n    visited = set([start])\n    q = deque([start])\n\n    while q:\n        node = q.popleft()\n\n        for neighbor in adj[node]:\n            if neighbor not in visited:\n                visited.add(neighbor)\n                q.append(neighbor)`,
          c: `// BFS in C requires custom queue implementation\n\n#include <stdio.h>\n#define MAX 100\n\nint queue[MAX], front = 0, rear = 0;\n\nvoid enqueue(int x){ queue[rear++] = x; }\nint dequeue(){ return queue[front++]; }\n\nvoid bfs(int start, int adj[][MAX], int n) {\n    int visited[MAX] = {0};\n\n    enqueue(start);\n    visited[start] = 1;\n\n    while(front < rear) {\n        int node = dequeue();\n\n        for(int i = 0; i < n; i++) {\n            if(adj[node][i] && !visited[i]) {\n                visited[i] = 1;\n                enqueue(i);\n            }\n        }\n    }\n}`
        }}
        timeComplexityData={[
          {
            operation: "Traversal",
            best: "O(V + E)",
            average: "O(V + E)",
            worst: "O(V + E)"
          }
        ]}
        spaceComplexityData={{
          best: "O(V)",
          average: "O(V)",
          worst: "O(V)"
        }}
        realWorldApplications={[
  "BFS is used to find the shortest path in an unweighted graph.",
  "It is used in level-order traversal of trees and graphs.",
  "BFS is useful in social networks to find people within a certain connection distance.",
  "It is used in grid-based problems such as shortest path in a maze, rotten oranges, and nearest cell problems."
]}

whenToUse={[
  "Use BFS when the problem asks for the shortest path in an unweighted graph.",
  "Use it when traversal must happen level by level.",
  "Use BFS for problems involving minimum steps, nearest distance, or spreading processes.",
  "Use it when a queue-based traversal gives a clear solution."
]}

whenNotToUse={[
  "Do not use BFS when the graph has weighted edges and shortest path is required; use Dijkstra instead.",
  "Avoid BFS when recursion-based depth exploration is more suitable.",
  "Do not use BFS blindly on very large graphs without tracking visited nodes.",
  "Avoid BFS if memory usage becomes too high due to storing many nodes in the queue."
]}

commonMistakes={[
  "Forgetting to mark nodes as visited.",
  "Marking visited too late, causing duplicate nodes in the queue.",
  "Using BFS for weighted shortest path problems.",
  "Not handling disconnected components.",
  "Confusing BFS with DFS traversal order."
]}

interviewTips={[
  "Clearly explain why BFS gives the shortest path in an unweighted graph.",
  "Mention that BFS uses a queue.",
  "Always discuss visited tracking to avoid infinite loops.",
  "For grid problems, explain the four-direction or eight-direction movement clearly.",
  "Dry run level-by-level traversal using a small graph."
]}

relatedTopics={[
  { title: "DFS", path: "/dfs-theory" },
  { title: "Graph", path: "/theory/graph" },
  { title: "Dijkstra's Algorithm", path: "/dijkstra-theory" },
  { title: "Queue", path: "/theory/queue" },
  { title: "Binary Tree", path: "/theory/binary-tree" }
]}
        interviewQuestions={
          interviewQuestions["BFS"] || [
            "What is BFS used for?",
            "Why does BFS use a queue?",
            "Difference between BFS and DFS?",
            "Does BFS guarantee shortest path?",
            "Time complexity of BFS?"
          ]
        }
        topicIntroduction="Breadth-First Search (BFS) is a graph traversal algorithm that explores nodes layer by layer, starting from a source node and visiting all its immediate neighbors before moving to the next level. It uses a Queue data structure to keep track of the nodes to be visited next, ensuring a first-in, first-out (FIFO) order. BFS is inherently suited for finding the shortest path in unweighted graphs because it systematically exhausts all paths of length 'k' before looking at paths of length 'k+1'."

advantages={[
  "It is guaranteed to find the shortest path between two nodes in an unweighted graph.",
  "It explores nodes level-by-level, making it ideal for finding closest neighbors or level-order data.",
  "It never gets trapped in infinite loops or deep dead-ends on infinitely deep graphs.",
  "It works perfectly for finding connected components and checking bipartiteness.",
  "It forms the foundational basis for advanced algorithms like Dijkstra's shortest path."
]}

disadvantages={[
  "It consumes significant memory because it stores all nodes of the current level in a queue.",
  "The space complexity can become a bottleneck (O(V) where V is the number of vertices).",
  "It is less memory-efficient than Depth-First Search (DFS) for very wide trees or graphs.",
  "It cannot find the shortest path properly if the graph contains weighted edges without modifications.",
  "It must examine all nodes at a given depth before moving deeper, which can slow down target discovery if the target is deep."
]}

faqs={[
  {
    question: "Why is BFS important in DSA?",
    answer: "BFS is essential because it guarantees the shortest path in unweighted structures. It is a core algorithm for network routing, social network connections (degrees of separation), and web crawling."
  },
  {
    question: "What data structure does BFS use?",
    answer: "BFS uses a Queue (FIFO - First In, First Out) to manage the order of node exploration, alongside a 'visited' set/array to prevent processing the same node multiple times."
  },
  {
    question: "Where is BFS commonly used?",
    answer: "It is widely used in Level Order Traversal of trees, finding the shortest path in a maze/grid, peer-to-peer networks, and finding connected components in a graph."
  },
  {
    question: "What is the time and space complexity of BFS?",
    answer: "The time complexity is O(V + E) and space complexity is O(V), where V represents the number of vertices and E represents the number of edges."
  }
]}
      />
      <div className="container mx-auto px-4 pb-8">
        <TopicNavigation currentTopicId="bfs" isTheory={true} />
      </div>
    </>
  );
}