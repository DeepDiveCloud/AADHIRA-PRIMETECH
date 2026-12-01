import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Eye,
  Layers,
  Search,
  SlidersHorizontal,
  Star,
  Users,
  X,
} from 'lucide-react';
import { COURSES } from '../data/siteData';
import { useInView } from '../hooks/useInView';

const CATEGORIES = ['All', ...Array.from(new Set(COURSES.map((c) => c.category)))];

/**
 * Course card following the 2026 dark-navy design system with 16px radius,
 * 1px border, hover lift/glow, rating, duration, level, and price.
 */
function CourseCard({ course, index, isInView, onQuickView, onOpenDetail }) {
  return (
    <article
      style={{ transitionDelay: `${Math.min(index, 5) * 60}ms` }}
      className={`ds-surface-card group flex h-full flex-col overflow-hidden border-t-4 ${course.accentBorder} hover:-translate-y-1.5 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-elevated)]">
        <img
          src={course.image}
          alt={`${course.title} course`}
          loading="lazy"
          width="400"
          height="250"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1F]/80 via-transparent to-transparent" />

        <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#0A0F1F]/75 px-3 py-1 text-[11px] font-semibold text-[var(--accent-cyan)] backdrop-blur-md">
          {course.category}
        </span>

        <span className="absolute top-3 right-3 rounded-full bg-gradient-to-r from-[#FF8A00] to-[#FFB020] px-3 py-1 text-[11px] font-bold text-[#0A0F1F] shadow">
          {course.badge}
        </span>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white/90">
          <span className="inline-flex items-center gap-1 rounded-md bg-[#0A0F1F]/70 px-2 py-0.5 backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-[#FFB020] text-[#FFB020]" />
            <strong>{course.rating}</strong>
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-[#0A0F1F]/70 px-2 py-0.5 backdrop-blur-sm">
            <Users className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            {course.students} learners
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="ds-h4 text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">
            {course.title}
          </h3>
          <span className="shrink-0 text-sm font-extrabold text-[#FFB020]">{course.price}</span>
        </div>

        <p className="mb-5 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
          {course.summary}
        </p>

        <div className="mb-5 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            {course.level}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenDetail(course.id)}
            className="ds-focus-ring ds-cta-btn inline-flex flex-1 items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold cursor-pointer"
          >
            Learn More
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            aria-label={`Quick view ${course.title} syllabus`}
            onClick={() => onQuickView(course)}
            className="ds-focus-ring inline-flex items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-2.5 text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--accent-cyan)] cursor-pointer"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

/**
 * Courses catalog section with search, category filter pills, sorting, and empty state.
 */
export default function Courses({ onSelectCourse }) {
  const [ref, isInView] = useInView({ threshold: 0.08 });
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [isFiltering, setIsFiltering] = useState(false);

  const triggerFilterFeedback = (updater) => {
    setIsFiltering(true);
    updater();
    setTimeout(() => setIsFiltering(false), 160);
  };

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = COURSES.filter((course) => {
      const matchesCategory =
        selectedCategory === 'All' || course.category === selectedCategory;
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.tools?.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });

    const sorted = [...list];
    if (sortBy === 'duration') {
      sorted.sort((a, b) => a.durationWeeks - b.durationWeeks);
    } else if (sortBy === 'price') {
      sorted.sort((a, b) => a.priceValue - b.priceValue);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [searchQuery, selectedCategory, sortBy]);

  const handleOpenDetail = (courseId) => {
    navigate(`/courses/${courseId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('popular');
  };

  return (
    <section id="courses" className="bg-[var(--bg-canvas)] py-20 lg:py-24">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="ds-caption mb-3 inline-block rounded-full border border-[var(--border-accent)] bg-[var(--accent-cyan-muted)] px-4 py-1 text-[var(--accent-cyan)]">
            Job-Oriented Programs
          </span>
          <h2 className="ds-h2 text-[var(--text-primary)]">Our Popular Courses</h2>
          <p className="ds-body mt-3 text-[var(--text-muted)]">
            Learn the most in-demand technologies with real-time projects and expert mentorship.
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="mb-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => triggerFilterFeedback(() => setSearchQuery(e.target.value))}
              placeholder="Search SAP, Python, Power BI, Full Stack..."
              aria-label="Search courses"
              className="ds-focus-ring w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-surface)] py-2.5 pl-10 pr-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
                className="ds-focus-ring absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="h-4 w-4 text-[var(--accent-cyan)] shrink-0" />
            <label htmlFor="course-sort" className="text-xs font-semibold text-[var(--text-muted)]">
              Sort by:
            </label>
            <select
              id="course-sort"
              value={sortBy}
              onChange={(e) => triggerFilterFeedback(() => setSortBy(e.target.value))}
              className="ds-focus-ring rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm text-[var(--text-primary)] cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="duration">Shortest Duration</option>
              <option value="price">Price: Low to High</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter courses by category"
          className="mb-10 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => triggerFilterFeedback(() => setSelectedCategory(category))}
                className={`ds-focus-ring rounded-full px-4 py-1.5 text-xs font-semibold transition duration-150 cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-cyan)] text-[#0A0F1F] shadow-sm'
                    : 'border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--accent-cyan)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Loading Skeleton / Grid / Empty State */}
        {isFiltering ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="ds-surface-card h-[420px] animate-pulse p-4 space-y-4"
              >
                <div className="h-44 rounded-xl bg-[var(--bg-elevated)]" />
                <div className="h-5 w-2/3 rounded bg-[var(--bg-elevated)]" />
                <div className="h-4 w-full rounded bg-[var(--bg-elevated)]" />
                <div className="h-10 w-full rounded-xl bg-[var(--bg-elevated)]" />
              </div>
            ))}
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="ds-surface-card mx-auto max-w-lg p-10 text-center">
            <p className="ds-h4 mb-2 text-[var(--text-primary)]">No matching courses found</p>
            <p className="mb-5 text-sm text-[var(--text-muted)]">
              Try a different keyword or reset the category filters to browse all programs.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="ds-focus-ring ds-cta-btn px-5 py-2.5 text-sm font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredCourses.map((course, idx) => (
              <CourseCard
                key={course.id}
                course={course}
                index={idx}
                isInView={isInView}
                onQuickView={onSelectCourse}
                onOpenDetail={handleOpenDetail}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
