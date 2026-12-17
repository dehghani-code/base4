import type { Metadata } from 'next';
import ProjectCard from '@/components/ProjectCard';
import Reveal from '@/components/Reveal';
import { projects } from '@/lib/projects';
import styles from './Projects.module.css';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected built work by FORMA Architects across Pakistan and the Gulf — residences, cultural spaces, pavilions and workplaces.',
};

export default function ProjectsPage() {
  return (
    <>
      <section className="pageHead">
        <div className="container">
          <p className="eyebrow eyebrow--muted">Archive — 2018 / 2026</p>
          <h1 className="display pageTitle">Projects</h1>

          <div className={styles.head}>
            <p className="lead">
              Six built works, each one an exercise in restraint: concrete, glass,
              timber and stone held together by proportion, light and the way a
              building meets its ground.
            </p>
            <span className={`eyebrow eyebrow--muted ${styles.count}`}>
              {String(projects.length).padStart(2, '0')} Projects
            </span>
          </div>
        </div>
      </section>

      <section className={`section ${styles.list}`}>
        <div className="container">
          <div className={styles.grid}>
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={(index % 3) * 80}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
