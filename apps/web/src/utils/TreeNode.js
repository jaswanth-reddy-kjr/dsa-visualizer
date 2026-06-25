export class TreeNode {
  constructor(value) {
    this.id = `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    this.value = value;
    this.left = null;
    this.right = null;
    this.x = 0;
    this.y = 0;
  }
}