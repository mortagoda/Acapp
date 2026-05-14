import { subjects } from '../data/subjects';
import SubjectCard from '../components/SubjectCard';
import styles from './SubjectsPage.module.css';

export default function SubjectsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>Faculty Portal</h1>
        <p>Spring Semester 2026 · Course Catalogue</p>
      </header>

      <section>
        <h2 className={styles.sectionTitle}>Available Subjects</h2>
        <div className={styles.grid}>
          {subjects.map((subject) => (
            <SubjectCard key={subject.key} subject={subject} />
          ))}
        </div>
      </section>
    </main>
  );
}
