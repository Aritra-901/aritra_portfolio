import React from 'react';
import { ArrowUp } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.5 }}
      transition={{ duration: 0.35 }}
      className="border-t border-zinc-200 dark:border-zinc-800 py-8"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 2xl:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-display font-semibold text-zinc-900 dark:text-zinc-100">
            {PROFILE.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE.location}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">&copy; 2026</span>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </motion.footer>
  );
};
