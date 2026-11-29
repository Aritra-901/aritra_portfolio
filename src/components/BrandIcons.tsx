import React from 'react';
import type { IconType } from 'react-icons';
import {
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiJira,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiRedis,
  SiSequelize,
  SiSwagger,
  SiTypescript,
  SiZod,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import type { TechIconKey } from '../data/portfolioData';

const BRAND_ICONS: Record<TechIconKey, IconType> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  nodejs: SiNodedotjs,
  express: SiExpress,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  mysql: SiMysql,
  sequelize: SiSequelize,
  prisma: SiPrisma,
  redis: SiRedis,
  swagger: SiSwagger,
  zod: SiZod,
  aws: FaAws,
  docker: SiDocker,
  postman: SiPostman,
  git: SiGit,
  github: SiGithub,
  jira: SiJira,
};

const BRAND_COLORS: Record<TechIconKey, string> = {
  react: '#61dafb',
  nextjs: 'currentColor',
  typescript: '#3178c6',
  javascript: '#f7df1e',
  nodejs: '#5fa04e',
  express: 'currentColor',
  postgresql: '#4169e1',
  mongodb: '#47a248',
  mysql: '#4479a1',
  sequelize: '#52b0e7',
  prisma: '#5a67d8',
  redis: '#dc382d',
  swagger: '#85ea2d',
  zod: '#3068b7',
  aws: '#ff9900',
  docker: '#2496ed',
  postman: '#ff6c37',
  git: '#f05032',
  github: 'currentColor',
  jira: '#0052cc',
};

const MONOCHROME_ICONS = new Set<TechIconKey>(['nextjs', 'express', 'github']);

interface TechIconProps {
  id: TechIconKey;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ id, className = 'h-7 w-7' }) => {
  const Icon = BRAND_ICONS[id];
  const neutralClass = MONOCHROME_ICONS.has(id) ? 'text-zinc-900 dark:text-zinc-100' : '';

  return (
    <Icon
      aria-hidden="true"
      focusable="false"
      className={`${className} ${neutralClass}`}
      style={{ color: BRAND_COLORS[id] }}
    />
  );
};