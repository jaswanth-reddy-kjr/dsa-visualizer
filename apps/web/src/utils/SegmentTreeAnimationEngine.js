export class SegmentTreeAnimationEngine {
  constructor(onStepChange, onComplete) {
    this.onStepChange = onStepChange;
    this.onComplete = onComplete;
    this.steps = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.speed = 1.0;
    this.timeoutId = null;
    this.tree = [];
    this.arr = [];
  }

  getTreeLayout(n) {
    const nodes = [];
    const edges = [];
    
    // We only create visual layout for a fixed depth based on array size for simplicity
    // A perfect binary tree layout calculation
    const maxDepth = Math.ceil(Math.log2(n)) + 1;
    
    const traverse = (nodeIdx, left, right, depth, x, spread) => {
      if (left > right) return;
      
      nodes.push({ id: nodeIdx, left, right, val: this.tree[nodeIdx], x, y: depth * 80 + 40 });
      
      if (left !== right) {
        const mid = Math.floor((left + right) / 2);
        const childSpread = spread / 2;
        
        edges.push({ source: nodeIdx, target: 2 * nodeIdx + 1 });
        traverse(2 * nodeIdx + 1, left, mid, depth + 1, x - childSpread, childSpread);
        
        edges.push({ source: nodeIdx, target: 2 * nodeIdx + 2 });
        traverse(2 * nodeIdx + 2, mid + 1, right, depth + 1, x + childSpread, childSpread);
      }
    };
    
    if (n > 0) {
      traverse(0, 0, n - 1, 0, 400, 200); // 800px width assumed
    }
    
    return { nodes, edges };
  }

  *buildTree(arr) {
    this.arr = [...arr];
    const n = arr.length;
    this.tree = new Array(4 * n).fill(null);
    
    yield { 
      treeLayout: this.getTreeLayout(n), 
      activeNodes: [], 
      explanation: `Initialize Segment Tree for array of size ${n}.`,
      array: this.arr
    };

    const self = this;
    
    function* build(node, start, end) {
      yield { 
        treeLayout: self.getTreeLayout(n), 
        activeNodes: [node], 
        explanation: `Visit node [${start}-${end}].`,
        array: self.arr
      };

      if (start === end) {
        self.tree[node] = self.arr[start];
        yield { 
          treeLayout: self.getTreeLayout(n), 
          activeNodes: [node], 
          explanation: `Leaf node reached. Set tree[${node}] = arr[${start}] = ${self.arr[start]}.`,
          array: self.arr
        };
        return;
      }

      const mid = Math.floor((start + end) / 2);
      yield* build(2 * node + 1, start, mid);
      yield* build(2 * node + 2, mid + 1, end);
      
      self.tree[node] = self.tree[2 * node + 1] + self.tree[2 * node + 2];
      
      yield { 
        treeLayout: self.getTreeLayout(n), 
        activeNodes: [node, 2*node+1, 2*node+2], 
        explanation: `Calculate sum for node [${start}-${end}]: ${self.tree[2*node+1]} + ${self.tree[2*node+2]} = ${self.tree[node]}`,
        array: self.arr
      };
    }

    if (n > 0) {
      yield* build(0, 0, n - 1);
    }
    
    yield { 
      treeLayout: this.getTreeLayout(n), 
      activeNodes: [], 
      explanation: `Segment Tree built successfully!`,
      array: this.arr,
      complete: true
    };
  }

  *query(qStart, qEnd) {
    const n = this.arr.length;
    let totalSum = 0;
    
    yield { 
      treeLayout: this.getTreeLayout(n), 
      activeNodes: [], 
      explanation: `Start sum query for range [${qStart}, ${qEnd}].`,
      array: this.arr
    };

    const self = this;
    
    function* queryRec(node, start, end, l, r) {
      yield { 
        treeLayout: self.getTreeLayout(n), 
        activeNodes: [node], 
        explanation: `Check node [${start}-${end}]. Query range is [${l}, ${r}].`,
        array: self.arr
      };

      if (r < start || end < l) {
        yield { 
          treeLayout: self.getTreeLayout(n), 
          activeNodes: [node], 
          explanation: `Node range [${start}-${end}] is completely outside query range. Return 0.`,
          array: self.arr
        };
        return 0;
      }

      if (l <= start && end <= r) {
        yield { 
          treeLayout: self.getTreeLayout(n), 
          activeNodes: [node], 
          highlightNodes: [node],
          explanation: `Node range [${start}-${end}] is completely inside query range. Return ${self.tree[node]}.`,
          array: self.arr
        };
        return self.tree[node];
      }

      const mid = Math.floor((start + end) / 2);
      const p1 = yield* queryRec(2 * node + 1, start, mid, l, r);
      const p2 = yield* queryRec(2 * node + 2, mid + 1, end, l, r);
      
      yield { 
        treeLayout: self.getTreeLayout(n), 
        activeNodes: [node], 
        explanation: `Combine results from children for node [${start}-${end}]: ${p1} + ${p2} = ${p1 + p2}`,
        array: self.arr
      };
      
      return p1 + p2;
    }

    if (n > 0) {
      totalSum = yield* queryRec(0, 0, n - 1, qStart, qEnd);
    }
    
    yield { 
      treeLayout: this.getTreeLayout(n), 
      activeNodes: [], 
      explanation: `Query complete! Sum for range [${qStart}, ${qEnd}] is ${totalSum}.`,
      array: this.arr,
      complete: true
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