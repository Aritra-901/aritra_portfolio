import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CORE_SKILLS, EXTENDED_STACK, type SkillCategory, type SkillItem } from '../data/portfolioData';
import { TechIcon } from './BrandIcons';

const FILTER_TABS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All skills' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Databases' },
  { id: 'tooling', label: 'Cloud & Tooling' },
];

interface SkillGroup {
  label: string;
  skills: SkillItem[];
}

interface SkillLaneProps {
  groups: SkillGroup[];
  reverse?: boolean;
}

const SkillLane: React.FC<SkillLaneProps> = ({ groups, reverse = false }) => {
  const skillCount = groups.reduce((count, group) => count + group.skills.length, 0);

  return (
    <div className="skill-marquee-mask">
      <div
        className={`skill-marquee-track ${reverse ? 'skill-marquee-reverse' : ''}`}
        style={{ animationDuration: `${Math.max(18, skillCount * 2)}s` }}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            className="skill-marquee-group"
          >
            {groups.map((group) => (
              <div
                key={group.label}
                className="inline-flex shrink-0 items-center gap-6 border-l border-zinc-300 pl-6 first:border-l-0 first:pl-0 dark:border-zinc-700"
              >
                <span className="whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
                  {group.label}
                </span>
                <div className="flex items-center gap-7">
                  {group.skills.map((skill) => (
                    <motion.div
                      key={skill.id}
                      title={`${skill.name} — ${skill.role}`}
                      whileHover={{ y: -5, scale: 1.04 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                      className="group inline-flex shrink-0 items-center gap-3 py-2 text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center">
                        <TechIcon
                          id={skill.id}
                          className="h-9 w-9 transition-transform duration-200 group-hover:scale-110"
                        />
                      </span>
                      <span className="flex min-w-32 flex-col">
                        <span className="whitespace-nowrap font-mono text-sm font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
                          {skill.name}
                        </span>
                        <span className="mt-0.5 whitespace-nowrap text-xs text-zinc-500 dark:text-zinc-400">
                          {skill.role}
                        </span>
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export const SkillsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<SkillCategory>('all');

  const visibleSkills =
    activeFilter === 'all'
      ? CORE_SKILLS
      : CORE_SKILLS.filter((skill) => skill.category === activeFilter);
  const groups: SkillGroup[] = [
    { label: 'Frontend', skills: visibleSkills.filter((skill) => skill.category === 'frontend') },
    { label: 'Backend', skills: visibleSkills.filter((skill) => skill.category === 'backend') },
    { label: 'Databases', skills: visibleSkills.filter((skill) => skill.category === 'database') },
    { label: 'Cloud & Tooling', skills: visibleSkills.filter((skill) => skill.category === 'tooling') },
  ].filter((group) => group.skills.length > 0);
  const mobileGroups = [0, 1].map((row) =>
    groups
      .map((group) => ({
        ...group,
        skills: group.skills.filter((_, index) => index % 2 === row),
      }))
      .filter((group) => group.skills.length > 0)
  );

  return (
    <section id="skills" className="overflow-hidden border-t border-zinc-200 py-16 dark:border-zinc-800 sm:py-20">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 2xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 dark:border-zinc-800 md:flex-row md:items-end"
        >
          <div className="min-w-0 max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
              01. Technical Skills
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
              The tools behind the work.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              A moving snapshot of the technologies I use to build and ship dependable products.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex max-w-full min-w-0 flex-nowrap items-center gap-x-4 overflow-x-auto overscroll-x-contain self-start border-b border-zinc-200 pb-1 dark:border-zinc-800 sm:gap-x-6 md:max-w-[58%] md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              const skillCount =
                tab.id === 'all'
                  ? CORE_SKILLS.length
                  : CORE_SKILLS.filter((skill) => skill.category === tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  aria-label={`${tab.label} skills, ${skillCount} total`}
                  className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap pb-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'text-blue-700 dark:text-blue-300'
                      : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-skill-filter"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-blue-600 dark:bg-blue-400"
                    />
                  )}
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  >
                    {String(skillCount).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="relative mt-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="w-full"
              role="tabpanel"
            >
              <div className="hidden md:block">
                <SkillLane groups={groups} />
              </div>
              <div className="space-y-2 md:hidden">
                {mobileGroups.map((rowGroups, index) => (
                  <SkillLane key={index} groups={rowGroups} reverse={index === 1} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
          <ul className="sr-only">
            {visibleSkills.map((skill) => (
              <li key={skill.id}>
                {skill.name}: {skill.role}. {skill.summary}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-zinc-200 pt-5 dark:border-zinc-800 sm:flex-row sm:items-start">
          <span className="shrink-0 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Also working with
          </span>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {EXTENDED_STACK.join('  ·  ')}
          </p>
        </div>
      </div>
    </section>
  );
};
