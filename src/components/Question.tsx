import type { Question as QuestionData } from '../types';
import { letterFor } from '../lib/format';
import styles from './Question.module.css';

interface Props {
  question: QuestionData;
  index: number;
  value: string;
  onChange: (value: string) => void;
}

export default function Question({ question, index, value, onChange }: Props) {
  return (
    <article className={styles.question}>
      <header className={styles.head}>
        <span className={styles.num}>Question {index}</span>
        <span className={styles.marks}>[{question.marks} marks]</span>
      </header>

      <p className={styles.prompt}>{question.prompt}</p>

      {question.kind === 'mcq' ? (
        <ul className={styles.options} role="radiogroup">
          {question.options.map((option, i) => {
            const letter = letterFor(i);
            const selected = value === letter;
            return (
              <li key={letter}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`${styles.option} ${selected ? styles.selected : ''}`}
                  onClick={() => onChange(letter)}
                >
                  <span className={styles.letter}>{letter}</span>
                  <span>{option}</span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <textarea
          className={styles.write}
          placeholder="Begin your answer here…"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </article>
  );
}
