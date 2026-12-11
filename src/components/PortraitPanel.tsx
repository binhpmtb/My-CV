import { ImagePlus, Trash2 } from 'lucide-react';
import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import { type PortfolioContent, SHARED_PROFILE } from '../data/profile';

const PHOTO_STORAGE_KEY = 'tb-portrait-data-url';
const MAX_DIMENSION = 960;

type ErrorKey =
  | 'errInvalidType'
  | 'errReadFile'
  | 'errDecodeImage'
  | 'errPreview'
  | 'errStorageFull'
  | 'errLoadGeneric';

interface PortraitPanelProps {
  discipline: string;
  copy: PortfolioContent['portrait'];
}

function readSavedPhoto(): string | null {
  try {
    const saved = localStorage.getItem(PHOTO_STORAGE_KEY);
    return saved && saved.startsWith('data:image/') ? saved : null;
  } catch {
    return null;
  }
}

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('errReadFile'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('errDecodeImage'));
      img.onload = () => {
        const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('errPreview'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function PortraitPanel({ discipline, copy }: PortraitPanelProps) {
  const [photoUrl, setPhotoUrl] = useState<string | null>(readSavedPhoto);
  const [loadFailed, setLoadFailed] = useState(false);
  const [errorKey, setErrorKey] = useState<ErrorKey | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setLoadFailed(false);
  }, [photoUrl]);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorKey('errInvalidType');
      return;
    }

    try {
      setErrorKey(null);
      const dataUrl = await resizeImageToDataUrl(file);
      setPhotoUrl(dataUrl);
      try {
        localStorage.setItem(PHOTO_STORAGE_KEY, dataUrl);
      } catch {
        setErrorKey('errStorageFull');
      }
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      if (code === 'errReadFile' || code === 'errDecodeImage' || code === 'errPreview') {
        setErrorKey(code);
      } else {
        setErrorKey('errLoadGeneric');
      }
    }
  };

  const handleRemove = () => {
    setPhotoUrl(null);
    setErrorKey(null);
    try {
      localStorage.removeItem(PHOTO_STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  };

  const showImage = Boolean(photoUrl && !loadFailed);

  return (
    <figure className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white lg:min-h-[430px] print:min-h-[220px]">
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFileChange}
        className="sr-only"
        aria-label={copy.uploadAriaLabel}
      />

      {showImage ? (
        <>
          <img
            src={photoUrl!}
            alt={copy.alt}
            referrerPolicy="no-referrer"
            onError={() => setLoadFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"
          />
          <div className="relative z-10 flex justify-end gap-2 p-5 print:hidden">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-slate-950/70 px-3.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-slate-950/90"
            >
              <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.replacePhoto}
            </button>
            <button
              type="button"
              onClick={handleRemove}
              aria-label={copy.removePhotoAriaLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950/70 text-white backdrop-blur-sm transition-colors duration-150 hover:bg-slate-950/90"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <figcaption className="relative z-10 mt-auto flex items-end justify-between gap-4 p-6 text-white">
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold tracking-tight">
                {SHARED_PROFILE.name}
              </p>
              <p className="num-sans truncate text-[13px] tracking-[0.02em] text-slate-200">
                {copy.institutionCaption}
              </p>
            </div>
          </figcaption>
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_20%,rgba(39,79,84,0.08),transparent_55%)]"
          />

          <svg
            viewBox="0 0 480 480"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full text-slate-200/75"
          >
            <line x1="120" y1="0" x2="120" y2="480" stroke="currentColor" strokeWidth="1" />
            <line x1="240" y1="0" x2="240" y2="480" stroke="currentColor" strokeWidth="1" />
            <line x1="360" y1="0" x2="360" y2="480" stroke="currentColor" strokeWidth="1" />
            <line x1="0" y1="160" x2="480" y2="160" stroke="currentColor" strokeWidth="1" />
            <line x1="0" y1="320" x2="480" y2="320" stroke="currentColor" strokeWidth="1" />
            <circle cx="240" cy="212" r="106" stroke="currentColor" strokeWidth="1" />
            <circle cx="240" cy="212" r="148" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" />
          </svg>

          <svg
            viewBox="0 0 640 140"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-14 h-32 w-[118%] max-w-none"
          >
            <path
              className="optical-wave-secondary stroke-slate-300"
              d="M0 78 C 53 38, 107 118, 160 78 C 213 38, 267 118, 320 78 C 373 38, 427 118, 480 78 C 533 38, 587 118, 640 78"
              fill="none"
              strokeWidth="1.25"
            />
            <path
              className="optical-wave-primary stroke-accent/65"
              d="M0 70 C 40 20, 80 120, 120 70 C 160 20, 200 120, 240 70 C 280 20, 320 120, 360 70 C 400 20, 440 120, 480 70 C 520 20, 560 120, 600 70 C 620 45, 630 58, 640 70"
              fill="none"
              strokeWidth="1.65"
            />
            <path
              className="optical-wave-primary stroke-accent/22"
              d="M0 86 C 80 54, 160 118, 240 86 C 320 54, 400 118, 480 86 C 560 54, 600 104, 640 86"
              fill="none"
              strokeWidth="1"
            />
          </svg>

          <div className="meta-date relative z-10 flex items-center justify-between px-6 pt-5 font-normal text-slate-500">
            <span>SV2024-116 · FSO-MIMO</span>
            <span>{copy.topRightLabel}</span>
          </div>

          <div className="relative z-10 my-auto flex flex-col items-center justify-center px-6 py-10 text-center">
            <span className="font-display text-7xl font-bold tracking-[-0.04em] text-slate-900 sm:text-8xl">
              {SHARED_PROFILE.initials}
            </span>
            <span className="mt-3 text-sm font-normal text-slate-600">{discipline}</span>
          </div>

          <figcaption className="relative z-10 flex items-center justify-between gap-3 border-t border-slate-200/80 bg-white/85 px-6 py-4 backdrop-blur-sm">
            <span className="meta-date min-w-0 truncate font-normal text-slate-600">
              {copy.institutionCaption}
            </span>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-[#F8F9FB] px-3.5 text-xs font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100 print:hidden"
            >
              <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.addPhoto}
            </button>
          </figcaption>
        </>
      )}

      {errorKey && (
        <div
          role="alert"
          className="absolute inset-x-4 bottom-20 z-20 rounded-lg border border-red-200 bg-white/95 px-3.5 py-2.5 text-xs text-red-700 shadow-sm"
        >
          {copy[errorKey]}
        </div>
      )}
    </figure>
  );
}
