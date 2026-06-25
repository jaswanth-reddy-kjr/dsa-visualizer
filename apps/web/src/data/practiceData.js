export const generatePracticeProblems = (topic) => {
  return Array.from({ length: 10 }).map((_, i) => ({
    id: `${i + 1}`,
    title: `${topic} Challenge ${i + 1}`,
    difficulty: i < 4 ? "Easy" : i < 7 ? "Medium" : "Hard",
    statement: `Design an optimal algorithm utilizing the core principles of ${topic} to process the input array efficiently. The solution must strictly adhere to the defined constraints while returning the expected structured output.`,
    inputFormat: "A sequence or structured dataset representing the problem state.",
    outputFormat: "A primitive value or modified structure representing the optimal solution.",
    constraints: "1 <= N <= 10^5\nTime Limit: 1.0s\nSpace Limit: 256MB",
    sampleInput: "Input data corresponding to edge case boundaries.",
    sampleOutput: "Expected output matching the optimal derivation.",
    explanation: `The logic traverses the data structure using ${topic} paradigms, intelligently pruning unnecessary operations to achieve the correct result.`,
    hints: [
      `Think about how the inherent properties of ${topic} can be leveraged to avoid a brute-force O(N²) approach.`,
      `Consider maintaining auxiliary state variables or utilizing specific traversal patterns to track progress.`,
      `Ensure you correctly handle the boundary conditions (e.g., empty structures or terminal nodes) before executing the main loop.`
    ]
  }));
};