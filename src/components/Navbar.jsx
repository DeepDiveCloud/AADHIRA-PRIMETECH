import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Braces,
  Calculator,
  ChevronDown,
  Code2,
  Database,
  Globe,
  Layers,
  Menu,
  Moon,
  Sun,
  Terminal,
  TrendingUp,
  X,
} from 'lucide-react';
import { COURSE_DROPDOWN_ITEMS, NAV_LINKS } from '../data/siteData';
import { useTheme } from '../context/ThemeContext';

const DROPDOWN_ICONS = {
  Database,
  Layers,
  TrendingUp,
  Terminal,
  Code2,
  Braces,
  BarChart3,
  Calculator,
  Globe,
};

/**
 * Sticky glassmorphic navigation bar with Courses mega-dropdown,
 * dark/light theme switcher, and accessible mobile drawer.
 */
export default function Navbar({ onSelectCourse }) {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      if (location.pathname !== '/') return;
      const scrollPos = window.scrollY + 130;
      const sectionIds = ['home', 'courses', 'about', 'placements', 'testimonials', 'contact'];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkNavigation = (link) => {
    setMobileOpen(false);
    setDropdownOpen(false);

    if (location.pathname === '/' && link.href.startsWith('#')) {
      const target = document.querySelector(link.href);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top, behavior: 'smooth' });
        return;
      }
    }

    if (link.path && link.path !== '/#testimonials') {
      navigate(link.path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        const target = document.querySelector(link.href);
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 80);
    }
  };

  const handleCourseItemClick = (courseId) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    if (onSelectCourse) {
      onSelectCourse(courseId);
    } else {
      navigate(`/courses/${courseId}`);
    }
  };

  const isLinkActive = (link) => {
    if (location.pathname === '/courses' || location.pathname.startsWith('/courses/')) {
      return link.id === 'courses';
    }
    if (location.pathname === '/about') return link.id === 'about';
    if (location.pathname === '/placements') return link.id === 'placements';
    if (location.pathname === '/contact') return link.id === 'contact';
    return location.pathname === '/' && activeSection === link.id;
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-200 ${
        scrolled
          ? 'ds-glass py-2.5 shadow-[0_8px_32px_rgba(2,6,23,0.45)] border-b border-[var(--border-subtle)]'
          : 'bg-[var(--bg-canvas)]/70 backdrop-blur-md py-3.5 border-b border-[var(--border-subtle)]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Transparent Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="ds-focus-ring flex items-center gap-2.5 rounded-lg py-1 pr-2 font-extrabold text-lg sm:text-xl tracking-tight"
        >
          <img
            src="/assets/images/logo.png"
            alt="Aadhira Primetech Logo"
            className="h-10 sm:h-11 w-auto object-contain bg-transparent drop-shadow-[0_2px_8px_rgba(34,211,238,0.25)]"
          />
          <span className="text-[var(--text-primary)]">
            AADHIRA{' '}
            <span className="bg-gradient-to-r from-[#FF8A00] to-[#FFB020] bg-clip-text text-transparent">
              PRIMETECH
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link);
            if (link.hasDropdown) {
              return (
                <div
                  key={link.id}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    onClick={() => handleLinkNavigation(link)}
                    className={`ds-focus-ring relative flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'text-[var(--accent-cyan)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--accent-cyan)]'
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                    <span
                      className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-[var(--accent-cyan)] transition-all duration-200 ${
                        active ? 'w-3/4 opacity-100' : 'w-0 opacity-0'
                      }`}
                    />
                  </button>

                  {/* Mega-dropdown */}
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[520px] transition-all duration-200 ${
                      dropdownOpen
                        ? 'opacity-100 visible translate-y-0'
                        : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                    }`}
                  >
                    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 p-4 shadow-2xl backdrop-blur-xl">
                      <div className="mb-3 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
                        <span className="ds-caption text-[var(--accent-cyan)]">
                          Job-Oriented Courses
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setDropdownOpen(false);
                            navigate('/courses');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="ds-focus-ring inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] cursor-pointer"
                        >
                          View All Courses
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {COURSE_DROPDOWN_ITEMS.map((item) => {
                          const Icon = DROPDOWN_ICONS[item.icon] || Code2;
                          return (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() => handleCourseItemClick(item.courseId)}
                              className="ds-focus-ring group flex items-start gap-3 rounded-xl p-2.5 text-left transition-colors duration-150 hover:bg-[var(--accent-cyan-muted)] cursor-pointer"
                            >
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-cyan)] transition-colors group-hover:border-[var(--border-accent)]">
                                <Icon className="h-4 w-4" />
                              </span>
                              <div>
                                <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)]">
                                  {item.label}
                                </div>
                                <div className="text-xs text-[var(--text-muted)]">
                                  {item.description}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkNavigation(link);
                }}
                className={`ds-focus-ring relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  active
                    ? 'text-[var(--accent-cyan)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--accent-cyan)]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-[var(--accent-cyan)] transition-all duration-200 ${
                    active ? 'w-3/4 opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="ds-focus-ring flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--accent-cyan)] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkNavigation({ href: '#contact', path: '/contact', id: 'contact' });
            }}
            className="ds-focus-ring ds-cta-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold"
          >
            Enquire Now
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="ds-focus-ring flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="ds-focus-ring flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/98 backdrop-blur-xl px-4 py-5 shadow-2xl max-h-[82vh] overflow-y-auto">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link);
              return (
                <div key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkNavigation(link);
                    }}
                    className={`ds-focus-ring block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      active
                        ? 'bg-[var(--accent-cyan-muted)] text-[var(--accent-cyan)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                    }`}
                  >
                    {link.label}
                  </a>
                  {link.hasDropdown && (
                    <div className="mt-1 ml-3 grid grid-cols-2 gap-1.5 border-l border-[var(--border-subtle)] pl-3 py-1">
                      {COURSE_DROPDOWN_ITEMS.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => handleCourseItemClick(item.courseId)}
                          className="ds-focus-ring rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--accent-cyan)] cursor-pointer"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkNavigation({ href: '#contact', path: '/contact', id: 'contact' });
              }}
              className="ds-focus-ring ds-cta-btn mt-3 px-5 py-3 text-center text-sm font-bold"
            >
              Enquire Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
