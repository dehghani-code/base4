import Link from 'next/link';
import Arrow from '@/components/Arrow';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <section className={styles.wrap}>
      <div className="container">
        <p className="eyebrow eyebrow--muted">404 — Not found</p>
        <h1 className={styles.title}>This space does not exist.</h1>
        <p className={styles.text}>
          The page you were looking for has moved, or was never built. Return to
          the work, or start a project with the studio.
        </p>
        <div className={styles.actions}>
          <Link href="/" className="btn">
            Back to home
            <Arrow />
          </Link>
          <Link href="/projects" className="textLink">
            View projects
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
