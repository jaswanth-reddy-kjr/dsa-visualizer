const clone = (arr) => arr.map(item => ({ ...item }));

export const algorithmComplexity = {
  bubble: { time: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' }, space: 'O(1)' },
  selection: { time: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' }, space: 'O(1)' },
  insertion: { time: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' }, space: 'O(1)' },
  merge: { time: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, space: 'O(n)' },
  quick: { time: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' }, space: 'O(log n)' },
  heap: { time: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, space: 'O(1)' }
};

export const algorithmDescriptions = {
  bubble: "Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
  selection: "Divides the input list into two parts: a sorted sublist and an unsorted sublist. Repeatedly selects the smallest element from the unsorted sublist and moves it to the sorted sublist.",
  insertion: "Builds the final sorted array one item at a time. It takes each element from the list and inserts it into its correct position in the already-sorted portion.",
  merge: "Divides the unsorted list into n sublists, each containing one element, then repeatedly merges sublists to produce new sorted sublists until there is only one sorted list remaining.",
  quick: "Picks an element as a pivot and partitions the given array around the picked pivot, placing the pivot in its correct position and recursively sorting the sub-arrays.",
  heap: "Converts the array into a heap data structure, then repeatedly extracts the maximum element and places it at the end of the array."
};

export const algorithmPseudocode = {
  bubble: `for i = 0 to n-1
  for j = 0 to n-i-1
    if arr[j] > arr[j+1]
      swap(arr[j], arr[j+1])`,
  selection: `for i = 0 to n-1
  min_idx = i
  for j = i+1 to n
    if arr[j] < arr[min_idx]
      min_idx = j
  swap(arr[i], arr[min_idx])`,
  insertion: `for i = 1 to n
  key = arr[i]
  j = i - 1
  while j >= 0 and arr[j] > key
    arr[j+1] = arr[j]
    j = j - 1
  arr[j+1] = key`,
  merge: `mergeSort(arr, l, r)
  if l < r
    m = l + (r - l) / 2
    mergeSort(arr, l, m)
    mergeSort(arr, m+1, r)
    merge(arr, l, m, r)`,
  quick: `quickSort(arr, low, high)
  if low < high
    pi = partition(arr, low, high)
    quickSort(arr, low, pi - 1)
    quickSort(arr, pi + 1, high)`,
  heap: `heapSort(arr)
  buildMaxHeap(arr)
  for i = n-1 down to 1
    swap(arr[0], arr[i])
    heapify(arr, i, 0)`
};

// Helper to ensure array is in object format
const normalizeArray = (arr) => {
  return arr.map((item, i) => {
    if (typeof item === 'number') {
      return { id: `bar-${i}`, value: item, color: 'hsl(var(--color-default))' };
    }
    return { ...item, value: item.value !== undefined ? item.value : item.val };
  });
};

export function* bubbleSort(initialArray) {
  let arr = normalizeArray(initialArray);
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      yield {
        type: 'compare',
        array: clone(arr),
        indices: [j, j + 1],
        colors: { [j]: 'hsl(var(--color-comparing))', [j + 1]: 'hsl(var(--color-comparing))' },
        explanation: `Comparing ${arr[j].value} and ${arr[j + 1].value}`,
        duration: 300
      };

      if (arr[j].value > arr[j + 1].value) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
        yield {
          type: 'swap',
          array: clone(arr),
          indices: [j, j + 1],
          colors: { [j]: 'hsl(var(--color-swapping))', [j + 1]: 'hsl(var(--color-swapping))' },
          explanation: `Swapped ${arr[j].value} and ${arr[j + 1].value}`,
          duration: 400
        };
      }
    }
    yield {
      type: 'sorted',
      array: clone(arr),
      indices: [n - i - 1],
      colors: { [n - i - 1]: 'hsl(var(--color-sorted))' },
      explanation: `${arr[n - i - 1].value} is in its final position`,
      duration: 200
    };
    if (!swapped) break;
  }
  
  const finalColors = {};
  for(let i=0; i<n; i++) finalColors[i] = 'hsl(var(--color-sorted))';
  yield {
    type: 'complete',
    array: clone(arr),
    indices: [],
    colors: finalColors,
    explanation: `Array is fully sorted!`,
    duration: 500
  };
}

export function* selectionSort(initialArray) {
  let arr = normalizeArray(initialArray);
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    yield {
      type: 'compare',
      array: clone(arr),
      indices: [minIdx],
      colors: { [minIdx]: 'hsl(var(--color-pivot))' },
      explanation: `Current minimum is ${arr[minIdx].value} at index ${minIdx}`,
      duration: 300
    };

    for (let j = i + 1; j < n; j++) {
      yield {
        type: 'compare',
        array: clone(arr),
        indices: [minIdx, j],
        colors: { [minIdx]: 'hsl(var(--color-pivot))', [j]: 'hsl(var(--color-comparing))' },
        explanation: `Comparing with ${arr[j].value}`,
        duration: 200
      };

      if (arr[j].value < arr[minIdx].value) {
        minIdx = j;
        yield {
          type: 'compare',
          array: clone(arr),
          indices: [minIdx],
          colors: { [minIdx]: 'hsl(var(--color-pivot))' },
          explanation: `New minimum found: ${arr[minIdx].value}`,
          duration: 300
        };
      }
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      yield {
        type: 'swap',
        array: clone(arr),
        indices: [i, minIdx],
        colors: { [i]: 'hsl(var(--color-swapping))', [minIdx]: 'hsl(var(--color-swapping))' },
        explanation: `Swapping minimum ${arr[i].value} to the front`,
        duration: 400
      };
    }

    yield {
      type: 'sorted',
      array: clone(arr),
      indices: [i],
      colors: { [i]: 'hsl(var(--color-sorted))' },
      explanation: `${arr[i].value} is sorted`,
      duration: 200
    };
  }

  const finalColors = {};
  for(let i=0; i<n; i++) finalColors[i] = 'hsl(var(--color-sorted))';
  yield {
    type: 'complete',
    array: clone(arr),
    indices: [],
    colors: finalColors,
    explanation: `Array is fully sorted!`,
    duration: 500
  };
}

