import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const pseudocodeMap = {
  bubble: `function bubbleSort(array):
    n = length(array)
    for i from 0 to n-1:
        swapped = false
        for j from 0 to n-i-2:
            if array[j] > array[j+1]:
                swap(array[j], array[j+1])
                swapped = true
        if not swapped:
            break
    return array`,
  selection: `function selectionSort(array):
    n = length(array)
    for i from 0 to n-1:
        minIndex = i
        for j from i+1 to n-1:
            if array[j] < array[minIndex]:
                minIndex = j
        swap(array[i], array[minIndex])
    return array`,
  insertion: `function insertionSort(array):
    n = length(array)
    for i from 1 to n-1:
        key = array[i]
        j = i - 1
        while j >= 0 and array[j] > key:
            array[j+1] = array[j]
            j = j - 1
        array[j+1] = key
    return array`,
  merge: `function mergeSort(array):
    if length(array) <= 1:
        return array
    mid = length(array) / 2
    left = mergeSort(array[0...mid])
    right = mergeSort(array[mid...end])
    return merge(left, right)

function merge(left, right):
    result = []
    while left and right not empty:
        if left[0] <= right[0]:
            append left[0] to result
        else:
            append right[0] to result
    append remaining elements
    return result`,
  quick: `function quickSort(array, low, high):
    if low < high:
        pivot = partition(array, low, high)
        quickSort(array, low, pivot-1)
        quickSort(array, pivot+1, high)

function partition(array, low, high):
    pivot = array[high]
    i = low - 1
    for j from low to high-1:
        if array[j] < pivot:
            i = i + 1
            swap(array[i], array[j])
    swap(array[i+1], array[high])
    return i + 1`,
  heap: `function heapSort(array):
    n = length(array)
    for i from n/2-1 down to 0:
        heapify(array, n, i)
    for i from n-1 down to 1:
        swap(array[0], array[i])
        heapify(array, i, 0)

function heapify(array, n, i):
    largest = i
    left = 2*i + 1
    right = 2*i + 2
    if left < n and array[left] > array[largest]:
        largest = left
    if right < n and array[right] > array[largest]:
        largest = right
    if largest != i:
        swap(array[i], array[largest])
        heapify(array, n, largest)`
};

const PseudocodePanel = ({ algorithm, activeLines = [] }) => {
  const pseudocode = algorithm ? pseudocodeMap[algorithm] : null;
  const lines = pseudocode ? pseudocode.split('\n') : [];

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Pseudocode</CardTitle>
      </CardHeader>
      <CardContent>
        {pseudocode ? (
          <div className="bg-muted/50 rounded-xl overflow-hidden border">
            <pre className="text-xs sm:text-sm leading-relaxed overflow-x-auto p-4 font-mono">
              <code>
                {lines.map((line, index) => {
                  const lineNumber = index + 1;
                  const isActive = activeLines.includes(lineNumber);
                  return (
                    <div 
                      key={index} 
                      className={`px-2 py-0.5 rounded transition-colors ${isActive ? 'bg-primary/20 text-primary font-medium' : 'text-muted-foreground'}`}
                    >
                      <span className="inline-block w-6 opacity-50 select-none mr-4 text-right">
                        {lineNumber}
                      </span>
                      {line}
                    </div>
                  );
                })}
              </code>
            </pre>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Select an algorithm to view pseudocode</p>
        )}
      </CardContent>
    </Card>
  );
};

export default PseudocodePanel;