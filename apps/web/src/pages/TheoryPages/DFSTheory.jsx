import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';
import TopicNavigation from '@/components/TopicNavigation.jsx';

export default function DFSTheory() {
  return (
    <>
      <TheoryPageTemplate
      complexityExplanation={{
  time: {
    best: "The best-case time complexity of Depth-First Search occurs when the required node or answer is found along the first path explored from the starting vertex. If DFS is used for searching and the target is very close in the chosen traversal direction, only a small number of vertices and edges may be processed before stopping.",
    average: "The average-case time complexity of DFS depends on how many vertices and edges are reachable from the starting node. DFS explores one path deeply before backtracking, and during this process it visits each reachable vertex once and checks its adjacent edges. For most graph traversal tasks, the average behavior is close to O(V + E).",
    worst: "The worst-case time complexity of DFS is O(V + E) when the algorithm must visit every vertex and examine every edge. This happens when the target is not present, when the target is found at the end of traversal, or when the task requires complete graph exploration such as cycle detection, topological sorting, or connected component discovery."
  },
  space: {
    best: "The best-case space complexity of DFS occurs when the search finishes quickly and the recursion stack or explicit stack remains small. If the graph is small or the target is found near the starting vertex, only a few nodes may be stored during traversal.",
    average: "The average-case space complexity depends on the depth of traversal and the visited structure. DFS usually stores a visited array or set to avoid processing the same vertex repeatedly. If recursion is used, each active recursive call also consumes stack memory.",
    worst: "The worst-case space complexity of DFS is O(V) because the visited structure may store all vertices and the recursion stack or explicit stack can grow up to the number of vertices. This is common in a long chain-like graph where DFS goes deeply before backtracking."
  }
}}

complexitySummary={{
  performance: `Depth-First Search is a graph traversal technique that explores one path as deeply as possible before returning and trying another path. Its standard time complexity is O(V + E), where V is the number of vertices and E is the number of edges. This complexity comes from the fact that DFS visits each vertex at most once and checks each edge during adjacency traversal.

The best case can be faster when DFS is used for searching and the required node is found early in the first explored path. However, in most complete traversal problems, DFS must explore all reachable vertices and edges. That is why O(V + E) is usually used as the general time complexity.

DFS is especially useful when a problem requires deep exploration, path checking, cycle detection, connected components, topological sorting, or backtracking-style traversal. It is also commonly used in trees, grids, and graphs where the solution depends on exploring one branch completely before moving to another branch.`,

  tradeoff: `The main space cost in DFS comes from the visited structure and the recursion stack or explicit stack. DFS generally uses less memory than BFS in wide graphs because it does not store all nodes at the same level. Instead, it stores only the current path and pending traversal states.

However, DFS can use large stack memory in deep graphs. If the graph is shaped like a long chain, recursive DFS may create O(V) nested calls. In some programming environments, very deep recursion can even cause stack overflow. To avoid this, DFS can be implemented iteratively using an explicit stack.

The time-space trade-off of DFS is that it provides memory-efficient deep traversal but does not guarantee shortest path in an unweighted graph. If shortest path by number of edges is required, BFS is usually better. If deep exploration, cycle detection, or component discovery is required, DFS is usually more suitable.`,

  interview: `In interviews, DFS should be explained using recursion or stack-based traversal. A strong explanation should include the starting node, visited marking, recursive exploration of neighbors, and backtracking when no unvisited neighbor remains. You should also explain why visited tracking is required in graphs with cycles.

When discussing complexity, clearly mention that each vertex is visited once and each edge is checked once, giving O(V + E) for adjacency list representation. If an adjacency matrix is used, checking neighbors can take O(V) per vertex, leading to O(V²) time.

DFS is frequently asked in problems involving connected components, cycle detection, number of islands, flood fill, graph paths, topological sorting, and tree traversal. A good interview answer should also mention that DFS can be written recursively or iteratively, and that recursion stack space must be included in space complexity.`
}}
        topicId="dfs"
        title="Depth-First Search (DFS)"
        description="A graph traversal algorithm that explores as deep as possible along a branch before backtracking."
        visualizerRoute="/dfs"
        intuition={[
          "DFS explores one path fully before trying another path.",
          "It uses either recursion (call stack) or an explicit stack.",
          "It is useful for path finding, cycle detection, and components."
        ]}
        algorithm={[
          "Start from a source node",
          "Mark node as visited",
          "Explore one unvisited neighbor",
          "Go deeper recursively",
          "Backtrack when no unvisited neighbors remain",
          "Repeat until all reachable nodes are visited"
        ]}
        stepByStep={[
          {
            title: "Start Node",
            description: "Begin DFS from node A",
            visual: "Visited: {A}, Stack: [A]"
          },
          {
            title: "Go Deeper",
            description: "Move from A → B → D",
            visual: "Path: A → B → D"
          },
          {
            title: "Dead End",
            description: "Node D has no unvisited neighbors",
            visual: "Backtrack from D to B"
          },
          {
            title: "Explore Next",
            description: "From B, explore next neighbor E",
            visual: "Path expands: A → B → E"
          },
          {
            title: "Finish",
            description: "All nodes visited",
            visual: "Visited: {A, B, D, E, C}"
          }
        ]}
        codeImplementations={{
          cpp: `#include <bits/stdc++.h>\nusing namespace std;\n\nvoid dfs(int u, vector<vector<int>>& adj, vector<bool>& visited) {\n    visited[u] = true;\n\n    for(int v : adj[u]) {\n        if(!visited[v]) {\n            dfs(v, adj, visited);\n        }\n    }\n}`,
          java: `import java.util.*;\n\npublic class DFS {\n    public static void dfs(int u, List<List<Integer>> adj, boolean[] visited) {\n        visited[u] = true;\n\n        for(int v : adj.get(u)) {\n            if(!visited[v]) {\n                dfs(v, adj, visited);\n            }\n        }\n    }\n}`,
          python: `def dfs(u, adj, visited):\n    visited.add(u)\n\n    for v in adj[u]:\n        if v not in visited:\n            dfs(v, adj, visited)`,
          c: `void dfs(int u, int adj[][MAX], int visited[], int n) {\n    visited[u] = 1;\n\n    for(int v = 0; v < n; v++) {\n        if(adj[u][v] && !visited[v]) {\n            dfs(v, adj, visited, n);\n        }\n    }\n}`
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
  "DFS is used to explore paths deeply in trees, graphs, mazes, and connected structures.",
  "It is commonly used in cycle detection, connected components, topological sorting, and path-finding problems.",
  "DFS is useful in problems where we need to visit all possible paths or recursively explore decisions.",
  "It is widely used in graph theory, backtracking, tree traversal, and dependency resolution problems."
]}

whenToUse={[
  "Use DFS when the problem requires deep exploration of a graph or tree.",
  "Use it when recursion makes the traversal easier to express.",
  "Use DFS for connected components, cycle detection, path existence, and tree traversal problems.",
  "Use it when memory usage should be lower than BFS for wide graphs."
]}

whenNotToUse={[
  "Do not use DFS when the shortest path in an unweighted graph is required; BFS is better.",
  "Avoid recursive DFS if the graph is very deep and may cause stack overflow.",
  "Do not use DFS without visited tracking in graphs with cycles.",
  "Avoid DFS when level-by-level processing is required."
]}

commonMistakes={[
  "Forgetting to mark nodes as visited.",
  "Marking visited after recursion instead of before recursion.",
  "Using DFS for shortest path in an unweighted graph.",
  "Not handling disconnected graph components.",
  "Forgetting base cases in recursive DFS."
]}

interviewTips={[
  "Clearly explain whether you are using recursive DFS or iterative DFS.",
  "Always mention visited tracking for graphs.",
  "For trees, explain preorder, inorder, or postorder traversal clearly.",
  "For cycle detection, explain how recursion stack or parent tracking is used.",
  "Dry run DFS using a small graph so the traversal order is clear."
]}

relatedTopics={[
  { title: "BFS", path: "/bfs-theory" },
  { title: "Graph", path: "/theory/graph" },
  { title: "Backtracking", path: "/theory/backtracking" },
  { title: "Recursion Trees", path: "/theory/recursion-trees" },
  { title: "Binary Tree", path: "/theory/binary-tree" }
]}
        interviewQuestions={interviewQuestions["DFS"] || []}
        topicIntroduction="Depth-First Search (DFS) is a graph traversal algorithm that explores as deep as possible along each branch before backtracking. Starting from a root or source node, it selects an unvisited neighbor and moves forward until it hits a dead end or a node with no unvisited neighbors. It then backtracks to the most recent decision point to explore alternate paths. DFS naturally utilizes a Stack data structure, making it highly compatible with recursive function calls."

advantages={[
  "It uses much less memory than BFS when the graph is very wide, as it only needs to store nodes along a single path.",
  "It is exceptionally well-suited for solving maze puzzles, games, and identifying targets deep within a structure.",
  "It forms the foundational core for advanced graph algorithms like Topological Sorting and strongly connected components.",
  "It is straightforward to implement using standard recursion without needing an explicit queue structure.",
  "It easily detects cycles in both directed and undirected graphs during traversal."
]}

disadvantages={[
  "It is not guaranteed to find the shortest path between two nodes, unlike Breadth-First Search.",
  "It can get trapped in infinitely deep paths or loops if the graph is infinite and cycles are not tracked properly.",
  "For deep or highly complex trees, recursive DFS can cause a stack overflow error due to heavy system call stack usage.",
  "It can waste time exploring a massive, deep branch when the target element is actually located close to the root in an alternate branch.",
  "It requires a strict 'visited' tracking mechanism to avoid infinite loops in cyclic graphs."
]}

faqs={[
  {
    question: "Why is DFS important in DSA?",
    answer: "DFS is a cornerstone algorithm for understanding structural exploration. It is vital for working with dependency resolutions, parsing trees, and solving backtracking optimization puzzles."
  },
  {
    question: "What data structure does DFS rely on?",
    answer: "DFS relies on a Stack data structure. This can either be the system call stack via recursion, or an explicit stack data structure when implemented iteratively."
  },
  {
    question: "What is the time and space complexity of DFS?",
    answer: "The time complexity is O(V + E) and the space complexity is O(V) in the worst case, where V represents the number of vertices and E represents the number of edges."
  },
  {
    question: "When should I choose DFS over BFS?",
    answer: "Choose DFS when you need to explore all possible paths, detect cycles, find topological orders, or when memory is limited and the graph or tree is very wide rather than deep."
  }
]}
      />
      <div className="container mx-auto px-4 pb-8">
        <TopicNavigation currentTopicId="dfs" isTheory={true} />
      </div>
    </>
  );
}