export function* insertionSort(initialArray) {
  let arr = normalizeArray(initialArray);
  const n = arr.length;
  
  console.log('InsertionSort Initial Array Length:', n);

  yield {
    type: 'markSorted',
    array: clone(arr),
    indices: [0],
    colors: { 0: 'hsl(var(--color-sorted))' },
    explanation: `First element is considered sorted`,
    duration: 300
  };

  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;

    yield {
      type: 'highlight',
      array: clone(arr),
      indices: [i],
      colors: { [i]: 'hsl(var(--color-comparing))' },
      explanation: `Selecting ${key.value} to insert`,
      duration: 300
    };

    yield {
      type: 'lift',
      array: clone(arr),
      indices: [i],
      liftedIndex: i,
      colors: { [i]: 'hsl(var(--color-pivot-quick))' },
      explanation: `Lifting ${key.value}`,
      duration: 300
    };

    let currentIndex = i;

    while (j >= 0 && arr[j].value > key.value) {
      arr[j + 1] = arr[j];
      arr[j] = key;
      currentIndex = j;

      if (arr.length !== n) {
        console.error('ARRAY LENGTH MISMATCH!');
      }

      yield {
        type: 'shift',
        array: clone(arr),
        indices: [j, j + 1],
        liftedIndex: currentIndex,
        colors: { [j + 1]: 'hsl(var(--color-swapping))', [currentIndex]: 'hsl(var(--color-pivot-quick))' },
        explanation: `${arr[j+1].value} > ${key.value}, shifting right`,
        duration: 300
      };

      j = j - 1;
    }

    yield {
      type: 'insert',
      array: clone(arr),
      indices: [currentIndex],
      colors: { [currentIndex]: 'hsl(var(--color-sorted))' },
      explanation: `Inserted ${key.value} at position ${currentIndex}`,
      duration: 300
    };
    
    const sortedColors = {};
    for(let k = 0; k <= i; k++) sortedColors[k] = 'hsl(var(--color-sorted))';
    
    yield {
      type: 'markSorted',
      array: clone(arr),
      indices: [],
      colors: sortedColors,
      explanation: `Elements up to index ${i} are sorted`,
      duration: 200
    };
  }
  
  const finalColors = {};
  for(let i=0; i<n; i++) finalColors[i] = 'hsl(var(--color-sorted))';
  yield {
    type: 'complete',
    array: clone(arr),
    indices: [],
    colors: finalColors,
    explanation: `Array is fully sorted!`,
    duration: 500
  };
}

