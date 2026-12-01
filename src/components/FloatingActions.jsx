import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

/**
 * Floating WhatsApp quick-chat button and scroll-to-top control.
 */
export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <button
        type="button"
        aria-label="Scroll back to top"
        onClick={scrollToTop}
        className={`ds-focus-ring fixed bottom-24 right-5 sm:right-7 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-accent)] bg-[var(--bg-elevated)] text-[var(--accent-cyan)] shadow-lg backdrop-blur-md transition-all duration-200 hover:-translate-y-1 cursor-pointer ${
          showTop ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-3'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      <a
        href={CONTACT_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Aadhira Primetech on WhatsApp"
        className="ds-focus-ring fixed bottom-6 right-5 sm:right-7 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#25d366] to-[#128c7e] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition duration-200 hover:scale-110 hover:-translate-y-1"
      >
        <span className="pointer-events-none absolute -inset-1 rounded-full border-2 border-[#25d366]/50 animate-pulse-ring" />
        <MessageCircle className="h-7 w-7 relative z-10" />
      </a>
    </>
  );
}
