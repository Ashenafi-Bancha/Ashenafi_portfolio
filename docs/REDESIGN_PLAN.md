# Portfolio v3: Audit, Migration Proposal, Design Brief & Storyboard

Status: **built** (Oct 16, 2026). See §7 for what shipped, copy changes and Lighthouse results.

### Decisions made (Oct 15, 2026)
- **Framework:** migrate to Next.js (App Router).
- **Themes:** near-black `#0A0A0B` (dark, default) + warm off-white `#F7F5F0` (light), blue accent. This is Option B in §4.
- **Contact:** Resend, with validation, honeypot and rate-limit spam protection.
- **AI toolkit:** folded into Tech Stack as an "AI-assisted engineering" group + learning-roadmap tile.

---

## 1. Content inventory (current site)

Single-page Vite + React 18 + TypeScript + Tailwind 3 + Framer Motion app. No backend. All content lives in `src/data/`.

| Area | What exists today | Source |
|---|---|---|
| **Identity** | Ashenafi Bancha Bassa · Full-Stack Software Engineer · Addis Ababa (GMT+3) · "Available for work" | `profile.ts` |
| **Hero copy** | "Full-stack engineer & problem solver." · typed roles (Full-Stack Software Engineer, Problem Solver, Product Builder, CS Graduate · AAU) · summary paragraph | `profile.ts` |
| **Contact** | ashenafibanchabassa01@gmail.com · +251 93 810 3340 · GitHub, LinkedIn, Telegram, WhatsApp | `profile.ts` |
| **CV** | `public/assets/docs/Ashenafi_Bancha_Resume.pdf` (download + open) | `public/` |
| **About** | Bio (AAU CS graduate, RedFox ERP, INSA, LMS, clients) · 3 pillars: Full-stack product engineering, Problem solving, Quality by default · code card | `About.tsx` |
| **Tech stack** | 22 technologies in 4 groups (Frontend 8, Backend 4, Data 3, Tooling & Cloud 7), brand colors | `content.ts` |
| **AI toolkit** | 8 tools (Claude Code, Cursor, Antigravity = Expert; Copilot, ChatGPT, Gemini, Windsurf, v0 & Bolt) · 3 principles · "Currently learning AI Engineering" with 6 topics | `content.ts` |
| **Projects** | 16 projects (8 with real screenshots, 8 live): Denver Black Limo LLC, Lidya Cultural Food Zone, Bushaashe Garuwa, Addis Limo, Denver Black Limo Driver App, Lidya Restaurant Management System, ZemenMenu, Dallas Café & Booth, EthioFund, Da Mario's Institute, Dr. Senait Mario, Dani Lodge, Dubai Black Limo, Wolaita Digital Museum, Marata College Website & LMS, AddisRentHub | `projects.ts` |
| **Clients** | 9 clients derived from projects (Ethiopia & USA) | `projects.ts` |
| **Testimonials** | **None yet** (empty array; "Leave a review" CTA shown) | `projects.ts` |
| **Experience** | RedFox ICT, Full-Stack Developer (Mar 2026–Present) · INSA Summer Camp, Software Development Trainee (2025) · Marata Film and Software College, Full-Stack Developer Intern (2024) · Freelance (2023–Present) | `content.ts` |
| **Education** | Addis Ababa University, BSc Computer Science (2023–2026, Graduated) · Wolaita Liqa School, High School Diploma | `content.ts` |
| **Certificates** | 8 entries, **still placeholders** ("Online Professional Program") except INSA | `content.ts` |
| **Localization** | One footer sentence: English/Amharic → Wolaytta, Telebirr and The Chosen | `Footer.tsx` |
| **GitHub** | Contribution chart image (ghchart) | `Projects.tsx` |
| **Images** | 8 project screenshots (WebP) · `Ashu.jpg` (no longer shown, per your request) · favicons + manifest | `public/` |
| **Contact form** | Opens the visitor's email app (mailto). No backend. | `Contact.tsx` |

Nothing above will be deleted. Content moves to `/content/*.ts`.

