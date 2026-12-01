import { Award, Briefcase, Check, GraduationCap, Laptop } from 'lucide-react';
import { WHY_CHOOSE_FEATURES } from '../data/siteData';
import AnimatedCounter from './AnimatedCounter';

const VISUAL_CARDS = [
  { icon: GraduationCap, label: 'Expert Trainers' },
  { icon: Laptop, label: 'Live Projects' },
  { icon: Briefcase, label: 'Placements' },
  { icon: Award, label: 'Certification' },
];

/**
 * Why Choose Us / About section aligned to the 2026 design system.
 */
export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 10% 50%, rgba(34,211,238,0.08) 0%, transparent 60%), radial-gradient(ellipse at 90% 20%, rgba(255,138,0,0.06) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Grid Card */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="ds-surface-card relative w-full max-w-md p-8 sm:p-10">
              <div className="grid grid-cols-2 gap-4">
                {VISUAL_CARDS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 text-center transition duration-200 hover:-translate-y-1 hover:border-[var(--border-accent)]"
                    >
                      <Icon className="h-8 w-8 text-[var(--accent-cyan)]" />
                      <span className="text-xs font-semibold tracking-wide text-[var(--text-primary)]">
                        {card.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="ds-cta-btn absolute -bottom-5 right-5 px-6 py-4 text-center">
                <div className="text-3xl font-black leading-none">
                  <AnimatedCounter target={95} suffix="%" />
                </div>
                <small className="mt-1 block text-[10px] font-bold tracking-widest uppercase">
                  Placement Rate
                </small>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-6">
            <span className="ds-caption mb-3 inline-block rounded-full border border-[var(--border-accent)] bg-[var(--accent-cyan-muted)] px-4 py-1 text-[var(--accent-cyan)]">
              About Our Institute
            </span>
            <h2 className="ds-h2 mb-4 text-[var(--text-primary)]">
              Why Choose Aadhira Primetech?
            </h2>
            <p className="ds-body mb-8 text-[var(--text-secondary)]">
              We provide career-focused training with practical knowledge, real-time projects, and
              placement support.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {WHY_CHOOSE_FEATURES.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 px-4 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition duration-200 hover:translate-x-1 hover:border-[var(--border-accent)]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-cyan-muted)] text-[var(--accent-cyan)]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
