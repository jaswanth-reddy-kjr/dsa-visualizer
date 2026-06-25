export class DPAnimationEngine {
  constructor(onStepChange, onComplete) {
    this.onStepChange = onStepChange;
    this.onComplete = onComplete;
    this.steps = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.speed = 1.0;
    this.timeoutId = null;
  }

  *fibonacciDP(n) {
    if (n < 0) return;
    const dp = new Array(n + 1).fill(null);
    
    yield { dp: [...dp], explanation: `Initialize DP array of size ${n + 1}.`, activeIndex: null };

    dp[0] = 0;
    yield { dp: [...dp], explanation: `Base case: dp[0] = 0`, activeIndex: 0 };
    
    if (n > 0) {
      dp[1] = 1;
      yield { dp: [...dp], explanation: `Base case: dp[1] = 1`, activeIndex: 1 };
    }

    for (let i = 2; i <= n; i++) {
      yield { dp: [...dp], explanation: `Calculating dp[${i}] = dp[${i-1}] + dp[${i-2}]`, activeIndex: i, subproblems: [i-1, i-2] };
      dp[i] = dp[i - 1] + dp[i - 2];
      yield { dp: [...dp], explanation: `dp[${i}] = ${dp[i-1]} + ${dp[i-2]} = ${dp[i]}`, activeIndex: i };
    }

    yield { dp: [...dp], explanation: `Finished! The ${n}th Fibonacci number is ${dp[n]}.`, activeIndex: null, complete: true };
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
    
    const duration = 1000 / this.speed;
    this.timeoutId = setTimeout(() => {
      this.currentIndex++;
      this.executeNext();
    }, duration);
  }
}