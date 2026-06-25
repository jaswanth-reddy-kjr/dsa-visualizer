export class FastSlowPointerAnimationEngine {
  constructor(onStepChange, onComplete) {
    this.onStepChange = onStepChange;
    this.onComplete = onComplete;
    this.steps = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.speed = 1.0;
    this.timeoutId = null;
  }

  *detectCycle(nodes) {
    if (!nodes || nodes.length === 0) return;
    
    let slow = 0;
    let fast = 0;

    yield { slow, fast, nodes, explanation: "Initialize both slow and fast pointers at the head of the linked list." };

    while (true) {
      // Move slow by 1
      slow = nodes[slow].next;
      if (slow === null) {
        yield { slow, fast, nodes, explanation: "Slow pointer reached the end. No cycle detected.", complete: true };
        return;
      }
      
      yield { slow, fast, nodes, explanation: "Move slow pointer by 1 step." };

      // Move fast by 1
      fast = nodes[fast].next;
      if (fast === null) {
        yield { slow, fast, nodes, explanation: "Fast pointer reached the end. No cycle detected.", complete: true };
        return;
      }
      
      // Move fast by another 1 (total 2)
      fast = nodes[fast].next;
      if (fast === null) {
        yield { slow, fast, nodes, explanation: "Fast pointer reached the end. No cycle detected.", complete: true };
        return;
      }

      yield { slow, fast, nodes, explanation: "Move fast pointer by 2 steps." };

      if (slow === fast) {
        yield { slow, fast, nodes, collision: true, explanation: "Collision! Slow and fast pointers meet. Cycle detected!", complete: true };
        return;
      }
    }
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