import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';

const SortingTheory = () => {
  return (
    <TheoryPageTemplate
      title="Sorting Algorithms"
      description="Algorithms that put elements of a list in a certain order."
      whatIsSection={<p>A sorting algorithm is an algorithm that puts elements of a list in a certain order. The most frequently used orders are numerical order and lexicographical order.</p>}
      howItWorks={<p>Different algorithms use different techniques like comparing adjacent elements (Bubble Sort), dividing and conquering (Merge Sort, Quick Sort), or using data structures (Heap Sort).</p>}
      basicOperations={[
        { name: 'Compare', description: 'Comparing two elements to determine their order.' },
        { name: 'Swap', description: 'Exchanging the positions of two elements.' }
      ]}
      timeComplexityData={[
        { operation: 'Merge Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
        { operation: 'Quick Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n^2)' },
        { operation: 'Bubble Sort', best: 'O(n)', average: 'O(n^2)', worst: 'O(n^2)' }
      ]}
      spaceComplexityData={{ best: 'O(1)', average: 'O(log n)', worst: 'O(n)' }}
      realWorldUseCases={[
        { title: 'Data Organization', description: 'Sorting files by name, date, or size.' },
        { title: 'Search Optimization', description: 'Sorting data to enable binary search.' }
      ]}
      complexityGraphData={{
        labels: [10, 50, 100, 500, 1000],
        datasets: [
          { label: 'O(n log n)', data: [33, 282, 664, 4482, 9965], borderColor: '#eab308', backgroundColor: '#eab308' },
          { label: 'O(n^2)', data: [100, 2500, 10000, 250000, 1000000], borderColor: '#ef4444', backgroundColor: '#ef4444' }
        ]
      }}
    />
  );
};

export default SortingTheory;