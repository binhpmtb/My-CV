import { useState } from 'react';
import { type PortfolioContent, SHARED_PROFILE } from '../data/profile';

const PORTRAIT_WEBP = '/assets/portrait.webp';
const PORTRAIT_JPG = '/assets/portrait.jpg';

interface PortraitPanelProps {
  discipline: string;
  copy: PortfolioContent['portrait'];
}

export function PortraitPanel({ discipline, copy }: PortraitPanelProps) {
  const [loadFailed, setLoadFailed] = useState(false);

  return (
    <figure className="relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:min-h-[440px] print:min-h-[240px]">
      {!loadFailed ? (
        <>
          <picture>
            <source srcSet={PORTRAIT_WEBP} type="image/webp" />
            <img
              src={PORTRAIT_JPG}
              alt={copy.alt}
              width={960}
              height={1280}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setLoadFailed(true)}
              className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
            />
          </picture>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
          />
          <figcaption className="relative z-10 flex items-end justify-between gap-4 p-6 text-white">
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold tracking-tight">
                {SHARED_PROFILE.name}
              </p>
              <p className="num-sans mt-0.5 truncate text-[13px] tracking-[0.02em] text-slate-200">
                {copy.institutionCaption}
              </p>
            </div>
          </figcaption>
        </>
      ) : (
        <div className="flex h-full flex-col items-center justify-center bg-white p-8 text-center">
          <span className="font-display text-6xl font-bold tracking-[-0.04em] text-slate-900">
            {SHARED_PROFILE.initials}
          </span>
          <span className="mt-3 text-sm font-normal text-slate-600">{discipline}</span>
          <span className="meta-date mt-2 font-normal text-slate-500">
            {copy.institutionCaption}
          </span>
        </div>
      )}
    </figure>
  );
}
