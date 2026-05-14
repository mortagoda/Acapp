import { formatTime } from '../lib/format';
import styles from './Timer.module.css';

interface Props {
  remainingSeconds: number;
}

const WARNING_THRESHOLD_SECONDS = 60;

export default function Timer({ remainingSeconds }: Props) {
  const warning = remainingSeconds <= WARNING_THRESHOLD_SECONDS;
  return (
    <div
      className={`${styles.timer} ${warning ? styles.warning : ''}`}
      role="timer"
      aria-live="polite"
    >
      <span className={styles.label}>Time left</span>
      <span className={styles.value}>{formatTime(remainingSeconds)}</span>
    </div>
  );
}
