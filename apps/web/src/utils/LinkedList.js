export class LinkedListNode {
  constructor(data) {
    this.id = `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    this.data = data;
    this.next = null;
    this.prev = null;
  }
}

export class LinkedList {
  constructor(type = 'singly') {
    this.head = null;
    this.tail = null;
    this.type = type; // 'singly', 'doubly', 'circular'
    this.size = 0;
  }

  toArray() {
    const arr = [];
    let curr = this.head;
    if (!curr) return arr;
    do {
      arr.push({ id: curr.id, data: curr.data, next: curr.next?.id, prev: curr.prev?.id });
      curr = curr.next;
    } while (curr && curr !== this.head);
    return arr;
  }

  *insertEnd(value) {
    const newNode = new LinkedListNode(value);
    yield { type: 'create', node: newNode, explanation: `Created new node with value ${value}` };

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      if (this.type === 'circular') {
        newNode.next = this.head;
        if (this.type === 'doubly') newNode.prev = this.tail;
      }
      this.size++;
      yield { type: 'insert', array: this.toArray(), explanation: `List was empty. Set HEAD and TAIL to new node.` };
      return;
    }

    let curr = this.head;
    yield { type: 'traverse', nodeId: curr.id, explanation: `Start at HEAD to find TAIL.` };
    
    while (curr.next && curr.next !== this.head) {
      curr = curr.next;
      yield { type: 'traverse', nodeId: curr.id, explanation: `Move to next node.` };
    }

    curr.next = newNode;
    if (this.type === 'doubly' || this.type === 'circular') {
      newNode.prev = curr;
    }
    this.tail = newNode;
    
    if (this.type === 'circular') {
      this.tail.next = this.head;
      if (this.type === 'doubly') this.head.prev = this.tail;
    }

    this.size++;
    yield { type: 'insert', array: this.toArray(), explanation: `Inserted ${value} at the end. Updated TAIL.` };
  }

  *deleteNode(index) {
    if (!this.head) {
      yield { type: 'error', explanation: `List is empty, nothing to delete.` };
      return;
    }

    if (index === 0) {
      const toDelete = this.head;
      yield { type: 'highlight', nodeId: toDelete.id, explanation: `Deleting HEAD node.` };
      
      if (this.size === 1) {
        this.head = null;
        this.tail = null;
      } else {
        this.head = this.head.next;
        if (this.type === 'doubly') this.head.prev = this.type === 'circular' ? this.tail : null;
        if (this.type === 'circular') this.tail.next = this.head;
      }
      this.size--;
      yield { type: 'delete', array: this.toArray(), explanation: `Deleted node at index 0.` };
      return;
    }

    let curr = this.head;
    let prev = null;
    let count = 0;

    while (curr && count < index) {
      prev = curr;
      curr = curr.next;
      count++;
      if (curr === this.head) break;
      yield { type: 'traverse', nodeId: curr.id, explanation: `Traversing to index ${index}.` };
    }

    if (!curr || curr === this.head) {
      yield { type: 'error', explanation: `Index out of bounds.` };
      return;
    }

    yield { type: 'highlight', nodeId: curr.id, explanation: `Found node to delete.` };
    prev.next = curr.next;
    
    if (curr.next) {
      if (this.type === 'doubly' || this.type === 'circular') {
        curr.next.prev = prev;
      }
    } else {
      this.tail = prev;
    }

    if (this.type === 'circular' && curr === this.tail) {
      this.tail = prev;
      this.tail.next = this.head;
    }

    this.size--;
    yield { type: 'delete', array: this.toArray(), explanation: `Deleted node at index ${index}.` };
  }
}