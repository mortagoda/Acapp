import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { findSubject } from '../data/subjects';
import { clearSession, loadSession } from '../lib/storage';
import { letterFor } from '../lib/format';
import { scoreExam } from '../lib/scoring';
import type { ExamSession, Question, Subject } from '../types';
import styles from './ResultsPage.module.css';

export default function ResultsPage() {
  const { key = '' } = useParams();
  const subject = findSubject(key);
  if (!subject) return <Navigate to="/" replace />;
  return <ResultsView subject={subject} />;
}

function ResultsView({ subject }: { subject: Subject }) {
  const navigate = useNavigate();
  const [session] = useState<ExamSession | null>(() => loadSession(subject.key));

  if (!session?.submittedAt) {
    return <Navigate to={`/exam/${subject.key}`} replace />;
  }

  const score = scoreExam(subject.exam, session.answers);

  const autoPercent =
    score.autoPossible === 0
      ? 0
      : Math.round((score.autoEarned / score.autoPossible) * 100);

  const onRetry = () => {
    clearSession(subject.key);
    navigate(`/exam/${subject.key}`);
  };

  return (
    <main className={styles.page}>
      <Link to="/" className={styles.back}>
        ← Back to subjects
      </Link>

      <header className={styles.head}>
        <span className={styles.stamp}>Results</span>
        <h1>{subject.title}</h1>
        <p className={styles.course}>{subject.code} · Midterm Examination</p>
      </header>

      <section className={styles.summary}>
        <div className={styles.summaryItem}>
          <div className={styles.summaryLabel}>Auto-graded</div>
          <div className={styles.summaryValue}>{autoPercent}%</div>
          <div className={styles.summaryHint}>
            {score.autoEarned} / {score.autoPossible} marks
          </div>
        </div>
        <div className={styles.summaryItem}>
          <div className={styles.summaryLabel}>Multiple choice</div>
          <div className={styles.summaryValue}>
            {score.mcqCorrect} / {score.mcqTotal}
          </div>
          <div className={styles.summaryHint}>questions correct</div>
        </div>
        <div className={styles.summaryItem}>
          <div className={styles.summaryLabel}>Free-response</div>
          <div className={styles.summaryValue}>{score.manualPossible}</div>
          <div className={styles.summaryHint}>marks pending review</div>
        </div>
      </section>

      <ol className={styles.questions}>
        {subject.exam.questions.map((question, index) => (
          <li key={question.id}>
            <ReviewItem
              question={question}
              index={index + 1}
              answer={session.answers[question.id] ?? ''}
            />
          </li>
        ))}
      </ol>

      <footer className={styles.foot}>
        <Link to="/" className={styles.linkBtn}>
          Back to subjects
        </Link>
        <button type="button" className={styles.retryBtn} onClick={onRetry}>
          Retry exam
        </button>
      </footer>
    </main>
  );
}

interface ReviewItemProps {
  question: Question;
  index: number;
  answer: string;
}

function ReviewItem({ question, index, answer }: ReviewItemProps) {
  if (question.kind === 'mcq') {
    const correctLetter = letterFor(question.answerIndex);
    const correct = answer === correctLetter;
    const yourText =
      answer === ''
        ? '— not answered —'
        : `${answer}. ${question.options[answer.charCodeAt(0) - 65] ?? ''}`;
    return (
      <article className={styles.item}>
        <header className={styles.itemHead}>
          <span className={styles.num}>Question {index}</span>
          <span className={correct ? styles.correct : styles.incorrect}>
            {correct ? `+${question.marks}` : '0'} / {question.marks}
          </span>
        </header>
        <p className={styles.prompt}>{question.prompt}</p>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Your answer</span>
          <span>{yourText}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Correct answer</span>
          <span>
            {correctLetter}. {question.options[question.answerIndex]}
          </span>
        </div>
      </article>
    );
  }

  return (
    <article className={styles.item}>
      <header className={styles.itemHead}>
        <span className={styles.num}>Question {index}</span>
        <span className={styles.pending}>pending · {question.marks} marks</span>
      </header>
      <p className={styles.prompt}>{question.prompt}</p>
      <div className={styles.block}>
        <div className={styles.rowLabel}>Your answer</div>
        <div className={styles.answerText}>
          {answer === '' ? <em>— not answered —</em> : answer}
        </div>
      </div>
      <div className={styles.block}>
        <div className={styles.rowLabel}>Model answer</div>
        <div className={styles.answerText}>{question.modelAnswer}</div>
      </div>
    </article>
  );
}
