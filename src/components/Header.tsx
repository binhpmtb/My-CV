import { Globe, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import {
  SHARED_PROFILE,
  type Locale,
  type PortfolioContent,
  type SectionId,
} from '../data/profile';

interface HeaderProps {
  activeSection: SectionId | null;
  locale: Locale;
  onToggleLocale: () => void;
  nav: PortfolioContent['nav'];
  copy: PortfolioContent['header'];
  languageSwitch: PortfolioContent['languageSwitch'];
}

export function Header({
  activeSection,
  locale,
  onToggleLocale,
  nav,
  copy,
  languageSwitch,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-silver/45 bg-white/95 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-4 lg:px-8">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-[17px] font-bold leading-[1.2] tracking-tight text-black transition-colors duration-150 hover:text-accent"
        >
          <span
            aria-hidden="true"
            className="relative inline-flex h-4 w-4 shrink-0 items-start justify-start rounded-[2px] border-[1.5px] border-black p-[2px]"
          >
            <span className="h-1.5 w-1.5 bg-accent" />
          </span>
          {SHARED_PROFILE.brand}
        </a>

        <nav
          aria-label={copy.primaryNavLabel}
          className="hidden items-center gap-3.5 md:flex lg:gap-7"
        >
          {nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex h-16 shrink-0 items-center whitespace-nowrap text-[14px] font-medium leading-[1.2] transition-colors duration-150 lg:text-[15px] ${
                  isActive ? 'text-black' : 'text-[#374151] hover:text-black'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 460, damping: 38 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 lg:gap-2.5">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={languageSwitch.ariaLabel}
            className="font-mono-tech inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[4px] border border-silver/65 bg-white px-2.5 text-[14px] font-medium leading-none transition-colors duration-150 hover:border-black lg:px-3"
          >
            <Globe className="h-3.5 w-3.5 text-[#374151]" aria-hidden="true" />
            <span className={locale === 'vi' ? 'text-accent' : 'font-normal text-ink-muted'}>
              VI
            </span>
            <span className="font-normal text-silver" aria-hidden="true">
              /
            </span>
            <span className={locale === 'en' ? 'text-accent' : 'font-normal text-ink-muted'}>
              EN
            </span>
          </button>

          <a
            href="#contact"
            className="hidden h-10 shrink-0 items-center whitespace-nowrap rounded-[4px] bg-accent px-3.5 text-[14px] font-medium leading-none text-white transition-colors duration-150 hover:bg-accent-hover sm:inline-flex lg:px-4 lg:text-[15px]"
          >
            {copy.cta}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? copy.closeMenuLabel : copy.openMenuLabel}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-silver/65 bg-white text-black transition-colors duration-150 hover:border-black md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label={copy.mobileNavLabel}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-silver/40 bg-white px-5 pb-5 pt-2 shadow-lg md:hidden"
          >
            <ul className="divide-y divide-silver/25">
              {nav.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-11 items-center justify-between py-2.5 text-[16px] font-medium leading-[1.3] transition-colors duration-150 ${
                        isActive ? 'text-accent' : 'text-ink-body hover:text-black'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-[4px] bg-accent px-4 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-accent-hover"
            >
              {copy.cta}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
