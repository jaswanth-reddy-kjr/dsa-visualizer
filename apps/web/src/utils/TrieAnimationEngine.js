export class TrieAnimationEngine {
  constructor(onStepChange, onComplete) {
    this.onStepChange = onStepChange;
    this.onComplete = onComplete;
    this.steps = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.speed = 1.0;
    this.timeoutId = null;
    this.root = { id: 'root', char: '', children: {}, isEnd: false };
    this.nodeCount = 0;
  }

  getTreeLayout(node) {
    const nodes = [];
    const edges = [];
    
    const traverse = (n, depth, x, spread) => {
      nodes.push({ id: n.id, char: n.char, isEnd: n.isEnd, x, y: depth * 80 + 40 });
      const childKeys = Object.keys(n.children);
      const childSpread = spread / Math.max(1, childKeys.length);
      let currentX = x - spread / 2 + childSpread / 2;
      
      childKeys.forEach((key) => {
        const child = n.children[key];
        edges.push({ source: n.id, target: child.id });
        traverse(child, depth + 1, currentX, childSpread);
        currentX += childSpread;
      });
    };
    
    traverse(this.root, 0, 400, 600); // Assuming 800px width canvas
    return { nodes, edges };
  }

  *insert(word) {
    let curr = this.root;
    let path = ['root'];
    
    yield { 
      tree: this.getTreeLayout(), 
      activeNodes: path, 
      explanation: `Start inserting word: "${word}"`,
      word, 
      currentChar: ''
    };

    for (let i = 0; i < word.length; i++) {
      const char = word[i];
      
      yield { 
        tree: this.getTreeLayout(), 
        activeNodes: [...path], 
        explanation: `Looking for character '${char}' from node '${curr.char || 'root'}'.`,
        word, 
        currentChar: char,
        charIndex: i
      };

      if (!curr.children[char]) {
        this.nodeCount++;
        curr.children[char] = { id: `node-${this.nodeCount}`, char, children: {}, isEnd: false };
        yield { 
          tree: this.getTreeLayout(), 
          activeNodes: [...path, curr.children[char].id], 
          explanation: `Created new node for '${char}'.`,
          word, 
          currentChar: char,
          charIndex: i
        };
      } else {
        yield { 
          tree: this.getTreeLayout(), 
          activeNodes: [...path, curr.children[char].id], 
          explanation: `Node for '${char}' already exists. Traverse to it.`,
          word, 
          currentChar: char,
          charIndex: i
        };
      }
      
      curr = curr.children[char];
      path.push(curr.id);
    }

    curr.isEnd = true;
    yield { 
      tree: this.getTreeLayout(), 
      activeNodes: path, 
      explanation: `Reached end of word. Mark node '${curr.char}' as end of word.`,
      word, 
      currentChar: '',
      charIndex: word.length,
      complete: true
    };
  }

  *search(word, isPrefix = false) {
    let curr = this.root;
    let path = ['root'];
    
    yield { 
      tree: this.getTreeLayout(), 
      activeNodes: path, 
      explanation: `Start ${isPrefix ? 'prefix ' : ''}search for: "${word}"`,
      word, 
      currentChar: ''
    };

    for (let i = 0; i < word.length; i++) {
      const char = word[i];
      
      yield { 
        tree: this.getTreeLayout(), 
        activeNodes: [...path], 
        explanation: `Checking if character '${char}' exists from current node.`,
        word, 
        currentChar: char,
        charIndex: i
      };

      if (!curr.children[char]) {
        yield { 
          tree: this.getTreeLayout(), 
          activeNodes: path, 
          explanation: `Character '${char}' not found. ${isPrefix ? 'Prefix' : 'Word'} does not exist in Trie.`,
          word, 
          currentChar: char,
          charIndex: i,
          found: false,
          complete: true
        };
        return;
      }
      
      curr = curr.children[char];
      path.push(curr.id);
      
      yield { 
        tree: this.getTreeLayout(), 
        activeNodes: [...path], 
        explanation: `Found '${char}', traverse to it.`,
        word, 
        currentChar: char,
        charIndex: i
      };
    }

    const found = isPrefix || curr.isEnd;
    yield { 
      tree: this.getTreeLayout(), 
      activeNodes: path, 
      explanation: found 
        ? (isPrefix ? `Prefix "${word}" found!` : `Word "${word}" found! End marker exists.`) 
        : `Reached end of search string, but node '${curr.char}' is NOT marked as end of word.`,
      word, 
      currentChar: '',
      charIndex: word.length,
      found,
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