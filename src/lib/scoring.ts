import type { Exam, McqQuestion } from '../types';
import { indexFromLetter } from './format';

export interface QuestionResult {
  questionId: string;
  awardedMarks: number;
  possibleMarks: number;
  /** null for free-response questions, which are not auto-graded. */
  correct: boolean | null;
}

export interface ExamScore {
  results: QuestionResult[];
  autoEarned: number;
  autoPossible: number;
  manualPossible: number;
  totalPossible: number;
  mcqCorrect: number;
  mcqTotal: number;
}

const isCorrectMcq = (question: McqQuestion, answer: string | undefined): boolean =>
  answer != null && indexFromLetter(answer) === question.answerIndex;

export function scoreExam(exam: Exam, answers: Record<string, string>): ExamScore {
  let autoEarned = 0;
  let autoPossible = 0;
  let manualPossible = 0;
  let mcqCorrect = 0;
  let mcqTotal = 0;

  const results: QuestionResult[] = exam.questions.map((question) => {
    if (question.kind === 'mcq') {
      mcqTotal += 1;
      autoPossible += question.marks;
      const correct = isCorrectMcq(question, answers[question.id]);
      const awarded = correct ? question.marks : 0;
      autoEarned += awarded;
      if (correct) mcqCorrect += 1;
      return {
        questionId: question.id,
        awardedMarks: awarded,
        possibleMarks: question.marks,
        correct,
      };
    }

    manualPossible += question.marks;
    return {
      questionId: question.id,
      awardedMarks: 0,
      possibleMarks: question.marks,
      correct: null,
    };
  });

  return {
    results,
    autoEarned,
    autoPossible,
    manualPossible,
    totalPossible: autoPossible + manualPossible,
    mcqCorrect,
    mcqTotal,
  };
}
