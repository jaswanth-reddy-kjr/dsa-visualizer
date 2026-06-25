import { TreeNode } from './TreeNode.js';

export class BinaryTree {
  constructor() {
    this.root = null;
    this.size = 0;
  }

  *insert(value) {
    const newNode = new TreeNode(value);
    yield { type: 'info', explanation: `Preparing to insert ${value}` };
    
    if (!this.root) {
      this.root = newNode;
      this.size++;
      yield { type: 'insert', root: this.clone(), explanation: `Inserted ${value} as root.` };
      return;
    }

    const queue = [this.root];
    while (queue.length > 0) {
      const curr = queue.shift();
      yield { type: 'highlight', nodeId: curr.id, explanation: `Checking node ${curr.value}` };
      
      if (!curr.left) {
        curr.left = newNode;
        this.size++;
        yield { type: 'insert', root: this.clone(), explanation: `Inserted ${value} as left child of ${curr.value}.` };
        return;
      } else {
        queue.push(curr.left);
      }
      
      if (!curr.right) {
        curr.right = newNode;
        this.size++;
        yield { type: 'insert', root: this.clone(), explanation: `Inserted ${value} as right child of ${curr.value}.` };
        return;
      } else {
        queue.push(curr.right);
      }
    }
  }

  *traverse() {
    yield { type: 'info', explanation: `Starting Inorder Traversal` };
    const result = [];
    function* inorder(node) {
      if (!node) return;
      yield* inorder(node.left);
      yield { type: 'highlight', nodeId: node.id, explanation: `Visiting ${node.value}` };
      result.push(node.value);
      yield* inorder(node.right);
    }
    yield* inorder(this.root);
    yield { type: 'complete', explanation: `Traversal complete: ${result.join(', ')}` };
  }

  clone(node = this.root) {
    if (!node) return null;
    const newNode = new TreeNode(node.value);
    newNode.id = node.id;
    newNode.left = this.clone(node.left);
    newNode.right = this.clone(node.right);
    return newNode;
  }
}