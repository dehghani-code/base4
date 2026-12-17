import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import styles from './Contact.module.css';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a project with FORMA Architects. Tell us about your site, your brief and your budget — we reply to every inquiry personally.',
};

export default function ContactPage() {
  return (
    <>
      <section className="pageHead">
        <div className="container">
          <p className="eyebrow eyebrow--muted">Contact</p>
          <h1 className={`display pageTitle ${styles.title}`}>
            Start a project.
          </h1>
        </div>
      </section>

      <section className={styles.body}>
        <div className={`container ${styles.grid}`}>
          <aside className={styles.info}>
            <p className={styles.intro}>
              Tell us about the site, the brief and the life you want the
              building to hold. We read every inquiry ourselves and reply within
              two working days.
            </p>

            <dl className={styles.details}>
              <div>
                <dt>General</dt>
                <dd>
                  <a href="mailto:info@forma.studio">info@forma.studio</a>
                </dd>
              </div>
              <div>
                <dt>New projects</dt>
                <dd>
                  <a href="tel:+924235771200">+92 42 3577 1200</a>
                </dd>
              </div>
              <div>
                <dt>Lahore studio</dt>
                <dd>
                  24-C Gulberg III
                  <br />
                  Lahore 54660, Pakistan
                </dd>
              </div>
              <div>
                <dt>Dubai studio</dt>
                <dd>
                  Warehouse 12, Alserkal Avenue
                  <br />
                  Al Quoz, Dubai, UAE
                </dd>
              </div>
            </dl>

            <div className={styles.socials}>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://www.pinterest.com" target="_blank" rel="noreferrer">
                Pinterest
              </a>
            </div>
          </aside>

          <div className={styles.formWrap}>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
