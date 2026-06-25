export class BacktrackingAnimationEngine {
  constructor(onStepChange, onComplete) {
    this.onStepChange = onStepChange;
    this.onComplete = onComplete;
    this.steps = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.speed = 1.0;
    this.timeoutId = null;
  }

  *nQueens(n) {
    const board = Array(n).fill().map(() => Array(n).fill('.'));
    let solutions = 0;

    const isSafe = (row, col) => {
      for (let i = 0; i < row; i++) {
        if (board[i][col] === 'Q') return false;
      }
      for (let i = row, j = col; i >= 0 && j >= 0; i--, j--) {
        if (board[i][j] === 'Q') return false;
      }
      for (let i = row, j = col; i >= 0 && j < n; i--, j++) {
        if (board[i][j] === 'Q') return false;
      }
      return true;
    };

    function* solve(row) {
      if (row === n) {
        solutions++;
        yield { 
          board: board.map(r => [...r]), 
          explanation: `Solution found! Total solutions: ${solutions}.`,
          success: true
        };
        return;
      }

      for (let col = 0; col < n; col++) {
        yield { board: board.map(r => [...r]), explanation: `Trying Queen at row ${row}, col ${col}.`, activeCell: [row, col] };
        
        if (isSafe(row, col)) {
          board[row][col] = 'Q';
          yield { board: board.map(r => [...r]), explanation: `Valid position. Placed Queen at row ${row}, col ${col}.`, activeCell: [row, col] };
          
          yield* solve(row + 1);
          
          board[row][col] = '.';
          yield { board: board.map(r => [...r]), explanation: `Backtracking: Removed Queen from row ${row}, col ${col}.`, backtrack: true, activeCell: [row, col] };
        } else {
          yield { board: board.map(r => [...r]), explanation: `Invalid position at row ${row}, col ${col}. Under attack.`, invalid: true, activeCell: [row, col] };
        }
      }
    }

    yield { board: board.map(r => [...r]), explanation: `Start N-Queens with board size ${n}x${n}.` };
    yield* solve(0);
    yield { board: board.map(r => [...r]), explanation: `Finished! Found ${solutions} solutions.`, complete: true };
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