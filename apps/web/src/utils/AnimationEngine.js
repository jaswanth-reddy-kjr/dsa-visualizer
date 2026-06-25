export class AnimationEngine {
  constructor(onStepChange, onAnimationComplete) {
    this.onStepChange = onStepChange;
    this.onAnimationComplete = onAnimationComplete;
    
    this.steps = [];
    this.initialArray = [];
    this.currentStepIndex = 0;
    this.isPlayingState = false;
    this.isPausedState = false;
    this.speedMultiplier = 1.0;
    
    this.animationQueue = [];
    this.currentAnimation = null;
    this.timeoutId = null;
  }

  setAlgorithm(algorithmGenerator, initialArray) {
    this.stop();
    this.steps = [];
    this.currentStepIndex = 0;
    
    if (!initialArray) {
      this.initialArray = [];
      return;
    }

    if (typeof initialArray === 'number') {
      this.initialArray = Array.from({ length: initialArray }, (_, i) => ({
        id: `bar-${i}`, 
        value: Math.floor(Math.random() * 99) + 1, 
        color: 'hsl(var(--color-default))'
      }));
    } else {
      this.initialArray = initialArray.map((item, i) => {
        if (typeof item === 'number') {
          return { id: `bar-${i}`, value: item, color: 'hsl(var(--color-default))' };
        }
        return { ...item, value: item.value !== undefined ? item.value : item.val };
      });
    }

    if (!algorithmGenerator) return;

    if (this.initialArray.length <= 1) {
      this.steps = [{
        type: 'complete',
        array: [...this.initialArray],
        colors: this.initialArray.length ? { 0: 'hsl(var(--color-sorted))' } : {},
        explanation: "Array is already sorted or empty.",
        duration: 500
      }];
      return;
    }

    try {
      const generator = algorithmGenerator(this.initialArray);
      this.steps = Array.from(generator);
      this.animationQueue = [...this.steps];
    } catch (error) {
      console.error("Error generating algorithm steps:", error);
      this.steps = [];
      this.animationQueue = [];
    }
  }

  play() {
    if (this.steps.length === 0) return;
    
    this.stop();
    this.currentStepIndex = 0;
    this.animationQueue = [...this.steps];
    
    this.isPlayingState = true;
    this.isPausedState = false;
    this.executeNextAnimation();
  }

  pause() {
    if (!this.isPlayingState) return;
    
    this.isPausedState = true;
    this.isPlayingState = false;
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }

  resume() {
    if (this.isPausedState) {
      this.isPausedState = false;
      this.isPlayingState = true;
      this.executeNextAnimation();
    }
  }

  stop() {
    this.pause();
    this.animationQueue = [];
    this.currentAnimation = null;
  }

  reset() {
    this.stop();
    this.currentStepIndex = 0;
    this.animationQueue = [...this.steps];
    
    if (this.onStepChange) {
      this.onStepChange({
        stepIndex: 0,
        totalSteps: this.steps.length,
        explanation: "Ready to start",
        colors: {},
        arrayState: this.initialArray.map(item => ({ ...item, color: 'hsl(var(--color-default))' })),
        progress: 0,
        step: null
      });
    }
  }

  nextStep() {
    if (this.isPlayingState) return;
    
    if (this.currentStepIndex < this.steps.length) {
      this.processStep(this.steps[this.currentStepIndex]);
      this.currentStepIndex++;
      
      if (this.currentStepIndex >= this.steps.length && this.onAnimationComplete) {
        this.onAnimationComplete();
      }
    }
  }

  getTotalSteps() { 
    return this.steps.length; 
  }
  
  getCurrentStep() { 
    if (this.steps.length === 0) return 0;
    if (this.currentStepIndex >= this.steps.length) return this.steps.length;
    return this.currentAnimation ? this.currentStepIndex + 1 : this.currentStepIndex;
  }
  
  getProgress() { 
    if (this.steps.length === 0) return 0;
    return (this.getCurrentStep() / this.steps.length) * 100;
  }
  
  isPlaying() { 
    return this.isPlayingState; 
  }
  
  isPaused() { 
    return this.isPausedState; 
  }

  getCurrentExplanation() {
    if (this.steps.length === 0) return "Ready to start";
    if (!this.currentAnimation && this.currentStepIndex === 0) return "Ready to start";
    if (this.currentStepIndex >= this.steps.length && this.steps.length > 0) {
      return "Sorting complete!";
    }
    return this.currentAnimation ? this.currentAnimation.explanation : "Ready to start";
  }

  getCurrentColors() {
    if (!this.currentAnimation) return {};
    return this.currentAnimation.colors || {};
  }

  setSpeed(multiplier) {
    this.speedMultiplier = Math.max(0.5, Math.min(multiplier, 3.0));
  }

  getSpeed() {
    return this.speedMultiplier;
  }

  executeNextAnimation() {
    if (!this.isPlayingState) return;
    
    if (this.currentStepIndex >= this.steps.length) {
      this.isPlayingState = false;
      if (this.onAnimationComplete) this.onAnimationComplete();
      return;
    }

    const step = this.steps[this.currentStepIndex];
    this.processStep(step);
    
    const actualDuration = (step.duration || 300) / this.speedMultiplier;

    this.timeoutId = setTimeout(() => {
      this.currentStepIndex++;
      this.executeNextAnimation();
    }, actualDuration);
  }

  processStep(step) {
    if (step.array && step.array.length !== this.initialArray.length) {
      console.error('Animation error: array length changed during simulation');
      this.stop();
      throw new Error('Animation error: array length changed during simulation');
    }

    this.currentAnimation = step;
    
    if (step.type === 'swap') this.animateSwap(step);
    else if (step.type === 'compare') this.animateColor(step);

    if (this.onStepChange) {
      this.onStepChange({
        stepIndex: this.getCurrentStep(),
        totalSteps: this.getTotalSteps(),
        explanation: this.getCurrentExplanation(),
        colors: this.getCurrentColors(),
        arrayState: step.array || [],
        progress: this.getProgress(),
        step: step
      });
    }
  }

  animateSwap(step) {
    // Internal execution hook
  }

  animateColor(step) {
    // Internal execution hook
  }
}