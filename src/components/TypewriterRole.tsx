import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface TypewriterRoleProps {
  phrases: string[];
}

export const TypewriterRole: React.FC<TypewriterRoleProps> = ({ phrases }) => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState(phrases[0]?.slice(0, 1) ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const phrase = phrases[phraseIndex] ?? '';
    let timeoutId: number;

    if (!isDeleting && displayed.length < phrase.length) {
      const variance = 38 + Math.floor(Math.random() * 24);
      timeoutId = window.setTimeout(() => {
        setDisplayed(phrase.slice(0, displayed.length + 1));
      }, variance);
    } else if (!isDeleting && displayed.length === phrase.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    } else if (isDeleting && displayed.length > 0) {
      timeoutId = window.setTimeout(() => {
        setDisplayed(phrase.slice(0, displayed.length - 1));
      }, 22);
    } else {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setDisplayed('');
        setPhraseIndex((index) => (index + 1) % phrases.length);
      }, 240);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, isDeleting, phraseIndex, phrases]);

  return (
    <div
      className="flex min-h-8 max-w-full items-center font-mono text-base font-medium tracking-tight text-zinc-700 dark:text-zinc-300 sm:text-lg"
      aria-live="polite"
    >
      <span className="break-words">{displayed}</span>
      <motion.span
        aria-hidden="true"
        className="ml-1 inline-block h-5 w-[2.5px] shrink-0 rounded-xs bg-blue-600 dark:bg-blue-400 animate-caret"
        transition={{ duration: 0.12 }}
      />
    </div>
  );
};
