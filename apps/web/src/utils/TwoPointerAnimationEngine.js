export class TwoPointerAnimationEngine {
  constructor(onStepChange, onComplete) {
    this.onStepChange = onStepChange;
    this.onComplete = onComplete;
    this.steps = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.speed = 1.0;
    this.timeoutId = null;
  }

  *pairSum(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    yield { left, right, array: arr, explanation: `Initialize left pointer at start (0) and right pointer at end (${right}).` };

    while (left < right) {
      const currentSum = arr[left] + arr[right];
      
      yield { 
        left, right, array: arr, currentSum, 
        explanation: `Check sum: arr[${left}] (${arr[left]}) + arr[${right}] (${arr[right]}) = ${currentSum}. Target is ${target}.` 
      };

      if (currentSum === target) {
        yield { left, right, array: arr, currentSum, success: true, explanation: `Found! ${arr[left]} + ${arr[right]} = ${target}.`, complete: true };
        return;
      }

      if (currentSum < target) {
        yield { left, right, array: arr, currentSum, highlightLeft: true, explanation: `${currentSum} < ${target}. Since array is sorted, increment left pointer to increase sum.` };
        left++;
      } else {
        yield { left, right, array: arr, currentSum, highlightRight: true, explanation: `${currentSum} > ${target}. Since array is sorted, decrement right pointer to decrease sum.` };
        right--;
      }
    }
    
    yield { left, right, array: arr, explanation: `Pointers met. No pair found that sums to ${target}.`, complete: true };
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