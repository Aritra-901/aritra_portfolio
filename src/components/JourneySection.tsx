import React from 'react';
import { Briefcase, GraduationCap, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { JOURNEY_ENTRIES, type TimelineEntry } from '../data/portfolioData';

const EntryCard: React.FC<{ entry: TimelineEntry; index: number }> = ({ entry, index }) => {
  const Icon =
    entry.type === 'experience'
      ? Briefcase
      : entry.type === 'college'
      ? GraduationCap
      : BookOpen;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/75 p-6 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
          <span className="font-mono tabular-nums">{entry.period}</span>
          <span aria-hidden="true">·</span>
          <span>{entry.location}</span>
        </div>
        <span className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400 tabular-nums">
          {entry.scoreOrRole}
        </span>
      </div>

      <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
        {entry.title}
      </h3>
      <p className="mt-1 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
        {entry.institution}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {entry.summary}
      </p>

      {entry.highlights.length > 0 && (
        <ul className="mt-4 space-y-2 border-t border-zinc-200/70 pt-4 text-sm text-zinc-600 dark:border-zinc-800/70 dark:text-zinc-400">
          {entry.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="font-semibold text-blue-600 dark:text-blue-400">
                —
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.article>
  );
};

export const JourneySection: React.FC = () => {
  const experienceEntries = JOURNEY_ENTRIES.filter((e) => e.type === 'experience');
  const educationEntries = JOURNEY_ENTRIES.filter(
    (e) => e.type === 'college' || e.type === 'diploma'
  );

  return (
    <section id="journey" className="py-16 sm:py-20 border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 2xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl pb-8 border-b border-zinc-200 dark:border-zinc-800"
        >
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">03. Career Journey</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
            Professional experience and education, presented separately.
          </h2>
        </motion.div>

        <section id="experience" className="mt-10 scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-zinc-200 pb-5 dark:border-zinc-800"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
              Work
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              Professional Experience
            </h3>
          </motion.div>

          <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-2">
            {experienceEntries.map((entry, idx) => (
              <EntryCard key={entry.id} entry={entry} index={idx} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/75"
          >
            <h4 className="font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              Engineering Philosophy
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Focused on secure enterprise applications using Node.js, Express.js, React.js,
              Next.js, TypeScript, PostgreSQL, MySQL, Redis, AWS, and Docker.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-zinc-200/70 pt-4 text-xs font-mono text-zinc-600 dark:border-zinc-800/70 dark:text-zinc-400">
              <span>Clean Code</span>
              <span aria-hidden="true">·</span>
              <span>API Contracts</span>
              <span aria-hidden="true">·</span>
              <span>Dockerized Delivery</span>
            </div>
          </motion.div>
        </section>

        <section
          id="education"
          className="mt-14 scroll-mt-24 border-t border-zinc-200 pt-10 dark:border-zinc-800"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-zinc-200 pb-5 dark:border-zinc-800"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
              Learning
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              Education
            </h3>
          </motion.div>

          <div className="relative mt-6 max-w-4xl space-y-5 pl-6 sm:pl-8">
            <div
              aria-hidden="true"
              className="absolute bottom-3 left-2 top-3 w-px bg-zinc-200 dark:bg-zinc-800 sm:left-2.5"
            />
            {educationEntries.map((entry, idx) => (
              <div key={entry.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[19px] top-7 h-2.5 w-2.5 rounded-full border-2 border-blue-600 bg-[#FAF9F6] dark:border-blue-400 dark:bg-[#09090B] sm:-left-[25px]"
                />
                <EntryCard entry={entry} index={idx} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
};
