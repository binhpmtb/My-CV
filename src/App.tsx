import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Globe,
  Printer,
} from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { CircuitDivider, HeroCircuitBg } from './components/CircuitGraphics';
import { DetailModal, type ModalTarget } from './components/DetailModal';
import { Header } from './components/Header';
import { PortraitPanel } from './components/PortraitPanel';
import {
  CONTENT,
  SHARED_PROFILE,
  type ExperienceCategoryId,
  type SectionId,
  type TimelineCategoryId,
} from './data/profile';
import { useCopyText } from './hooks/useCopyText';
import { useLocale } from './hooks/useLocale';

const SECTION_IDS: SectionId[] = ['about', 'experience', 'research', 'skills', 'timeline'];

export function App() {
  const { locale, toggleLocale } = useLocale();
  const { copiedKey, copy } = useCopyText(2000);
  const t = CONTENT[locale];

  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [expFilter, setExpFilter] = useState<ExperienceCategoryId>('all');
  const [timelineFilter, setTimelineFilter] = useState<TimelineCategoryId>('all');
  const [modalTarget, setModalTarget] = useState<ModalTarget>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      if (window.scrollY < 140) {
        setActiveSection(null);
        return;
      }

      const contactEl = document.getElementById('contact');
      if (contactEl && contactEl.getBoundingClientRect().top <= 180) {
        setActiveSection(null);
        return;
      }

      const triggerOffset = 168;
      const minVisibleBottom = 96;
      let current: SectionId | null = null;

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= triggerOffset && rect.bottom > minVisibleBottom) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('hashchange', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, []);

  const filteredExperience = useMemo(
    () =>
      expFilter === 'all'
        ? t.experience.items
        : t.experience.items.filter((item) => item.category === expFilter),
    [expFilter, t.experience.items],
  );

  const filteredTimeline = useMemo(
    () =>
      timelineFilter === 'all'
        ? t.timeline.items
        : t.timeline.items.filter((item) => item.category === timelineFilter),
    [timelineFilter, t.timeline.items],
  );

  const handleCloseModal = useCallback(() => {
    setModalTarget(null);
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const toastMessage = useMemo(() => {
    if (!copiedKey) return null;
    if (copiedKey.endsWith(':error')) return t.toast.copyFailed;
    if (copiedKey === 'hero-email' || copiedKey === 'contact-email') return t.toast.emailCopied;
    if (copiedKey === 'contact-phone') return t.toast.phoneCopied;
    return t.toast.citationCopied;
  }, [copiedKey, t.toast]);

  const toastIsError = copiedKey?.endsWith(':error') ?? false;
  const heroEmailCopied = copiedKey === 'hero-email';
  const heroEmailError = copiedKey === 'hero-email:error';
  const pubCitationCopied = copiedKey === 'pub-ieee';
  const pub = t.research.publication;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[17px] font-normal leading-[1.6] text-ink-body antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-accent focus:px-4 focus:py-2 focus:text-[15px] focus:font-medium focus:text-white print:hidden"
        >
          {t.skipToContent}
        </a>

        <Header
          activeSection={activeSection}
          locale={locale}
          onToggleLocale={toggleLocale}
          nav={t.nav}
          copy={t.header}
          languageSwitch={t.languageSwitch}
        />

        <main id="main-content">
          {/* HERO */}
          <section
            id="top"
            className="on-dark hero-vlsi-grid relative overflow-hidden border-b border-silver/30 bg-black text-white print:border-slate-300 print:bg-white print:text-black"
          >
            <HeroCircuitBg />

            <div className="relative mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10 lg:py-12 print:px-0 print:py-0 print:pb-6">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 print:grid-cols-12 print:gap-6">
                <div className="min-w-0 lg:col-span-8 print:col-span-8">
                  <p className="font-mono-tech text-[14px] font-normal leading-[1.45] text-silver print:text-ink-muted">
                    {t.hero.city} · {t.hero.availability}
                  </p>

                  <h1 className="mt-3 whitespace-nowrap font-display text-[clamp(27px,7.5vw,58px)] font-bold leading-[1.2] tracking-[-0.025em] text-white lg:text-[clamp(44px,5.2vw,64px)] print:text-[26pt] print:text-black">
                    {SHARED_PROFILE.name}
                  </h1>

                  <p className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span
                      aria-hidden="true"
                      className="inline-block h-[2px] w-6 shrink-0 bg-accent"
                    />
                    <span className="font-mono-tech text-[14px] font-medium leading-[1.45] text-white sm:text-[15px] print:text-black">
                      {t.hero.roleTrack}
                    </span>
                    <span className="font-mono-tech text-[14px] font-normal leading-[1.45] text-silver print:text-ink-muted">
                      · {t.hero.roleTrackNote}
                    </span>
                  </p>

                  <p className="mt-4 max-w-xl text-[17px] font-normal leading-[1.6] text-[#d4d8dc] print:text-ink-body">
                    {t.hero.majorPrefix}
                    <strong className="font-medium text-white print:text-black">
                      {t.hero.majorHighlight}
                    </strong>
                    {t.hero.majorSuffix}
                  </p>

                  <p className="mt-2 max-w-xl text-[17px] font-normal leading-[1.6] text-[#d4d8dc] print:text-ink-body">
                    {t.hero.ledeBeforeCamera}
                    <strong className="font-medium text-white print:text-black">
                      {t.hero.ledeCamera}
                    </strong>
                    {t.hero.ledeAfterCamera}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
                    <button
                      type="button"
                      onClick={() => copy('hero-email', SHARED_PROFILE.email)}
                      className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-[4px] bg-accent px-5 text-[15px] font-medium leading-none text-white transition-colors duration-150 hover:bg-accent-hover"
                    >
                      {heroEmailCopied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          {t.hero.emailCopied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          {heroEmailError ? t.hero.copyFailed : t.hero.copyEmail}
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handlePrint}
                      className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-[4px] border border-silver/65 bg-transparent px-4 text-[15px] font-medium leading-none text-white transition-colors duration-150 hover:border-white hover:bg-white/10"
                    >
                      <FileDown className="h-4 w-4" aria-hidden="true" />
                      {t.hero.savePdf}
                    </button>

                    <a
                      href={SHARED_PROFILE.facebookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 shrink-0 items-center gap-1 whitespace-nowrap px-2 text-[15px] font-medium leading-none text-[#d4d8dc] underline decoration-silver/55 underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-white"
                    >
                      Facebook
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="font-mono-tech hidden text-[14px] font-normal leading-[1.5] text-ink-body print:mt-3 print:block">
                    {SHARED_PROFILE.email} · {SHARED_PROFILE.phoneDisplay} ·{' '}
                    {SHARED_PROFILE.facebookDisplay}
                  </p>
                </div>

                <div className="lg:col-span-4 print:col-span-4">
                  <PortraitPanel copy={t.portrait} />
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-silver/30 pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 print:mt-6 print:grid-cols-4 print:border-slate-300 print:pt-4">
                {t.proofHighlights.map((item) => (
                  <a key={item.value} href={item.href} className="group block">
                    <p className="font-mono-tech text-[14px] font-medium leading-[1.4] text-white underline-offset-4 group-hover:underline group-hover:decoration-silver print:text-black">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[14px] font-normal leading-[1.5] text-silver print:text-ink-muted">
                      {item.label}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* 01 · ABOUT */}
          <section id="about" className="bg-white py-16 sm:py-20 print:py-8">
            <div className="mx-auto max-w-6xl px-5 sm:px-8 print:px-0">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <p className="font-mono-tech text-[14px] font-medium leading-[1.45] text-accent">
                    01 · {t.about.label}
                  </p>
                  <h2 className="mt-2 font-display text-[32px] font-bold leading-[1.2] tracking-[-0.015em] text-black">
                    {t.about.heading}
                  </h2>

                  <dl className="mt-7 divide-y divide-silver/35 border-y border-silver/45">
                    {t.about.facts.map((fact) => (
                      <div key={fact.label} className="py-3">
                        <dt className="font-mono-tech text-[14px] font-normal leading-[1.45] text-ink-muted">
                          {fact.label}
                        </dt>
                        <dd className="num-tabular mt-0.5 text-[17px] font-medium leading-[1.45] text-black">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="lg:col-span-8">
                  <div className="space-y-4 text-[17px] font-normal leading-[1.6] text-ink-body">
                    {t.about.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="chip-card mt-8 p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h3 className="font-display text-[22px] font-bold leading-[1.2] text-black">
                        {t.about.education.institution}
                      </h3>
                      <span className="font-mono-tech shrink-0 text-[14px] font-normal leading-[1.4] text-ink-muted">
                        {t.about.education.period}
                      </span>
                    </div>
                    <p className="mt-2 text-[17px] font-medium leading-[1.5] text-ink-body">
                      {t.about.education.program}
                    </p>
                    <p className="text-[17px] font-normal leading-[1.6] text-ink-muted">
                      {t.about.education.faculty}
                    </p>

                    <p className="font-mono-tech mt-6 text-[14px] font-medium leading-[1.45] text-ink-muted">
                      {t.about.education.courseworkLabel}
                    </p>
                    <ul className="mt-2 grid grid-cols-1 border-t border-silver/35 text-[17px] font-normal leading-[1.6] text-ink-body sm:grid-cols-2">
                      {t.about.education.coursework.map((course) => (
                        <li
                          key={course}
                          className="border-b border-silver/30 py-2.5 sm:odd:pr-6 sm:even:pl-6"
                        >
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <CircuitDivider from="white" to="subtle" />

          {/* 02 · EXPERIENCE TIMELINE */}
          <section
            id="experience"
            className="bg-surface-subtle py-16 sm:py-20 print:bg-white print:py-8"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8 print:px-0">
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="font-mono-tech text-[14px] font-medium leading-[1.45] text-accent">
                    02 · {t.experience.label}
                  </p>
                  <h2 className="mt-2 font-display text-[32px] font-bold leading-[1.2] tracking-[-0.015em] text-black">
                    {t.experience.heading}
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label={t.experience.filterAriaLabel}
                  className="inline-flex flex-wrap items-center gap-1 self-start rounded-[4px] border border-silver/50 bg-white p-1 md:self-auto print:hidden"
                >
                  {t.experience.filters.map((filter) => {
                    const active = expFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setExpFilter(filter.id)}
                        className={`min-h-9 rounded-[3px] px-3 py-1.5 text-[14px] font-medium leading-[1.25] transition-colors duration-150 ${
                          active ? 'bg-black text-white' : 'text-ink-muted hover:text-black'
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="relative mt-10 pl-7 sm:pl-11">
                {/* Vertical circuit trace rail */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 left-[7px] top-4 w-[1px] bg-silver/80 sm:left-[9px] print:bg-slate-300"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2.5 left-[4px] h-[1px] w-[7px] bg-silver/80 sm:left-[6px] print:hidden"
                />

                <ol className="space-y-6">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {filteredExperience.map((entry) => (
                      <motion.li
                        key={entry.id}
                        layout="position"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="relative"
                      >
                        {/* Hollow circular via node */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-7 top-6 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 bg-surface-subtle sm:-left-11 sm:h-[19px] sm:w-[19px] print:bg-white ${
                            entry.isFeatured ? 'border-accent' : 'border-silver'
                          }`}
                        >
                          {entry.isFeatured && (
                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                          )}
                        </span>

                        {/* Horizontal routing branch stub */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[13px] top-[31px] h-[1px] w-[13px] sm:-left-[25px] sm:top-[33px] sm:w-[25px] print:hidden ${
                            entry.isFeatured ? 'bg-accent/70' : 'bg-silver/80'
                          }`}
                        />

                        <article
                          className={`chip-card chip-card-interactive p-5 sm:p-6 ${
                            entry.isFeatured ? 'chip-card-featured' : ''
                          }`}
                        >
                          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                            <p
                              className={`font-mono-tech text-[14px] font-medium leading-[1.45] ${
                                entry.isFeatured ? 'text-accent' : 'text-ink-muted'
                              }`}
                            >
                              {entry.isFeatured
                                ? `${t.experience.featuredLabel} · ${t.experience.currentLabel}`
                                : entry.isCurrent
                                  ? `${entry.categoryLabel} · ${t.experience.currentLabel}`
                                  : entry.categoryLabel}
                            </p>
                            <p className="font-mono-tech shrink-0 text-[14px] font-normal leading-[1.45] text-ink-muted">
                              {entry.period}
                            </p>
                          </div>

                          <h3 className="mt-2 font-display text-[22px] font-bold leading-[1.2] text-black">
                            {entry.role}
                          </h3>
                          <p className="mt-1.5 text-[17px] font-medium leading-[1.5] text-ink-muted">
                            {entry.organization}
                          </p>

                          <ul className="mt-4 space-y-2.5 text-[17px] font-normal leading-[1.6] text-ink-body">
                            {entry.highlights.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className={`mt-[11px] h-1.5 w-1.5 shrink-0 ${
                                    entry.isFeatured ? 'bg-accent' : 'bg-silver'
                                  }`}
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </article>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ol>
              </div>
            </div>
          </section>

          <CircuitDivider from="subtle" to="white" flip />

          {/* 03 · RESEARCH & AWARDS */}
          <section id="research" className="bg-white py-16 sm:py-20 print:py-8">
            <div className="mx-auto max-w-6xl px-5 sm:px-8 print:px-0">
              <p className="font-mono-tech text-[14px] font-medium leading-[1.45] text-accent">
                03 · {t.research.label}
              </p>
              <h2 className="mt-2 font-display text-[32px] font-bold leading-[1.2] tracking-[-0.015em] text-black">
                {t.research.heading}
              </h2>

              <article className="chip-card chip-card-featured mt-8 p-6 sm:p-8">
                <p className="font-mono-tech text-[14px] font-medium leading-[1.5] text-accent">
                  {pub.projectTitle} · {pub.code} · {pub.period} · {pub.rating}
                </p>
                <h3 className="mt-3 max-w-4xl font-display text-[22px] font-bold leading-[1.2] tracking-tight text-black text-balance">
                  {pub.paperTitle}
                </h3>
                <p className="font-mono-tech mt-2.5 text-[14px] font-normal leading-[1.5] text-ink-muted">
                  {pub.publisher} · {pub.indexing}
                </p>

                <dl className="mt-6 grid grid-cols-1 divide-y divide-silver/35 border-y border-silver/45 sm:grid-cols-2 sm:divide-y-0">
                  <div className="py-4 sm:border-b sm:border-r sm:border-silver/35 sm:pr-6">
                    <dt className="font-mono-tech text-[14px] font-medium leading-[1.45] text-ink-muted">
                      {t.research.problemLabel}
                    </dt>
                    <dd className="mt-1.5 text-[17px] font-normal leading-[1.6] text-ink-body">
                      {pub.problem}
                    </dd>
                  </div>

                  <div className="py-4 sm:border-b sm:border-silver/35 sm:pl-6">
                    <dt className="font-mono-tech text-[14px] font-medium leading-[1.45] text-ink-muted">
                      {t.research.roleLabel}
                    </dt>
                    <dd className="mt-1.5 text-[17px] font-normal leading-[1.6] text-ink-body">
                      {pub.role}
                    </dd>
                  </div>

                  <div className="py-4 sm:border-r sm:border-silver/35 sm:pr-6">
                    <dt className="font-mono-tech text-[14px] font-medium leading-[1.45] text-ink-muted">
                      {t.research.toolsLabel}
                    </dt>
                    <dd
                      className={`mt-1.5 text-[17px] font-normal leading-[1.6] ${
                        pub.toolsIsPlaceholder ? 'italic text-ink-muted' : 'text-ink-body'
                      }`}
                    >
                      {pub.tools}
                    </dd>
                  </div>

                  <div className="py-4 sm:pl-6">
                    <dt className="font-mono-tech text-[14px] font-medium leading-[1.45] text-ink-muted">
                      {t.research.resultLabel}
                    </dt>
                    <dd className="mt-1.5 text-[17px] font-normal leading-[1.6] text-ink-body">
                      {pub.result}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
                  <button
                    type="button"
                    onClick={() => copy('pub-ieee', pub.citations.IEEE)}
                    className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[4px] bg-accent px-4 text-[15px] font-medium leading-none text-white transition-colors duration-150 hover:bg-accent-hover"
                  >
                    {pubCitationCopied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        {t.research.citationCopied}
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        {t.research.copyCitation}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setModalTarget({ kind: 'publication' })}
                    className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[4px] border border-silver/65 bg-white px-4 text-[15px] font-medium leading-none text-black transition-colors duration-150 hover:border-black"
                  >
                    {t.research.inspectDetails}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>

              <div className="mt-12 print:mt-8">
                <p className="font-mono-tech text-[14px] font-medium leading-[1.45] text-ink-muted">
                  {t.research.awardsHeading}
                </p>
                <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
                  {t.research.recognitions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setModalTarget({ kind: 'recognition', id: item.id })}
                      className="chip-card chip-card-interactive group flex h-full flex-col justify-between p-5 text-left"
                    >
                      <div>
                        <p className="font-mono-tech text-[14px] font-medium leading-[1.4] text-accent">
                          {item.kicker}
                        </p>
                        <h3 className="mt-2 font-display text-[22px] font-bold leading-[1.2] text-black">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-[17px] font-normal leading-[1.6] text-ink-body">
                          {item.summary}
                        </p>
                      </div>
                      <div className="mt-5 flex items-end justify-between gap-3 border-t border-silver/30 pt-3">
                        <span className="text-[14px] font-normal leading-[1.45] text-ink-muted">
                          {item.issuer}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-ink-muted transition-colors duration-150 group-hover:text-accent print:hidden"
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <CircuitDivider from="white" to="subtle" />

          {/* 04 · SKILLS */}
          <section
            id="skills"
            className="bg-surface-subtle py-16 sm:py-20 print:bg-white print:py-8"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8 print:px-0">
              <p className="font-mono-tech text-[14px] font-medium leading-[1.45] text-accent">
                04 · {t.skills.label}
              </p>
              <h2 className="mt-2 font-display text-[32px] font-bold leading-[1.2] tracking-[-0.015em] text-black">
                {t.skills.heading}
              </h2>

              <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {t.skills.items.map((group) => (
                  <article
                    key={group.code}
                    className={
                      group.isPlaceholder
                        ? 'flex h-full flex-col justify-between rounded-[5px] border border-dashed border-silver bg-white/80 p-5 sm:p-6 print:border-slate-300 print:bg-white'
                        : 'chip-card chip-card-interactive flex h-full flex-col justify-between p-5 sm:p-6'
                    }
                  >
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                        <p
                          className={`font-mono-tech text-[14px] font-medium leading-[1.4] ${
                            group.isPlaceholder ? 'text-ink-muted' : 'text-accent'
                          }`}
                        >
                          {group.code}
                        </p>
                        {group.isPlaceholder && (
                          <span className="font-mono-tech text-[14px] font-normal leading-[1.4] text-ink-muted">
                            {t.skills.placeholderTag}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-display text-[22px] font-bold leading-[1.2] text-black">
                        {group.title}
                      </h3>
                      <p
                        className={`mt-2.5 text-[17px] font-normal leading-[1.6] ${
                          group.isPlaceholder ? 'italic text-ink-muted' : 'text-ink-body'
                        }`}
                      >
                        {group.description}
                      </p>
                    </div>

                    <p className="font-mono-tech mt-5 border-t border-silver/30 pt-3 text-[14px] font-normal leading-[1.55] text-ink-muted">
                      {group.tags.join(' · ')}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <CircuitDivider from="subtle" to="white" flip />

          {/* 05 · TIMELINE */}
          <section id="timeline" className="bg-white py-16 sm:py-20 print:py-8">
            <div className="mx-auto max-w-6xl px-5 sm:px-8 print:px-0">
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="font-mono-tech text-[14px] font-medium leading-[1.45] text-accent">
                    05 · {t.timeline.label}
                  </p>
                  <h2 className="mt-2 font-display text-[32px] font-bold leading-[1.2] tracking-[-0.015em] text-black">
                    {t.timeline.heading}
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label={t.timeline.filterAriaLabel}
                  className="inline-flex flex-wrap items-center gap-1 self-start rounded-[4px] border border-silver/50 bg-surface-subtle p-1 md:self-auto print:hidden"
                >
                  {t.timeline.filters.map((filter) => {
                    const active = timelineFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setTimelineFilter(filter.id)}
                        className={`min-h-9 rounded-[3px] px-3 py-1.5 text-[14px] font-medium leading-[1.25] transition-colors duration-150 ${
                          active ? 'bg-black text-white' : 'text-ink-muted hover:text-black'
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <ol className="mt-9 divide-y divide-silver/35 border-y border-silver/45">
                {filteredTimeline.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <span className="font-mono-tech w-16 shrink-0 text-[14px] font-medium leading-[1.5] text-black">
                      {item.year}
                    </span>
                    <span className="flex-1 text-[17px] font-normal leading-[1.6] text-ink-body">
                      {item.entry}
                    </span>
                    <span className="font-mono-tech shrink-0 text-[14px] font-normal leading-[1.5] text-ink-muted sm:text-right">
                      {item.categoryLabel}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </main>

        {/* 06 · CONTACT & FOOTER */}
        <footer
          id="contact"
          className="on-dark border-t-2 border-accent bg-black text-white print:border-black print:bg-white print:text-black"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 print:px-0 print:py-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="font-mono-tech text-[14px] font-medium leading-[1.45] text-silver print:text-ink-muted">
                  06 · {t.contact.label}
                </p>
                <h2 className="mt-2 font-display text-[32px] font-bold leading-[1.2] tracking-[-0.015em] text-white print:text-black">
                  {t.contact.heading}
                </h2>
                <p className="mt-4 max-w-md text-[17px] font-normal leading-[1.6] text-[#d4d8dc] print:text-ink-body">
                  {t.contact.note}
                </p>
              </div>

              <dl className="divide-y divide-silver/25 border-y border-silver/25 lg:col-span-7 print:divide-slate-300 print:border-slate-300">
                <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <dt className="font-mono-tech text-[14px] font-normal leading-[1.45] text-silver print:text-ink-muted">
                      {t.contact.emailLabel}
                    </dt>
                    <dd className="font-mono-tech mt-0.5 break-all text-[15px] font-normal leading-[1.5] text-white print:text-black">
                      {SHARED_PROFILE.email}
                    </dd>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 print:hidden">
                    <button
                      type="button"
                      onClick={() => copy('contact-email', SHARED_PROFILE.email)}
                      className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-[4px] bg-accent px-3.5 text-[14px] font-medium leading-none text-white transition-colors duration-150 hover:bg-accent-hover"
                    >
                      {copiedKey === 'contact-email' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.contact.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.contact.copy}
                        </>
                      )}
                    </button>
                    <a
                      href={`mailto:${SHARED_PROFILE.email}`}
                      className="inline-flex h-10 items-center whitespace-nowrap rounded-[4px] border border-silver/55 px-3 text-[14px] font-medium leading-none text-white transition-colors duration-150 hover:border-white hover:bg-white/10"
                    >
                      {t.contact.send}
                    </a>
                  </div>
                </div>

                <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <dt className="font-mono-tech text-[14px] font-normal leading-[1.45] text-silver print:text-ink-muted">
                      {t.contact.phoneLabel}
                    </dt>
                    <dd className="font-mono-tech mt-0.5 text-[15px] font-normal leading-[1.5] text-white print:text-black">
                      {SHARED_PROFILE.phoneDisplay}
                    </dd>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 print:hidden">
                    <button
                      type="button"
                      onClick={() => copy('contact-phone', SHARED_PROFILE.phoneDisplay)}
                      className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-[4px] border border-silver/55 px-3 text-[14px] font-medium leading-none text-white transition-colors duration-150 hover:border-white hover:bg-white/10"
                    >
                      {copiedKey === 'contact-phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.contact.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.contact.copy}
                        </>
                      )}
                    </button>
                    <a
                      href={`tel:${SHARED_PROFILE.phoneHref}`}
                      className="inline-flex h-10 items-center whitespace-nowrap rounded-[4px] border border-silver/55 px-3 text-[14px] font-medium leading-none text-white transition-colors duration-150 hover:border-white hover:bg-white/10"
                    >
                      {t.contact.call}
                    </a>
                  </div>
                </div>

                <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <dt className="font-mono-tech text-[14px] font-normal leading-[1.45] text-silver print:text-ink-muted">
                      {t.contact.facebookLabel}
                    </dt>
                    <dd className="font-mono-tech mt-0.5 break-all text-[15px] font-normal leading-[1.5] text-white print:text-black">
                      {SHARED_PROFILE.facebookDisplay}
                    </dd>
                  </div>
                  <a
                    href={SHARED_PROFILE.facebookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-[4px] border border-silver/55 px-3 text-[14px] font-medium leading-none text-white transition-colors duration-150 hover:border-white hover:bg-white/10 sm:self-auto print:hidden"
                  >
                    {t.contact.open}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="py-4">
                  <dt className="font-mono-tech text-[14px] font-normal leading-[1.45] text-silver print:text-ink-muted">
                    {t.contact.locationLabel}
                  </dt>
                  <dd className="mt-0.5 text-[17px] font-normal leading-[1.6] text-white print:text-black">
                    {t.contact.locationValue}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-12 flex flex-col gap-4 border-t border-silver/25 pt-6 text-[14px] text-silver sm:flex-row sm:items-center sm:justify-between print:mt-6 print:border-slate-300 print:text-ink-muted">
              <p className="font-mono-tech font-normal leading-[1.5]">
                © 2026 {SHARED_PROFILE.name} · {t.footer.updated}
              </p>

              <div className="flex flex-wrap items-center gap-5 print:hidden">
                <button
                  type="button"
                  onClick={toggleLocale}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-silver transition-colors duration-150 hover:text-white"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.languageSwitch.mobileLabel}
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-silver transition-colors duration-150 hover:text-white"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.footer.printResume}
                </button>
                <a
                  href="#top"
                  className="inline-flex items-center gap-1 text-[14px] font-medium text-silver transition-colors duration-150 hover:text-white"
                >
                  {t.footer.backToTop}
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </footer>

        <DetailModal
          target={modalTarget}
          publication={pub}
          recognitions={t.research.recognitions}
          copy={t.modal}
          onClose={handleCloseModal}
          copiedKey={copiedKey}
          onCopy={copy}
        />

        {/* Copy status notification toast */}
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="pointer-events-none fixed bottom-5 right-5 z-50 print:hidden"
        >
          <AnimatePresence>
            {toastMessage && (
              <motion.div
                key={copiedKey}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2.5 rounded-[4px] border border-silver/50 bg-black px-4 py-3 text-[14px] font-medium text-white shadow-xl"
              >
                {!toastIsError && (
                  <span
                    aria-hidden="true"
                    className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-accent text-white"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
                <span>{toastMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
