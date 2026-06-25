import React from 'react';
import TheoryPageTemplate from './TheoryPageTemplate.jsx';
import { interviewQuestions } from '@/data/InterviewQuestionsData.js';

export default function BacktrackingTheory() {
  return <TheoryPageTemplate
  complexityExplanation={{
  time: {
    best: "The best-case time complexity of backtracking occurs when the algorithm reaches a valid solution very early or when the first few decisions immediately satisfy the required constraints. In such cases, only a small part of the decision tree is explored. If the problem asks for only one valid solution, the algorithm can stop as soon as that solution is found. This reduces the number of recursive calls and avoids exploring unnecessary branches.",
    
    average: "The average-case time complexity of backtracking is usually exponential because the algorithm tries multiple choices at each recursive step. Even though constraint checking removes invalid paths, many possible combinations or arrangements may still need to be explored before reaching valid answers. The actual average performance depends on how strong the pruning conditions are, how early invalid paths are detected, and how large the search space is.",
    
    worst: "The worst-case time complexity of backtracking happens when pruning is weak or when almost every possible path must be explored. In problems such as permutations, N-Queens, subset generation, Sudoku solving, and Hamiltonian path, the algorithm may need to examine a very large decision tree. This can lead to exponential or factorial complexity because the number of possible choices grows rapidly as the input size increases."
  },
  space: {
    best: "The best-case space complexity of backtracking occurs when the recursion depth remains small and only a limited number of decisions are stored. If the solution is found early, the call stack does not grow deeply, and the algorithm uses only a small amount of temporary memory. In simple cases, the extra memory may mainly consist of a few variables and a short partial solution path.",
    
    average: "The average-case space complexity usually depends on the recursion depth and the temporary state maintained during exploration. Backtracking does not normally store all possible solutions at once unless the problem requires returning every solution. Instead, it stores the current path, visited information, board state, or selected choices. Because of this, memory usage grows with the depth of recursion and the data structures needed to validate constraints.",
    
    worst: "The worst-case space complexity occurs when recursion reaches its maximum possible depth and additional structures are needed to track choices. For an input of size n, the recursion stack may grow up to O(n) levels in many problems. If the algorithm stores boards, visited arrays, candidate lists, or all generated solutions, the memory usage can become much larger. Therefore, worst-case space depends on both recursion depth and whether solutions are stored."
  }
}}

complexitySummary={{
  performance: `Backtracking is designed for problems where a solution is built step by step by making choices, checking constraints, and undoing choices when a path becomes invalid. Its performance depends heavily on the size of the decision tree. If the algorithm can reject invalid choices early, it avoids exploring many unnecessary branches. This is why pruning is the most important optimization in backtracking.

The best case is usually efficient when the first path quickly leads to a valid answer or when constraints eliminate most choices immediately. However, the average and worst cases are often expensive because many combinations, permutations, or configurations may need to be tested. In the worst case, backtracking can become exponential or factorial because each decision can create many new branches.

Backtracking is not chosen because it is always fast. It is chosen because some problems require systematic exploration of possibilities. Problems like N-Queens, Sudoku, permutations, subsets, combinations, and maze solving often cannot be solved correctly by a simple greedy decision. Backtracking gives a structured way to explore the search space while still avoiding invalid paths whenever possible.`,

  tradeoff: `The main trade-off in backtracking is between exhaustive exploration and memory efficiency. Compared with brute force, backtracking is usually smarter because it stops exploring a path as soon as the path violates a constraint. This can reduce the actual running time significantly, even though the theoretical worst-case complexity may still remain high.

The memory usage of backtracking is usually controlled by recursion. Instead of storing every possible path at once, the algorithm stores only the current path and the information needed to continue the search. This makes backtracking more memory-efficient than approaches that generate all possibilities first and then filter them later.

However, if the problem asks to return all valid solutions, memory usage can increase because every valid answer must be stored. For example, generating all permutations or all subsets requires memory for the output itself. Therefore, when analyzing space complexity, it is important to separate auxiliary space from output space. The recursion stack may be O(n), but the final result storage can be much larger if many solutions exist.`,

  interview: `In interviews, backtracking should be explained as a recursive decision-making process. A strong explanation should include the current state, available choices, constraint check, recursive call, and undo step. The undo step is important because it restores the previous state before trying the next choice. This is the core idea that separates backtracking from simple recursion.

Interviewers usually expect candidates to explain why the algorithm explores a decision tree and why the worst-case complexity can become exponential or factorial. It is not enough to say only O(2^n) or O(n!). You should connect the complexity to the number of choices at each step and the depth of recursion.

A good backtracking answer should also mention pruning. Pruning means stopping invalid paths early so that the algorithm does not waste time exploring impossible solutions. During coding interviews, clearly identifying base cases, constraint checks, and backtracking steps shows that you understand the technique deeply. This makes backtracking one of the most important patterns for recursion-based DSA problems.`
}}
    title="Backtracking"
    description="An algorithmic technique that explores all possible paths systematically, reversing ('backtracking') upon hitting a dead end."
    visualizerRoute="/backtracking-visualizer"
  algorithm={[
  "Start with an empty solution or partial solution.",
  "Choose one possible option from the available choices.",
  "Add the chosen option to the current solution.",
  "Check whether the current solution is valid according to the problem constraints.",
  "If the solution is valid, recursively continue building the solution.",
  "If the solution becomes invalid, stop exploring that path.",
  "Remove the last chosen option (Backtrack).",
  "Try the next available option.",
  "Repeat until all possibilities are explored.",
  "Return the complete valid solution(s) found."
]}
    stepByStep={[
  {
    title: "Start with Empty State",
    description: "Begin with an empty board or an empty partial solution.",
    visual: "N-Queens (4x4)\n.\n.\n.\n."
  },
  {
    title: "Make First Choice",
    description: "Place the first queen in the first safe position.",
    visual: "Q . . .\n. . . .\n. . . .\n. . . ."
  },
  {
    title: "Move to Next Level",
    description: "Recursively move to the next column and try placing another queen.",
    visual: "Q . . .\n. . Q .\n. . . .\n. . . ."
  },
  {
    title: "Check Constraints",
    description: "Verify whether the newly placed queen attacks any existing queen.",
    visual: "Check Row ✓\nCheck Column ✓\nCheck Diagonals ✓"
  },
  {
    title: "Dead End Reached",
    description: "If no safe position exists in the current column, the current path cannot lead to a valid solution.",
    visual: "Column 3\nNo Safe Position Found ❌"
  },
  {
    title: "Backtrack",
    description: "Remove the previously placed queen and return to the previous decision point.",
    visual: "Remove Queen from (1,2)"
  },
  {
    title: "Try Alternative Choice",
    description: "Place the queen in another available safe position and continue searching.",
    visual: "Try Next Row\nQ . . .\n. . . .\n. Q . .\n. . . ."
  },
  {
    title: "Continue Recursion",
    description: "Keep repeating the process of choosing, validating, and backtracking when necessary.",
    visual: "Explore Remaining Possibilities"
  },
  {
    title: "Valid Solution Found",
    description: "When queens are successfully placed in all columns, a valid solution is obtained.",
    visual: "Q . . .\n. . Q .\n. . . Q\n. Q . ."
  },
  {
    title: "Explore Remaining Solutions",
    description: "Backtrack again to discover other valid solutions if required.",
    visual: "Continue Search Until All Possibilities Are Checked"
  }
]}
    codeImplementations={{
  cpp: `#include <iostream>
using namespace std;

const int N = 4;
int board[N][N];

bool isSafe(int row, int col) {
    for(int i = 0; i < col; i++)
        if(board[row][i])
            return false;

    for(int i=row, j=col; i>=0 && j>=0; i--, j--)
        if(board[i][j])
            return false;

    for(int i=row, j=col; i<N && j>=0; i++, j--)
        if(board[i][j])
            return false;

    return true;
}

bool solve(int col) {
    if(col >= N)
        return true;

    for(int i = 0; i < N; i++) {
        if(isSafe(i, col)) {
            board[i][col] = 1;

            if(solve(col + 1))
                return true;

            board[i][col] = 0;
        }
    }

    return false;
}`,

  java: `class NQueens {
    static final int N = 4;
    static int[][] board = new int[N][N];

    static boolean isSafe(int row, int col) {
        for(int i = 0; i < col; i++)
            if(board[row][i] == 1)
                return false;

        for(int i=row, j=col; i>=0 && j>=0; i--, j--)
            if(board[i][j] == 1)
                return false;

        for(int i=row, j=col; i<N && j>=0; i++, j--)
            if(board[i][j] == 1)
                return false;

        return true;
    }

    static boolean solve(int col) {
        if(col >= N)
            return true;

        for(int i = 0; i < N; i++) {
            if(isSafe(i, col)) {
                board[i][col] = 1;

                if(solve(col + 1))
                    return true;

                board[i][col] = 0;
            }
        }

        return false;
    }
}`,

  python: `N = 4
board = [[0]*N for _ in range(N)]

def isSafe(row, col):
    for i in range(col):
        if board[row][i]:
            return False

    i, j = row, col
    while i >= 0 and j >= 0:
        if board[i][j]:
            return False
        i -= 1
        j -= 1

    i, j = row, col
    while i < N and j >= 0:
        if board[i][j]:
            return False
        i += 1
        j -= 1

    return True

def solve(col):
    if col >= N:
        return True

    for i in range(N):
        if isSafe(i, col):
            board[i][col] = 1

            if solve(col + 1):
                return True

            board[i][col] = 0

    return False`,

  c: `#include <stdio.h>

#define N 4

int board[N][N];

int isSafe(int row, int col) {
    int i, j;

    for(i = 0; i < col; i++)
        if(board[row][i])
            return 0;

    for(i=row, j=col; i>=0 && j>=0; i--, j--)
        if(board[i][j])
            return 0;

    for(i=row, j=col; i<N && j>=0; i++, j--)
        if(board[i][j])
            return 0;

    return 1;
}

int solve(int col) {
    if(col >= N)
        return 1;

    for(int i = 0; i < N; i++) {
        if(isSafe(i, col)) {
            board[i][col] = 1;

            if(solve(col + 1))
                return 1;

            board[i][col] = 0;
        }
    }

    return 0;
}`
}}
    realWorldApplications={[
  "Backtracking is used in problems where all possible choices must be explored before selecting valid solutions.",
  "It is commonly used in puzzle solving problems such as Sudoku Solver, N-Queens, maze solving, and word search.",
  "Backtracking helps in generating combinations, permutations, subsets, and valid arrangements in coding interviews.",
  "It is useful when a problem requires trying a choice, checking if it is valid, and undoing the choice if it fails."
]}

whenToUse={[
  "Use Backtracking when the problem asks to generate all possible solutions.",
  "Use it when the problem involves choices, constraints, and invalid paths that can be rejected early.",
  "Use it for problems involving permutations, combinations, subsets, partitions, board placement, and path finding.",
  "Use Backtracking when brute force is possible but pruning can reduce unnecessary exploration."
]}

whenNotToUse={[
  "Do not use Backtracking when the problem has a direct greedy, dynamic programming, or graph traversal solution.",
  "Avoid it when input size is very large and exploring possibilities becomes too slow.",
  "Do not use it if the problem only asks for one simple calculation without choices or constraints.",
  "Avoid plain Backtracking when repeated subproblems exist; in that case, use memoization or dynamic programming."
]}

commonMistakes={[
  "Forgetting to undo the choice after the recursive call.",
  "Not writing a clear base case before exploring choices.",
  "Generating duplicate solutions when the input contains repeated values.",
  "Not pruning invalid paths early, which causes time limit errors.",
  "Using global variables incorrectly and carrying old state into new recursive calls."
]}

interviewTips={[
  "Explain the decision tree before writing code.",
  "Clearly mention the base case, choices, constraints, and backtracking step.",
  "Use small examples to show how choices are made and undone.",
  "Discuss pruning because interviewers expect optimization beyond brute force.",
  "For duplicate inputs, explain how sorting and skipping duplicates avoids repeated answers."
]}

relatedTopics={[
  { title: "Recursion Trees", path: "/theory/recursion-trees" },
  { title: "Dynamic Programming", path: "/theory/dynamic-programming" },
  { title: "DFS", path: "/dfs-theory" },
  { title: "Graph", path: "/theory/graph" },
  { title: "Memoization", path: "/memoization-theory" }
]}
    interviewQuestions={interviewQuestions["Backtracking"] || []}
    timeComplexityData={[
  { operation: 'Backtracking Search', best: 'O(1)', average: 'O(2^N)', worst: 'O(N!)' }
]}
    spaceComplexityData={{ best: 'O(N)', average: 'O(N)', worst: 'O(N)' }}
    topicIntroduction="Backtracking is a problem-solving technique where we build a solution step by step and remove choices when they do not lead to a valid answer. It is commonly used in problems involving combinations, permutations, subsets, puzzles, and decision trees. Instead of checking every possibility blindly, backtracking explores one path, checks whether it is valid, and then moves back when the path fails. This makes it powerful for solving constraint-based problems such as N-Queens, Sudoku Solver, Word Search, and Combination Sum. Learning backtracking helps students understand recursion deeply because every decision creates a new recursive branch."

advantages={[
  "Backtracking is useful for solving problems with multiple possible choices.",
  "It reduces unnecessary searching by pruning invalid paths early.",
  "It is very effective for combinations, permutations, subsets, and puzzle problems.",
  "It improves recursive thinking and decision-tree understanding.",
  "It helps solve many important interview problems."
]}

disadvantages={[
  "Backtracking can be slow for very large inputs because it may explore many possibilities.",
  "It requires careful base cases and pruning conditions.",
  "Incorrect recursion logic can easily cause infinite recursion or duplicate answers.",
  "It may use extra stack space due to recursive calls.",
  "Without pruning, backtracking may behave like brute force."
]}

faqs={[
  {
    question: "Why is backtracking important in DSA?",
    answer: "Backtracking is important because many interview problems involve trying multiple choices and undoing invalid decisions. It teaches recursive exploration and pruning."
  },
  {
    question: "Is backtracking the same as recursion?",
    answer: "No. Backtracking uses recursion, but it also includes choosing, exploring, and undoing a decision. Recursion alone only means a function calls itself."
  },
  {
    question: "Where is backtracking used?",
    answer: "Backtracking is used in problems like N-Queens, Sudoku Solver, Word Search, Subsets, Permutations, and Combination Sum."
  },
  {
    question: "What is pruning in backtracking?",
    answer: "Pruning means stopping a path early when it cannot lead to a valid answer. This reduces unnecessary recursive calls."
  }
]}
  />;
}