export function* mergeSort(initialArray) {
  let arr = normalizeArray(initialArray);
  
  function* mergeSortHelper(left, right, depth) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    
    yield {
      type: 'partition',
      array: clone(arr),
      indices: [left, right],
      colors: { [left]: 'hsl(var(--color-pivot))', [right]: 'hsl(var(--color-pivot))' },
      explanation: `Dividing array from index ${left} to ${right}`,
      duration: 400,
      depth,
      activeRange: [left, right]
    };

    yield* mergeSortHelper(left, mid, depth + 1);
    yield* mergeSortHelper(mid + 1, right, depth + 1);
    yield* merge(left, mid, right, depth);
  }

  function* merge(left, mid, right, depth) {
    let leftArr = arr.slice(left, mid + 1);
    let rightArr = arr.slice(mid + 1, right + 1);
    let i = 0, j = 0, k = left;

    yield {
      type: 'merge',
      array: clone(arr),
      indices: [left, right],
      colors: { [left]: 'hsl(var(--color-pivot))', [right]: 'hsl(var(--color-pivot))' },
      explanation: `Merging subarrays from index ${left} to ${right}`,
      duration: 400,
      depth,
      activeRange: [left, right]
    };

    while (i < leftArr.length && j < rightArr.length) {
      yield {
        type: 'compare',
        array: clone(arr),
        indices: [left + i, mid + 1 + j],
        colors: { [left + i]: 'hsl(var(--color-comparing))', [mid + 1 + j]: 'hsl(var(--color-comparing))' },
        explanation: `Comparing ${leftArr[i].value} and ${rightArr[j].value}`,
        duration: 300,
        activeRange: [left, right]
      };

      if (leftArr[i].value <= rightArr[j].value) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }
      
      yield {
        type: 'swap',
        array: clone(arr),
        indices: [k],
        colors: { [k]: 'hsl(var(--color-sorted))' },
        explanation: `Placed ${arr[k].value} in merged array`,
        duration: 300,
        activeRange: [left, right]
      };
      k++;
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      yield {
        type: 'swap',
        array: clone(arr),
        indices: [k],
        colors: { [k]: 'hsl(var(--color-sorted))' },
        explanation: `Copying remaining ${arr[k].value} from left`,
        duration: 200,
        activeRange: [left, right]
      };
      i++; k++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      yield {
        type: 'swap',
        array: clone(arr),
        indices: [k],
        colors: { [k]: 'hsl(var(--color-sorted))' },
        explanation: `Copying remaining ${arr[k].value} from right`,
        duration: 200,
        activeRange: [left, right]
      };
      j++; k++;
    }
  }

  yield* mergeSortHelper(0, arr.length - 1, 0);
  
  const finalColors = {};
  for(let i=0; i<arr.length; i++) finalColors[i] = 'hsl(var(--color-sorted))';
  yield {
    type: 'complete',
    array: clone(arr),
    indices: [],
    colors: finalColors,
    explanation: `Array is fully sorted!`,
    duration: 500
  };
}

