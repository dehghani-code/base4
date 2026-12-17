import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import Reveal from '@/components/Reveal';
import styles from './About.module.css';

export const metadata: Metadata = {
  title: 'About',
  description:
    'FORMA Architects is a studio of architects and designers working between Lahore, Islamabad and Dubai — building with light, form and purpose.',
};

const principles = [
  {
    number: '01',
    title: 'Restraint',
    text: 'We remove until only the necessary remains. Every wall, opening and material has to earn its place in the composition.',
  },
  {
    number: '02',
    title: 'Light as material',
    text: 'Daylight is drawn into every plan before finishes are chosen. A room is designed as much for its shadows as for its surfaces.',
  },
  {
    number: '03',
    title: 'Honest structure',
    text: 'What holds the building up is worth showing. Concrete is left as concrete, steel as steel, timber as timber.',
  },
  {
    number: '04',
    title: 'Long life',
    text: 'We design for fifty years of use: robust envelopes, generous proportions, and rooms that can change without being rebuilt.',
  },
];

const team = [
  { name: 'Ayesha Rahman', role: 'Founding Partner', based: 'Lahore' },
  { name: 'Daniyal Qureshi', role: 'Partner, Design', based: 'Dubai' },
  { name: 'Sana Iqbal', role: 'Associate, Projects', based: 'Islamabad' },
  { name: 'Omar Haddad', role: 'Associate, Technical', based: 'Dubai' },
];

export default function AboutPage() {
  return (
    <>
      <section className="pageHead">
        <div className="container">
          <p className="eyebrow eyebrow--muted">About the studio</p>
          <h1 className={`display pageTitle ${styles.title}`}>
            A studio of
            <br />
            quiet structures.
          </h1>

          <div className={styles.intro}>
            <p className="lead">
              FORMA is an architecture studio founded in 2014, working across
              Pakistan and the Gulf on houses, cultural buildings and quiet
              public rooms.
            </p>
            <p className="lead">
              We are twelve architects, designers and model-makers. We work
              slowly, build physical models, and stay on site until the last
              junction is right.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.media}>
        <div className={styles.mediaFrame}>
          <Image
            src="/images/atrium.jpg"
            alt="Interior atrium with daylight falling across raw concrete walls"
            fill
            sizes="100vw"
            className={styles.image}
          />
        </div>
        <p className={styles.caption}>
          Studio study — a top-lit stair hall, drawn at 1:20 and built full scale.
        </p>
      </section>

      <section className="section">
        <div className={`container ${styles.philosophy}`}>
          <div>
            <p className="eyebrow eyebrow--muted">Philosophy</p>
            <h2 className={styles.statement}>
              Architecture should feel inevitable — as though it could not have
              been arranged any other way.
            </h2>
          </div>

          <div className={styles.philosophyText}>
            <p className={styles.paragraph}>
              Our work begins with the site: its light, its climate, its
              approach. We spend the first weeks of every project measuring and
              drawing what is already there, before proposing anything new.
            </p>
            <p className={styles.paragraph}>
              From there we work in section. A building is understood as a
              sequence of rooms and thresholds, not as a facade. When the
              section is right, the plan and the elevation tend to follow.
            </p>
            <p className={styles.paragraph}>
              We are not interested in novelty for its own sake. We are
              interested in buildings that will still be worth photographing in
              thirty years — and worth living in long after that.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.principlesSection}>
        <div className="container">
          <div className="sectionHead">
            <h2 className="eyebrow">Design principles</h2>
            <span className="eyebrow eyebrow--muted">Four constants</span>
          </div>

          <div className={styles.principles}>
            {principles.map((principle, index) => (
              <Reveal key={principle.number} delay={index * 80}>
                <article className={styles.principle}>
                  <span className={styles.principleNumber}>{principle.number}</span>
                  <h3 className={styles.principleTitle}>{principle.title}</h3>
                  <p className={styles.principleText}>{principle.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.vision}>
        <div className={`container ${styles.visionInner}`}>
          <Reveal>
            <blockquote className={styles.quote}>
              “We build for the long afternoon — for the hour when the light
              moves slowly across a wall and the room finally explains itself.”
            </blockquote>
            <p className={styles.quoteBy}>Ayesha Rahman, Founding Partner</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sectionHead">
            <h2 className="eyebrow">Team</h2>
            <span className="eyebrow eyebrow--muted">Lahore · Islamabad · Dubai</span>
          </div>

          <ul className={styles.team}>
            {team.map((member) => (
              <li key={member.name} className={styles.member}>
                <span className={styles.memberName}>{member.name}</span>
                <span className={styles.memberRole}>{member.role}</span>
                <span className={styles.memberBased}>{member.based}</span>
              </li>
            ))}
          </ul>

          <div className={styles.ctaRow}>
            <p className="lead">
              We are always interested in meeting architects and designers who
              share our way of working.
            </p>
            <Link href="/contact" className="btn">
              Work with us
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
