import type { Exam } from '../../types';

const exam: Exam = {
  date: '16 May 2026',
  durationMinutes: 90,
  totalMarks: 100,
  hall: 'C-110',
  instructions:
    'Answer all four questions. State asymptotic complexity using big-O notation. Pseudocode is acceptable for code answers.',
  questions: [
    {
      id: 'q1',
      kind: 'mcq',
      marks: 20,
      prompt:
        'What is the worst-case time complexity of binary search on a sorted array of n elements?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      answerIndex: 1,
    },
    {
      id: 'q2',
      kind: 'free',
      marks: 25,
      prompt:
        'Explain the difference between BFS and DFS on a graph. Give one problem each is well suited to.',
      modelAnswer:
        'BFS uses a queue and explores vertices in order of distance from the source — well suited to shortest-path problems on unweighted graphs. DFS uses a stack (often via recursion) and explores as deep as possible before backtracking — well suited to topological sort, cycle detection, and connected-component discovery.',
    },
    {
      id: 'q3',
      kind: 'mcq',
      marks: 25,
      prompt:
        'A randomised quicksort sorts n distinct elements. What is its expected time complexity?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
      answerIndex: 1,
    },
    {
      id: 'q4',
      kind: 'free',
      marks: 30,
      prompt:
        'Describe an algorithm to reverse a singly linked list in O(n) time and O(1) extra space.',
      modelAnswer:
        'Iterate with three pointers — prev = null, curr = head, next. At each step: next = curr.next; curr.next = prev; prev = curr; curr = next. When curr is null, prev is the new head. Each node is visited once (O(n)) and only three pointers are used (O(1)).',
    },
  ],
};

export default exam;
