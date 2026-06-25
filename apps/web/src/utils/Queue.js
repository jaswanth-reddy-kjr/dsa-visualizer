export class Queue {
  constructor(type = 'linear', capacity = 5) {
    this.items = [];
    this.type = type;
    this.capacity = capacity;
    this.front = 0;
    this.rear = -1;
  }

  toArray() {
    return [...this.items];
  }

  *enqueue(value) {
    if (this.type === 'circular' && this.items.length >= this.capacity) {
      yield { type: 'error', explanation: `Queue Overflow! Circular queue is full.` };
      return;
    }
    const item = { id: `queue-item-${Date.now()}`, value };
    yield { type: 'highlight', explanation: `Preparing to enqueue ${value}.` };
    
    this.items.push(item);
    this.rear++;
    
    yield { type: 'enqueue', array: this.toArray(), front: this.front, rear: this.rear, explanation: `Enqueued ${value} at REAR.` };
  }

  *dequeue() {
    if (this.items.length === 0 || this.front > this.rear) {
      yield { type: 'error', explanation: `Queue Underflow! Cannot dequeue from an empty queue.` };
      return;
    }
    const frontItem = this.items[this.front];
    yield { type: 'highlight', index: this.front, explanation: `Dequeueing ${frontItem.value} from FRONT.` };
    
    this.items.shift();
    this.rear--;
    
    yield { type: 'dequeue', array: this.toArray(), front: this.front, rear: this.rear, explanation: `Dequeued element. FRONT updated.` };
  }
}