import styles from './SiteFooter.module.css';

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.col}>
          <p>© 2026 Forma Architects</p>
          <p className={styles.muted}>All rights reserved.</p>
        </div>

        <div className={styles.center}>
          <svg
            viewBox="0 0 190 46"
            fill="none"
            aria-hidden="true"
            className={styles.sketch}
          >
            <path
              d="M2 44V20h26V8h30v12h30V4h34v16h30v24"
              stroke="currentColor"
              strokeWidth="0.7"
            />
            <path
              d="M32 44V31h22v13M92 44V26h26v18M2 44h186"
              stroke="currentColor"
              strokeWidth="0.7"
            />
            <path d="M140 44V28h18v16M16 2v6M124 2v6" stroke="currentColor" strokeWidth="0.7" />
          </svg>

          <nav className={styles.socials} aria-label="Social">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://www.pinterest.com" target="_blank" rel="noreferrer">
              Pinterest
            </a>
          </nav>
        </div>

        <div className={`${styles.col} ${styles.right}`}>
          <a href="mailto:info@forma.studio" className={styles.email}>
            info@forma.studio
          </a>
        </div>
      </div>
    </footer>
  );
}
