import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, User } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa6';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { TypewriterRole } from './TypewriterRole';

type FrameMode = 'portrait' | 'specs';
type WorkbenchTab = 'profile' | 'education' | 'stack';

const MARQUEE_ITEMS = [
  'Full-Stack Enterprise Engineering',
  'Node.js & Express.js',
  'React.js · Next.js · TypeScript',
  'PostgreSQL · MySQL · Redis',
  'AWS EC2 · S3 · SQS · Docker',
  'Sarvam AI & LLM Integration',
];

interface CountUpCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
}

const CountUpCounter: React.FC<CountUpCounterProps> = ({ target, prefix = '', suffix = '' }) => {
  const count = useMotionValue(0);
  const roundedCount = useTransform(count, (value) => Math.round(value));
  const counterRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(counterRef, { once: false });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) {
      count.set(0);
      return;
    }
    if (prefersReducedMotion) {
      count.set(target);
      return;
    }

    const controls = animate(count, target, { duration: 1.4, ease: 'easeOut' });
    return () => controls.stop();
  }, [count, isInView, prefersReducedMotion, target]);

  return (
    <span ref={counterRef}>
      <span className="sr-only">{`${prefix}${target}${suffix}`}</span>
      <span aria-hidden="true">
        {prefix}
        <motion.span>{roundedCount}</motion.span>
        {suffix}
      </span>
    </span>
  );
};

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [frameMode] = useState<FrameMode>('portrait');
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('profile');
  const [portraitError, setPortraitError] = useState(false);

  // Subtle 3D tilt motion values for right-side showcase card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activePortraitSrc = PROFILE.portraitImage;

  return (
    <section id="about" className="pt-8 sm:pt-12 lg:pt-14 pb-10">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 2xl:px-12">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              {/* Clean Unboxed Kicker */}
              {/* Stylish Display Headline with Animated Accent Sweep */}
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 font-display font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance leading-[1.06]"
                style={{ fontSize: 'clamp(1.5rem, calc(3vw + 18.5px), 3.85rem)' }}
              >
                Building scalable applications &amp;{' '}
                <span className="relative inline-block whitespace-nowrap">
                  <span className="relative z-10 text-blue-600 dark:text-blue-400">
                    efficient workflows.
                  </span>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 bottom-1 h-2.5 w-full bg-blue-600/12 dark:bg-blue-400/15 origin-left rounded-xs"
                  />
                </span>
              </motion.h1>

              {/* Animated Typewriter Role Strip */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="mt-6"
              >
                <TypewriterRole phrases={PROFILE.typewriterRoles} />
              </motion.div>

              {/* Editorial Lead Prose */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="mt-6 max-w-xl text-base sm:text-[17px] leading-relaxed text-zinc-600 dark:text-zinc-300"
              >
                {PROFILE.bio}
              </motion.p>
            </div>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-zinc-950 text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 sm:px-6"
                >
                  <span>Explore Work</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="/Aritra-Sarkar-CV.pdf"
                  download="Aritra-Sarkar-CV.pdf"
                  title="Download Aritra Sarkar's CV"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:px-5"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <FaLinkedinIn className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <SiGithub className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive portrait */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex lg:items-center lg:justify-center"
            style={{ perspective: 1100 }}
          >
            <motion.div
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
              className="relative w-full max-w-[520px] min-h-[420px] lg:min-h-[500px] lg:h-[min(68vh,620px)] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm"
            >
              <AnimatePresence mode="wait">
                {frameMode === 'portrait' ? (
                  <motion.div
                    key="portrait-view"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full h-full min-h-[440px]"
                  >
                    {portraitError ? (
                      <div className="w-full h-full min-h-[440px] flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-800 text-white p-8 text-center">
                        <User className="w-12 h-12 text-blue-400 mb-3" aria-hidden="true" />
                        <div className="font-display text-2xl font-bold">{PROFILE.name}</div>
                        <div className="mt-1 text-sm text-zinc-300">{PROFILE.currentRole}</div>
                      </div>
                    ) : (
                      <img
                        src={activePortraitSrc}
                        alt={PROFILE.portraitAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitError(true)}
                        className="w-full h-full min-h-[440px] object-cover object-top"
                      />
                    )}

                    {/* Measured Editorial Scrim */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-zinc-950/90 via-zinc-950/45 to-transparent"
                    />

                    {/* Bottom portrait caption */}
                    <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex items-end gap-4">
                      <div>
                        <p className="font-display text-xl font-bold tracking-tight text-white">
                          {PROFILE.name}
                        </p>
                        <p className="mt-0.5 text-xs sm:text-sm text-zinc-200">
                          {PROFILE.currentRole} · {PROFILE.location}
                        </p>
                      </div>

                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="specs-view"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col justify-between w-full h-full min-h-[440px] p-5 sm:p-6 pt-16 sm:pt-16"
                  >
                    <div>
                      <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 overflow-x-auto">
                        {(
                          [
                            { id: 'profile', label: 'profile.ts' },
                            { id: 'education', label: 'education.json' },
                            { id: 'stack', label: 'stack.config' },
                          ] as const
                        ).map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-3 py-1.5 rounded-md font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              activeTab === tab.id
                                ? 'bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-xs'
                                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      <div className="mt-5 font-mono text-[13px] leading-6 overflow-x-auto">
                        <AnimatePresence mode="wait">
                          {activeTab === 'profile' && (
                            <motion.div
                              key="profile"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.16 }}
                              className="space-y-1.5 text-zinc-800 dark:text-zinc-200"
                            >
                              <div>
                                <span className="text-blue-600 dark:text-blue-400">export const</span>{' '}
                                <span className="font-semibold">engineer</span> = {'{'}
                              </div>
                              <div className="pl-4">
                                <span className="text-zinc-500 dark:text-zinc-400">name:</span>{' '}
                                <span className="text-emerald-700 dark:text-emerald-400">&quot;Aritra Sarkar&quot;</span>,
                              </div>
                              <div className="pl-4">
                                <span className="text-zinc-500 dark:text-zinc-400">role:</span>{' '}
                                <span className="text-emerald-700 dark:text-emerald-400">&quot;{PROFILE.currentRole}&quot;</span>,
                              </div>
                              <div className="pl-4">
                                <span className="text-zinc-500 dark:text-zinc-400">city:</span>{' '}
                                <span className="text-emerald-700 dark:text-emerald-400">&quot;Kolkata, India&quot;</span>,
                              </div>
                              <div className="pl-4">
                                <span className="text-zinc-500 dark:text-zinc-400">focus:</span> [
                              </div>
                              <div className="pl-8 text-emerald-700 dark:text-emerald-400">
                                &quot;Internal Enterprise Applications&quot;,
                              </div>
                              <div className="pl-8 text-emerald-700 dark:text-emerald-400">
                                &quot;Next.js &amp; TypeScript&quot;,
                              </div>
                              <div className="pl-8 text-emerald-700 dark:text-emerald-400">
                                &quot;LLM Integration &amp; Enterprise Systems&quot;,
                              </div>
                              <div className="pl-4">],</div>
                              <div>{'}'};</div>
                            </motion.div>
                          )}

                          {activeTab === 'education' && (
                            <motion.div
                              key="education"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.16 }}
                              className="space-y-1.5 text-zinc-800 dark:text-zinc-200"
                            >
                              <div>{'{'}</div>
                              <div className="pl-4">
                                  <span className="text-blue-600 dark:text-blue-400">&quot;bachelors&quot;</span>: {'{'}
                              </div>
                              <div className="pl-8">
                                <span className="text-zinc-500 dark:text-zinc-400">&quot;name&quot;:</span>{' '}
                                <span className="text-emerald-700 dark:text-emerald-400">
                                  &quot;Future Institute of Engineering &amp; Management&quot;
                                </span>
                                ,
                              </div>
                              <div className="pl-8">
                                <span className="text-zinc-500 dark:text-zinc-400">&quot;degree&quot;:</span>{' '}
                                <span className="text-emerald-700 dark:text-emerald-400">
                                  &quot;B.Tech ECE (2019–2022)&quot;
                                </span>
                                ,
                              </div>
                              <div className="pl-8">
                                  <span className="text-zinc-500 dark:text-zinc-400">&quot;result&quot;:</span>{' '}
                                  <span className="text-amber-600 dark:text-amber-400 tabular-nums">83.5%</span>
                              </div>
                              <div className="pl-4">{'},'}</div>
                              <div className="pl-4">
                                  <span className="text-blue-600 dark:text-blue-400">&quot;diploma&quot;</span>: {'{'}
                              </div>
                              <div className="pl-8">
                                  <span className="text-zinc-500 dark:text-zinc-400">&quot;name&quot;:</span>{' '}
                                <span className="text-emerald-700 dark:text-emerald-400">&quot;Shree Ramkrishna Institute of Science &amp; Technology&quot;</span>,
                              </div>
                              <div className="pl-8">
                                  <span className="text-zinc-500 dark:text-zinc-400">&quot;institute&quot;:</span>{' '}
                                  <span className="text-emerald-700 dark:text-emerald-400">&quot;Shree Ramkrishna Institute of Science &amp; Technology&quot;</span>
                                </div>
                                <div className="pl-8">
                                  <span className="text-zinc-500 dark:text-zinc-400">&quot;course&quot;:</span>{' '}
                                  <span className="text-emerald-700 dark:text-emerald-400">&quot;Electronics &amp; Telecommunication (2016–2019)&quot;</span>,
                                </div>
                                <div className="pl-8">
                                  <span className="text-zinc-500 dark:text-zinc-400">&quot;result&quot;:</span>{' '}
                                  <span className="text-amber-600 dark:text-amber-400 tabular-nums">75.4%</span>
                              </div>
                              <div className="pl-4">{'}'}</div>
                              <div>{'}'}</div>
                            </motion.div>
                          )}

                          {activeTab === 'stack' && (
                            <motion.div
                              key="stack"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.16 }}
                              className="space-y-1.5 text-zinc-800 dark:text-zinc-200"
                            >
                              <div>
                                <span className="text-blue-600 dark:text-blue-400">const</span>{' '}
                                <span className="font-semibold">toolkit</span> = {'{'}
                              </div>
                              <div className="pl-4">
                                <span className="text-zinc-500 dark:text-zinc-400">frontend:</span> [
                                <span className="text-emerald-700 dark:text-emerald-400">
                                  &quot;React.js&quot;, &quot;Node.js&quot;, &quot;Express.js&quot;
                                </span>
                                ],
                              </div>
                              <div className="pl-4">
                                <span className="text-zinc-500 dark:text-zinc-400">backend:</span> [
                                <span className="text-emerald-700 dark:text-emerald-400">
                                  &quot;REST APIs&quot;, &quot;WebSockets&quot;, &quot;Swagger / OpenAPI&quot;, &quot;Zod&quot;
                                </span>
                                ],
                              </div>
                              <div className="pl-4">
                                <span className="text-zinc-500 dark:text-zinc-400">databases:</span> [
                                <span className="text-emerald-700 dark:text-emerald-400">
                                  &quot;PostgreSQL&quot;, &quot;MySQL&quot;, &quot;Redis&quot;
                                </span>
                                ],
                              </div>
                              <div className="pl-4">
                                <span className="text-zinc-500 dark:text-zinc-400">workflow:</span> [
                                <span className="text-emerald-700 dark:text-emerald-400">
                                  &quot;Prisma&quot;, &quot;Sequelize&quot;, &quot;AWS EC2/S3/SQS&quot;, &quot;Docker&quot;
                                </span>
                                ]
                              </div>
                              <div>{'}'};</div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400">
                      Role, education, and technology details are shown in the portfolio sections.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Metrics Strip Below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 border-t border-b border-zinc-200 dark:border-zinc-800 py-6"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 tabular-nums">
                <CountUpCounter
                  target={metric.count}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </div>
              <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">{metric.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Animated Section Divider Marquee */}
      <div className="mt-10 border-y border-zinc-200/70 dark:border-zinc-800/70 bg-zinc-100/60 dark:bg-zinc-900/40 overflow-hidden py-3">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-6 px-3 text-xs font-medium tracking-wide text-zinc-600 dark:text-zinc-400 whitespace-nowrap"
            >
              {MARQUEE_ITEMS.map((item, idx) => (
                <React.Fragment key={`${dup}-${idx}`}>
                  <span>{item}</span>
                  <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                    ·
                  </span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
