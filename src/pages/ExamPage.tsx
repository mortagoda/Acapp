import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { findSubject } from '../data/subjects';
import { useExamSession } from '../hooks/useExamSession';
import { formatDuration } from '../lib/format';
import type { Subject } from '../types';
import Question from '../components/Question';
import Timer from '../components/Timer';
import styles from './ExamPage.module.css';

export default function ExamPage() {
  const { key = '' } = useParams();
  const subject = findSubject(key);
  if (!subject) return <Navigate to="/" replace />;
  return <ExamView subject={subject} />;
}

function ExamView({ subject }: { subject: Subject }) {
  const navigate = useNavigate();
  const { exam } = subject;
  const session = useExamSession(subject.key, exam.durationMinutes);

  if (session.submittedAt) {
    return <Navigate to={`/exam/${subject.key}/results`} replace />;
  }

  const onSubmit = () => {
    session.submit();
    navigate(`/exam/${subject.key}/results`);
  };

  return (
    <main className={styles.page}>
      <Link to="/" className={styles.back}>
        ← Back to subjects
      </Link>

      <header className={styles.head}>
        <div className={styles.headTop}>
          <div>
            <span className={styles.stamp}>Specimen paper</span>
            <h1>{subject.title}</h1>
            <p className={styles.course}>{subject.code} · Midterm Examination</p>
          </div>
          <Timer remainingSeconds={session.remainingSeconds} />
        </div>
      </header>

      <dl className={styles.meta}>
        <div>
          <dt>Date</dt>
          <dd>{exam.date}</dd>
        </div>
        <div>
          <dt>Duration</dt>
          <dd>{formatDuration(exam.durationMinutes)}</dd>
        </div>
        <div>
          <dt>Total marks</dt>
          <dd>{exam.totalMarks}</dd>
        </div>
        <div>
          <dt>Hall</dt>
          <dd>{exam.hall}</dd>
        </div>
      </dl>

      <p className={styles.instructions}>
        <strong>Instructions:</strong> {exam.instructions}
      </p>

      <ol className={styles.questions}>
        {exam.questions.map((question, index) => (
          <li key={question.id}>
            <Question
              question={question}
              index={index + 1}
              value={session.answers[question.id] ?? ''}
              onChange={(value) => session.setAnswer(question.id, value)}
            />
          </li>
        ))}
      </ol>

      <footer className={styles.foot}>
        <span>— end of paper —</span>
        <button type="button" className={styles.submit} onClick={onSubmit}>
          Submit Paper
        </button>
      </footer>
    </main>
  );
}
