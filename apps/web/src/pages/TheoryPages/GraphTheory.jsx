import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function GraphTheory() {
  return <TheoryPageTemplate
  complexityExplanation={{
  time: {
    best: "The best-case time complexity of graph algorithms depends on the operation being performed and the graph representation used. For simple operations such as checking a known vertex or handling a very small graph, the work may be constant or close to constant. If an answer is found immediately, only a small part of the graph is processed.",
    average: "The average-case time complexity usually depends on the number of vertices and edges. Most graph traversal algorithms, such as BFS and DFS, process vertices and edges using adjacency lists. In such cases, the common average complexity is O(V + E), because reachable vertices are visited and their connected edges are examined.",
    worst: "The worst-case time complexity occurs when the algorithm must process the entire graph. For traversal using an adjacency list, this is usually O(V + E). If an adjacency matrix is used, many operations may require O(V²) time because the algorithm may need to scan possible connections between every pair of vertices."
  },
  space: {
    best: "The best-case space complexity occurs when the graph is very small or when only a few temporary variables are needed. Some simple graph operations may require very little extra memory beyond the graph representation itself.",
    average: "The average-case space complexity depends on how the graph is stored and what algorithm is applied. An adjacency list usually uses O(V + E) storage, while traversal algorithms may also require visited arrays, queues, stacks, or parent arrays.",
    worst: "The worst-case space complexity can be O(V + E) for adjacency lists or O(V²) for adjacency matrices. Dense graphs or algorithms that store extra information such as distance arrays, parent arrays, visited sets, or priority queues can increase memory usage."
  }
}}

complexitySummary={{
  performance: `Graph theory is a broad DSA topic, so its complexity depends on the specific graph operation or algorithm being used. Basic traversal algorithms like BFS and DFS commonly have O(V + E) time complexity when the graph is represented using an adjacency list. This happens because each vertex is visited and each edge is examined during traversal.

However, not every graph operation has the same complexity. Searching for a path, detecting a cycle, finding connected components, computing shortest paths, and building minimum spanning trees can all have different performance costs. The graph representation also matters. An adjacency list is efficient for sparse graphs, while an adjacency matrix may be useful for quick edge existence checks but can require O(V²) memory.

The best case occurs when the required result is found quickly or the graph is small. The worst case occurs when the algorithm must inspect the entire graph or when the graph is dense. Because graphs can represent many real-world systems such as roads, networks, social connections, and dependencies, understanding complexity is essential before choosing an algorithm.`,

  tradeoff: `The biggest trade-off in graph theory is between time efficiency and memory usage. An adjacency matrix allows checking whether an edge exists between two vertices in O(1) time, but it uses O(V²) space even if the graph has very few edges. This can waste memory for sparse graphs.

An adjacency list is usually more memory-efficient for sparse graphs because it stores only actual edges. Its space complexity is O(V + E), which is much better than O(V²) when the number of edges is small compared with the number of possible edges. However, checking whether a specific edge exists may take longer because the neighbor list must be searched.

Graph algorithms also use additional memory depending on the problem. BFS uses a queue, DFS uses recursion or a stack, Dijkstra uses a priority queue, and many algorithms use visited, distance, or parent arrays. Therefore, when analyzing graph complexity, always mention both the graph representation and the extra structures used by the algorithm.`,

  interview: `In interviews, graph theory questions require more than just writing BFS or DFS. You should first identify the graph type: directed or undirected, weighted or unweighted, cyclic or acyclic, connected or disconnected, sparse or dense. This decision helps choose the correct algorithm and complexity analysis.

A strong answer should explain the graph representation before giving complexity. If you use an adjacency list, traversal is usually O(V + E). If you use an adjacency matrix, traversal may become O(V²). Interviewers often expect candidates to understand this difference clearly.

Graph theory appears in many interview problems such as number of islands, course schedule, clone graph, shortest path, bipartite graph checking, cycle detection, topological sorting, and network delay time. To answer well, explain the traversal logic, visited tracking, edge processing, and why the chosen representation fits the constraints. This shows that you understand graphs as a complete problem-solving model, not just as isolated code.`
}}
    title="Graph"
    description="A non-linear data structure consisting of vertices (nodes) and edges connecting them, used to represent complex networks."
    visualizerRoute="/graph-visualizer"
    algorithm={[
      "Create vertices (nodes) for the graph.",
      "Create edges to connect related vertices.",
      "Choose whether the graph is directed or undirected.",
      "Store the graph using an adjacency list or adjacency matrix.",
      "Start traversal from a chosen source vertex.",
      "Visit the current vertex and mark it as visited.",
      "Explore all adjacent vertices connected to the current vertex.",
      "Continue traversal using BFS or DFS until all reachable vertices are visited.",
      "Perform graph operations such as path finding, cycle detection, or shortest path computation.",
      "Return the required result after processing all relevant vertices and edges."
    ]}
    stepByStep={[
      {
        title: "Create Vertices",
        description: "Start by creating individual nodes that will represent entities in the graph.",
        visual: "Vertices = {A, B, C, D}"
      },
      {
        title: "Initialize Empty Graph",
        description: "Initially no vertices are connected.",
        visual: "A    B    C    D"
      },
      {
        title: "Add First Edge",
        description: "Connect two vertices using an edge.",
        visual: "A ----- B"
      },
      {
        title: "Add More Connections",
        description: "Continue connecting additional vertices.",
        visual: "A ----- B\n|       |\n|       |\nC ----- D"
      },
      {
        title: "Build Adjacency List",
        description: "Store neighboring vertices for efficient traversal.",
        visual: "A → [B, C]\nB → [A, D]\nC → [A, D]\nD → [B, C]"
      },
      {
        title: "Start Traversal",
        description: "Choose a source node to begin exploring the graph.",
        visual: "Source Vertex = A"
      },
      {
        title: "Visit Neighbors",
        description: "Explore all vertices directly connected to the current vertex.",
        visual: "Visit A\n→ Visit B\n→ Visit C"
      },
      {
        title: "Continue Exploration",
        description: "Move to unvisited neighboring vertices and repeat the process.",
        visual: "A → B → D"
      },
      {
        title: "Complete Traversal",
        description: "Continue until every reachable vertex has been visited.",
        visual: "Visited = {A, B, C, D}"
      },
      {
        title: "Graph Processing",
        description: "Use the traversed graph for shortest path, cycle detection, connectivity checks, and other graph algorithms.",
        visual: "Applications:\nShortest Path\nCycle Detection\nNetwork Routing"
      }
    ]}
    codeImplementations={{
      cpp: `#include <iostream>
#include <vector>
using namespace std;

class Graph {
    int V;
    vector<vector<int>> adj;

public:

    Graph(int V) {
        this->V = V;
        adj.resize(V);
    }

    void addEdge(int u, int v) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    void display() {
        for(int i = 0; i < V; i++) {
            cout << i << " -> ";
            for(int node : adj[i])
                cout << node << " ";
            cout << endl;
        }
    }
};`,

      java: `import java.util.*;

class Graph {

    private int V;
    private ArrayList<ArrayList<Integer>> adj;

    Graph(int V) {

        this.V = V;

        adj = new ArrayList<>();

        for(int i = 0; i < V; i++)
            adj.add(new ArrayList<>());
    }

    void addEdge(int u, int v) {

        adj.get(u).add(v);
        adj.get(v).add(u);
    }

    void display() {

        for(int i = 0; i < V; i++) {

            System.out.print(i + " -> ");

            for(int node : adj.get(i))
                System.out.print(node + " ");

            System.out.println();
        }
    }
}`,

      python: `class Graph:

    def __init__(self, vertices):
        self.V = vertices
        self.graph = [[] for _ in range(vertices)]

    def addEdge(self, u, v):
        self.graph[u].append(v)
        self.graph[v].append(u)

    def display(self):
        for i in range(self.V):
            print(i, "->", self.graph[i])`,

      c: `#include <stdio.h>

#define V 5

int graph[V][V];

void addEdge(int u, int v) {

    graph[u][v] = 1;
    graph[v][u] = 1;
}

void display() {

    for(int i = 0; i < V; i++) {

        printf("%d -> ", i);

        for(int j = 0; j < V; j++) {
            if(graph[i][j])
                printf("%d ", j);
        }

        printf("\\n");
    }
}`
    }}
    realWorldApplications={[
  "Graph Theory is used in social networks to model relationships between users.",
  "Navigation systems such as Google Maps use graph algorithms to find shortest paths.",
  "Computer networks use graphs to represent routers, servers, and communication links.",
  "Graph Theory is widely used in recommendation systems, dependency analysis, and route planning."
]}

whenToUse={[
  "Use Graph Theory when entities and relationships need to be represented.",
  "Use graphs for network, path-finding, connectivity, and traversal problems.",
  "Use graph algorithms when solving shortest path, spanning tree, or cycle detection problems.",
  "Use graphs when modeling real-world interconnected systems."
]}

whenNotToUse={[
  "Do not use graphs when data is naturally linear or hierarchical.",
  "Avoid graph representations when simpler structures solve the problem efficiently.",
  "Do not model every relationship as a graph unnecessarily.",
  "Avoid graph algorithms when the overhead is larger than the problem complexity."
]}

commonMistakes={[
  "Confusing directed and undirected graphs.",
  "Incorrectly handling visited nodes during traversal.",
  "Forgetting edge cases such as disconnected components.",
  "Using DFS when BFS is more suitable, or vice versa.",
  "Misunderstanding graph representation methods."
]}

interviewTips={[
  "Always clarify whether the graph is directed or undirected.",
  "Discuss adjacency list versus adjacency matrix representations.",
  "Know BFS, DFS, Dijkstra, and cycle detection thoroughly.",
  "Practice graph traversal problems regularly.",
  "Draw small graph examples while explaining solutions."
]}

relatedTopics={[
  { title: "BFS", path: "/bfs-theory" },
  { title: "DFS", path: "/dfs-theory" },
  { title: "Dijkstra's Algorithm", path: "/dijkstra-algorithm-theory" },
  { title: "Binary Tree", path: "/binary-tree-theory" },
  { title: "Trie", path: "/trie-theory" }
]}
    interviewQuestions={interviewQuestions["Graph"] || []}
    timeComplexityData={[{ operation: 'BFS/DFS', best: 'O(V+E)', average: 'O(V+E)', worst: 'O(V+E)' }]}
    spaceComplexityData={{ best: 'O(V+E)', average: 'O(V+E)', worst: 'O(V^2)' }}
    complexityGraphData={{ labels: [10, 50, 100], datasets: [{ label: 'O(V+E)', data: [20, 100, 200], borderColor: '#ef4444', backgroundColor: '#ef4444' }] }}
    topicIntroduction="A Graph is a versatile, non-linear data structure consisting of a finite set of vertices (or nodes) connected by a set of edges. Graphs are used to model complex, real-world networks where relationships are arbitrary rather than hierarchical. They can be directed or undirected, weighted or unweighted, and are typically represented in code using either an Adjacency Matrix (a two-dimensional array) or an Adjacency List (an array of linked chains)."

advantages={[
  "It is uniquely capable of modeling complex real-world systems like social networks, city maps, and dependency graphs.",
  "It handles diverse relationship types through customizable directional indicators and weight costs on edges.",
  "Adjacency lists provide highly memory-efficient storage paths for sparse graphs.",
  "It serves as the base structure for critical network routing, pathfinding, and connection clustering algorithms.",
  "It allows for straightforward traversal via standard search methodologies like BFS and DFS."
]}

disadvantages={[
  "An Adjacency Matrix can waste a massive amount of memory storage space, requiring O(V^2) memory even for mostly empty networks.",
  "Graph algorithms are generally more complex to implement and debug compared to simpler linear configurations.",
  "Finding specific structural elements can require highly resource-intensive search traversals.",
  "Tracking visited states dynamically is mandatory to avoid infinite processing loops caused by cyclic connections.",
  "Scaling deep graph operations across large distributed data clusters introduces heavy synchronization overhead."
]}

faqs={[
  {
    question: "Why is the Graph structure important in DSA?",
    answer: "Graphs represent the pinnacle of relational data mapping. Mastering them unlocks the ability to build and optimize search engines, recommendation systems, GIS map trackers, and compiled asset pipelines."
  },
  {
    question: "What is the difference between an Adjacency Matrix and an Adjacency List?",
    answer: "An Adjacency Matrix uses a fixed 2D array where matrix location row-column indicates edge existence, making edge lookups fast but memory heavy. An Adjacency List uses an array of dynamic lists tracking only active connections, which saves substantial memory for sparse graphs."
  },
  {
    question: "What makes a graph cyclic?",
    answer: "A graph is considered cyclic if there is at least one path that starts at a specific node and traverses through a sequence of edges to eventually loop back to that same starting node."
  },
  {
    question: "When should I use a directed graph versus an undirected graph?",
    answer: "Use a directed graph when relationships flow one-way (e.g., following someone on social media, web page links). Use an undirected graph when relationships are mutual and reciprocal (e.g., a mutual friendship link, bidirectional roads)."
  }
]}
  />;
}