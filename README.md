# Personal Portfolio

A modern, responsive portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Overview

Personal portfolio of **Ashenafi Bancha Bassa**: Full-Stack Software Engineer, AI enthusiast, and Computer Science graduate of Addis Ababa University.

Sections: Hero · About (with localization work) · Tech Stack · AI Toolkit · Projects (+ GitHub activity) · Experience · Education · Certificates · CV · Contact.

- Premium dark and light themes built on CSS design tokens (`src/index.css`). The site follows the OS theme until a visitor picks one.
- Secure contact form through Supabase Edge Functions and Cloudflare Turnstile.
- Respects `prefers-reduced-motion`, includes a skip link, and is fully responsive.

## Editing content

All content lives in two files, so you don't need to edit components:

- `src/data/profile.ts`: name, roles, summary, contact details, social links, CV path, navigation
- `src/data/content.ts`: tech stack, AI tools, projects, experience, education, certificates, languages

Replace `public/assets/docs/Ashenafi_Bancha_Resume.pdf` to update the CV, and `public/assets/images/Ashu.jpg` to change the portrait.

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Supabase Edge Functions

## Getting Started

1. Clone the repository

```bash
git clone https://github.com/Ashenafi-Bancha/Ashenafi_portfolio.git
cd Ashenafi_portfolio
```

2. Install dependencies

```bash
npm install
```

3. Run development server

```bash
npm run dev
```

4. Build for production

```bash
npm run build
```

## Available Scripts

- `npm run dev` starts local development server
- `npm run lint` runs ESLint
- `npm run typecheck` runs TypeScript type-checking
- `npm run build` creates production build
- `npm run preview` previews production build locally

## Branching

- `main` stable branch
- `dev` active development branch

## Contact

For opportunities or collaboration, use the contact section in the portfolio.
