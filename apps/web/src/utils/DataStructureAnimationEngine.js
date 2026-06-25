export class DataStructureAnimationEngine {
  constructor(onStepChange, onComplete) {
    this.onStepChange = onStepChange;
    this.onComplete = onComplete;
    this.steps = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.speed = 1.0;
    this.timeoutId = null;
  }

  setSteps(generator) {
    this.stop();
    this.steps = Array.from(generator);
    this.currentIndex = 0;
    if (this.steps.length > 0) {
      this.onStepChange(this.steps[0], 0, this.steps.length);
    }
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
      this.onStepChange(this.steps[this.currentIndex], this.currentIndex, this.steps.length);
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
    this.onStepChange(step, this.currentIndex, this.steps.length);

    const duration = (step.type === 'error' ? 1000 : 800) / this.speed;
    
    this.timeoutId = setTimeout(() => {
      this.currentIndex++;
      this.executeNext();
    }, duration);
  }
}