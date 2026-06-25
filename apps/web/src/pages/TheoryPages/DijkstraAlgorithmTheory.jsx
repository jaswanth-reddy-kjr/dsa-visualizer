import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';
import TopicNavigation from '@/components/TopicNavigation.jsx';

export default function DijkstraAlgorithmTheory() {
  return (
    <>
      <TheoryPageTemplate
      complexityExplanation={{
  time: {
    best: "The best-case time complexity of Dijkstra’s Algorithm depends on the graph structure and the implementation used. When the source node has very few reachable edges or the required destination is found early in a small graph, the algorithm may process only a limited number of nodes. However, in standard analysis using a priority queue and adjacency list, Dijkstra is usually considered O((V + E) log V) because vertices and edges are still managed through heap operations.",
    average: "The average-case time complexity of Dijkstra’s Algorithm with an adjacency list and priority queue is O((V + E) log V). The algorithm repeatedly selects the vertex with the smallest known distance and relaxes its outgoing edges. Each priority queue operation takes logarithmic time, and many vertices and edges may be processed during normal execution.",
    worst: "The worst-case time complexity is O((V + E) log V) when using an adjacency list with a priority queue. This happens when almost all vertices and edges are reachable from the source. Each edge may cause a distance relaxation, and updated distances are pushed into the priority queue. If an adjacency matrix is used instead, the complexity can become O(V²)."
  },
  space: {
    best: "The best-case space complexity is O(V) because Dijkstra still needs a distance array to store the shortest known distance from the source to each vertex. It may also use a visited structure and a priority queue, even if only a few nodes are processed.",
    average: "The average-case space complexity is O(V + E) when using an adjacency list. The graph itself stores vertices and edges, while the algorithm uses a distance array, priority queue, and sometimes parent or visited arrays. The priority queue may contain multiple entries as distances are updated.",
    worst: "The worst-case space complexity is O(V + E). The adjacency list stores all edges, the distance array stores all vertices, and the priority queue may grow significantly when many edge relaxations occur. If parent tracking is used to reconstruct paths, extra O(V) memory is also required."
  }
}}

complexitySummary={{
  performance: `Dijkstra’s Algorithm is used to find the shortest path from a single source vertex to other vertices in a weighted graph with non-negative edge weights. Its performance comes from always choosing the currently known closest vertex and then relaxing its outgoing edges. Relaxation means checking whether reaching a neighboring vertex through the current vertex gives a shorter distance than the previously known distance.

When implemented using an adjacency list and a priority queue, the common time complexity is O((V + E) log V). The priority queue helps efficiently select the vertex with the smallest distance. Each insertion or extraction from the priority queue costs logarithmic time. Since vertices and edges may be processed during the algorithm, the logarithmic heap cost becomes part of the total complexity.

The algorithm performs well for sparse graphs because adjacency lists store only actual edges. For dense graphs, where the number of edges is very large, the cost can become higher. If an adjacency matrix is used, Dijkstra may take O(V²), which can be acceptable for dense graphs but inefficient for sparse graphs.

The most important limitation is that Dijkstra’s Algorithm does not work correctly with negative edge weights. Negative weights can break the greedy choice of selecting the smallest current distance. For graphs with negative edges, algorithms like Bellman-Ford are more appropriate.`,

  tradeoff: `The main trade-off in Dijkstra’s Algorithm is between speed, memory usage, and graph representation. Using an adjacency list with a priority queue is efficient for sparse graphs because it avoids scanning non-existing edges. This representation gives good performance when the number of edges is much smaller than V².

However, the priority queue uses additional memory and may contain multiple entries for the same vertex when better distances are found. Some implementations avoid decrease-key operations by pushing updated distances again and ignoring outdated entries later. This is simple and common in coding interviews, but it can increase the number of heap entries.

An adjacency matrix version may be simpler to understand, but it uses O(V²) space and often takes O(V²) time. This can waste memory when the graph is sparse. Therefore, adjacency lists are usually preferred in competitive programming and interview problems.

Dijkstra also trades generality for efficiency. It is faster than Bellman-Ford for non-negative weighted graphs, but it cannot handle negative edge weights correctly. So the correct algorithm depends on the graph constraints. If all edge weights are non-negative, Dijkstra is usually the best choice. If negative edges exist, Bellman-Ford or other specialized algorithms should be considered.`,

  interview: `In interviews, Dijkstra’s Algorithm should be explained using distance array, priority queue, and edge relaxation. Start by initializing the source distance as 0 and all other distances as infinity. Then repeatedly pick the vertex with the smallest current distance, check its neighbors, and update their distances if a shorter path is found.

A strong explanation should clearly mention why a priority queue is used. The priority queue ensures that the next processed vertex is the one with the smallest known distance. This is the greedy part of Dijkstra’s Algorithm. You should also explain that the algorithm is valid only when edge weights are non-negative.

When discussing complexity, mention the graph representation. With an adjacency list and priority queue, the complexity is O((V + E) log V). With an adjacency matrix, it can be O(V²). This distinction is important because interviewers often check whether candidates understand how representation affects performance.

Common interview problems include network delay time, shortest path in weighted graphs, minimum cost path, path with minimum effort, and variations involving grids with weights. A good answer should also explain stale priority queue entries, parent tracking for path reconstruction, and why BFS is not enough when edge weights are different.`
}}
        topicId="dijkstra"
        title="Dijkstra's Algorithm"
        description="Finds the shortest path from a single source node to all other nodes in a weighted graph with non-negative edge weights."
        visualizerRoute="/dijkstra"
        algorithm={[
          "Initialize all node distances as Infinity except the source node (set to 0).",
          "Insert the source node into a min-priority queue (min-heap).",
          "While the priority queue is not empty, extract the node with the smallest distance.",
          "Mark this node as processed (final shortest distance is confirmed).",
          "For each adjacent neighbor, calculate new distance = current distance + edge weight.",
          "If new distance is smaller than stored distance, update it.",
          "Push the updated neighbor into the priority queue.",
          "Repeat until all reachable nodes are processed."
        ]}
        stepByStep={[
          {
            title: "Step 1 - Initialization",
            description: "All distances are set to infinity except the source node.",
            visual: "A:0, B:∞, C:∞, D:∞"
          },
          {
            title: "Step 2 - Start from Source",
            description: "Extract source node A and relax its neighbors.",
            visual: "A → B(2), C(5)"
          },
          {
            title: "Step 3 - Pick Minimum Node",
            description: "Node B has smallest distance, so process it next.",
            visual: "Update C: 2 + 1 = 3 (better than 5)"
          },
          {
            title: "Step 4 - Relax Edges",
            description: "Keep updating shortest known distances.",
            visual: "B → C improves path"
          },
          {
            title: "Step 5 - Final Result",
            description: "All nodes now have shortest distance from source.",
            visual: "Final shortest path tree formed"
          }
        ]}
        codeImplementations={{
          cpp: `#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> dijkstra(int V, vector<vector<pair<int,int>>> &adj, int src) {\n    vector<int> dist(V, INT_MAX);\n\n    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;\n\n    dist[src] = 0;\n    pq.push({0, src});\n\n    while(!pq.empty()) {\n        int d = pq.top().first;\n        int node = pq.top().second;\n        pq.pop();\n\n        for(auto &it : adj[node]) {\n            int adjNode = it.first;\n            int weight = it.second;\n\n            if(d + weight < dist[adjNode]) {\n                dist[adjNode] = d + weight;\n                pq.push({dist[adjNode], adjNode});\n            }\n        }\n    }\n    return dist;\n}`,
          java: `import java.util.*;\n\nclass Pair {\n    int node, dist;\n    Pair(int d, int n) {\n        dist = d;\n        node = n;\n    }\n}\n\npublic class Dijkstra {\n    public int[] dijkstra(int V, List<List<Pair>> adj, int src) {\n        int[] dist = new int[V];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n\n        PriorityQueue<Pair> pq = new PriorityQueue<>((a, b) -> a.dist - b.dist);\n\n        dist[src] = 0;\n        pq.add(new Pair(0, src));\n\n        while(!pq.isEmpty()) {\n            Pair curr = pq.poll();\n            int d = curr.dist;\n            int node = curr.node;\n\n            for(Pair it : adj.get(node)) {\n                if(d + it.dist < dist[it.node]) {\n                    dist[it.node] = d + it.dist;\n                    pq.add(new Pair(dist[it.node], it.node));\n                }\n            }\n        }\n        return dist;\n    }\n}`,
          python: `import heapq\n\ndef dijkstra(V, adj, src):\n    dist = [float('inf')] * V\n    dist[src] = 0\n\n    pq = [(0, src)]\n\n    while pq:\n        d, node = heapq.heappop(pq)\n\n        for adjNode, weight in adj[node]:\n            if d + weight < dist[adjNode]:\n                dist[adjNode] = d + weight\n                heapq.heappush(pq, (dist[adjNode], adjNode))\n\n    return dist`,
          c: `#include <stdio.h>\n#include <limits.h>\n\nvoid dijkstra(int V, int graph[V][V], int src) {\n    int dist[V], visited[V];\n\n    for(int i = 0; i < V; i++) {\n        dist[i] = INT_MAX;\n        visited[i] = 0;\n    }\n\n    dist[src] = 0;\n\n    for(int count = 0; count < V - 1; count++) {\n        int min = INT_MAX, u;\n\n        for(int v = 0; v < V; v++)\n            if(!visited[v] && dist[v] <= min)\n                min = dist[v], u = v;\n\n        visited[u] = 1;\n\n        for(int v = 0; v < V; v++)\n            if(!visited[v] && graph[u][v] &&\n               dist[u] != INT_MAX &&\n               dist[u] + graph[u][v] < dist[v])\n                dist[v] = dist[u] + graph[u][v];\n    }\n}`
        }}
        timeComplexityData={[
          {
            operation: "Dijkstra (Min Heap)",
            best: "O((V + E) log V)",
            average: "O((V + E) log V)",
            worst: "O((V + E) log V)"
          }
        ]}
        spaceComplexityData={{
          best: "O(V)",
          average: "O(V)",
          worst: "O(V)"
        }}
        realWorldApplications={[
  "Dijkstra's Algorithm is used in GPS navigation systems to find the shortest route between locations.",
  "It is used in network routing protocols to find the minimum-cost path for data packets.",
  "Dijkstra's Algorithm is useful in maps, logistics, delivery route planning, and transportation systems.",
  "It is also used in games and simulations where the shortest path between weighted locations is required."
]}

whenToUse={[
  "Use Dijkstra's Algorithm when the graph has non-negative edge weights.",
  "Use it when the problem asks for the shortest path from one source to all other nodes.",
  "Use it when edge weights represent distance, time, cost, or effort.",
  "Use it when BFS is not enough because edges have different weights."
]}

whenNotToUse={[
  "Do not use Dijkstra's Algorithm when the graph has negative edge weights.",
  "Avoid it when all edges have equal weight; BFS is simpler and faster.",
  "Do not use it for negative cycle detection.",
  "Avoid using plain Dijkstra without a priority queue on large graphs."
]}

commonMistakes={[
  "Using Dijkstra's Algorithm on graphs with negative edge weights.",
  "Forgetting to use a priority queue for efficient implementation.",
  "Not updating distances correctly during relaxation.",
  "Not handling unreachable nodes properly.",
  "Confusing BFS shortest path with weighted shortest path."
]}

interviewTips={[
  "Clearly mention that Dijkstra works only with non-negative edge weights.",
  "Explain the relaxation process step by step.",
  "Use a priority queue to optimize the solution.",
  "Compare Dijkstra with BFS and Bellman-Ford when discussing shortest paths.",
  "Dry run with a small weighted graph to show how distances are updated."
]}

relatedTopics={[
  { title: "Graph", path: "/theory/graph" },
  { title: "BFS", path: "/bfs-theory" },
  { title: "DFS", path: "/dfs-theory" },
  { title: "Heap", path: "/theory/heap" },
  { title: "Priority Queue", path: "/theory/heap" }
]}
        interviewQuestions={
          interviewQuestions["Dijkstra's Algorithm"] || [
            "Why does Dijkstra fail for negative weights?",
            "Why is a priority queue used?",
            "Difference between BFS and Dijkstra?",
            "Can Dijkstra be used on unweighted graphs?"
          ]
        }
        topicIntroduction="Dijkstra's Algorithm is a classic greedy algorithm used to find the shortest path from a single source node to all other nodes in a weighted graph. It works by maintaining a set of known shortest distances from the source and continually expanding to the closest unvisited node. By utilizing a Priority Queue (or Min-Heap), it efficiently selects the next optimal vertex, updating the path distances of its neighbors through a process known as relaxation."

advantages={[
  "It is highly efficient and mathematically proven to find the absolute shortest path from a source to all other nodes.",
  "It scales exceptionally well on large networks when optimized using a Min-Heap or Priority Queue.",
  "It is incredibly versatile, powering real-world applications like GPS mapping, routing protocols, and network traffic management.",
  "It handles both directed and undirected graphs seamlessly.",
  "It can be stopped early as soon as the specific target destination node is extracted from the priority queue."
]}

disadvantages={[
  "It completely fails or produces incorrect results if the graph contains edges with negative weights.",
  "It can be complex to implement cleanly because it requires a combination of graphs, priority queues, and distance arrays.",
  "It cannot handle dynamic graph changes efficiently; if edge weights shift frequently, the entire algorithm must re-run.",
  "It explores a broad area blindly based purely on weight, which can be slower than targeted heuristic searches like the A-Star algorithm.",
  "Without a priority queue optimization, its time complexity degrades to a slow O(V^2)."
]}

faqs={[
  {
    question: "Why is Dijkstra's algorithm important in DSA?",
    answer: "It is the definitive introduction to single-source shortest path problems on weighted networks. It teaches students how greedy choices combined with optimal substructures yield correct global solutions."
  },
  {
    question: "What is edge relaxation in Dijkstra's algorithm?",
    answer: "Relaxation is the process of updating the shortest known distance to a node. If traveling through a new intermediate node offers a shorter path than previously recorded, the distance is updated."
  },
  {
    question: "Why can't Dijkstra handle negative edge weights?",
    answer: "Dijkstra is a greedy algorithm that assumes once a node is visited, its shortest path is finalized. A negative edge weight later in the graph could reveal an even shorter path, breaking this core assumption."
  },
  {
    question: "What is the optimal time complexity of Dijkstra's algorithm?",
    answer: "When implemented using a binary min-heap priority queue, the optimal time complexity is O((V + E) log V), where V is the number of vertices and E is the number of edges."
  }
]}
      />
      <div className="container mx-auto px-4 pb-8">
        <TopicNavigation currentTopicId="dijkstra" isTheory={true} />
      </div>
    </>
  );
}