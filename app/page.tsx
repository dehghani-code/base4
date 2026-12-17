import Image from 'next/image';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import Reveal from '@/components/Reveal';
import ProjectCard from '@/components/ProjectCard';
import { getFeaturedProjects } from '@/lib/projects';
import styles from './HomePage.module.css';

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroMedia}>
          <Image
            src="/images/hero.jpg"
            alt="Concrete residence at dusk with a cantilevered upper volume, warm interior light and a reflecting pool"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
        </div>
        <div className={styles.heroShade} aria-hidden="true" />

        <div className={`container ${styles.heroInner}`}>
          <p className={`eyebrow ${styles.heroLabel}`}>Architecture Studio</p>
          <h1 className={styles.heroTitle}>
            Spaces
            <br />
            That Speak.
          </h1>
          <hr className={styles.heroRule} />
          <p className={styles.heroLead}>
            Architecture shaped by
            <br />
            light, form &amp; purpose.
          </p>
          <Link href="/projects" className="btn">
            Explore Projects
            <Arrow />
          </Link>
        </div>

        <div className={styles.slide} aria-hidden="true">
          <span>01</span>
          <span className={styles.slideLine} />
          <span className={styles.slideEnd}>03</span>
        </div>
      </section>

      <section className={`section ${styles.work}`} id="work">
        <div className="container">
          <div className="sectionHead">
            <h2 className="eyebrow">Selected Work</h2>
            <Link href="/projects" className="textLink">
              View all projects
              <Arrow />
            </Link>
          </div>

          <div className={styles.grid}>
            {featured.map((project, index) => (
              <Reveal key={project.slug} delay={index * 90}>
                <ProjectCard project={project} priority={index === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaMedia}>
          <Image
            src="/images/cta-pavilion.jpg"
            alt="Concrete pavilion with a cantilevered roof opening onto a landscaped courtyard"
            fill
            sizes="100vw"
            className={styles.ctaImage}
          />
        </div>
        <div className={styles.ctaShade} aria-hidden="true" />

        <div className={`container ${styles.ctaInner}`}>
          <Reveal>
            <p className="eyebrow">Ready to create?</p>
            <h2 className={styles.ctaTitle}>
              Let&rsquo;s build
              <br />
              something
              <br />
              timeless.
            </h2>
            <Link href="/contact" className="btn">
              Start a Project
              <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
