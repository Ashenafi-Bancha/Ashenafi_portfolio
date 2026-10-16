import type { IconType } from 'react-icons';
import {
  SiClaude,
  SiCloudflare,
  SiCss,
  SiDart,
  SiDigitalocean,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFlutter,
  SiFramer,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiResend,
  SiSqlite,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiV0,
  SiVercel,
  SiWindsurf,
} from 'react-icons/si';
import { MousePointer2, Orbit, ShieldCheck, type LucideIcon } from 'lucide-react';

export interface Tech {
  name: string;
  icon: IconType | LucideIcon;
  /** Official brand colour. 'currentColor' for black/white brands so they follow the theme. */
  color: string;
}

export interface TechGroup {
  id: string;
  title: string;
  description: string;
  items: Tech[];
}

export const techGroups: TechGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Interfaces that feel fast, accessible and premium.',
    items: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: 'currentColor' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Framer Motion', icon: SiFramer, color: '#0055FF' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS', icon: SiCss, color: '#663399' },
      { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'APIs and services built to be predictable and secure.',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express', icon: SiExpress, color: 'currentColor' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'Resend', icon: SiResend, color: 'currentColor' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    description: 'Cross-platform apps for drivers, donors and customers.',
    items: [
      { name: 'Flutter', icon: SiFlutter, color: '#02569B' },
      { name: 'Dart', icon: SiDart, color: '#0175C2' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational and document models that scale cleanly.',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'Prisma', icon: SiPrisma, color: 'currentColor' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'SQLite', icon: SiSqlite, color: '#0F80CC' },
      { name: 'Supabase', icon: SiSupabase, color: '#3FCF8E' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Cloud',
    description: 'From laptop to production, reliably.',
    items: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: 'currentColor' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Vercel', icon: SiVercel, color: 'currentColor' },
      { name: 'DigitalOcean', icon: SiDigitalocean, color: '#0080FF' },
      { name: 'Linux', icon: SiLinux, color: '#FCC624' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
    ],
  },
  {
    id: 'security',
    title: 'Security',
    description: 'Secure-by-design habits sharpened at INSA.',
    items: [
      { name: 'Secure coding', icon: ShieldCheck, color: '#22C55E' },
      { name: 'Auth & JWT', icon: SiJsonwebtokens, color: 'currentColor' },
      { name: 'Role-based access', icon: ShieldCheck, color: '#22C55E' },
      { name: 'Cloudflare', icon: SiCloudflare, color: '#F38020' },
    ],
  },
];

export interface AITool {
  name: string;
  maker: string;
  icon: IconType | LucideIcon;
  color: string;
  level: 'Expert' | 'Advanced' | 'Proficient';
}

export const aiTools: AITool[] = [
  { name: 'Claude Code', maker: 'Anthropic', icon: SiClaude, color: '#D97757', level: 'Expert' },
  { name: 'Cursor', maker: 'Anysphere', icon: MousePointer2, color: 'currentColor', level: 'Expert' },
  { name: 'Antigravity', maker: 'Google', icon: Orbit, color: '#4285F4', level: 'Expert' },
  { name: 'GitHub Copilot', maker: 'GitHub', icon: SiGithubcopilot, color: 'currentColor', level: 'Advanced' },
  { name: 'ChatGPT', maker: 'OpenAI', icon: SiOpenai, color: 'currentColor', level: 'Advanced' },
  { name: 'Gemini', maker: 'Google', icon: SiGooglegemini, color: '#8E75B2', level: 'Advanced' },
  { name: 'Windsurf', maker: 'Windsurf', icon: SiWindsurf, color: '#0B9F8A', level: 'Proficient' },
  { name: 'v0 & Bolt', maker: 'Vercel · StackBlitz', icon: SiV0, color: 'currentColor', level: 'Proficient' },
];

export const aiLearning = {
  title: 'Currently learning AI Engineering',
  summary: 'Moving from using AI tools to building with them: designing, evaluating and shipping LLM-powered features.',
  topics: ['LLM APIs & prompting', 'RAG & vector search', 'Agents & MCP', 'Evals & observability', 'Fine-tuning', 'AI in production'],
};
