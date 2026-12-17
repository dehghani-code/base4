import Image from 'next/image';
import Link from 'next/link';
import Arrow from './Arrow';
import type { Project } from '@/lib/projects';
import styles from './ProjectCard.module.css';

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
  sizes?: string;
};

export default function ProjectCard({
  project,
  priority = false,
  sizes = '(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw',
}: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={styles.card}
      aria-label={`${project.title} — view project`}
    >
      <div className={styles.media}>
        <Image
          src={project.cover}
          alt={`${project.title}, ${project.location}`}
          fill
          priority={priority}
          sizes={sizes}
          className={styles.image}
        />
      </div>

      <div className={styles.body}>
        <span className={styles.index}>{project.index}</span>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.meta}>
          {project.year} / {project.location}
        </p>
      </div>

      <div className={styles.footer}>
        <span>View project</span>
        <Arrow />
      </div>
    </Link>
  );
}
