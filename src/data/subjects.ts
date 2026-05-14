import type { Subject } from '../types';
import math from './exams/math';
import cs from './exams/cs';
import phys from './exams/phys';
import lit from './exams/lit';
import hist from './exams/hist';
import econ from './exams/econ';

export const subjects: Subject[] = [
  {
    key: 'math',
    code: 'MATH 201',
    title: 'Calculus II',
    description: 'Integration · Series',
    credits: 4,
    exam: math,
  },
  {
    key: 'cs',
    code: 'CS 314',
    title: 'Algorithms & Data Structures',
    description: 'Complexity · Graphs',
    credits: 3,
    exam: cs,
  },
  {
    key: 'phys',
    code: 'PHYS 102',
    title: 'Classical Mechanics',
    description: 'Newton · Energy',
    credits: 4,
    exam: phys,
  },
  {
    key: 'lit',
    code: 'LIT 220',
    title: 'Modern Literature',
    description: '20th c. fiction',
    credits: 3,
    exam: lit,
  },
  {
    key: 'hist',
    code: 'HIST 150',
    title: 'World History',
    description: '1500 – Present',
    credits: 3,
    exam: hist,
  },
  {
    key: 'econ',
    code: 'ECON 210',
    title: 'Microeconomics',
    description: 'Markets · Game theory',
    credits: 3,
    exam: econ,
  },
];

export const findSubject = (key: string): Subject | undefined =>
  subjects.find((s) => s.key === key);
