import React, { useState } from 'react';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { CORE_SKILLS, EXTENDED_STACK, type SkillCategory, type SkillItem } from '../data/portfolioData';
import { TechIcon } from './BrandIcons';

const FILTER_TABS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: `All (${CORE_SKILLS.length})` },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & Databases' },
  { id: 'tooling', label: 'Cloud & Tooling' },
];

const SkillCard: React.FC<{ skill: SkillItem; index: number }> = ({ skill, index }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(37, 99, 235, 0.11), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.24), ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      className="group relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/75 p-5 transition-transform duration-150 hover:-translate-y-0.5 hover:border-zinc-300 dark:hover:border-zinc-700"
    >
      {/* Pointer-tracking ambient spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
            <TechIcon id={skill.id} className="w-6 h-6" />
          </div>
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 text-right">
            {skill.role}
          </span>
        </div>

        <h3 className="mt-4 font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight">
          {skill.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {skill.summary}
        </p>
      </div>
    </motion.article>
  );
};

export const SkillsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<SkillCategory>('all');

  const visibleSkills =
    activeFilter === 'all'
      ? CORE_SKILLS
      : CORE_SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 2xl:px-12">
        {/* Section Header & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-zinc-200 dark:border-zinc-800"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              01. Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
              Tools used to build, connect, store, and deploy dependable web applications.
            </h2>
          </div>

          {/* Interactive Segmented Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative isolate px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'text-zinc-950 dark:text-zinc-50'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-skill-filter"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 z-0 rounded-lg bg-white dark:bg-zinc-800 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Core skills grid with brand marks and pointer spotlight */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5"
          >
            {visibleSkills.map((skill, index) => (
              <SkillCard key={skill.id} skill={skill} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Extended Enterprise & AI Stack */}
        <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0">
            Additional Engineering Capabilities
          </span>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
            {EXTENDED_STACK.map((item, idx) => (
              <React.Fragment key={item}>
                <span>{item}</span>
                {idx < EXTENDED_STACK.length - 1 && (
                  <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
