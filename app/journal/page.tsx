import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import Reveal from '@/components/Reveal';
import { posts } from '@/lib/journal';
import styles from './Journal.module.css';

export const metadata: Metadata = {
  title: 'Journal',
  description:
    'Essays, material notes and site reports from FORMA Architects — on restraint, concrete and the working life of the studio.',
};

export default function JournalPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <section className="pageHead">
        <div className="container">
          <p className="eyebrow eyebrow--muted">Writing</p>
          <h1 className="display pageTitle">Journal</h1>

          <div className={styles.head}>
            <p className="lead">
              Essays, material studies and notes from site. Written by the
              studio, usually at the end of a project.
            </p>
            <span className={`eyebrow eyebrow--muted ${styles.count}`}>
              {String(posts.length).padStart(2, '0')} Entries
            </span>
          </div>
        </div>
      </section>

      <section className={`section ${styles.featuredSection}`}>
        <div className="container">
          <Link href={`/journal/${featured.slug}`} className={styles.featured}>
            <div className={styles.featuredMedia}>
              <Image
                src={featured.cover}
                alt={featured.title}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 55vw"
                className={styles.image}
              />
            </div>

            <div className={styles.featuredBody}>
              <div className={styles.meta}>
                <span>{featured.category}</span>
                <span className={styles.dot}>·</span>
                <span>{featured.dateLabel}</span>
              </div>
              <h2 className={styles.featuredTitle}>{featured.title}</h2>
              <p className={styles.excerpt}>{featured.excerpt}</p>
              <span className={`textLink ${styles.read}`}>
                Read article
                <Arrow />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className={styles.listSection}>
        <div className="container">
          <div className="sectionHead">
            <h2 className="eyebrow">All entries</h2>
            <span className="eyebrow eyebrow--muted">
              {featured.author} · {featured.readTime}
            </span>
          </div>

          <div className={styles.grid}>
            {rest.map((post, index) => (
              <Reveal key={post.slug} delay={index * 80}>
                <Link href={`/journal/${post.slug}`} className={styles.card}>
                  <div className={styles.cardMedia}>
                    <Image
                      src={post.cover}
                      alt={post.title}
                      fill
                      sizes="(max-width: 760px) 100vw, 50vw"
                      className={styles.image}
                    />
                  </div>
                  <div className={styles.meta}>
                    <span>{post.category}</span>
                    <span className={styles.dot}>·</span>
                    <span>{post.dateLabel}</span>
                  </div>
                  <h3 className={styles.cardTitle}>{post.title}</h3>
                  <p className={styles.excerpt}>{post.excerpt}</p>
                  <span className={`textLink ${styles.read}`}>
                    Read article
                    <Arrow />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
