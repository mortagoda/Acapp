import { Link } from 'react-router-dom';
import type { Subject } from '../types';
import styles from './SubjectCard.module.css';

interface Props {
  subject: Subject;
}

export default function SubjectCard({ subject }: Props) {
  return (
    <Link to={`/exam/${subject.key}`} className={styles.card}>
      <div className={styles.code}>{subject.code}</div>
      <h3 className={styles.title}>{subject.title}</h3>
      <div className={styles.meta}>
        {subject.description} · {subject.credits} credits
      </div>
    </Link>
  );
}
