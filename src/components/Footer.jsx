import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Camera,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Send,
  Share2,
} from 'lucide-react';
import { CONTACT_INFO, COURSES } from '../data/siteData';

/**
 * Organized dark-navy footer with quick links, courses, newsletter signup,
 * address/phone/WhatsApp info, and social icons.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNavigate = (path, hash) => {
    if (location.pathname === '/' && hash) {
      const el = document.querySelector(hash);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top, behavior: 'smooth' });
        return;
      }
    }
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[#060B18] pt-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/images/logo.png"
                alt="Aadhira Primetech Logo"
                loading="lazy"
                className="h-10 w-auto object-contain bg-transparent"
              />
              <h4 className="text-xl font-extrabold tracking-tight text-white">
                AADHIRA{' '}
                <span className="bg-gradient-to-r from-[#FF8A00] to-[#FFB020] bg-clip-text text-transparent">
                  PRIMETECH
                </span>
              </h4>
            </div>

            <p className="text-sm leading-relaxed text-slate-400">
              Professional IT Training Institute offering SAP, Python, Power BI, Tally Prime,
              JavaScript and Full Stack Development courses.
            </p>

            {/* Newsletter */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Get Free Career & Batch Alerts
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Subscribed! You&apos;ll receive upcoming batch schedules.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} noValidate>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      aria-label="Email for batch alerts"
                      className="ds-focus-ring w-full rounded-[10px] border border-white/10 bg-[#0A0F1F] px-3 py-2 text-xs text-white placeholder:text-slate-500"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="ds-focus-ring ds-cta-btn inline-flex shrink-0 items-center justify-center px-3.5 py-2 text-xs font-bold cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {newsletterError && (
                    <p className="mt-1.5 text-xs text-red-400">{newsletterError}</p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h5 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h5>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', path: '/', hash: '#home' },
                { label: 'About', path: '/about', hash: '#about' },
                { label: 'Courses', path: '/courses', hash: '#courses' },
                { label: 'Placements', path: '/placements', hash: '#placements' },
                { label: 'Contact', path: '/contact', hash: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(link.path, link.hash);
                    }}
                    className="ds-focus-ring inline-flex items-center gap-1.5 rounded text-sm text-slate-400 transition hover:translate-x-1 hover:text-cyan-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div className="lg:col-span-3">
            <h5 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Popular Courses
            </h5>
            <ul className="space-y-2.5">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <a
                    href={`/courses/${course.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/courses/${course.id}`);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="ds-focus-ring inline-flex items-center gap-1.5 rounded text-sm text-slate-400 transition hover:translate-x-1 hover:text-cyan-400"
                  >
                    {course.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3 space-y-4">
            <h5 className="text-sm font-bold uppercase tracking-wider text-white">
              Reach Us
            </h5>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>{CONTACT_INFO.location}</span>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="ds-focus-ring inline-flex items-center gap-2.5 rounded hover:text-cyan-400 transition"
                >
                  <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>{CONTACT_INFO.email}</span>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-focus-ring inline-flex items-center gap-2.5 rounded text-emerald-400 hover:text-emerald-300 transition"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp Support</span>
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="#contact"
                aria-label="Facebook"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('/contact', '#contact');
                }}
                className="ds-focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-400"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="ds-focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-400"
              >
                <Camera className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                aria-label="LinkedIn"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('/contact', '#contact');
                }}
                className="ds-focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-400"
              >
                <Briefcase className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                aria-label="YouTube"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('/contact', '#contact');
                }}
                className="ds-focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-400"
              >
                <Play className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-slate-500">
          <p>&copy; {year} Aadhira Primetech. All Rights Reserved.</p>
          <p>Empowering Tech Careers in Tamil Nadu & Beyond</p>
        </div>
      </div>
    </footer>
  );
}
