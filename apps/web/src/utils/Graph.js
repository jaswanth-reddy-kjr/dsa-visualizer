export class Graph {
  constructor(directed = false) {
    this.nodes = [];
    this.edges = [];
    this.directed = directed;
  }

  *addNode(value) {
    const node = { id: `node-${Date.now()}`, value, x: Math.random() * 400, y: Math.random() * 300 };
    this.nodes.push(node);
    yield { type: 'addNode', nodes: [...this.nodes], edges: [...this.edges], explanation: `Added node ${value}` };
  }

  *addEdge(sourceId, targetId, weight = 1) {
    this.edges.push({ source: sourceId, target: targetId, weight });
    if (!this.directed) {
      this.edges.push({ source: targetId, target: sourceId, weight });
    }
    yield { type: 'addEdge', nodes: [...this.nodes], edges: [...this.edges], explanation: `Added edge` };
  }

  *bfs(startId) {
    const visited = new Set([startId]);
    const queue = [startId];
    
    yield { type: 'info', explanation: `Starting BFS from node` };
    
    while (queue.length > 0) {
      const currId = queue.shift();
      yield { type: 'highlight', nodeId: currId, explanation: `Visiting node` };
      
      const neighbors = this.edges.filter(e => e.source === currId).map(e => e.target);
      for (const n of neighbors) {
        if (!visited.has(n)) {
          visited.add(n);
          queue.push(n);
          yield { type: 'edge', source: currId, target: n, explanation: `Discovered neighbor` };
        }
      }
    }
    yield { type: 'complete', explanation: `BFS Complete` };
  }
}