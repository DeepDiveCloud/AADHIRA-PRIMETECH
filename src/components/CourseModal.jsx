import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Layers, Star, X } from 'lucide-react';

/**
 * Quick-preview syllabus modal aligned with the 2026 dark-navy design system.
 */
export default function CourseModal({ course, onClose, onEnquire }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!course) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [course, onClose]);

  if (!course) return null;

  const openFullDetail = () => {
    const id = course.id;
    onClose();
    navigate(`/courses/${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 bg-[var(--bg-elevated)]">
          <img
            src={course.image}
            alt={course.title}
            className="h-full w-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1F] via-[#0A0F1F]/50 to-transparent" />
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="ds-focus-ring absolute top-4 right-4 rounded-full border border-white/15 bg-black/60 p-2 text-white backdrop-blur-md transition hover:bg-black/85 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-3">
            <div>
              <span className="mb-1.5 inline-block rounded-full bg-gradient-to-r from-[#FF8A00] to-[#FFB020] px-3 py-0.5 text-xs font-bold text-[#0A0F1F]">
                {course.category}
              </span>
              <h3 id="course-modal-title" className="text-2xl font-extrabold text-white">
                {course.title}
              </h3>
            </div>
            <span className="text-lg font-extrabold text-[#FFB020]">{course.price}</span>
          </div>
        </div>

        <div className="p-6">
          <div className="mb-5 flex flex-wrap gap-2.5 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-cyan-muted)] px-3 py-1 text-[var(--accent-cyan)]">
              <Clock className="h-3.5 w-3.5" />
              {course.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 text-[var(--text-secondary)]">
              <Layers className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
              {course.level}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 text-[#FFB020]">
              <Star className="h-3.5 w-3.5 fill-[#FFB020]" />
              {course.rating} ({course.students})
            </span>
          </div>

          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--accent-cyan)]">
            Key Modules Covered
          </h4>
          <ul className="mb-6 space-y-2">
            {course.modules.map((mod) => (
              <li
                key={mod}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                <span>{mod}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onEnquire(course.title)}
              className="ds-focus-ring ds-cta-btn flex-1 px-5 py-3 text-sm font-bold cursor-pointer"
            >
              Enquire for {course.title}
            </button>
            <button
              type="button"
              onClick={openFullDetail}
              className="ds-focus-ring inline-flex items-center gap-1.5 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] hover:text-[var(--accent-cyan)] cursor-pointer"
            >
              Full Syllabus
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
