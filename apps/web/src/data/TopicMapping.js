export const topicOrder = [
  // Sorting Algorithms
  { id: 'bubble-sort', title: 'Bubble Sort', theory: '/bubble-sort-theory', visualizer: '/bubble-sort' },
  { id: 'selection-sort', title: 'Selection Sort', theory: '/selection-sort-theory', visualizer: '/selection-sort' },
  { id: 'insertion-sort', title: 'Insertion Sort', theory: '/insertion-sort-theory', visualizer: '/insertion-sort' },
  { id: 'quick-sort', title: 'Quick Sort', theory: '/quick-sort-theory', visualizer: '/quick-sort' },
  { id: 'merge-sort', title: 'Merge Sort', theory: '/merge-sort-theory', visualizer: '/merge-sort' },
  { id: 'heap-sort', title: 'Heap Sort', theory: '/heap-sort-theory', visualizer: '/heap-sort' },

  // Searching
  { id: 'binary-search', title: 'Binary Search', theory: '/theory/binary-search', visualizer: '/binary-search-visualizer' },
  { id: 'linear-search', title: 'Linear Search', theory: '/linear-search-theory', visualizer: '/linear-search' },

  // Data Structures
  { id: 'linked-list', title: 'Linked List', theory: '/theory/linked-list', visualizer: '/linked-list-simulator' },
  { id: 'stack', title: 'Stack', theory: '/theory/stack', visualizer: '/stack-visualizer' },
  { id: 'queue', title: 'Queue', theory: '/theory/queue', visualizer: '/queue-visualizer' },
  { id: 'heap', title: 'Heap', theory: '/theory/heap', visualizer: '/heap-visualizer' },
  { id: 'hash-map', title: 'Hash Map', theory: '/hash-map-theory', visualizer: '/hash-map' },
  { id: 'hash-set', title: 'Hash Set', theory: '/hash-set-theory', visualizer: '/hash-set' },
  { id: 'trie', title: 'Trie', theory: '/theory/trie', visualizer: '/trie-visualizer' },

  // Trees & Graphs
  { id: 'binary-tree', title: 'Binary Tree', theory: '/theory/binary-tree', visualizer: '/binary-tree-visualizer' },
  { id: 'bst', title: 'Binary Search Tree', theory: '/theory/binary-search-tree', visualizer: '/binary-search-tree-visualizer' },
  { id: 'bfs', title: 'BFS', theory: '/bfs-theory', visualizer: '/bfs' },
  { id: 'dfs', title: 'DFS', theory: '/dfs-theory', visualizer: '/dfs' },
  { id: 'graph', title: 'Graph', theory: '/theory/graph', visualizer: '/graph-visualizer' },
  { id: 'segment-tree', title: 'Segment Tree', theory: '/theory/segment-tree', visualizer: '/segment-tree-visualizer' },

  // Algorithms & Patterns
  { id: 'prefix-sum', title: 'Prefix Sum', theory: '/prefix-sum-theory', visualizer: '/prefix-sum' },
  { id: 'kadane', title: "Kadane's Algorithm", theory: '/kadane-theory', visualizer: '/kadane' },
  { id: 'dijkstra', title: "Dijkstra's Algorithm", theory: '/dijkstra-theory', visualizer: '/dijkstra' },
  { id: 'memoization', title: 'Memoization', theory: '/memoization-theory', visualizer: '/memoization' },
  { id: 'huffman-coding', title: 'Huffman Coding', theory: '/huffman-coding-theory', visualizer: '/huffman-coding' },
  { id: 'sliding-window', title: 'Sliding Window', theory: '/theory/sliding-window', visualizer: '/sliding-window-visualizer' },
  { id: 'two-pointers', title: 'Two Pointers', theory: '/theory/two-pointers', visualizer: '/two-pointer-visualizer' },
  { id: 'fast-slow-pointers', title: 'Fast & Slow Pointers', theory: '/theory/fast-slow-pointers', visualizer: '/fast-slow-pointer-visualizer' },
  { id: 'recursion', title: 'Recursion', theory: '/theory/recursion-trees', visualizer: '/recursion-visualizer' },
  { id: 'dp', title: 'Dynamic Programming', theory: '/theory/dynamic-programming', visualizer: '/dynamic-programming-visualizer' },
  { id: 'backtracking', title: 'Backtracking', theory: '/theory/backtracking', visualizer: '/backtracking-visualizer' }
];

export const getGenericComplexityGraph = (title) => {
  const t = title.toLowerCase();
  if (t.includes('sort') && !t.includes('bubble') && !t.includes('linear')) {
    return { labels: [10, 50, 100, 500], datasets: [{ label: 'O(N log N)', data: [33, 282, 664, 4482], borderColor: '#eab308', backgroundColor: '#eab308' }] };
  }
  if (t.includes('binary search') || t.includes('trie') || t.includes('bst') || t.includes('heap')) {
    return { labels: [10, 50, 100, 500], datasets: [{ label: 'O(log N) / O(M)', data: [3, 6, 7, 9], borderColor: '#22c55e', backgroundColor: '#22c55e' }] };
  }
  if (t.includes('backtracking') || t.includes('recursion')) {
    return { labels: [2, 4, 6, 8], datasets: [{ label: 'O(2^N) or O(N!)', data: [4, 24, 64, 256], borderColor: '#ef4444', backgroundColor: '#ef4444' }] };
  }
  return { labels: [10, 50, 100, 500], datasets: [{ label: 'O(N)', data: [10, 50, 100, 500], borderColor: '#0ea5e9', backgroundColor: '#0ea5e9' }] };
};