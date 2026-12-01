import { Award, Briefcase, GraduationCap, Laptop } from 'lucide-react';
import { FEATURES } from '../data/siteData';
import { useInView } from '../hooks/useInView';

const ICON_MAP = {
  GraduationCap,
  Laptop,
  Briefcase,
  Award,
};

/**
 * 4-card core value proposition strip aligned to the dark-navy design system.
 */
export default function Features() {
  const [ref, isInView] = useInView({ threshold: 0.15 });

  return (
    <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 py-16 lg:py-20">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <div
                key={item.title}
                style={{ transitionDelay: `${idx * 80}ms` }}
                className={`ds-surface-card group p-6 sm:p-7 hover:-translate-y-1.5 ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-cyan-muted)] text-[var(--accent-cyan)] transition-transform duration-200 group-hover:scale-105">
                  <Icon className="h-6 w-6" />
                </div>

                <h4 className="ds-h4 mb-2 text-[var(--text-primary)]">{item.title}</h4>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
