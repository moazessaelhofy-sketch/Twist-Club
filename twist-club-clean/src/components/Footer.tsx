import type { MouseEvent } from 'react';
import { Facebook, Instagram, Linkedin, Mail } from 'lucide-react';

interface FooterLink {
  label: string;
  href: string;
}

interface SocialLink {
  name: string;
  href: string;
  icon: typeof Facebook;
}

const QUICK_LINKS: FooterLink[] = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'من نحن', href: '#about' },
  { label: 'التيمات', href: '#teams' },
  { label: 'ليه تنضم لينا؟', href: '#why-join' },
  { label: 'انضم لينا', href: '#join' },
];

const TEAM_NAMES: string[] = [
  'OC — Operations & Logistics',
  'PR — Public Relations',
  'SM — Social Media & Marketing',
  'HR — Human Resources',
];

const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Facebook', href: '#', icon: Facebook },
  { name: 'Instagram', href: '#', icon: Instagram },
  { name: 'LinkedIn', href: '#', icon: Linkedin },
];

/**
 * Footer component for the TWIST CLUB website featuring club bio, quick navigation,
 * committee directory, social links, email contact, and copyright bar.
 */
export default function Footer() {
  const handleSectionScroll = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();

    if (href === '#') return;

    const target = document.getElementById(href.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer
      dir="rtl"
      className="bg-[#080B09] border-t border-white/10 font-cairo text-[#A0AAA4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Main Footer Grid: Stacked on mobile, 2 columns on tablet, multi-column on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          {/* Column 1 - About */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#hero"
              onClick={(e) => handleSectionScroll(e, '#hero')}
              className="inline-flex items-center gap-3.5 group"
            >
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="شعار TWIST CLUB"
                className="h-12 w-12 object-contain rounded-xl bg-white p-1 ring-1 ring-white/15 shadow-[0_0_18px_rgba(32,184,117,0.18)] transition-transform duration-300 group-hover:scale-105"
              />
              <span
                dir="ltr"
                className="text-xl font-extrabold tracking-wider text-[#F5F7F5]"
              >
                TWIST <span className="text-[#20B875]">CLUB</span>
              </span>
            </a>

            <p className="text-sm sm:text-base leading-relaxed text-[#A0AAA4] max-w-sm">
              مجتمع طلابي تابع لقسم الغزل والنسيج بجامعة برج العرب التكنولوجية، هدفنا خلق تجربة جامعية مختلفة.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-bold text-[#F5F7F5] mb-5">روابط سريعة</h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleSectionScroll(e, link.href)}
                    className="inline-block text-sm sm:text-base text-[#A0AAA4] hover:text-[#20B875] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Teams */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-bold text-[#F5F7F5] mb-5">التيمات</h3>
            <ul className="space-y-3">
              {TEAM_NAMES.map((team) => (
                <li key={team}>
                  <a
                    href="#teams"
                    onClick={(e) => handleSectionScroll(e, '#teams')}
                    className="inline-block text-sm text-[#A0AAA4] hover:text-[#20B875] transition-colors duration-300"
                  >
                    <span dir="ltr" className="inline-block font-medium">
                      {team}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Social & Contact */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-lg font-bold text-[#F5F7F5]">تواصل معنا</h3>

            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  onClick={(e) => handleSectionScroll(e, href)}
                  aria-label={name}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary/20 border border-white/5 hover:border-primary/40 flex items-center justify-center text-[#F5F7F5] hover:text-[#20B875] transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            <div>
              <a
                href="mailto:twist.club@example.com"
                className="inline-flex items-center gap-3 text-sm text-[#A0AAA4] hover:text-[#20B875] transition-colors duration-300 group"
              >
                <span className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-primary/20 flex items-center justify-center text-[#F5F7F5] group-hover:text-[#20B875] transition-colors duration-300 shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <span dir="ltr" className="tracking-wide">
                  twist.club@example.com
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-[#A0AAA4]">
            <span dir="ltr" className="inline-block">
              © 2026 TWIST CLUB.
            </span>{' '}
            جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
