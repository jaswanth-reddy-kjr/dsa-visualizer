export class RecursionAnimationEngine {
  constructor(onStepChange, onComplete) {
    this.onStepChange = onStepChange;
    this.onComplete = onComplete;
    this.steps = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.speed = 1.0;
    this.timeoutId = null;
  }

  *factorial(n) {
    let callStack = [];
    let callTree = [];
    
    yield { callStack: [...callStack], callTree: [...callTree], explanation: `Start factorial(${n})` };

    function* recurse(num, parentId = null) {
      const id = `fact-${num}-${Date.now()}`;
      const frame = { id, name: `factorial(${num})`, n: num, status: 'calling' };
      callStack.push(frame);
      callTree.push({ id, parentId, name: `fact(${num})`, value: null });

      yield { callStack: [...callStack], callTree: [...callTree], explanation: `Push factorial(${num}) onto call stack.` };

      if (num <= 1) {
        frame.status = 'returning';
        frame.returnValue = 1;
        const treeNode = callTree.find(n => n.id === id);
        if(treeNode) treeNode.value = 1;
        
        yield { callStack: [...callStack], callTree: [...callTree], explanation: `Base case reached. factorial(${num}) returns 1.` };
        callStack.pop();
        return 1;
      }

      const childValue = yield* recurse(num - 1, id);
      const result = num * childValue;
      
      frame.status = 'returning';
      frame.returnValue = result;
      const treeNode = callTree.find(n => n.id === id);
      if(treeNode) treeNode.value = result;

      yield { callStack: [...callStack], callTree: [...callTree], explanation: `Pop factorial(${num}). Returns ${num} * ${childValue} = ${result}.` };
      callStack.pop();
      return result;
    }

    yield* recurse(n);
    yield { callStack: [], callTree: [...callTree], explanation: `Finished! Final result is in the root of the call tree.`, complete: true };
  }

  *fibonacci(n) {
    let callStack = [];
    let callTree = [];
    let nextId = 0;

    yield { callStack: [...callStack], callTree: [...callTree], explanation: `Start fibonacci(${n})` };

    function* recurse(num, parentId = null) {
      const id = `fib-${nextId++}`;
      const frame = { id, name: `fib(${num})`, status: 'calling' };
      callStack.push(frame);
      callTree.push({ id, parentId, name: `fib(${num})`, value: null });

      yield { callStack: [...callStack], callTree: [...callTree], explanation: `Call fib(${num})` };

      if (num <= 1) {
        frame.status = 'returning';
        frame.returnValue = num;
        const treeNode = callTree.find(n => n.id === id);
        if(treeNode) treeNode.value = num;
        
        yield { callStack: [...callStack], callTree: [...callTree], explanation: `Base case fib(${num}) returns ${num}.` };
        callStack.pop();
        return num;
      }

      const val1 = yield* recurse(num - 1, id);
      const val2 = yield* recurse(num - 2, id);
      const result = val1 + val2;

      frame.status = 'returning';
      frame.returnValue = result;
      const treeNode = callTree.find(n => n.id === id);
      if(treeNode) treeNode.value = result;

      yield { callStack: [...callStack], callTree: [...callTree], explanation: `fib(${num}) returns ${val1} + ${val2} = ${result}.` };
      callStack.pop();
      return result;
    }

    yield* recurse(n);
    yield { callStack: [], callTree: [...callTree], explanation: `Finished Fibonacci!`, complete: true };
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