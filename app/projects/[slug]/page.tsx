import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Arrow from '@/components/Arrow';
import ProjectCard from '@/components/ProjectCard';
import Reveal from '@/components/Reveal';
import {
  getNextProject,
  getProject,
  getRelatedProjects,
  projects,
} from '@/lib/projects';
import styles from './ProjectDetail.module.css';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: 'Project not found' };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — FORMA ARCHITECTS`,
      description: project.summary,
      images: [project.cover],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const related = getRelatedProjects(slug);
  const next = getNextProject(slug);
  const [lead, ...rest] = project.gallery;

  return (
    <>
      <section className={styles.hero}>
        <Image
          src={project.hero}
          alt={`${project.title}, ${project.location}`}
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroShade} aria-hidden="true" />

        <div className={`container ${styles.heroInner}`}>
          <p className="eyebrow">Project {project.index}</p>
          <h1 className={styles.title}>{project.title}</h1>
          <ul className={styles.heroMeta}>
            <li>{project.year}</li>
            <li>{project.location}</li>
            <li>{project.typology}</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className={`container ${styles.overview}`}>
          <aside className={styles.aside}>
            <dl className={styles.specs}>
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{project.location}</dd>
              </div>
              <div>
                <dt>Typology</dt>
                <dd>{project.typology}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{project.status}</dd>
              </div>
              <div>
                <dt>Area</dt>
                <dd>{project.area}</dd>
              </div>
            </dl>
          </aside>

          <div className={styles.text}>
            <p className={styles.concept}>{project.concept}</p>

            {project.description.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}

            <div className={styles.block}>
              <h2 className={styles.blockTitle}>Design approach</h2>
              <p className={styles.paragraph}>{project.approach}</p>
            </div>

            <div className={styles.block}>
              <h2 className={styles.blockTitle}>Materials</h2>
              <ul className={styles.materials}>
                {project.materials.map((material) => (
                  <li key={material}>{material}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.gallery}>
        <Reveal>
          <figure className={styles.figureWide}>
            <div className={styles.frameWide}>
              <Image
                src={lead.src}
                alt={lead.caption}
                fill
                sizes="100vw"
                className={styles.image}
              />
            </div>
            <figcaption>{lead.caption}</figcaption>
          </figure>
        </Reveal>

        <div className={`container ${styles.pair}`}>
          {rest.map((image, index) => (
            <Reveal key={image.src} delay={index * 90}>
              <figure className={styles.figure}>
                <div className={styles.frame}>
                  <Image
                    src={image.src}
                    alt={image.caption}
                    fill
                    sizes="(max-width: 760px) 100vw, 50vw"
                    className={styles.image}
                  />
                </div>
                <figcaption>{image.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sectionHead">
            <h2 className="eyebrow">Related projects</h2>
            <Link href="/projects" className="textLink">
              All projects
              <Arrow />
            </Link>
          </div>

          <div className={styles.relatedGrid}>
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80}>
                <ProjectCard project={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Link href={`/projects/${next.slug}`} className={styles.next}>
        <div className={`container ${styles.nextInner}`}>
          <span className="eyebrow eyebrow--muted">Next project</span>
          <span className={styles.nextTitle}>
            {next.title}
            <Arrow />
          </span>
        </div>
      </Link>
    </>
  );
}
