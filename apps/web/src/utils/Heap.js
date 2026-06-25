export class Heap {
  constructor(type = 'max') {
    this.items = [];
    this.type = type;
  }

  compare(a, b) {
    return this.type === 'max' ? a > b : a < b;
  }

  *insert(value) {
    const item = { id: `heap-item-${Date.now()}`, value };
    this.items.push(item);
    let idx = this.items.length - 1;
    
    yield { type: 'insert', array: [...this.items], explanation: `Inserted ${value} at the end of the heap.` };
    
    while (idx > 0) {
      let parentIdx = Math.floor((idx - 1) / 2);
      yield { type: 'highlight', indices: [idx, parentIdx], explanation: `Comparing ${this.items[idx].value} with parent ${this.items[parentIdx].value}` };
      
      if (this.compare(this.items[idx].value, this.items[parentIdx].value)) {
        [this.items[idx], this.items[parentIdx]] = [this.items[parentIdx], this.items[idx]];
        yield { type: 'swap', array: [...this.items], explanation: `Swapped to maintain heap property.` };
        idx = parentIdx;
      } else {
        break;
      }
    }
    yield { type: 'complete', array: [...this.items], explanation: `Heap property satisfied.` };
  }
}