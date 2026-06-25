export class BinarySearchAnimationEngine {
  constructor(onStepChange, onComplete) {
    this.onStepChange = onStepChange;
    this.onComplete = onComplete;
    this.steps = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.speed = 1.0;
    this.timeoutId = null;
  }

  *binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let iteration = 0;

    yield { array: arr, left, right, mid: null, target, explanation: `Start Binary Search for ${target}.`, iteration, complete: false };

    while (left <= right) {
      iteration++;
      let mid = Math.floor((left + right) / 2);
      
      yield { array: arr, left, right, mid, target, explanation: `Iteration ${iteration}: Calculate mid = floor((${left} + ${right}) / 2) = ${mid}.`, iteration };
      
      if (arr[mid] === target) {
        yield { array: arr, left, right, mid, target, found: true, explanation: `Target ${target} found at index ${mid}!`, iteration, complete: true };
        return;
      }
      
      if (arr[mid] < target) {
        yield { array: arr, left, right, mid, target, explanation: `${arr[mid]} < ${target}. Target must be in the right half. Update left = ${mid + 1}.`, iteration };
        left = mid + 1;
      } else {
        yield { array: arr, left, right, mid, target, explanation: `${arr[mid]} > ${target}. Target must be in the left half. Update right = ${mid - 1}.`, iteration };
        right = mid - 1;
      }
    }
    
    yield { array: arr, left, right, mid: null, target, found: false, explanation: `Search space exhausted. Target ${target} not found.`, iteration, complete: true };
  }

  *firstOccurrence(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let iteration = 0;
    let result = -1;

    yield { array: arr, left, right, mid: null, target, result, explanation: `Start First Occurrence search for ${target}.`, iteration, complete: false };

    while (left <= right) {
      iteration++;
      let mid = Math.floor((left + right) / 2);
      
      yield { array: arr, left, right, mid, target, result, explanation: `Iteration ${iteration}: Calculate mid = ${mid}.`, iteration };
      
      if (arr[mid] === target) {
        result = mid;
        yield { array: arr, left, right, mid, target, result, explanation: `Found ${target} at ${mid}. Save result and search left half for earlier occurrences. right = ${mid - 1}.`, iteration };
        right = mid - 1;
      } else if (arr[mid] < target) {
        left = mid + 1;
        yield { array: arr, left, right, mid, target, result, explanation: `${arr[mid]} < ${target}. Update left = ${mid + 1}.`, iteration };
      } else {
        right = mid - 1;
        yield { array: arr, left, right, mid, target, result, explanation: `${arr[mid]} > ${target}. Update right = ${mid - 1}.`, iteration };
      }
    }
    
    yield { array: arr, left, right, mid: null, target, result, found: result !== -1, explanation: result !== -1 ? `First occurrence is at index ${result}.` : `Target not found.`, iteration, complete: true };
  }

  *lastOccurrence(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let iteration = 0;
    let result = -1;

    yield { array: arr, left, right, mid: null, target, result, explanation: `Start Last Occurrence search for ${target}.`, iteration, complete: false };

    while (left <= right) {
      iteration++;
      let mid = Math.floor((left + right) / 2);
      
      yield { array: arr, left, right, mid, target, result, explanation: `Iteration ${iteration}: Calculate mid = ${mid}.`, iteration };
      
      if (arr[mid] === target) {
        result = mid;
        yield { array: arr, left, right, mid, target, result, explanation: `Found ${target} at ${mid}. Save result and search right half for later occurrences. left = ${mid + 1}.`, iteration };
        left = mid + 1;
      } else if (arr[mid] < target) {
        left = mid + 1;
        yield { array: arr, left, right, mid, target, result, explanation: `${arr[mid]} < ${target}. Update left = ${mid + 1}.`, iteration };
      } else {
        right = mid - 1;
        yield { array: arr, left, right, mid, target, result, explanation: `${arr[mid]} > ${target}. Update right = ${mid - 1}.`, iteration };
      }
    }
    
    yield { array: arr, left, right, mid: null, target, result, found: result !== -1, explanation: result !== -1 ? `Last occurrence is at index ${result}.` : `Target not found.`, iteration, complete: true };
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