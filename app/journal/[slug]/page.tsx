import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Arrow from '@/components/Arrow';
import { getNextPost, getPost, posts } from '@/lib/journal';
import styles from './Article.module.css';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return { title: 'Article not found' };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} — FORMA Journal`,
      description: post.excerpt,
      images: [post.cover],
      type: 'article',
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const next = getNextPost(slug);

  return (
    <article>
      <header className={`container ${styles.head}`}>
        <Link href="/journal" className={`textLink ${styles.back}`}>
          <Arrow className={styles.backArrow} />
          Journal
        </Link>

        <div className={styles.meta}>
          <span>{post.category}</span>
          <span className={styles.dot}>·</span>
          <span>{post.dateLabel}</span>
        </div>

        <h1 className={styles.title}>{post.title}</h1>

        <div className={styles.byline}>
          <span>{post.author}</span>
          <span className={styles.dot}>·</span>
          <span>{post.readTime}</span>
        </div>
      </header>

      <div className={styles.cover}>
        <Image
          src={post.cover}
          alt={post.title}
          fill
          priority
          sizes="100vw"
          className={styles.image}
        />
      </div>

      <div className={`container ${styles.body}`}>
        {post.body.map((block, index) => {
          if (block.type === 'h2') {
            return (
              <h2 key={index} className={styles.heading}>
                {block.text}
              </h2>
            );
          }

          if (block.type === 'quote') {
            return (
              <blockquote key={index} className={styles.quote}>
                {block.text}
              </blockquote>
            );
          }

          return (
            <p key={index} className={styles.paragraph}>
              {block.text}
            </p>
          );
        })}
      </div>

      <div className={`container ${styles.footer}`}>
        <Link href="/journal" className={`textLink ${styles.back}`}>
          <Arrow className={styles.backArrow} />
          All entries
        </Link>

        <Link href={`/journal/${next.slug}`} className={styles.next}>
          <span className="eyebrow eyebrow--muted">Next entry</span>
          <span className={styles.nextTitle}>
            {next.title}
            <Arrow />
          </span>
        </Link>
      </div>
    </article>
  );
}
