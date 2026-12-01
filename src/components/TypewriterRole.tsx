import React, { useEffect, useState } from 'react';
import { Braces, ChevronRight } from 'lucide-react';

interface TypewriterRoleProps {
  phrases: string[];
}

export const TypewriterRole: React.FC<TypewriterRoleProps> = ({ phrases }) => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState(phrases[0]?.slice(0, 1) ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex] ?? '';
    let timeoutId: number;

    if (!isDeleting && displayed.length < currentPhrase.length) {
      const variance = 38 + Math.floor(Math.random() * 24);
      timeoutId = window.setTimeout(() => {
        setDisplayed(currentPhrase.slice(0, displayed.length + 1));
      }, variance);
    } else if (!isDeleting && displayed.length === currentPhrase.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    } else if (isDeleting && displayed.length > 0) {
      timeoutId = window.setTimeout(() => {
        setDisplayed(currentPhrase.slice(0, displayed.length - 1));
      }, 22);
    } else {
      timeoutId = window.setTimeout(() => {
        const nextIndex = (phraseIndex + 1) % phrases.length;
        setIsDeleting(false);
        setPhraseIndex(nextIndex);
        setDisplayed(phrases[nextIndex]?.slice(0, 1) ?? '');
      }, 240);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, isDeleting, phraseIndex, phrases]);

  const handleCycleNext = () => {
    setIsDeleting(false);
    const nextIdx = (phraseIndex + 1) % phrases.length;
    setPhraseIndex(nextIdx);
    setDisplayed(phrases[nextIdx]?.slice(0, 1) ?? '');
  };

  const currentPhrase = phrases[phraseIndex] ?? '';
  const progress = currentPhrase.length > 0 ? displayed.length / currentPhrase.length : 0;

  return (
    <div
      className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80 sm:p-5"
      aria-live="polite"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400">
            <Braces className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 sm:text-xs">
            Engineering focus
          </span>
        </div>

        <button
          type="button"
          onClick={handleCycleNext}
          title="Show next engineering focus"
          aria-label="Cycle to next engineering role"
          className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 text-xs font-medium text-zinc-600 transition-colors hover:border-blue-300 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-blue-500 dark:hover:text-blue-400 sm:px-3"
        >
          <span className="font-mono tabular-nums">
            {String(phraseIndex + 1).padStart(2, '0')}/{String(phrases.length).padStart(2, '0')}
          </span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex min-h-10 flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="break-words font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-xl">
          {displayed}
        </span>
        <span
          aria-hidden="true"
          className="inline-block h-5 w-[2.5px] shrink-0 animate-caret rounded-xs bg-blue-600 dark:bg-blue-400"
        />
      </div>

      <div
        className="mt-3 h-1 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800"
        aria-hidden="true"
      >
        <span
          className="block h-full rounded-full bg-blue-600 transition-[width] duration-100 dark:bg-blue-400"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </div>
  );
};
