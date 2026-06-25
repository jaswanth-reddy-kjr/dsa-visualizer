export class GraphBFSAnimationEngine {
  constructor(onStepChange, onComplete) {
    this.onStepChange = onStepChange;
    this.onComplete = onComplete;
    this.steps = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.speed = 1.0;
    this.timeoutId = null;
  }

  *bfs(graph, startNodeId) {
    const nodes = graph.getNodes();
    const edges = graph.getEdges();
    const adjacencyList = graph.getAdjacencyList();
    
    let visited = new Set();
    let queue = [startNodeId];
    visited.add(startNodeId);
    
    yield { 
      nodes, edges, activeNodeId: startNodeId, queue: [...queue], visited: Array.from(visited),
      explanation: `Start BFS from node ${startNodeId}. Added to queue.` 
    };

    while (queue.length > 0) {
      const currentId = queue.shift();
      
      yield { 
        nodes, edges, activeNodeId: currentId, queue: [...queue], visited: Array.from(visited),
        explanation: `Dequeued node ${currentId}. Checking neighbors.` 
      };

      const neighbors = adjacencyList[currentId] || [];
      
      for (const neighborId of neighbors) {
        yield { 
          nodes, edges, activeNodeId: currentId, checkingEdge: { source: currentId, target: neighborId },
          queue: [...queue], visited: Array.from(visited),
          explanation: `Checking edge to neighbor ${neighborId}.` 
        };

        if (!visited.has(neighborId)) {
          visited.add(neighborId);
          queue.push(neighborId);
          
          yield { 
            nodes, edges, activeNodeId: neighborId, queue: [...queue], visited: Array.from(visited),
            explanation: `Node ${neighborId} not visited. Mark visited and add to queue.` 
          };
        } else {
          yield { 
            nodes, edges, activeNodeId: currentId, queue: [...queue], visited: Array.from(visited),
            explanation: `Node ${neighborId} already visited. Skip.` 
          };
        }
      }
    }
    
    yield { 
      nodes, edges, activeNodeId: null, queue: [], visited: Array.from(visited),
      explanation: `BFS complete. All reachable nodes visited.`, complete: true 
    };
  }

  setSteps(generator) {
    this.stop();
    this.steps = Array.from(generator);
    this.currentIndex = 0;
    if (this.steps.length > 0) this.onStepChange(this.steps[0]);
  }

  play() {
    if (this.steps.length === 0 || this.currentIndex >= this.steps.length) return;
    this.isPlaying = true;
    this.executeNext();
  }

  pause() {
    this.isPlaying = false;
    if (this.timeoutId) clearTimeout(this.timeoutId);
  }

  stop() {
    this.pause();
    this.currentIndex = 0;
  }

  nextStep() {
    if (this.currentIndex < this.steps.length - 1) {
      this.currentIndex++;
      this.onStepChange(this.steps[this.currentIndex]);
    }
  }

  setSpeed(speed) {
    this.speed = speed;
  }

  executeNext() {
    if (!this.isPlaying) return;
    if (this.currentIndex >= this.steps.length) {
      this.isPlaying = false;
      if (this.onComplete) this.onComplete();
      return;
    }
    const step = this.steps[this.currentIndex];
    this.onStepChange(step);
    
    const duration = 1200 / this.speed;
    this.timeoutId = setTimeout(() => {
      this.currentIndex++;
      this.executeNext();
    }, duration);
  }
}