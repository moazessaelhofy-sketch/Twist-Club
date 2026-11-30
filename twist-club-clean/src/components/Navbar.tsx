import { useState, useEffect, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'من نحن', href: '#about' },
  { label: 'التيمات', href: '#teams' },
  { label: 'ليه تنضم لينا؟', href: '#why-join' },
  { label: 'تواصل معنا', href: '#join' },
];

/**
 * Fixed top navigation bar for TWIST CLUB with RTL layout, scroll-reactive
 * glassmorphism background, right-to-left animated underlines, and an
 * animated full-screen mobile drawer.
 */
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobileMenuOpen]);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();

    // Release scroll lock immediately so scrollIntoView operates smoothly when closing mobile menu.
    document.body.style.overflow = '';
    setIsMobileMenuOpen(false);

    const target = document.getElementById(href.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        dir="rtl"
        className={`sticky top-0 z-50 w-full font-cairo transition-all duration-300 ${
          isScrolled
            ? 'bg-dark/80 backdrop-blur-md border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="التنقل الرئيسي"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4"
        >
          {/* Right side (RTL start): Club Logo & Name */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-3 group shrink-0 focus:outline-none"
          >
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="شعار TWIST CLUB"
              className="h-10 w-10 object-contain rounded-lg bg-white p-0.5 ring-1 ring-white/15 shadow-sm transition-transform duration-300 group-hover:scale-105"
            />
            <span
              dir="ltr"
              className="text-lg sm:text-xl font-extrabold tracking-wider text-light transition-colors duration-300"
            >
              TWIST <span className="text-primary">CLUB</span>
            </span>
          </a>

          {/* Left side (Desktop): Navigation Links + Far-left CTA Button */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <ul className="flex items-center gap-5 lg:gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="group relative py-2 text-sm lg:text-base font-semibold text-light/85 hover:text-light transition-colors duration-300 whitespace-nowrap"
                  >
                    <span>{link.label}</span>
                    {/* Animated green underline growing from right to left for RTL */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 h-[2px] w-full origin-right scale-x-0 rounded-full bg-gradient-to-l from-primary-light via-primary to-primary-dark transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="https://chat.whatsapp.com/KxcYGcT5KuK65PTdeprPDt?s=cl&p=a&iam=2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl font-bold text-sm lg:text-base text-white bg-gradient-to-l from-primary-dark to-primary shadow-[0_0_20px_rgba(32,184,117,0.3)] hover:shadow-[0_0_30px_rgba(32,184,117,0.55)] hover:brightness-110 active:scale-95 transition-all duration-300 whitespace-nowrap shrink-0"
            >
              انضم لينا
            </a>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="فتح القائمة"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 bg-white/[0.04] text-light hover:text-primary hover:border-primary/40 transition-colors duration-300"
          >
            <Menu className="w-6 h-6" />
          </button>
        </nav>
      </header>

      {/* Full-Screen Mobile Menu Overlay (sibling of sticky header so backdrop-filter never clips fixed positioning) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation-menu"
            dir="rtl"
            role="dialog"
            aria-modal="true"
            aria-label="القائمة الرئيسية"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-[60] md:hidden flex flex-col justify-between bg-dark/95 backdrop-blur-lg font-cairo"
          >
            {/* Mobile Overlay Top Bar */}
            <div className="h-[72px] px-4 sm:px-6 flex items-center justify-between border-b border-white/10">
              <a
                href="#hero"
                onClick={(e) => handleLinkClick(e, '#hero')}
                className="flex items-center gap-3"
              >
                <img
                  src={`${import.meta.env.BASE_URL}logo.png`}
                  alt="شعار TWIST CLUB"
                  className="h-10 w-10 object-contain rounded-lg bg-white p-0.5 ring-1 ring-white/15"
                />
                <span
                  dir="ltr"
                  className="text-lg font-extrabold tracking-wider text-light"
                >
                  TWIST <span className="text-primary">CLUB</span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="إغلاق القائمة"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 bg-white/[0.04] text-light hover:text-primary hover:border-primary/40 transition-colors duration-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Centered Navigation Links */}
            <motion.ul
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex flex-col items-center justify-center gap-6 px-6"
            >
              {NAV_LINKS.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.28,
                    delay: 0.05 + index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="group relative inline-block py-2 text-2xl font-bold text-light hover:text-primary transition-colors duration-300"
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 h-[2px] w-full origin-right scale-x-0 rounded-full bg-gradient-to-l from-primary-light via-primary to-primary-dark transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />
                  </a>
                </motion.li>
              ))}
            </motion.ul>

            {/* Bottom CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              className="px-6 pb-10 pt-4 w-full max-w-sm mx-auto"
            >
              <a
                href="https://chat.whatsapp.com/KxcYGcT5KuK65PTdeprPDt?s=cl&p=a&iam=2"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  document.body.style.overflow = '';
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center justify-center w-full py-3.5 rounded-xl font-bold text-lg text-white bg-gradient-to-l from-primary-dark to-primary shadow-[0_0_24px_rgba(32,184,117,0.35)] hover:shadow-[0_0_32px_rgba(32,184,117,0.55)] active:scale-95 transition-all duration-300"
              >
                انضم لينا
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
