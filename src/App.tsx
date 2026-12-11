import { ArrowUp, ArrowUpRight, Check, Copy, Globe, Printer } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { DetailModal, type ModalTarget } from './components/DetailModal';
import { Header } from './components/Header';
import { PortraitPanel } from './components/PortraitPanel';
import {
  CONTENT,
  type ExperienceCategoryId,
  SHARED_PROFILE,
  type SectionId,
  type TimelineCategoryId,
} from './data/profile';
import { useCopyText } from './hooks/useCopyText';
import { useLocale } from './hooks/useLocale';

const SECTION_IDS: SectionId[] = ['about', 'experience', 'research', 'skills', 'timeline'];

export default function App() {
  const { locale, toggleLocale } = useLocale();
  const { copiedKey, copy } = useCopyText();
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [experienceFilter, setExperienceFilter] = useState<ExperienceCategoryId>('all');
  const [timelineFilter, setTimelineFilter] = useState<TimelineCategoryId>('all');
  const [modalTarget, setModalTarget] = useState<ModalTarget>(null);

  const t = CONTENT[locale];
  const publication = t.research.publication;

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.32;
      let current: SectionId = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  const filteredExperiences = useMemo(() => {
    if (experienceFilter === 'all') return t.experience.items;
    return t.experience.items.filter((item) => item.category === experienceFilter);
  }, [experienceFilter, t.experience.items]);

  const filteredTimeline = useMemo(() => {
    if (timelineFilter === 'all') return t.timeline.items;
    return t.timeline.items.filter((item) => item.category === timelineFilter);
  }, [timelineFilter, t.timeline.items]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F9FB] text-slate-900 print:bg-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          {t.skipToContent}
        </a>

        <Header activeSection={activeSection} nav={t.nav} copy={t.header} />

        <main id="main-content" className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
          {/* Hero */}
          <section
            id="top"
            className="pb-16 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14 print:py-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8 text-sm font-normal text-slate-600 sm:pb-10 print:pb-4">
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>{t.hero.discipline}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>{t.hero.city}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-accent">{t.hero.availability}</span>
              </p>

              <button
                type="button"
                onClick={toggleLocale}
                aria-label={t.languageSwitch.ariaLabel}
                className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 print:hidden"
              >
                <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
                {t.languageSwitch.label}
              </button>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.028em] text-slate-950 text-balance sm:text-5xl lg:text-[3.75rem]">
                    {SHARED_PROFILE.name}
                  </h1>
                  <div className="mt-5 max-w-[54ch] space-y-1.5 text-base font-normal leading-[1.6] text-slate-700 sm:text-[1.0625rem]">
                    <p>
                      {t.hero.majorPrefix}
                      <span className="font-semibold text-slate-950">{t.hero.majorHighlight}</span>
                      {t.hero.majorSuffix}
                    </p>
                    <p>
                      {t.hero.focusPrefix}
                      <span className="font-semibold text-accent">{t.hero.focusHighlight}</span>.
                    </p>
                  </div>
                  <p className="mt-4 max-w-[54ch] text-sm font-normal leading-[1.7] text-slate-600 sm:text-[0.9375rem]">
                    {t.hero.ledeBeforeCamera}
                    <span className="font-semibold text-slate-900">{t.hero.ledeCamera}</span>
                    {t.hero.ledeAfterCamera}
                  </p>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 print:hidden">
                  <button
                    type="button"
                    onClick={() => copy('hero-email', SHARED_PROFILE.email)}
                    className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-accent px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover"
                  >
                    {copiedKey === 'hero-email' ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        {t.hero.emailCopied}
                      </>
                    ) : copiedKey === 'hero-email:error' ? (
                      t.hero.copyFailed
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        {t.hero.copyEmail}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    {t.hero.savePdf}
                  </button>

                  <a
                    href={SHARED_PROFILE.facebookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 shrink-0 items-center gap-1 whitespace-nowrap px-1 text-sm font-normal text-slate-600 underline decoration-slate-300 underline-offset-4 transition-colors duration-150 hover:text-slate-950 hover:decoration-slate-950"
                  >
                    Facebook
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <PortraitPanel discipline={t.hero.discipline} copy={t.portrait} />
              </div>
            </div>

            <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-slate-200 pt-8 lg:grid-cols-4 print:mt-8 print:pt-5">
              {t.proofHighlights.map((item) => (
                <a
                  key={item.value}
                  href={item.href}
                  className="group block min-w-0 focus-visible:rounded-md"
                >
                  <p className="num-sans font-display text-lg font-semibold tracking-tight text-slate-950 transition-colors duration-150 group-hover:text-accent sm:text-xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm font-normal text-slate-600">{item.label}</p>
                </a>
              ))}
            </div>
          </section>

          {/* About & Education */}
          <section id="about" className="border-t border-slate-200 py-20 lg:py-24 print:py-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-[1.75rem]">
                  {t.about.heading}
                </h2>

                <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200 text-sm">
                  {t.about.facts.map((fact) => (
                    <div key={fact.label} className="py-3">
                      <dt className="text-xs font-normal text-slate-500">{fact.label}</dt>
                      <dd className="num-sans mt-0.5 font-normal text-slate-900">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-8">
                <div className="space-y-5 text-base font-normal leading-[1.75] text-slate-700">
                  {t.about.paragraphs.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={`max-w-[65ch] ${
                        index === t.about.paragraphs.length - 1 ? 'text-slate-600' : ''
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-12 border-t border-slate-200 pt-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-slate-950">
                      {t.about.education.institution}
                    </h3>
                    <span className="meta-date font-normal text-slate-500">
                      {t.about.education.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-normal text-accent">
                    {t.about.education.program} · {t.about.education.faculty}
                  </p>

                  <p className="mt-7 text-xs font-semibold text-slate-500">
                    {t.about.education.courseworkLabel}
                  </p>
                  <ul className="mt-2 grid grid-cols-1 divide-y divide-slate-200/80 border-y border-slate-200/80 text-sm text-slate-700 sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
                    {t.about.education.coursework.map((course, index) => (
                      <li
                        key={course}
                        className={`py-2.5 ${
                          index < t.about.education.coursework.length - 2
                            ? 'sm:border-b sm:border-slate-200/80'
                            : ''
                        }`}
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="border-t border-slate-200 py-20 lg:py-24 print:py-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-[1.75rem]">
                {t.experience.heading}
              </h2>

              <div
                role="tablist"
                aria-label={t.experience.filterAriaLabel}
                className="flex max-w-full items-center gap-1 overflow-x-auto rounded-lg bg-slate-200/65 p-1 print:hidden"
              >
                {t.experience.filters.map((filter) => {
                  const isActive = experienceFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setExperienceFilter(filter.id)}
                      className={`shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 text-xs transition-colors duration-150 ${
                        isActive
                          ? 'bg-white font-semibold text-slate-950 shadow-xs'
                          : 'font-normal text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredExperiences.map((entry) => (
                  <motion.article
                    key={entry.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-12 print:py-5"
                  >
                    <div className="lg:col-span-4">
                      <p className="meta-date font-normal text-slate-500">{entry.period}</p>
                      <p className="mt-1.5 text-sm font-normal text-slate-900">
                        {entry.organization}
                      </p>
                      <p className="mt-1 text-xs font-normal text-slate-500">
                        {entry.isCurrent && (
                          <>
                            <span className="font-semibold text-accent">
                              {t.experience.currentLabel}
                            </span>
                            <span aria-hidden="true"> · </span>
                          </>
                        )}
                        <span>{entry.categoryLabel}</span>
                      </p>
                    </div>

                    <div className="lg:col-span-8">
                      <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-slate-950 sm:text-xl">
                        {entry.role}
                      </h3>
                      <ul className="mt-3.5 max-w-[66ch] list-disc space-y-2 pl-5 text-sm font-normal leading-relaxed text-slate-600 marker:text-slate-400 sm:text-[15px]">
                        {entry.highlights.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </section>

          {/* Research & Awards */}
          <section id="research" className="border-t border-slate-200 py-20 lg:py-24 print:py-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-[1.75rem]">
              {t.research.heading}
            </h2>

            <article className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 print:rounded-none print:border-x-0 print:px-0">
              <p className="meta-date flex flex-wrap items-center gap-x-2.5 gap-y-1 font-normal text-slate-500">
                <span className="text-accent">{publication.code}</span>
                <span aria-hidden="true">·</span>
                <span>{publication.projectTitle}</span>
                <span aria-hidden="true">·</span>
                <span>{publication.period}</span>
                <span aria-hidden="true">·</span>
                <span>{publication.rating}</span>
              </p>

              <h3 className="mt-4 max-w-4xl font-display text-2xl font-bold leading-[1.26] tracking-tight text-slate-950 text-balance sm:text-[1.75rem]">
                “{publication.paperTitle}”
              </h3>

              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-slate-200 pt-7 lg:grid-cols-12 lg:gap-12">
                <div className="space-y-3 text-sm font-normal leading-relaxed text-slate-600 sm:text-base lg:col-span-7">
                  <p>{publication.objective}</p>
                  <p className="text-slate-600">{publication.venueSummary}</p>
                </div>

                <dl className="space-y-3.5 text-sm font-normal lg:col-span-5">
                  <div>
                    <dt className="text-xs text-slate-500">{t.research.publisherLabel}</dt>
                    <dd className="mt-0.5 text-slate-900">{publication.publisher}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">{t.research.indexingLabel}</dt>
                    <dd className="mt-0.5 text-slate-700">{publication.indexing}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">{t.research.supervisorLabel}</dt>
                    <dd className="mt-0.5 text-slate-700">{publication.supervisor}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 print:hidden">
                <button
                  type="button"
                  onClick={() => copy('pub-ieee', publication.citations.IEEE)}
                  className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-slate-800"
                >
                  {copiedKey === 'pub-ieee' ? (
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
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
                >
                  {t.research.inspectDetails}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {t.research.recognitions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setModalTarget({ kind: 'recognition', id: item.id })}
                  className="group flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left transition-colors duration-150 hover:border-slate-300"
                >
                  <div>
                    <p className="meta-date font-normal text-accent">{item.kicker}</p>
                    <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug tracking-tight text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-normal leading-relaxed text-slate-600">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-4 text-xs font-normal text-slate-500">
                    <span className="truncate">{item.issuer}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-900 print:hidden"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="border-t border-slate-200 py-20 lg:py-24 print:py-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-[1.75rem]">
              {t.skills.heading}
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {t.skills.items.map((group) => (
                <div key={group.title} className="min-w-0 border-t border-slate-200 pt-5">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-slate-950">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-slate-600 sm:text-[15px]">
                    {group.description}
                  </p>
                  <p className="mt-3 text-xs font-normal text-slate-500">{group.focus}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Timeline */}
          <section id="timeline" className="border-t border-slate-200 py-20 lg:py-24 print:py-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-[1.75rem]">
                {t.timeline.heading}
              </h2>

              <div
                role="tablist"
                aria-label={t.timeline.filterAriaLabel}
                className="flex max-w-full items-center gap-1 overflow-x-auto rounded-lg bg-slate-200/65 p-1 print:hidden"
              >
                {t.timeline.filters.map((filter) => {
                  const isActive = timelineFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setTimelineFilter(filter.id)}
                      className={`shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 text-xs transition-colors duration-150 ${
                        isActive
                          ? 'bg-white font-semibold text-slate-950 shadow-xs'
                          : 'font-normal text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <ol className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
              {filteredTimeline.map((item) => (
                <li
                  key={item.id}
                  className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-[88px_1fr_auto] sm:items-baseline sm:gap-6"
                >
                  <span className="meta-date font-normal text-slate-500">{item.year}</span>
                  <span className="min-w-0 text-sm text-slate-800 sm:text-[15px]">
                    {item.entry}
                  </span>
                  <span className="text-xs text-slate-500">{item.categoryLabel}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Contact */}
          <section
            id="contact"
            className="border-t border-slate-200 pb-12 pt-20 lg:pb-16 lg:pt-24 print:py-8"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl">
                  {t.contact.heading}
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
                  {t.contact.note}
                </p>
              </div>

              <div className="lg:col-span-7">
                <dl className="divide-y divide-slate-200 border-y border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                    <div className="min-w-0">
                      <dt className="text-xs text-slate-500">{t.contact.emailLabel}</dt>
                      <dd className="num-sans mt-0.5 break-all bg-transparent text-sm text-slate-950 select-all sm:text-base">
                        {SHARED_PROFILE.email}
                      </dd>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 print:hidden">
                      <button
                        type="button"
                        onClick={() => copy('contact-email', SHARED_PROFILE.email)}
                        className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg bg-accent px-3.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-accent-hover"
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
                        className="inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 px-3.5 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-950"
                      >
                        {t.contact.send}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                    <div className="min-w-0">
                      <dt className="text-xs text-slate-500">{t.contact.phoneLabel}</dt>
                      <dd className="num-sans mt-0.5 bg-transparent text-sm tracking-[0.015em] text-slate-950 select-all sm:text-base">
                        {SHARED_PROFILE.phoneDisplay}
                      </dd>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 print:hidden">
                      <button
                        type="button"
                        onClick={() => copy('contact-phone', SHARED_PROFILE.phoneDisplay)}
                        className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 px-3.5 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-950"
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
                        className="inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 px-3.5 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-950"
                      >
                        {t.contact.call}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                    <div className="min-w-0">
                      <dt className="text-xs text-slate-500">{t.contact.facebookLabel}</dt>
                      <dd className="num-sans mt-0.5 bg-transparent text-sm text-slate-950 sm:text-base">
                        {SHARED_PROFILE.facebookDisplay}
                      </dd>
                    </div>
                    <a
                      href={SHARED_PROFILE.facebookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 px-3.5 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-950 print:hidden"
                    >
                      {t.contact.open}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="py-4">
                    <dt className="text-xs text-slate-500">{t.contact.locationLabel}</dt>
                    <dd className="mt-0.5 text-sm text-slate-900 sm:text-base">
                      {t.contact.locationValue}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center print:mt-10 print:pt-4">
              <p className="num-sans">
                © 2026 {SHARED_PROFILE.name} · {t.footer.updated}
              </p>
              <div className="flex flex-wrap items-center gap-6 print:hidden">
                <button
                  type="button"
                  onClick={toggleLocale}
                  aria-label={t.languageSwitch.ariaLabel}
                  className="whitespace-nowrap transition-colors duration-150 hover:text-slate-950"
                >
                  {t.languageSwitch.label}
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="whitespace-nowrap transition-colors duration-150 hover:text-slate-950"
                >
                  {t.footer.printResume}
                </button>
                <a
                  href="#top"
                  className="inline-flex items-center gap-1 whitespace-nowrap transition-colors duration-150 hover:text-slate-950"
                >
                  {t.footer.backToTop}
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </footer>
          </section>
        </main>

        <DetailModal
          target={modalTarget}
          publication={publication}
          recognitions={t.research.recognitions}
          copy={t.modal}
          onClose={() => setModalTarget(null)}
          copiedKey={copiedKey}
          onCopy={copy}
        />
      </div>
    </MotionConfig>
  );
}
