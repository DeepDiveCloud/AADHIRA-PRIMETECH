import { ArrowRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Refined 2026 CTA banner with dark-navy gradient surface and orange-to-amber primary CTA.
 */
export default function CtaBanner() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleEnroll = () => {
    if (location.pathname === '/') {
      const el = document.getElementById('contact');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top, behavior: 'smooth' });
        return;
      }
    }
    navigate('/contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-[var(--bg-canvas)] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--border-accent)] bg-gradient-to-br from-[#0F172A] via-[#16203A] to-[#0A0F1F] p-10 sm:p-14 text-center shadow-[0_24px_60px_-15px_rgba(2,6,23,0.7)]">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(34,211,238,0.14) 0%, transparent 65%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="ds-h2 mb-3 text-white">Start Your IT Career Today</h2>
            <p className="ds-body mx-auto mb-8 text-slate-300">
              Join Aadhira Primetech and learn from industry experts.
            </p>
            <button
              type="button"
              onClick={handleEnroll}
              className="ds-focus-ring ds-cta-btn inline-flex items-center gap-2.5 px-8 py-4 text-base font-bold cursor-pointer"
            >
              Enroll Now
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
