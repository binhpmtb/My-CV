import { useState } from 'react';
import { SHARED_PROFILE, type PortfolioContent } from '../data/profile';

interface PortraitPanelProps {
  copy: PortfolioContent['portrait'];
}

const HORIZONTAL_PINS = Array.from({ length: 8 }, (_, index) => index);
const VERTICAL_PINS = Array.from({ length: 10 }, (_, index) => index);

export function PortraitPanel({ copy }: PortraitPanelProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="group relative mx-auto w-full max-w-[304px] p-2.5 transition-transform duration-300 ease-out hover:-translate-y-1.5 sm:max-w-[328px] sm:p-3 lg:mx-0 lg:ml-auto lg:max-w-[344px] motion-reduce:transition-none motion-reduce:hover:translate-y-0 print:mx-0 print:max-w-[180px] print:p-0 print:transition-none print:hover:translate-y-0">
      {/* Ambient hover glow behind IC package */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-[14px] bg-[radial-gradient(circle_at_50%_50%,rgba(117,0,20,0.68)_0%,rgba(139,149,158,0.22)_52%,rgba(0,0,0,0)_76%)] opacity-0 blur-xl transition-opacity duration-300 ease-out group-hover:opacity-100 motion-reduce:transition-none print:hidden"
      />

      {/* Top IC lead pins */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-9 top-0 flex justify-between print:hidden"
      >
        {HORIZONTAL_PINS.map((pin) => (
          <span
            key={`t-${pin}`}
            className="h-2.5 w-[2px] bg-silver/55 transition-colors duration-300 group-hover:bg-white/85 sm:h-3"
          />
        ))}
      </div>

      {/* Bottom IC lead pins */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-9 bottom-0 flex justify-between print:hidden"
      >
        {HORIZONTAL_PINS.map((pin) => (
          <span
            key={`b-${pin}`}
            className="h-2.5 w-[2px] bg-silver/55 transition-colors duration-300 group-hover:bg-white/85 sm:h-3"
          />
        ))}
      </div>

      {/* Left IC lead pins */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-9 left-0 flex flex-col justify-between print:hidden"
      >
        {VERTICAL_PINS.map((pin) => (
          <span
            key={`l-${pin}`}
            className="h-[2px] w-2.5 bg-silver/55 transition-colors duration-300 group-hover:bg-white/85 sm:w-3"
          />
        ))}
      </div>

      {/* Right IC lead pins */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-9 right-0 flex flex-col justify-between print:hidden"
      >
        {VERTICAL_PINS.map((pin) => (
          <span
            key={`r-${pin}`}
            className="h-[2px] w-2.5 bg-silver/55 transition-colors duration-300 group-hover:bg-white/85 sm:w-3"
          />
        ))}
      </div>

      {/* Ceramic die/package housing */}
      <figure className="relative rounded-[6px] border border-silver/60 bg-[#0b0d0f] p-2.5 shadow-2xl transition-[border-color,box-shadow] duration-300 ease-out group-hover:border-accent group-hover:shadow-[0_20px_50px_-14px_rgba(117,0,20,0.85),0_0_24px_-4px_rgba(255,255,255,0.18)] motion-reduce:transition-none print:border-slate-300 print:bg-white print:p-1.5 print:shadow-none">
        {/* Corner pad fiducials */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[1px] -top-[1px] h-2.5 w-2.5 rounded-tl-[2px] border-l-2 border-t-2 border-accent transition-colors duration-300 group-hover:border-white print:hidden"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[1px] -top-[1px] h-2.5 w-2.5 rounded-tr-[2px] border-r-2 border-t-2 border-silver transition-colors duration-300 group-hover:border-accent print:hidden"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-2.5 w-2.5 rounded-bl-[2px] border-b-2 border-l-2 border-silver transition-colors duration-300 group-hover:border-accent print:hidden"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-2.5 w-2.5 rounded-br-[2px] border-b-2 border-r-2 border-accent transition-colors duration-300 group-hover:border-white print:hidden"
        />

        {/* Top silkscreen strip */}
        <div className="font-mono-tech flex items-center justify-between pb-2 text-[14px] font-normal leading-[1.3] text-silver transition-colors duration-300 group-hover:text-white print:text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <svg viewBox="0 0 8 8" className="h-2 w-2 shrink-0" aria-hidden="true">
              <polygon points="0,0 8,0 0,8" fill="#750014" />
            </svg>
            {copy.pinOneLabel}
          </span>
          <span>{copy.dieLabel}</span>
        </div>

        {/* Die viewport */}
        <div className="relative aspect-[4/4.4] overflow-hidden rounded-[4px] border border-silver/35 bg-[#121518] transition-colors duration-300 group-hover:border-silver/70 print:border-slate-300 print:bg-surface-subtle">
          {!imageFailed ? (
            <picture>
              <source srcSet="/assets/portrait.webp" type="image/webp" />
              <img
                src="/assets/portrait.jpg"
                alt={copy.alt}
                width={960}
                height={1280}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="absolute inset-0 h-full w-full object-cover object-[50%_18%] transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </picture>
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#121518] font-display text-5xl font-bold leading-[1.2] tracking-tight text-white">
              {SHARED_PROFILE.initials}
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/35 to-transparent print:hidden"
          />

          <figcaption className="absolute inset-x-0 bottom-0 px-3.5 pb-3 pt-4 print:static print:px-1 print:pb-0 print:pt-2">
            <p className="font-display text-[17px] font-medium leading-[1.25] text-white print:text-black">
              {SHARED_PROFILE.name}
            </p>
            <p className="font-mono-tech mt-0.5 text-[14px] font-normal leading-[1.35] text-[#d4d8dc] print:text-ink-muted">
              {copy.institutionCaption}
            </p>
          </figcaption>
        </div>
      </figure>
    </div>
  );
}
