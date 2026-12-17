import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import Reveal from '@/components/Reveal';
import styles from './Studio.module.css';

export const metadata: Metadata = {
  title: 'Studio',
  description:
    'Capabilities, services and working method of FORMA Architects — from first conversation and concept design to construction delivery.',
};

const services = [
  {
    number: '01',
    title: 'Architectural Design',
    text: 'Full architectural service from feasibility to completion: concept, planning, detailed design and site review.',
  },
  {
    number: '02',
    title: 'Interior Architecture',
    text: 'Interiors designed as part of the building — joinery, lighting and materials resolved alongside the structure.',
  },
  {
    number: '03',
    title: 'Masterplanning',
    text: 'Site strategy and urban layouts for residential, cultural and mixed-use briefs, tested against climate and movement.',
  },
  {
    number: '04',
    title: 'Adaptive Reuse',
    text: 'New life for existing structures, keeping what is sound and inserting only what the next use requires.',
  },
  {
    number: '05',
    title: 'Technical Delivery',
    text: 'Construction documentation, specification and tender packages produced in-house to protect the design intent.',
  },
  {
    number: '06',
    title: 'Site Supervision',
    text: 'Regular site presence, mock-ups and material approvals — because the last five percent decides the building.',
  },
];

const process = [
  {
    number: '01',
    title: 'Conversation',
    text: 'We begin with the brief, the site and the constraints. No drawings yet — just an honest conversation about what the building has to do.',
  },
  {
    number: '02',
    title: 'Concept',
    text: 'Massing studies, sections and a physical model. Two or three directions, tested against light, budget and the way you want to live.',
  },
  {
    number: '03',
    title: 'Development',
    text: 'The chosen direction is developed into a coordinated set: structure, services, materials and details, with cost checked at every stage.',
  },
  {
    number: '04',
    title: 'Delivery',
    text: 'We stay on site through construction — reviewing mock-ups, approving samples and protecting the details that matter.',
  },
];

export default function StudioPage() {
  return (
    <>
      <section className="pageHead">
        <div className="container">
          <p className="eyebrow eyebrow--muted">Studio</p>
          <h1 className={`display pageTitle ${styles.title}`}>
            How we work.
          </h1>

          <div className={styles.head}>
            <p className="lead">
              A small studio with a complete service: we design, document and
              supervise. Nothing is handed off without the people who drew it.
            </p>
            <span className={`eyebrow eyebrow--muted ${styles.count}`}>
              Twelve people · Two studios
            </span>
          </div>
        </div>
      </section>

      <section className={`section ${styles.servicesSection}`}>
        <div className="container">
          <div className="sectionHead">
            <h2 className="eyebrow">Capabilities</h2>
            <span className="eyebrow eyebrow--muted">Services</span>
          </div>

          <div className={styles.services}>
            {services.map((service, index) => (
              <Reveal key={service.number} delay={(index % 2) * 80}>
                <article className={styles.service}>
                  <span className={styles.serviceNumber}>{service.number}</span>
                  <div>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    <p className={styles.serviceText}>{service.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.media}>
        <div className={styles.mediaFrame}>
          <Image
            src="/images/model.jpg"
            alt="Architectural scale model on a studio work table"
            fill
            sizes="100vw"
            className={styles.image}
          />
        </div>
        <p className={styles.caption}>
          Every project begins as a model — studied in section before it is
          studied on screen.
        </p>
      </section>

      <section className="section">
        <div className={`container ${styles.processWrap}`}>
          <div className={styles.processIntro}>
            <p className="eyebrow eyebrow--muted">Workflow</p>
            <h2 className={styles.processTitle}>
              Four stages,
              <br />
              one continuous
              <br />
              conversation.
            </h2>
            <p className="lead">
              A typical house takes eighteen months from first meeting to
              handover. We publish a programme at the start and hold to it.
            </p>
          </div>

          <ol className={styles.process}>
            {process.map((step) => (
              <li key={step.number} className={styles.step}>
                <span className={styles.stepNumber}>{step.number}</span>
                <div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.expertise}>
        <div className={`container ${styles.expertiseInner}`}>
          <div>
            <p className="eyebrow eyebrow--muted">Expertise</p>
            <h2 className={styles.expertiseTitle}>Concrete, glass, and the climate between.</h2>
          </div>
          <div className={styles.expertiseText}>
            <p className={styles.paragraph}>
              Our practice is built on a technical command of in-situ and precast
              concrete, structural glazing and shaded envelopes — the materials
              that make a building hold its cool in a Lahore summer and its
              warmth in a desert night.
            </p>
            <p className={styles.paragraph}>
              We work with a small group of contractors and fabricators we have
              built with for years. That continuity is why our details survive
              the site.
            </p>
            <Link href="/contact" className="btn">
              Discuss a project
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
