export interface McqQuestion {
  id: string;
  kind: 'mcq';
  prompt: string;
  marks: number;
  options: string[];
  answerIndex: number;
}

export interface FreeQuestion {
  id: string;
  kind: 'free';
  prompt: string;
  marks: number;
  modelAnswer: string;
}

export type Question = McqQuestion | FreeQuestion;

export interface Exam {
  date: string;
  durationMinutes: number;
  totalMarks: number;
  hall: string;
  instructions: string;
  questions: Question[];
}

export interface Subject {
  key: string;
  code: string;
  title: string;
  description: string;
  credits: number;
  exam: Exam;
}

export interface ExamSession {
  answers: Record<string, string>;
  startedAt: number;
  submittedAt: number | null;
}
