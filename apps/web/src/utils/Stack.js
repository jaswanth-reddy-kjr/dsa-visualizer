export class Stack {
  constructor() {
    this.items = [];
  }

  toArray() {
    return [...this.items];
  }

  *push(value) {
    const item = { id: `stack-item-${Date.now()}`, value };
    yield { type: 'highlight', explanation: `Preparing to push ${value} onto the stack.` };
    this.items.push(item);
    yield { type: 'push', array: this.toArray(), explanation: `Pushed ${value}. TOP is now at index ${this.items.length - 1}.` };
  }

  *pop() {
    if (this.items.length === 0) {
      yield { type: 'error', explanation: `Stack Underflow! Cannot pop from an empty stack.` };
      return;
    }
    const topItem = this.items[this.items.length - 1];
    yield { type: 'highlight', index: this.items.length - 1, explanation: `Popping ${topItem.value} from the top of the stack.` };
    this.items.pop();
    yield { type: 'pop', array: this.toArray(), explanation: `Popped element. TOP is now at index ${this.items.length - 1}.` };
  }

  *peek() {
    if (this.items.length === 0) {
      yield { type: 'error', explanation: `Stack is empty.` };
      return;
    }
    const topItem = this.items[this.items.length - 1];
    yield { type: 'peek', index: this.items.length - 1, explanation: `Top element is ${topItem.value}.` };
  }
}