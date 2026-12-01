import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';

/**
 * Student stories & reviews carousel with all-card view on desktop and interactive highlight controls.
 */
export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () => {
    setActiveIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const next = () => {
    setActiveIdx((i) => (i + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <span className="ds-caption mb-3 inline-block rounded-full border border-[var(--border-accent)] bg-[var(--accent-cyan-muted)] px-4 py-1 text-[var(--accent-cyan)]">
              Student Stories
            </span>
            <h2 className="ds-h2 text-[var(--text-primary)]">What Our Students Say</h2>
            <p className="ds-body mt-2 text-[var(--text-muted)]">
              Success stories from our students.
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="ds-focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[var(--border-accent)] hover:text-[var(--accent-cyan)] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="ds-focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[var(--border-accent)] hover:text-[var(--accent-cyan)] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Cards Grid (highlights active slide; shows all 3 cleanly on md+) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <article
                key={item.name}
                onClick={() => setActiveIdx(idx)}
                className={`ds-surface-card relative flex flex-col justify-between p-7 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'border-[var(--border-accent)] shadow-[var(--shadow-card-hover)] -translate-y-1'
                    : 'opacity-90 hover:opacity-100 hover:-translate-y-1'
                }`}
              >
                <Quote className="pointer-events-none absolute top-5 right-6 h-10 w-10 text-[var(--accent-cyan)]/15" />

                <div>
                  <div className="mb-5 flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={`${item.name}, ${item.role}`}
                      loading="lazy"
                      width="64"
                      height="64"
                      className="h-14 w-14 rounded-full object-cover ring-2 ring-[var(--accent-cyan)]/40 ring-offset-2 ring-offset-[var(--bg-surface)]"
                    />
                    <div>
                      <h5 className="text-base font-bold text-[var(--text-primary)]">
                        {item.name}
                      </h5>
                      <small className="text-xs font-semibold text-[var(--accent-cyan)]">
                        {item.role}
                      </small>
                    </div>
                  </div>

                  <p className="mb-6 text-sm italic leading-relaxed text-[var(--text-secondary)]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-1 text-[#FFB020]" aria-label="5 out of 5 stars">
                  {Array.from({ length: item.rating }).map((_, sIdx) => (
                    <Star key={sIdx} className="h-4 w-4 fill-[#FFB020]" />
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Dots Indicator */}
        <div className="mt-8 flex justify-center gap-2">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Select testimonial ${idx + 1}`}
              onClick={() => setActiveIdx(idx)}
              className={`ds-focus-ring h-2 rounded-full transition-all duration-200 cursor-pointer ${
                idx === activeIdx
                  ? 'w-8 bg-[var(--accent-cyan)]'
                  : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
