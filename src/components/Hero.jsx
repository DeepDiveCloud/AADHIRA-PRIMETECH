import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import { HERO_STATS, TYPEWRITER_WORDS } from '../data/siteData';
import AnimatedCounter from './AnimatedCounter';

/**
 * 2026 EdTech Hero section with navy gradient mesh, cyan accent highlight,
 * orange-to-amber primary CTA, trust stats, and framed classroom visual.
 */
export default function Hero() {
  const [text, setText] = useState(TYPEWRITER_WORDS[0]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setText(TYPEWRITER_WORDS[0]);
      return;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timerId;

    const type = () => {
      const currentWord = TYPEWRITER_WORDS[wordIndex];

      if (!isDeleting) {
        charIndex++;
        setText(currentWord.slice(0, charIndex));
        if (charIndex === currentWord.length) {
          timerId = setTimeout(() => {
            isDeleting = true;
            type();
          }, 1800);
          return;
        }
      } else {
        charIndex--;
        setText(currentWord.slice(0, charIndex));
        if (charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % TYPEWRITER_WORDS.length;
          timerId = setTimeout(type, 400);
          return;
        }
      }

      timerId = setTimeout(type, isDeleting ? 50 : 90);
    };

    timerId = setTimeout(type, 800);
    return () => clearTimeout(timerId);
  }, []);

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-[var(--bg-canvas)] pt-28 pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Subtle Gradient Mesh */}
      <div
        className="pointer-events-none absolute inset-0 animate-gradient-shift"
        style={{
          background:
            'radial-gradient(ellipse at 15% 45%, rgba(34,211,238,0.12) 0%, transparent 55%), radial-gradient(ellipse at 85% 20%, rgba(255,138,0,0.1) 0%, transparent 50%), radial-gradient(ellipse at 55% 85%, rgba(34,211,238,0.08) 0%, transparent 50%)',
        }}
      />

      {/* Subtle Particle Dots */}
      <div className="pointer-events-none absolute inset-0 animate-particles opacity-55" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-cyan-muted)] px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-[var(--accent-cyan)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Welcome to Aadhira Primetech</span>
            </div>

            <h1 className="ds-h1 mb-5 text-[var(--text-primary)]">
              Transform Your Career With{' '}
              <span className="inline-block border-r-[3px] border-[#FFB020] pr-1.5 bg-gradient-to-r from-[var(--accent-cyan)] to-[#67E8F9] bg-clip-text text-transparent animate-cursor">
                {text}
              </span>
            </h1>

            <p className="ds-body mx-auto lg:mx-0 mb-8 max-w-xl text-[var(--text-secondary)]">
              Master SAP, Python, JavaScript, Power BI, Tally Prime, Data Analytics and Full Stack
              Development through real-time projects and expert trainers.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="ds-focus-ring ds-cta-btn inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-bold cursor-pointer"
              >
                Book Free Demo
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#courses')}
                className="ds-focus-ring inline-flex items-center gap-2 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-7 py-3.5 text-sm sm:text-base font-semibold text-[var(--text-primary)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--border-accent)] hover:text-[var(--accent-cyan)] cursor-pointer"
              >
                <BookOpen className="h-4 w-4 text-[var(--accent-cyan)]" />
                View Courses
              </button>
            </div>

            {/* Trust Stats Bar */}
            <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 p-4 sm:p-5 backdrop-blur-md">
              {HERO_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center lg:items-start ${
                    idx > 0 ? 'border-l border-[var(--border-subtle)] pl-3 sm:pl-6' : ''
                  }`}
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] leading-none">
                    <span className="bg-gradient-to-r from-[#FF8A00] to-[#FFB020] bg-clip-text text-transparent">
                      <AnimatedCounter
                        target={stat.target}
                        suffix={stat.suffix}
                        isDecimal={stat.isDecimal}
                      />
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] sm:text-xs font-medium text-[var(--text-muted)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Framed Visual */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 shadow-[0_24px_60px_-15px_rgba(2,6,23,0.75)]">
                <div className="overflow-hidden rounded-xl aspect-[4/3] bg-[var(--bg-elevated)]">
                  <img
                    src="/assets/images/seetha.jpeg"
                    alt="Students learning at Aadhira Primetech"
                    width="800"
                    height="600"
                    className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Floating Trust Chip */}
              <div className="ds-glass absolute -bottom-4 left-4 sm:left-6 flex items-center gap-3 rounded-xl px-4 py-3 shadow-xl">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[var(--text-primary)]">
                    100% Practical Training
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Weekday &amp; Weekend Batches Available
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
