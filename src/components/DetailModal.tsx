import { Check, Copy, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import type {
  CitationStyle,
  PortfolioContent,
  RecognitionItem,
  ResearchPublication,
} from '../data/profile';

export type ModalTarget = { kind: 'publication' } | { kind: 'recognition'; id: string } | null;

interface DetailModalProps {
  target: ModalTarget;
  publication: ResearchPublication;
  recognitions: RecognitionItem[];
  copy: PortfolioContent['modal'];
  onClose: () => void;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
}

const CITATION_STYLES: CitationStyle[] = ['IEEE', 'APA', 'BibTeX'];

export function DetailModal({
  target,
  publication,
  recognitions,
  copy,
  onClose,
  copiedKey,
  onCopy,
}: DetailModalProps) {
  const [citationStyle, setCitationStyle] = useState<CitationStyle>('IEEE');

  const activeRecognition =
    target?.kind === 'recognition'
      ? (recognitions.find((item) => item.id === target.id) ?? null)
      : null;

  const isOpen = target?.kind === 'publication' || activeRecognition !== null;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const citationCopyKey = `modal-citation-${citationStyle}`;
  const isCopied = copiedKey === citationCopyKey;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs sm:p-6 print:hidden"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="chip-card max-h-[88vh] w-full max-w-2xl overflow-y-auto p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="font-mono-tech text-[14px] font-medium leading-[1.4] text-accent">
                {target?.kind === 'publication'
                  ? `${publication.projectTitle} · ${publication.code}`
                  : activeRecognition?.kicker}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label={copy.closeAriaLabel}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-silver/60 bg-white text-ink-body transition-colors duration-150 hover:border-black hover:text-black"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {target?.kind === 'publication' ? (
              <div className="mt-4">
                <h3
                  id="detail-modal-title"
                  className="font-display text-[22px] font-bold leading-[1.2] tracking-tight text-black text-balance"
                >
                  {publication.paperTitle}
                </h3>
                <p className="mt-4 text-[17px] font-normal leading-[1.6] text-ink-body">
                  {publication.objective}
                </p>
                <p className="mt-2.5 text-[17px] font-normal leading-[1.6] text-ink-muted">
                  {publication.venueSummary}
                </p>

                <dl className="mt-6 grid grid-cols-1 divide-y divide-silver/35 border-y border-silver/45 sm:grid-cols-2 sm:divide-y-0">
                  {publication.meta.map((entry, index) => (
                    <div
                      key={entry.label}
                      className={`flex flex-col gap-0.5 py-3 sm:pr-6 ${
                        index < publication.meta.length - 2
                          ? 'sm:border-b sm:border-silver/35'
                          : ''
                      }`}
                    >
                      <dt className="font-mono-tech text-[14px] font-normal leading-[1.4] text-ink-muted">
                        {entry.label}
                      </dt>
                      <dd className="num-tabular text-[17px] font-normal leading-[1.5] text-black">
                        {entry.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-tech text-[14px] font-medium leading-[1.4] text-black">
                      {copy.citationFormatLabel}
                    </span>
                    <div
                      role="tablist"
                      aria-label={copy.citationFormatsAriaLabel}
                      className="inline-flex items-center gap-1 rounded-[4px] border border-silver/45 bg-surface-subtle p-1"
                    >
                      {CITATION_STYLES.map((style) => {
                        const active = citationStyle === style;
                        return (
                          <button
                            key={style}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setCitationStyle(style)}
                            className={`font-mono-tech whitespace-nowrap rounded-[3px] px-3 py-1.5 text-[14px] font-medium leading-none transition-colors duration-150 ${
                              active ? 'bg-black text-white' : 'text-ink-muted hover:text-black'
                            }`}
                          >
                            {style}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <pre className="font-mono-tech mt-3 overflow-x-auto whitespace-pre-wrap rounded-[4px] border border-silver/45 bg-surface-subtle p-4 text-[14px] font-normal leading-[1.6] text-ink-body">
                    {publication.citations[citationStyle]}
                  </pre>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onCopy(citationCopyKey, publication.citations[citationStyle])}
                      className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-[4px] bg-accent px-4 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-accent-hover"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          {copy.citationCopied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          {copy.copyPrefix} {citationStyle}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              activeRecognition && (
                <div className="mt-4">
                  <h3
                    id="detail-modal-title"
                    className="font-display text-[22px] font-bold leading-[1.2] tracking-tight text-black text-balance"
                  >
                    {activeRecognition.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] font-medium leading-[1.4] text-ink-muted">
                    {activeRecognition.issuer}
                  </p>
                  <div className="mt-5 space-y-3 text-[17px] font-normal leading-[1.6] text-ink-body">
                    {activeRecognition.details.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <dl className="mt-6 divide-y divide-silver/35 border-y border-silver/45">
                    {activeRecognition.meta.map((entry) => (
                      <div
                        key={entry.label}
                        className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center sm:gap-4"
                      >
                        <dt className="font-mono-tech text-[14px] font-normal leading-[1.4] text-ink-muted">
                          {entry.label}
                        </dt>
                        <dd className="num-tabular text-[17px] font-normal leading-[1.5] text-black sm:text-right">
                          {entry.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
