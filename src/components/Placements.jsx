import { BookOpen, Briefcase, Building2, TrendingUp, Users } from 'lucide-react';
import { HIRING_PARTNERS, PLACEMENT_STATS } from '../data/siteData';
import { useInView } from '../hooks/useInView';
import AnimatedCounter from './AnimatedCounter';

const ICON_MAP = {
  Users,
  Briefcase,
  BookOpen,
  TrendingUp,
};

/**
 * Placement Assistance section with animated stat counters and hiring partner logo marquee.
 */
export default function Placements() {
  const [ref, isInView] = useInView({ threshold: 0.15 });

  return (
    <section id="placements" className="relative overflow-hidden bg-[var(--bg-canvas)] py-20 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(34,211,238,0.08) 0%, transparent 70%)',
        }}
      />

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="ds-caption mb-3 inline-block rounded-full border border-[var(--border-accent)] bg-[var(--accent-cyan-muted)] px-4 py-1 text-[var(--accent-cyan)]">
            Career Support
          </span>
          <h2 className="ds-h2 text-[var(--text-primary)]">Placement Assistance</h2>
          <p className="ds-body mt-3 text-[var(--text-muted)]">
            We help students become job-ready with mock interviews, resume building, aptitude
            training, and technical interview coaching.
          </p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLACEMENT_STATS.map((stat, idx) => {
            const Icon = ICON_MAP[stat.icon];
            return (
              <div
                key={stat.label}
                style={{ transitionDelay: `${idx * 90}ms` }}
                className={`ds-surface-card relative overflow-hidden p-8 text-center hover:-translate-y-1.5 ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[var(--accent-cyan)] via-[#FF8A00] to-[#FFB020]" />
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-cyan-muted)] text-[var(--accent-cyan)]">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-[#FF8A00] to-[#FFB020] bg-clip-text text-transparent">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <p className="mt-2.5 text-sm font-medium text-[var(--text-secondary)]">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Hiring Partners Marquee */}
        <div className="mt-16">
          <p className="ds-caption mb-6 text-center text-[var(--text-muted)]">
            Where Our Alumni Work &amp; Interview
          </p>
          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-5">
            <div className="animate-marquee gap-4 px-4">
              {[...HIRING_PARTNERS, ...HIRING_PARTNERS].map((company, idx) => (
                <div
                  key={`${company}-${idx}`}
                  className="inline-flex shrink-0 items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-bold text-[var(--text-secondary)]"
                >
                  <Building2 className="h-4 w-4 text-[var(--accent-cyan)]" />
                  <span>{company}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
