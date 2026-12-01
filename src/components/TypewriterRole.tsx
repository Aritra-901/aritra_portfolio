import React, { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface TypewriterRoleProps {
  phrases: string[];
}

export const TypewriterRole: React.FC<TypewriterRoleProps> = ({ phrases }) => {
  const prefersReducedMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState(
    prefersReducedMotion ? phrases[0] : phrases[0]?.slice(0, 1) ?? ''
  );
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayed(phrases[phraseIndex] ?? phrases[0]);
      return;
    }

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
  }, [displayed, isDeleting, phraseIndex, phrases, prefersReducedMotion]);

  const handleCycleNext = () => {
    setIsDeleting(false);
    const nextIdx = (phraseIndex + 1) % phrases.length;
    setPhraseIndex(nextIdx);
    setDisplayed(prefersReducedMotion ? phrases[nextIdx] : phrases[nextIdx]?.slice(0, 1) ?? '');
  };

  const currentPhrase = phrases[phraseIndex] ?? '';
  const progress = currentPhrase.length > 0 ? displayed.length / currentPhrase.length : 0;

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 px-4 py-3.5 max-w-xl"
      aria-live="polite"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 min-w-0">
          <span className="text-blue-600 dark:text-blue-400 font-semibold select-none">role</span>
          <span className="text-zinc-400 dark:text-zinc-600 select-none">=</span>
          <span className="inline-flex items-center min-h-[1.75rem] min-w-0">
            <span className="text-zinc-950 dark:text-zinc-50 font-medium tracking-tight truncate">
              &ldquo;{displayed}&rdquo;
            </span>
            <motion.span
              aria-hidden="true"
              className="ml-1 inline-block w-[2.5px] h-5 bg-blue-600 dark:bg-blue-400 rounded-xs animate-caret shrink-0"
              transition={{ duration: 0.12 }}
            />
          </span>
        </div>

        <button
          type="button"
          onClick={handleCycleNext}
          title="Next engineering role"
          aria-label="Cycle to next engineering role"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0 cursor-pointer"
        >
          <span className="tabular-nums">
            0{phraseIndex + 1}/0{phrases.length}
          </span>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Subtle typing progress hairline */}
      <div className="mt-2.5 h-[2px] w-full bg-zinc-100 dark:bg-zinc-800/80 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-blue-600 dark:bg-blue-400 origin-left"
          animate={{ scaleX: progress }}
          transition={{ duration: 0.12, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};
