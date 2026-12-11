import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { type PortfolioContent, type SectionId, SHARED_PROFILE } from '../data/profile';

interface HeaderProps {
  activeSection: SectionId;
  nav: PortfolioContent['nav'];
  copy: PortfolioContent['header'];
}

export function Header({ activeSection, nav, copy }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200/80 bg-[#F8F9FB]/85 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-6 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-base font-bold tracking-tight text-slate-950 transition-colors duration-150 hover:text-accent"
        >
          {SHARED_PROFILE.brand}
        </a>

        <nav aria-label={copy.primaryNavLabel} className="hidden items-center gap-7 md:flex">
          {nav.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm transition-colors duration-150 ${
                  isActive
                    ? 'font-semibold text-slate-950'
                    : 'font-normal text-slate-600 hover:text-slate-950'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-accent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center">
          <a
            href="#contact"
            className="hidden h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-accent px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover md:inline-flex"
          >
            {copy.cta}
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? copy.closeMenuLabel : copy.openMenuLabel}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors duration-150 hover:bg-slate-100 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-slate-200 bg-[#F8F9FB] px-6 pb-6 pt-3 shadow-lg md:hidden"
          >
            <nav aria-label={copy.mobileNavLabel} className="flex flex-col divide-y divide-slate-200/80">
              {nav.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-11 items-center text-base transition-colors duration-150 ${
                      isActive
                        ? 'font-semibold text-accent'
                        : 'font-normal text-slate-700 hover:text-slate-950'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 flex h-11 w-full items-center justify-center whitespace-nowrap rounded-lg bg-accent px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover"
            >
              {copy.cta}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
