import { useCallback, useEffect, useRef, useState } from 'react';

export function useCopyText(duration = 1800) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = useCallback(
    async (key: string, value: string) => {
      let succeeded = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
          succeeded = true;
        }
      } catch {
        succeeded = false;
      }

      if (!succeeded) {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.style.pointerEvents = 'none';
        document.body.appendChild(textarea);
        textarea.select();
        try {
          succeeded = document.execCommand('copy');
        } catch {
          succeeded = false;
        } finally {
          document.body.removeChild(textarea);
        }
      }

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      setCopiedKey(succeeded ? key : `${key}:error`);
      timerRef.current = window.setTimeout(() => setCopiedKey(null), duration);
    },
    [duration],
  );

  return { copiedKey, copy };
}
