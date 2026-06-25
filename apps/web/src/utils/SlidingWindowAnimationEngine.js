export class SlidingWindowAnimationEngine {
  constructor(onStepChange, onComplete) {
    this.onStepChange = onStepChange;
    this.onComplete = onComplete;
    this.steps = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.speed = 1.0;
    this.timeoutId = null;
  }

  *maxSumSubarray(arr, k) {
    if (arr.length < k) {
      yield { explanation: "Array length is smaller than window size.", complete: true };
      return;
    }
    let maxSum = 0;
    let windowSum = 0;
    
    yield { left: 0, right: 0, array: arr, explanation: `Initialize window of size ${k}.`, windowSum: 0, maxSum: 0 };

    for (let i = 0; i < k; i++) {
      windowSum += arr[i];
      yield { left: 0, right: i, array: arr, entering: i, windowSum, maxSum, explanation: `Expand window: add arr[${i}] (${arr[i]}). Current Sum: ${windowSum}` };
    }
    maxSum = windowSum;
    yield { left: 0, right: k - 1, array: arr, windowSum, maxSum, explanation: `Initial window sum is ${windowSum}. This is our current max.` };

    for (let i = k; i < arr.length; i++) {
      let leavingIdx = i - k;
      let enteringIdx = i;
      windowSum = windowSum - arr[leavingIdx] + arr[enteringIdx];
      
      yield { 
        left: leavingIdx + 1, 
        right: enteringIdx, 
        array: arr, 
        entering: enteringIdx, 
        leaving: leavingIdx, 
        windowSum, 
        maxSum, 
        explanation: `Slide window: add arr[${enteringIdx}] (${arr[enteringIdx]}), remove arr[${leavingIdx}] (${arr[leavingIdx]}). New sum: ${windowSum}.` 
      };

      if (windowSum > maxSum) {
        maxSum = windowSum;
        yield { left: leavingIdx + 1, right: enteringIdx, array: arr, windowSum, maxSum, explanation: `New maximum sum found: ${maxSum}!` };
      }
    }
    
    yield { left: arr.length - k, right: arr.length - 1, array: arr, windowSum, maxSum, explanation: `Finished. Maximum sum is ${maxSum}.`, complete: true };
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