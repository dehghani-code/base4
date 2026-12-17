'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section
      style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        padding: '8rem var(--gutter) 4rem',
      }}
    >
      <div>
        <p className="eyebrow eyebrow--muted">Something went wrong</p>
        <h1
          style={{
            fontSize: 'clamp(2.6rem, 6vw, 5rem)',
            margin: '1.2rem 0',
            maxWidth: '16ch',
          }}
        >
          The page could not be built.
        </h1>
        <p className="lead" style={{ maxWidth: '46ch', marginBottom: '2rem' }}>
          An unexpected error occurred while loading this page. Try again — if it
          persists, please email info@forma.studio.
        </p>
        <button type="button" className="btn" onClick={() => reset()}>
          Try again
        </button>
        {error.digest ? (
          <p
            style={{
              marginTop: '1.5rem',
              fontSize: '0.62rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--muted)',
            }}
          >
            Reference {error.digest}
          </p>
        ) : null}
      </div>
    </section>
  );
}
