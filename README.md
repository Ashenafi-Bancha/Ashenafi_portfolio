# Ashenafi Bancha · Portfolio

Personal site of **Ashenafi Bancha Bassa**, Full-Stack Software Engineer and Wolaita Language Translator. Localizing technology and digitalizing businesses, in Ethiopia and abroad.

## Stack

- **Next.js 16** (App Router) + **TypeScript** (strict) + **React 19**
- **Tailwind CSS 4** with design tokens as CSS variables (`app/globals.css`)
- **React Three Fiber** + drei: custom-shader particle globe in the hero
- **GSAP** + ScrollTrigger + SplitText, **Lenis** smooth scroll synced to GSAP's ticker
- **Framer Motion** for UI micro-interactions, **next-themes** for dark/light
- **Resend** (optional) for the contact form, **Vercel Analytics**

## Editing content

Everything you'd want to change lives in `content/`. No component edits needed:

| File | What's in it |
|---|---|
| `content/profile.ts` | Name, title, mission, contact details, socials, stats, navigation, portrait (`photo`) |
| `content/projects.ts` | All projects + case-study text (challenge, solution, features, outcome), clients, **testimonials** |
| `content/services.ts` | Services, process steps, marquee words |
| `content/skills.ts` | Tech stack groups (brand colours), AI tools, AI learning roadmap |
| `content/experience.ts` | Work & education timeline, certificates (hidden until `showCertificates = true`), localization note |
| `content/i18n/en.ts` | UI strings (add `am.ts` with the same keys for Amharic) |

- **Portrait:** put the image in `public/assets/images/` and set `photo` in `content/profile.ts`.
- **Reviews:** add real client quotes to `testimonials` in `content/projects.ts`; the section switches to a draggable slider.
- **CV:** replace `public/assets/docs/Ashenafi_Bancha_Resume.pdf`.
- **Project screenshots:** `public/assets/projects/*.webp`, referenced by `image` in each project.

## Structure

```
app/                  routes: home, /work/[slug] case studies, 404, OG images, sitemap, robots, manifest, /api/contact
components/sections/  page sections (Hero, About, Services, SelectedWork, AllWork, Process, Experience, TechStack, …)
components/ui/        Nav + full-screen menu, command palette, cursor, preloader, theme toggle, primitives
components/three/     particle globe (WebGL) + static SVG fallback
components/providers/ theme, smooth scroll, route transitions, sound, toasts
hooks/                useTextReveal, useParallax, useMagnetic, useMediaQuery, useCursor
lib/                  GSAP setup + motion tokens, GitHub data, SEO/JSON-LD, OG renderer, i18n
content/              all site content
```

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## Deploy (Vercel)

Import the repo in Vercel; `vercel.json` pins the framework to Next.js. Optional environment variables are listed in `.env.example`:

- `RESEND_API_KEY`: enables real email delivery from the contact form (otherwise it offers a pre-filled email).
- `NEXT_PUBLIC_SITE_URL`: your custom domain, for canonical URLs, sitemap and OG images.
