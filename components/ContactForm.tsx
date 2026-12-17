'use client';

import { useState } from 'react';
import Arrow from './Arrow';
import styles from './ContactForm.module.css';

type Values = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  budget: string;
  description: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const emptyValues: Values = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  location: '',
  budget: '',
  description: '',
};

const projectTypes = [
  'Private residence',
  'Cultural / public',
  'Workplace',
  'Masterplan',
  'Interior architecture',
  'Other',
];

const budgets = [
  'Under $250k',
  '$250k – $500k',
  '$500k – $1M',
  '$1M – $3M',
  '$3M and above',
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (values.name.trim().length < 2) errors.name = 'Please enter your full name.';
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.phone && values.phone.replace(/[^\d+]/g, '').length < 6) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!values.projectType) errors.projectType = 'Please select a project type.';
  if (!values.location.trim()) errors.location = 'Please tell us where the project is.';
  if (!values.budget) errors.budget = 'Please select an estimated budget.';
  if (values.description.trim().length < 20) {
    errors.description = 'Please describe your project in at least 20 characters.';
  }

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formError, setFormError] = useState('');

  const update = (field: keyof Values) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { value } = event.target;
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError('');

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(firstField)?.focus();
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        errors?: Errors;
        error?: string;
      };

      if (response.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus('idle');
        return;
      }

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setStatus('success');
    } catch {
      setStatus('idle');
      setFormError(
        'We could not send your inquiry just now. Please try again, or email info@forma.studio.',
      );
    }
  }

  if (status === 'success') {
    return (
      <div className={styles.panel} role="status">
        <p className="eyebrow eyebrow--muted">Inquiry received</p>
        <h2 className={styles.successTitle}>Thank you.</h2>
        <p className={styles.successText}>
          Your project has been sent to the studio. We review every inquiry
          personally and will reply within two working days.
        </p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setValues(emptyValues);
            setErrors({});
            setStatus('idle');
          }}
        >
          Send another inquiry
          <Arrow />
        </button>
      </div>
    );
  }

  return (
    <form className={styles.panel} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="name">Full name *</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <span id="name-error" className={styles.error}>
              {errors.name}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <span id="email-error" className={styles.error}>
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={update('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <span id="phone-error" className={styles.error}>
              {errors.phone}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="projectType">Project type *</label>
          <select
            id="projectType"
            name="projectType"
            value={values.projectType}
            onChange={update('projectType')}
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={errors.projectType ? 'projectType-error' : undefined}
          >
            <option value="">Select</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <span id="projectType-error" className={styles.error}>
              {errors.projectType}
            </span>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="location">Location *</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="City, country"
            value={values.location}
            onChange={update('location')}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? 'location-error' : undefined}
          />
          {errors.location && (
            <span id="location-error" className={styles.error}>
              {errors.location}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="budget">Estimated budget *</label>
          <select
            id="budget"
            name="budget"
            value={values.budget}
            onChange={update('budget')}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={errors.budget ? 'budget-error' : undefined}
          >
            <option value="">Select</option>
            {budgets.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.budget && (
            <span id="budget-error" className={styles.error}>
              {errors.budget}
            </span>
          )}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="description">Project description *</label>
        <textarea
          id="description"
          name="description"
          rows={5}
          placeholder="The site, the brief, and what you hope the building will do."
          value={values.description}
          onChange={update('description')}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'description-error' : undefined}
        />
        {errors.description && (
          <span id="description-error" className={styles.error}>
            {errors.description}
          </span>
        )}
      </div>

      {formError && (
        <p className={styles.formError} role="alert">
          {formError}
        </p>
      )}

      <div className={styles.actions}>
        <button type="submit" className="btn" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Send inquiry'}
          <Arrow />
        </button>
        <p className={styles.note}>* Required. We reply within two working days.</p>
      </div>
    </form>
  );
}
