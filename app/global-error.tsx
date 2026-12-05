'use client';

import { useEffect } from 'react';

/**
 * The one error boundary that can catch a crash in the ROOT layout itself
 * (app/layout.tsx) — app/error.tsx can't, since it renders INSIDE that
 * layout. Because of that, this has to render its own full <html>/<body>
 * (it fully replaces the root layout while active) and can't rely on
 * Tailwind's stylesheet necessarily being attached, hence plain inline
 * styles instead of class names. This should be rare in practice — it
 * only fires if Navbar/Footer/the ambient glow themselves throw, not for
 * an ordinary page-level data-fetch failure (that's app/error.tsx).
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('PureTiers root layout error:', error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#050505',
          color: '#ffffff',
          fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        }}
      >
        <div style={{ textAlign: 'center', padding: '24px', maxWidth: 420 }}>
          <p style={{ color: '#22c55e', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: 13, margin: 0 }}>
            Oops
          </p>
          <h1 style={{ marginTop: 12, fontSize: 32, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.01em' }}>
            Something went wrong
          </h1>
          <p style={{ marginTop: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>
            PureTiers hit an unexpected error. Reloading almost always fixes it.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              marginTop: 28,
              background: '#22c55e',
              color: '#000',
              fontWeight: 600,
              borderRadius: 9999,
              padding: '12px 28px',
              border: 'none',
              cursor: 'pointer',
              fontSize: 14,
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
