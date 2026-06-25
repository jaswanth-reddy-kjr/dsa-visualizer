import { TreeNode } from './TreeNode.js';
import { BinaryTree } from './BinaryTree.js';

export class BST extends BinaryTree {
  *insert(value) {
    const newNode = new TreeNode(value);
    yield { type: 'info', explanation: `Preparing to insert ${value} into BST` };
    
    if (!this.root) {
      this.root = newNode;
      this.size++;
      yield { type: 'insert', root: this.clone(), explanation: `Inserted ${value} as root.` };
      return;
    }

    let curr = this.root;
    while (true) {
      yield { type: 'highlight', nodeId: curr.id, explanation: `Comparing ${value} with ${curr.value}` };
      if (value < curr.value) {
        if (!curr.left) {
          curr.left = newNode;
          this.size++;
          yield { type: 'insert', root: this.clone(), explanation: `Inserted ${value} as left child of ${curr.value}.` };
          break;
        }
        curr = curr.left;
      } else {
        if (!curr.right) {
          curr.right = newNode;
          this.size++;
          yield { type: 'insert', root: this.clone(), explanation: `Inserted ${value} as right child of ${curr.value}.` };
          break;
        }
        curr = curr.right;
      }
    }
  }

  *search(value) {
    let curr = this.root;
    while (curr) {
      yield { type: 'highlight', nodeId: curr.id, explanation: `Comparing ${value} with ${curr.value}` };
      if (value === curr.value) {
        yield { type: 'success', nodeId: curr.id, explanation: `Found ${value}!` };
        return true;
      }
      curr = value < curr.value ? curr.left : curr.right;
    }
    yield { type: 'error', explanation: `${value} not found in BST.` };
    return false;
  }
}