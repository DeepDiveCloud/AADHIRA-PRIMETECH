import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';

/**
 * Branded 404 fallback page.
 */
export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-[var(--bg-canvas)] pt-28 pb-20 px-4">
      <div className="ds-surface-card max-w-lg p-10 text-center">
        <span className="ds-caption mb-3 inline-block rounded-full border border-[var(--border-accent)] bg-[var(--accent-cyan-muted)] px-4 py-1 text-[var(--accent-cyan)]">
          Error 404
        </span>
        <h1 className="ds-h1 mb-3 text-[var(--text-primary)]">Page Not Found</h1>
        <p className="ds-body mb-8 text-[var(--text-muted)]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Explore our courses
          or head back home.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="ds-focus-ring ds-cta-btn inline-flex items-center gap-2 px-6 py-3 text-sm font-bold"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            to="/courses"
            className="ds-focus-ring inline-flex items-center gap-2 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)]"
          >
            <BookOpen className="h-4 w-4 text-[var(--accent-cyan)]" />
            View Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
