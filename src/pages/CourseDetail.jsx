import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Clock,
  Layers,
  MessageCircle,
  Star,
  UserCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { CONTACT_INFO, COURSES } from '../data/siteData';

/**
 * Full Course Detail page with clear header, sticky enquiry card,
 * curriculum accordion, what you'll learn, tools covered, requirements,
 * instructor bio, and FAQ accordion.
 */
export default function CourseDetail({ onEnquireCourse }) {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = COURSES.find((c) => c.id === courseId);

  const [openModuleIdx, setOpenModuleIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  if (!course) {
    return (
      <section className="min-h-[75vh] flex items-center justify-center bg-[var(--bg-canvas)] pt-28 pb-20 px-4">
        <div className="ds-surface-card max-w-lg p-10 text-center">
          <h1 className="ds-h2 mb-3 text-[var(--text-primary)]">Course Not Found</h1>
          <p className="mb-6 text-sm text-[var(--text-muted)]">
            The course you are looking for does not exist or may have moved.
          </p>
          <Link
            to="/courses"
            className="ds-focus-ring ds-cta-btn inline-flex items-center gap-2 px-6 py-3 text-sm font-bold"
          >
            <ArrowLeft className="h-4 w-4" />
            Browse All Courses
          </Link>
        </div>
      </section>
    );
  }

  const handleEnquireClick = () => {
    onEnquireCourse?.(course.title);
    navigate('/contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[var(--bg-canvas)] pt-24 pb-20">
      {/* Header Banner */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Link to="/" className="hover:text-[var(--accent-cyan)]">
              Home
            </Link>
            <span>/</span>
            <Link to="/courses" className="hover:text-[var(--accent-cyan)]">
              Courses
            </Link>
            <span>/</span>
            <span className="text-[var(--accent-cyan)] font-semibold">{course.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[var(--border-accent)] bg-[var(--accent-cyan-muted)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-cyan)]">
                  {course.category}
                </span>
                <span className="rounded-full bg-gradient-to-r from-[#FF8A00] to-[#FFB020] px-3.5 py-1 text-xs font-bold text-[#0A0F1F]">
                  {course.badge}
                </span>
              </div>

              <h1 className="ds-h1 mb-4 text-[var(--text-primary)]">{course.title}</h1>
              <p className="ds-body mb-6 max-w-2xl text-[var(--text-secondary)]">
                {course.summary} — master practical industry skills with live trainer-led sessions
                and placement preparation.
              </p>

              <div className="flex flex-wrap items-center gap-5 text-sm text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5 text-[#FFB020] font-semibold">
                  <Star className="h-4 w-4 fill-[#FFB020]" />
                  {course.rating} Rating
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-[var(--accent-cyan)]" />
                  {course.students} Students Enrolled
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[var(--accent-cyan)]" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-[var(--accent-cyan)]" />
                  {course.level}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Card */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* What You'll Learn */}
            <div className="ds-surface-card p-6 sm:p-8">
              <h2 className="ds-h3 mb-5 text-[var(--text-primary)]">What You&apos;ll Learn</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.whatYouLearn.map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-cyan)]" />
                    <span className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools Covered */}
            <div className="ds-surface-card p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2.5">
                <Wrench className="h-5 w-5 text-[var(--accent-cyan)]" />
                <h2 className="ds-h3 text-[var(--text-primary)]">Tools &amp; Technologies Covered</h2>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {course.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Curriculum Accordion */}
            <div className="ds-surface-card p-6 sm:p-8">
              <h2 className="ds-h3 mb-5 text-[var(--text-primary)]">Course Curriculum</h2>
              <div className="space-y-3">
                {course.curriculum.map((mod, idx) => {
                  const isOpen = openModuleIdx === idx;
                  return (
                    <div
                      key={mod.title}
                      className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenModuleIdx(isOpen ? -1 : idx)}
                        className="ds-focus-ring flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-[var(--text-primary)] cursor-pointer"
                      >
                        <span>{mod.title}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[var(--accent-cyan)] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <ul className="border-t border-[var(--border-subtle)] px-5 py-4 space-y-2">
                          {mod.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]"
                            >
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Requirements & Instructor */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="ds-surface-card p-6">
                <h2 className="ds-h4 mb-4 text-[var(--text-primary)]">Requirements</h2>
                <ul className="space-y-2.5">
                  {course.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ds-surface-card p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <UserCheck className="h-5 w-5 text-[var(--accent-cyan)]" />
                  <h2 className="ds-h4 text-[var(--text-primary)]">Lead Instructor</h2>
                </div>
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  {course.instructor.name}
                </p>
                <p className="mb-2 text-xs font-semibold text-[#FFB020]">
                  {course.instructor.experience}
                </p>
                <p className="text-sm text-[var(--text-muted)]">{course.instructor.bio}</p>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="ds-surface-card p-6 sm:p-8">
              <h2 className="ds-h3 mb-5 text-[var(--text-primary)]">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {course.faq.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={item.q}
                      className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="ds-focus-ring flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[var(--accent-cyan)] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="border-t border-[var(--border-subtle)] px-5 py-4 text-sm text-[var(--text-secondary)]">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sticky Enquiry Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="ds-surface-card overflow-hidden">
              <div className="aspect-[16/10] bg-[var(--bg-elevated)] overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 space-y-5">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Course Fee
                    </span>
                    <div className="text-3xl font-black text-[var(--text-primary)]">
                      {course.price}
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
                    EMI Available
                  </span>
                </div>

                <ul className="space-y-2.5 border-y border-[var(--border-subtle)] py-4 text-sm text-[var(--text-secondary)]">
                  <li className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[var(--accent-cyan)]" />
                    Duration: {course.duration}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Award className="h-4 w-4 text-[var(--accent-cyan)]" />
                    Industry-Recognized Certificate
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-cyan)]" />
                    100% Placement &amp; Interview Support
                  </li>
                </ul>

                <button
                  type="button"
                  onClick={handleEnquireClick}
                  className="ds-focus-ring ds-cta-btn flex w-full items-center justify-center gap-2 px-5 py-3.5 text-sm font-bold cursor-pointer"
                >
                  Enquire Now / Book Free Demo
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href={`${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
                    `Hello Aadhira Primetech, I would like details about ${course.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-focus-ring flex w-full items-center justify-center gap-2 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-emerald-400/50 hover:text-emerald-400"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
