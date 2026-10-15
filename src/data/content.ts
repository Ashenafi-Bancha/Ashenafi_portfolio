import type { IconType } from 'react-icons';
import {
  SiClaude,
  SiCss,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiV0,
  SiVercel,
  SiWindsurf,
} from 'react-icons/si';
import {
  MousePointer2,
  Orbit,
  type LucideIcon,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/* Tech stack                                                          */
/* ------------------------------------------------------------------ */

export interface Tech {
  name: string;
  icon: IconType;
  color: string; // brand color, used for the icon tint on hover
}

export interface TechGroup {
  title: string;
  description: string;
  items: Tech[];
}

export const techGroups: TechGroup[] = [
  {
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
    ],
  },
  {
    title: 'Backend',
    description: 'APIs and services built to be predictable and secure.',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express', icon: SiExpress, color: 'currentColor' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'Supabase', icon: SiSupabase, color: '#3FCF8E' },
    ],
  },
  {
    title: 'Data',
    description: 'Relational and document models that scale cleanly.',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    ],
  },
  {
    title: 'Tooling & Cloud',
    description: 'The workflow that takes code from laptop to production.',
    items: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: 'currentColor' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Vercel', icon: SiVercel, color: 'currentColor' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
      { name: 'Linux', icon: SiLinux, color: '#FCC624' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* AI toolkit                                                          */
/* ------------------------------------------------------------------ */

export interface AITool {
  name: string;
  maker: string;
  icon: IconType | LucideIcon;
  color: string;
  usage: string;
  level: 'Expert' | 'Advanced' | 'Proficient';
}

export const aiTools: AITool[] = [
  {
    name: 'Claude Code',
    maker: 'Anthropic',
    icon: SiClaude,
    color: '#D97757',
    usage: 'Agentic coding in the terminal — multi-file refactors, test-driven fixes, code review and repo-wide changes.',
    level: 'Expert',
  },
  {
    name: 'Cursor',
    maker: 'Anysphere',
    icon: MousePointer2,
    color: 'currentColor',
    usage: 'AI-first editor for rapid feature work, codebase-aware chat and inline edits across large projects.',
    level: 'Expert',
  },
  {
    name: 'Antigravity',
    maker: 'Google',
    icon: Orbit,
    color: '#4285F4',
    usage: 'Agent-driven IDE for planning, executing and verifying tasks with browser-in-the-loop testing.',
    level: 'Expert',
  },
  {
    name: 'GitHub Copilot',
    maker: 'GitHub',
    icon: SiGithubcopilot,
    color: 'currentColor',
    usage: 'Inline completions and PR assistance woven into everyday editing and reviews.',
    level: 'Advanced',
  },
  {
    name: 'ChatGPT',
    maker: 'OpenAI',
    icon: SiOpenai,
    color: 'currentColor',
    usage: 'Architecture brainstorming, debugging sessions and fast research on unfamiliar APIs.',
    level: 'Advanced',
  },
  {
    name: 'Gemini',
    maker: 'Google',
    icon: SiGooglegemini,
    color: '#8E75B2',
    usage: 'Long-context analysis of docs and codebases, plus multimodal UI and diagram review.',
    level: 'Advanced',
  },
  {
    name: 'Windsurf',
    maker: 'Windsurf',
    icon: SiWindsurf,
    color: '#0B9F8A',
    usage: 'Agentic editing flows for scaffolding features and keeping context across sessions.',
    level: 'Proficient',
  },
  {
    name: 'v0 & Bolt',
    maker: 'Vercel · StackBlitz',
    icon: SiV0,
    color: 'currentColor',
    usage: 'Prompt-to-UI prototyping to validate product ideas in hours, then hardening them by hand.',
    level: 'Proficient',
  },
];

export const aiPrinciples = [
  { title: 'Spec first', text: 'Clear intent, constraints and acceptance criteria before any prompt.' },
  { title: 'Human in the loop', text: 'Every AI change is read, tested and owned — never pasted blind.' },
  { title: 'Ship faster', text: 'Agents handle the boilerplate so I can focus on architecture and UX.' },
];

export const aiLearning = {
  title: 'AI Engineering',
  summary:
    'Moving from using AI tools to building with them: designing, evaluating and shipping LLM-powered features into real products.',
  topics: [
    { name: 'LLM APIs & prompt engineering', note: 'Structured outputs, streaming, tool calling' },
    { name: 'RAG & vector search', note: 'Embeddings, chunking, retrieval quality' },
    { name: 'AI agents & MCP', note: 'Tool use, multi-step workflows, guardrails' },
    { name: 'Evals & observability', note: 'Measuring quality, cost and latency' },
    { name: 'Fine-tuning & open models', note: 'Hugging Face, adapters, when to fine-tune' },
    { name: 'Shipping AI to production', note: 'Caching, rate limits, safety and UX' },
  ],
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export interface ExperienceItem {
  role: string;
  company: string;
  type: 'Full-time' | 'Internship' | 'Freelance' | 'Program';
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'Full-Stack Developer',
    company: 'RedFox ICT Solution Plc',
    type: 'Full-time',
    period: 'Mar 2026 — Present',
    current: true,
    summary:
      'Building a modern ERP system and modernizing legacy ERP platforms with current stacks and better user experience.',
    highlights: [
      'Contribute to ERP architecture modernization across frontend and backend layers',
      'Upgrade legacy modules to modern frameworks, APIs and maintainable code patterns',
      'Redesign core workflows for clarity and speed with user-centered interfaces',
    ],
    tags: ['ERP', 'React', 'Node.js', 'SQL'],
  },
  {
    role: 'Software Development Trainee',
    company: 'INSA Summer Camp',
    type: 'Program',
    period: '2025',
    summary:
      'Selected for the Information Network Security Administration summer camp, development department, building secure applications.',
    highlights: [
      'Built features with a security-first mindset alongside a team of peers and mentors',
      'Applied secure coding practices through implementation and testing',
      'Practiced modern collaborative workflows: code review, branching and issue tracking',
    ],
    tags: ['Secure coding', 'Teamwork', 'Testing'],
  },
  {
    role: 'Full-Stack Developer Intern',
    company: 'Marata Film and Software College',
    type: 'Internship',
    period: '2024',
    summary:
      'Built and optimized the college website and LMS workflows for enrolment, curriculum visibility and student engagement.',
    highlights: [
      'Implemented a responsive UI architecture for key program pages',
      'Integrated the backend for dynamic content and inquiry handling',
      'Streamlined the journey from landing page to registration',
    ],
    tags: ['React', 'Node.js', 'LMS'],
  },
  {
    role: 'Full-Stack Software Engineer',
    company: 'Freelance & Product Collaborations',
    type: 'Freelance',
    period: '2023 — Present',
    summary:
      'Designing, shipping and running web platforms and apps for clients in the USA and Ethiopia, across mobility, hospitality, heritage tourism and education.',
    highlights: [
      'Built the Denver Black Limo LLC booking platform, admin console and driver mobile app (USA)',
      'Delivered the Lidya Cultural Food Zone website and restaurant management system',
      'Shipped sites for Bushaashe Garuwa, Addis Limo, Dallas Café, Da Mario’s Institute and more',
      'Own projects end to end, from UX and data modelling to deployment and support',
    ],
    tags: ['React', 'Next.js', 'Express', 'PostgreSQL', 'Prisma'],
  },
];

/* ------------------------------------------------------------------ */
/* Education                                                           */
/* ------------------------------------------------------------------ */

export interface EducationItem {
  institution: string;
  credential: string;
  field?: string;
  period: string;
  location: string;
  status: 'Graduated' | 'Completed';
  description: string;
  focus: string[];
}

export const education: EducationItem[] = [
  {
    institution: 'Addis Ababa University',
    credential: 'Bachelor of Science (BSc)',
    field: 'Computer Science',
    period: '2023 — 2026',
    location: 'Addis Ababa, Ethiopia',
    status: 'Graduated',
    description:
      "Ethiopia's oldest and leading university. Studied the foundations of computing with a strong emphasis on software engineering and building real, full-stack systems.",
    focus: [
      'Data Structures & Algorithms',
      'Software Engineering',
      'Database Systems',
      'Operating Systems',
      'Computer Networks',
      'Artificial Intelligence',
    ],
  },
  {
    institution: 'Wolaita Liqa School',
    credential: 'High School Diploma',
    field: 'Natural Science',
    period: 'Secondary & Preparatory',
    location: 'Wolaita Sodo, Ethiopia',
    status: 'Completed',
    description:
      'A competitive boarding school for high-achieving students, where I built a strong foundation in mathematics and science and the discipline that shapes how I learn today.',
    focus: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'],
  },
];

/* ------------------------------------------------------------------ */
/* Certificates                                                        */
/* ------------------------------------------------------------------ */

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  category: 'Frontend' | 'Backend' | 'AI' | 'Data' | 'DevOps' | 'Engineering';
  status: 'Completed' | 'In Progress';
  credentialUrl?: string;
}

// Replace issuers/dates with your real certificates and add `credentialUrl` links to verify them.
export const certificates: Certificate[] = [
  { title: 'Responsive Web Interface Development', issuer: 'Online Professional Program', date: '2025', category: 'Frontend', status: 'Completed' },
  { title: 'Backend API Development', issuer: 'Online Professional Program', date: '2025', category: 'Backend', status: 'Completed' },
  { title: 'Applied AI for Software Teams', issuer: 'Online Professional Program', date: '2025', category: 'AI', status: 'Completed' },
  { title: 'Relational Database Design & SQL', issuer: 'Online Professional Program', date: '2025', category: 'Data', status: 'Completed' },
  { title: 'Git & GitHub Collaboration Workflow', issuer: 'Online Professional Program', date: '2025', category: 'DevOps', status: 'Completed' },
  { title: 'INSA Summer Camp — Software Development', issuer: 'Information Network Security Administration', date: '2025', category: 'Engineering', status: 'Completed' },
  { title: 'Prompt Engineering & AI Workflow Design', issuer: 'Online Professional Program', date: '2026', category: 'AI', status: 'In Progress' },
  { title: 'Advanced React UI Engineering', issuer: 'Online Professional Program', date: '2026', category: 'Frontend', status: 'In Progress' },
];
