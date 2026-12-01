import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { CONTACT_INFO, COURSES } from '../data/siteData';

/**
 * Contact & Enquiry section with inline field validation, toast notifications,
 * and thank-you state with WhatsApp handoff.
 */
export default function Contact({ preselectedCourse = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: preselectedCourse,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (preselectedCourse) {
      setFormData((prev) => ({ ...prev, course: preselectedCourse }));
    }
  }, [preselectedCourse]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(t);
  }, [toast]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setToast({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    setErrors({});
    setSubmitted(true);
    setToast({
      type: 'success',
      message: 'Enquiry submitted successfully! Our counselor will contact you soon.',
    });
  };

  const buildWhatsAppUrl = () => {
    const text = `Hello Aadhira Primetech!%0AName: ${encodeURIComponent(
      formData.name || 'Student'
    )}%0APhone: ${encodeURIComponent(formData.phone || '-')}%0ACourse: ${encodeURIComponent(
      formData.course || 'General Enquiry'
    )}%0AMessage: ${encodeURIComponent(formData.message || 'Please share course details.')}`;
    return `${CONTACT_INFO.whatsappHref}?text=${text}`;
  };

  return (
    <section id="contact" className="bg-[var(--bg-canvas)] py-20 lg:py-24">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed top-20 right-4 sm:right-6 z-50 flex max-w-sm items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-2xl backdrop-blur-xl ${
            toast.type === 'success'
              ? 'border-emerald-500/40 bg-[#0F172A]/95 text-emerald-300'
              : 'border-red-500/40 bg-[#0F172A]/95 text-red-300'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
          )}
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="ds-surface-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[#0A0F1F] p-8 sm:p-12 text-white lg:col-span-5">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 20% 80%, rgba(34,211,238,0.14) 0%, transparent 60%)',
                }}
              />

              <div className="relative z-10">
                <span className="ds-caption mb-3 inline-block rounded-full border border-[var(--border-accent)] bg-[var(--accent-cyan-muted)] px-3.5 py-1 text-[var(--accent-cyan)]">
                  Get in Touch
                </span>
                <h2 className="ds-h2 mb-3 text-white">Contact Us</h2>
                <p className="mb-8 text-sm leading-relaxed text-slate-300">
                  We&apos;d love to hear from you. Reach out for course details, batch timings, or
                  free career counseling.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#16203A] text-[#22D3EE]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <strong className="block text-sm font-semibold text-white">Location</strong>
                      <p className="text-sm text-slate-300">{CONTACT_INFO.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#16203A] text-[#22D3EE]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <strong className="block text-sm font-semibold text-white">Phone</strong>
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="ds-focus-ring rounded text-sm text-slate-300 hover:text-[#22D3EE] transition"
                      >
                        {CONTACT_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#16203A] text-[#22D3EE]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <strong className="block text-sm font-semibold text-white">Email</strong>
                      <p className="text-sm text-slate-300">{CONTACT_INFO.email}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="bg-[var(--bg-surface)] p-8 sm:p-12 lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="ds-h3 mb-2 text-[var(--text-primary)]">Enquiry Received!</h3>
                  <p className="mb-6 max-w-md text-sm text-[var(--text-secondary)]">
                    Thank you, <span className="font-semibold">{formData.name || 'Student'}</span>.
                    Our training counselor will reach out to you shortly. You can also connect with
                    us immediately on WhatsApp.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ds-focus-ring inline-flex items-center gap-2 rounded-[10px] bg-[#25d366] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#1fb858]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Continue on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', phone: '', course: '', message: '' });
                      }}
                      className="ds-focus-ring rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        aria-invalid={Boolean(errors.name)}
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        className={`ds-focus-ring w-full rounded-[12px] border bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition ${
                          errors.name
                            ? 'border-red-500'
                            : 'border-[var(--border-strong)] focus:border-[var(--accent-cyan)]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        className={`ds-focus-ring w-full rounded-[12px] border bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition ${
                          errors.email
                            ? 'border-red-500'
                            : 'border-[var(--border-strong)] focus:border-[var(--accent-cyan)]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        required
                        aria-invalid={Boolean(errors.phone)}
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone Number"
                        className={`ds-focus-ring w-full rounded-[12px] border bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition ${
                          errors.phone
                            ? 'border-red-500'
                            : 'border-[var(--border-strong)] focus:border-[var(--accent-cyan)]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-course"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                      >
                        Course Interested In
                      </label>
                      <select
                        id="contact-course"
                        name="course"
                        value={formData.course}
                        onChange={handleChange}
                        className="ds-focus-ring w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] transition focus:border-[var(--accent-cyan)]"
                      >
                        <option value="">Select a Course</option>
                        {COURSES.map((c) => (
                          <option key={c.id} value={c.title}>
                            {c.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Message"
                      className="ds-focus-ring w-full resize-none rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[var(--accent-cyan)]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="ds-focus-ring ds-cta-btn inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-base font-bold cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