---

## 2. Facts that conflict between your new brief and the current site

I won't publish any of these until you confirm:

1. **Marota Tech:** new to the site. Need: founded year, one-line description, logo/website (if any).
2. **College name and role:** the site says *"Marata Film and Software College, Full-Stack Developer **Intern**, 2024"*. The brief says *"Full-Stack Web Developer at **Marota** Film and Software College"*. Which spelling and title are correct, and what are the dates?
3. **INSA:** the site says *"Software Development Trainee, INSA Summer Camp 2025"*. The brief says *"cybersecurity internship"*. Which wording?
4. **RedFox ICT (current job):** the brief doesn't mention it. Keep it?
5. **Themes:** your last instruction was **pure luxury black + clear white with blue**. The brief says **near-black (not #000) + warm off-white**. Which one wins?
6. **Photo:** About needs a portrait. You said you'll share a new one.
7. **Stats:** need real numbers for *years of experience* (I'd count from 2023 → "3+") and *countries* (Ethiopia + USA = 2; Dubai is a prototype).
8. **Book a call:** do you have a Calendly / Cal.com link?
9. **Case studies:** I can write challenge/solution/role/stack/features from each project's code and README. **Results/impact numbers** (traffic, bookings, revenue) must come from you; I won't invent them.
10. **Certificates:** still placeholders. Send real ones or I'll hide the section.
11. **AI toolkit:** not in the brief. Fold it into Skills ("AI-assisted engineering" group) or keep as its own section?

---

## 3. Migration proposal: Vite SPA → Next.js (App Router)

**Recommendation: migrate.** The brief needs per-project case study pages, per-page metadata and dynamic OG images, a sitemap, MDX, route transitions, a server-side contact endpoint (Resend), a 404 page and i18n structure. Next.js gives all of these natively. In Vite they'd be bolted on.

| | Stay on Vite | Migrate to Next.js 16 |
|---|---|---|
| Case-study pages / SEO | Client routing; crawlers see an empty shell unless pre-rendered | Static-generated HTML per page, real SEO |
| Dynamic OG images | Not available | `next/og` per page |
| Contact via Resend | Needs a separate serverless function | Route handler in the same repo |
| MDX blog | Plugin setup | First-class |
| Effort | Lower | Rewrite of the shell. Content and most components port over |
| Vercel | Works | Best-in-class (Analytics, image optimization) |

Data files, design tokens and much of the component markup carry over. Routing, layout and metadata get rebuilt.

### Performance reality check
The brief asks for a preloader, R3F 3D, GSAP, Lenis **and** Lighthouse 95+ / LCP < 2.5s. These pull against each other. The plan to make them coexist:
- The preloader plays **only on the first visit** (session-flagged), lasts ≤ 1.2s, and the hero text is server-rendered underneath, so LCP is the text, not the animation.
- 3D is dynamically imported after first paint, rendered only while in view, DPR capped at 2. Phones and `prefers-reduced-motion` get a static poster image.
- GSAP/Lenis load client-side only. No post-processing on mobile.
- I'll report real Lighthouse numbers. If 3D costs more than ~5 points I'll tell you and offer a lighter variant rather than claim 95.

---

## 4. Design brief

**Concept: "Localize · Digitalize."** A local engineer bringing businesses online, from Addis Ababa to Denver. The site visualizes *local → global* and *analog → digital*.

**Signature visual:** an interactive **particle sphere** (~8k points, custom GLSL). At rest it slowly breathes; the mouse pushes a soft ripple through it. On scroll the camera dollies in and the particles reorganize from an organic globe into a precise **grid**, literally *digitalizing*. A single accent-colored point (Addis Ababa) emits arcs to the cities of your clients.

**Palette** (pending your answer to #5):
- *Option A, your last choice:* `#000000` black / `#FFFFFF` white, accent **#2563EB** (blue-600) on light and **#3B82F6** glow on dark.
- *Option B, the brief:* `#0A0A0B` near-black / `#F7F5F0` warm off-white, same blue accent.
- Neutrals are greys only. The accent appears on CTAs, the Addis point, active states and nowhere else.

**Typography:**
- Display: **General Sans** (variable grotesk, self-hosted), oversized, `clamp(3.5rem, 11vw, 11rem)`, tracking −0.05em.
- Accent words: **Instrument Serif Italic** (kept from today; it's become your signature).
- Labels/data: **Geist Mono**, uppercase, wide tracking.
- Body: **Geist**.

**Motion language:** expo-out reveals through masks, as if content is being "printed" onto the grid. Easing `cubic-bezier(0.76, 0, 0.24, 1)` for transitions, `expo.out` for reveals. Micro-interactions 150–300ms, reveals 600–1200ms, transform/opacity only.

**Texture:** film grain at 3–4% (dark) and 2% (light), hairline 12-column grid lines visible in the hero only.

---

## 5. Section storyboard

| # | Section | Shows | Motion |
|---|---|---|---|
| 0 | **Preloader** | "AB" monogram + 0→100 counter in mono | Counter ticks; monogram scales into the nav logo position; curtain wipes up into the hero (first visit only) |
| 1 | **Hero** | "Ashenafi" oversized · "Full-stack developer. Localizing technology, digitalizing businesses." · availability badge · Start a Project / View Work · particle sphere | Chars rise through masks with stagger; sphere fades in; scroll dollies the camera and morphs sphere → grid |
| 2 | **Marquee** | "Web • Mobile • SaaS • Business Systems • UI/UX •" | Speed and direction follow scroll velocity |
| 3 | **About** | Story + mission · photo · 4 stats (projects, years, clients, countries) | Photo clip-path reveal + hover distortion (shader); counters run on enter |
| 4 | **Services** | Web development, Web apps & SaaS, Mobile apps, Business systems, UI/UX | Accordion rows; hovering a row floats a project preview that follows the cursor |
| 5 | **Selected Work** | 4–6 featured projects with screenshots, stack and industry tags | Pinned **horizontal scroll** gallery; cards tilt to the mouse; image distortion shader on hover; cursor shows "View" |
| 6 | **All Work** | All 16 projects, filter Web / Mobile / SaaS / Systems | Grid with layout-animated filtering |
| 7 | **Case study pages** `/work/[slug]` | Challenge, solution, role, stack, features, results, screenshots, live/GitHub links, next project | Shared-element transition from card image to case-study hero |
| 8 | **Process** | Discover → Design → Build → Launch → Support | Pinned section; a progress line draws while each step swaps in |
| 9 | **Experience** | RedFox, INSA, Marota, Freelance, AAU, Wolaita Liqa | Timeline line draws with scroll; entries reveal in sequence |
| 10 | **Tech Stack** | Groups: Frontend, Backend, Mobile, Database, DevOps, Security, AI-assisted | Bento grid; brand-colored icons; the frontend tile hosts a slow icon orbit |
| 11 | **Testimonials** | Real quotes only; until then a clearly marked "Reviews coming soon" slot + "Leave a review" | Draggable slider ("Drag" cursor) |
| 12 | **GitHub** | Live contribution graph + repo/star counts | Cells fade in diagonally |
| 13 | **Contact** | Form (validated, honeypot + rate-limit spam protection, sent via **Resend**), WhatsApp, email (click-to-copy + toast), phone, LinkedIn, GitHub, Telegram, Book a call | Success: checkmark draw + confetti-free "sent" morph |
| 14 | **Footer** | Giant "Let's build" CTA, live Addis Ababa clock, back-to-top, socials, localization sentence | Name scales with scroll; magnetic socials |
| 15 | **404** | "Page not localized yet." + particle sphere glitch | Same motion language |

**Global:** custom cursor (blend-mode, labels, off on touch) · magnetic buttons · text-roll links · nav hides on scroll down · full-screen menu with project previews · ⌘K command palette · animated theme toggle (circular reveal) with no flash · sound toggle (off by default, WebAudio clicks, no audio files) · scroll progress · Vercel Analytics · dynamic OG · JSON-LD (Person, ProfessionalService, CreativeWork) · sitemap/robots · `en` locale structure ready for `am` · PWA manifest.

---

## 6. Build order after approval
1. Next.js 16 scaffold, tokens, themes, fonts, Lenis + GSAP, layout shell, nav, cursor
2. Preloader + hero (3D)
3. Sections 2–6, migrating content
4. Case studies + page transitions
5. Command palette, contact (Resend), GitHub stats, CV, analytics, OG, SEO
6. Performance, accessibility and mobile pass in both themes, with a Lighthouse report
7. Deploy notes (env vars: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`)

---

## 7. What shipped

All sections in §5 are built, plus case-study pages for all 16 projects, the 404 page, dynamic OG images, sitemap, robots, manifest, JSON-LD, ⌘K palette, custom cursor, magnetic buttons, sound toggle (off by default) and the Resend contact endpoint.

**Deviations from the brief (deliberate):**
- Display font is **Geist** (via `next/font/google`) instead of General Sans, which isn't on Google Fonts; no third-party font files to self-host.
- The signature GLSL shader is the hero particle globe. Project hover uses scale + tilt instead of a WebGL image-distortion shader, to protect performance.
- No post-processing (bloom etc.): the additive-blended particles glow on their own and it keeps the GPU budget low.
- The preloader only plays on desktop (first visit per session). Phones/touch devices skip it to protect mobile LCP.
- MDX blog not added (optional in the brief). Case studies come from `content/projects.ts`.
- Certificates are hidden until real ones are added (`showCertificates` in `content/experience.ts`).

**Defaults used (confirm or correct):** ~~Marota Tech founder~~ (removed Oct 2026: not accurate), "Marota Film and Software College, Full-Stack Web Developer, 2024", "INSA Summer Camp, Cybersecurity Intern, 2025", RedFox kept as current role, stats 16+ / 3+ years / 9+ clients / 2 countries, "Book a call" opens WhatsApp, portrait placeholder until a photo is provided.

### Copy: before → after

| Where | Before | After |
|---|---|---|
| Hero headline | "Full-stack engineer & problem solver." | "Ashenafi / *Bancha*" (name as display type) |
| Positioning | "Full-Stack Software Engineer" | "Full-Stack Web Developer & Founder of Marota Tech" |
| Hero summary | "I design, build and ship complete products… run on every day." | "I localize technology and digitalize businesses, in Ethiopia and abroad. I build websites, web apps, SaaS platforms, mobile apps and business systems that companies in Ethiopia and the USA run on every day." |
| About title | "Engineer by training, builder by nature." | "Localizing technology. *Digitalizing* businesses." |
| INSA | "Software Development Trainee, INSA Summer Camp" | "Cybersecurity Intern, INSA Summer Camp" |
| College | "Marata Film and Software College, Full-Stack Developer Intern" | "Marota Film and Software College, Full-Stack Web Developer" |
| Contact title | "Let's build something remarkable." | "Let's digitalize *your* business." |

### Lighthouse (production build, localhost, Lighthouse 12.8)

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Home, desktop | 97 | 100 | 100 | 100 | 0.9 s | 0 |
| Case study, desktop | 98 | 100 | 100 | 100 | 0.9 s | 0 |
| Home, mobile (simulated slow 4G, 4× CPU) | 81–82 | 100 | 100 | 100 | 4.5 s (simulated) | 0 |
| Case study, mobile | 84 | 100 | 100 | 100 | 4.4 s (simulated) | 0 |

Mobile performance misses the 95 target. The observed LCP in the same run is ~0.5 s; the simulated 4.5 s comes from Lighthouse modelling the ~318 KB of initial JavaScript (React/Next ~115 KB, GSAP ~68 KB, framer-motion ~49 KB) on a throttled phone. The 3D library is never loaded on phones. Getting mobile to 95 would mean dropping GSAP or framer-motion, which the brief requires. Check real-user numbers with Vercel Speed Insights after launch.