export function* quickSort(initialArray) {
  let arr = normalizeArray(initialArray);

  function* quickSortHelper(low, high) {
    if (low < high) {
      const pi = yield* partition(low, high);
      yield* quickSortHelper(low, pi - 1);
      yield* quickSortHelper(pi + 1, high);
    } else if (low === high) {
      yield {
        type: 'sorted',
        array: clone(arr),
        indices: [low],
        colors: { [low]: 'hsl(var(--color-sorted))' },
        explanation: `${arr[low].value} is sorted`,
        duration: 200
      };
    }
  }

  function* partition(low, high) {
    const pivot = arr[high];
    yield {
      type: 'partition',
      array: clone(arr),
      indices: [high],
      colors: { [high]: 'hsl(var(--color-pivot-quick))' },
      explanation: `Selected pivot: ${pivot.value}`,
      duration: 400,
      activeRange: [low, high]
    };

    let i = low - 1;

    for (let j = low; j < high; j++) {
      yield {
        type: 'compare',
        array: clone(arr),
        indices: [j, high],
        colors: { [j]: 'hsl(var(--color-comparing))', [high]: 'hsl(var(--color-pivot-quick))' },
        explanation: `Comparing ${arr[j].value} with pivot ${pivot.value}`,
        duration: 300,
        activeRange: [low, high]
      };

      if (arr[j].value < pivot.value) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          yield {
            type: 'swap',
            array: clone(arr),
            indices: [i, j],
            colors: { [i]: 'hsl(var(--color-swapping))', [j]: 'hsl(var(--color-swapping))', [high]: 'hsl(var(--color-pivot-quick))' },
            explanation: `Swapped ${arr[i].value} and ${arr[j].value}`,
            duration: 400,
            activeRange: [low, high]
          };
        }
      }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    yield {
      type: 'swap',
      array: clone(arr),
      indices: [i + 1, high],
      colors: { [i + 1]: 'hsl(var(--color-sorted))' },
      explanation: `Placed pivot ${pivot.value} in correct position`,
      duration: 400,
      activeRange: [low, high]
    };

    return i + 1;
  }

  yield* quickSortHelper(0, arr.length - 1);
  
  const finalColors = {};
  for(let i=0; i<arr.length; i++) finalColors[i] = 'hsl(var(--color-sorted))';
  yield {
    type: 'complete',
    array: clone(arr),
    indices: [],
    colors: finalColors,
    explanation: `Array is fully sorted!`,
    duration: 500
  };
}

export function* heapSort(initialArray) {
  let arr = normalizeArray(initialArray);
  const n = arr.length;

  function* heapify(n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < n) {
      yield {
        type: 'heapify',
        array: clone(arr),
        indices: [left, largest],
        colors: { [left]: 'hsl(var(--color-comparing))', [largest]: 'hsl(var(--color-comparing))' },
        explanation: `Comparing left child ${arr[left].value} with parent ${arr[largest].value}`,
        duration: 300,
        heapSize: n
      };
      if (arr[left].value > arr[largest].value) largest = left;
    }

    if (right < n) {
      yield {
        type: 'heapify',
        array: clone(arr),
        indices: [right, largest],
        colors: { [right]: 'hsl(var(--color-comparing))', [largest]: 'hsl(var(--color-comparing))' },
        explanation: `Comparing right child ${arr[right].value} with largest ${arr[largest].value}`,
        duration: 300,
        heapSize: n
      };
      if (arr[right].value > arr[largest].value) largest = right;
    }

    if (largest !== i) {
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      yield {
        type: 'swap',
        array: clone(arr),
        indices: [i, largest],
        colors: { [i]: 'hsl(var(--color-swapping))', [largest]: 'hsl(var(--color-swapping))' },
        explanation: `Swapped ${arr[i].value} and ${arr[largest].value} to maintain heap property`,
        duration: 400,
        heapSize: n
      };
      yield* heapify(n, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* heapify(n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    yield {
      type: 'swap',
      array: clone(arr),
      indices: [0, i],
      colors: { [0]: 'hsl(var(--color-swapping))', [i]: 'hsl(var(--color-sorted))' },
      explanation: `Moved max element ${arr[i].value} to end`,
      duration: 400,
      heapSize: i
    };
    yield* heapify(i, 0);
  }

  const finalColors = {};
  for(let i=0; i<arr.length; i++) finalColors[i] = 'hsl(var(--color-sorted))';
  yield {
    type: 'complete',
    array: clone(arr),
    indices: [],
    colors: finalColors,
    explanation: `Array is fully sorted!`,
    duration: 500
  };
}

export const algorithms = {
  bubble: { name: 'Bubble Sort', fn: bubbleSort },
  selection: { name: 'Selection Sort', fn: selectionSort },
  insertion: { name: 'Insertion Sort', fn: insertionSort },
  merge: { name: 'Merge Sort', fn: mergeSort },
  quick: { name: 'Quick Sort', fn: quickSort },
  heap: { name: 'Heap Sort', fn: heapSort }
};