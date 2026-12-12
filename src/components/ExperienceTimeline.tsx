import { useEffect, useRef, useState } from 'react';
import type { ExperienceItem } from '../data/profile';

interface ExperienceTimelineProps {
  items: ExperienceItem[];
  featuredLabel: string;
}

const BULLET_DELAY_CLASSES = [
  'timeline-bullet-delay-0',
  'timeline-bullet-delay-1',
  'timeline-bullet-delay-2',
  'timeline-bullet-delay-3',
  'timeline-bullet-delay-4',
] as const;

function readPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function areSetsEqual(a: Set<string>, b: Set<string>): boolean {
  if (a.size !== b.size) return false;
  for (const value of a) {
    if (!b.has(value)) return false;
  }
  return true;
}

export function ExperienceTimeline({ items, featuredLabel }: ExperienceTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const tipRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Map<string, HTMLLIElement>>(new Map());
  const nodeRefs = useRef<Map<string, HTMLSpanElement>>(new Map());
  const intersectedRef = useRef<Set<string>>(new Set());

  const [reducedMotion, setReducedMotion] = useState<boolean>(readPrefersReducedMotion);
  const [reachedIds, setReachedIds] = useState<Set<string>>(() =>
    readPrefersReducedMotion() ? new Set(items.map((item) => item.id)) : new Set(),
  );
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() =>
    readPrefersReducedMotion() ? new Set(items.map((item) => item.id)) : new Set(),
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const fillEl = fillRef.current;
    const tipEl = tipRef.current;

    if (reducedMotion) {
      if (fillEl) fillEl.style.transform = 'scaleY(1)';
      if (tipEl) tipEl.style.opacity = '0';
      const allIds = new Set(items.map((item) => item.id));
      setReachedIds(allIds);
      setRevealedIds((prev) => new Set([...prev, ...allIds]));
      return;
    }

    let rafId: number | null = null;

    const updateTimeline = () => {
      rafId = null;
      const railEl = railRef.current;
      if (!railEl) return;

      const railRect = railEl.getBoundingClientRect();
      const railHeight = railRect.height;
      if (railHeight <= 0) return;

      const atPageBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const anchorY = window.innerHeight * 0.72;
      const rawTipPx = atPageBottom ? railHeight : anchorY - railRect.top;
      const clampedTipPx = Math.max(0, Math.min(railHeight, rawTipPx));
      const progress = clampedTipPx / railHeight;

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${progress.toFixed(4)})`;
      }
      if (tipRef.current) {
        tipRef.current.style.transform = `translate3d(0, ${clampedTipPx.toFixed(2)}px, 0)`;
        tipRef.current.style.opacity = clampedTipPx > 1 ? '1' : '0';
      }

      const nextReached = new Set<string>();
      const newlyRevealed: string[] = [];

      for (const item of items) {
        const nodeEl = nodeRefs.current.get(item.id);
        if (!nodeEl) continue;
        const nodeRect = nodeEl.getBoundingClientRect();
        const nodeCenterInRail = nodeRect.top + nodeRect.height / 2 - railRect.top;

        if (clampedTipPx >= nodeCenterInRail - 1) {
          nextReached.add(item.id);
          if (intersectedRef.current.has(item.id) || nodeRect.bottom < window.innerHeight) {
            newlyRevealed.push(item.id);
          }
        }
      }

      setReachedIds((prev) => (areSetsEqual(prev, nextReached) ? prev : nextReached));
      if (newlyRevealed.length > 0) {
        setRevealedIds((prev) => {
          let changed = false;
          for (const id of newlyRevealed) {
            if (!prev.has(id)) {
              changed = true;
              break;
            }
          }
          if (!changed) return prev;
          const next = new Set(prev);
          for (const id of newlyRevealed) {
            next.add(id);
          }
          return next;
        });
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateTimeline);
    };

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          let sawEntry = false;
          for (const entry of entries) {
            const id = (entry.target as HTMLElement).dataset.entryId;
            if (!id) continue;
            if (entry.isIntersecting) {
              intersectedRef.current.add(id);
              sawEntry = true;
            } else {
              intersectedRef.current.delete(id);
            }
          }
          if (sawEntry) {
            scheduleUpdate();
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
      );

      for (const item of items) {
        const liEl = itemRefs.current.get(item.id);
        if (liEl) intersectionObserver.observe(liEl);
      }
    } else {
      for (const item of items) {
        intersectedRef.current.add(item.id);
      }
    }

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(containerRef.current);
    }

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [items, reducedMotion]);

  return (
    <div ref={containerRef} className="relative mt-10 pl-8 sm:pl-12">
      {/* Base 2px gray timeline rail centered at x = 10px */}
      <div
        ref={railRef}
        aria-hidden="true"
        className="absolute bottom-6 left-[9px] top-3 w-[2px] bg-silver print:bg-slate-300"
      >
        {/* Scroll-driven MIT Red fill scaled strictly via transform: scaleY */}
        <div ref={fillRef} className="timeline-rail-fill h-full w-full origin-top bg-accent" />
        {/* Travelling bright signal pulse dot at the tip of the red line */}
        <div
          ref={tipRef}
          className="timeline-signal-tip pointer-events-none absolute -left-[4px] -top-[5px] h-[10px] w-[10px] rounded-full border-2 border-accent bg-white shadow-[0_0_10px_2px_rgba(117,0,20,0.85),0_0_4px_1px_rgba(255,255,255,0.95)] print:hidden"
        />
      </div>

      <ol className="space-y-6">
        {items.map((entry) => {
          const isReached = reducedMotion || reachedIds.has(entry.id);
          const isRevealed = reducedMotion || revealedIds.has(entry.id);

          return (
            <li
              key={entry.id}
              data-entry-id={entry.id}
              ref={(el) => {
                if (el) {
                  itemRefs.current.set(entry.id, el);
                } else {
                  itemRefs.current.delete(entry.id);
                }
              }}
              className="relative"
            >
              {/* Circular via node (20x20 centered at x = 10px) */}
              <span
                aria-hidden="true"
                ref={(el) => {
                  if (el) {
                    nodeRefs.current.set(entry.id, el);
                  } else {
                    nodeRefs.current.delete(entry.id);
                  }
                }}
                className="absolute -left-8 top-[25px] flex h-5 w-5 items-center justify-center rounded-full sm:-left-12"
              >
                {isReached && !reducedMotion && (
                  <span
                    className={`pointer-events-none absolute inset-0 rounded-full border-2 border-accent print:hidden ${
                      entry.isCurrent ? 'timeline-pulse-loop' : 'timeline-pulse-once'
                    }`}
                  />
                )}
                <span className="absolute inset-0 rounded-full border-2 border-silver bg-white" />
                <span
                  className={`timeline-node-active absolute inset-0 rounded-full border-2 border-accent bg-accent ${
                    isReached ? 'is-reached' : ''
                  }`}
                />
              </span>

              {/* Horizontal circuit branch stub drawing from node to card in 200ms */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-[12px] top-[34px] h-[2px] w-[12px] bg-silver/35 sm:-left-[28px] sm:w-[28px] print:hidden"
              >
                <span
                  className={`timeline-branch block h-full w-full origin-left bg-accent ${
                    isRevealed ? 'is-revealed' : ''
                  }`}
                />
              </span>

              {/* Card reveal wrapper separated from .chip-card hover lift transform */}
              <div className={`timeline-card-reveal ${isRevealed ? 'is-revealed' : ''}`}>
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
                      {entry.isFeatured ? featuredLabel : entry.categoryLabel}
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
                    {entry.highlights.map((bullet, index) => {
                      const delayClass =
                        BULLET_DELAY_CLASSES[Math.min(index, BULLET_DELAY_CLASSES.length - 1)];
                      return (
                        <li
                          key={bullet}
                          className={`timeline-bullet ${delayClass} ${
                            isRevealed ? 'is-revealed' : ''
                          } flex items-start gap-2.5`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-[11px] h-1.5 w-1.5 shrink-0 ${
                              entry.isFeatured ? 'bg-accent' : 'bg-silver'
                            }`}
                          />
                          <span>{bullet}</span>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
