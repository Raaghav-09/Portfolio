# Portfolio

A clean, production-grade developer portfolio built with React, TypeScript, TanStack Router, Tailwind CSS v4, and Framer Motion.

---

## Customizing the Site

**Everything is in one file.**

Open `src/config/portfolio.ts` and edit the values. Nothing else needs to change.

| What you want to update | Field in `portfolio.ts` |
|---|---|
| Name | `personal.name` |
| Navbar initials | `personal.initials` |
| Rotating titles | `personal.titles` |
| Tagline / bio snippet | `personal.tagline` |
| Email address | `personal.email` |
| Location | `personal.location` |
| Resume PDF link | `personal.resumeUrl` (see [Updating Your Resume](#updating-your-resume)) |
| Availability badge text | `personal.availabilityText` |
| GitHub URL | `socials.github` |
| LinkedIn URL | `socials.linkedin` |
| Twitter / X URL | `socials.twitter` (set `""` to hide) |
| LeetCode stats | `codingProfiles.leetcode` |
| Codeforces stats | `codingProfiles.codeforces` |
| CodeChef stats | `codingProfiles.codechef` |
| Projects | `projects` array |
| Skills list | `skills` array |
| About paragraphs | `about.bio` array |
| Contact form endpoint | `contact.formEndpoint` |
| Page title / OG tags | `site` object |
| Navigation links | `navigation` array |
| Section headings | `sections` object |

---

## Project Structure

```
src/
├── config/
│   └── portfolio.ts          ← THE single file to edit
│
├── types/
│   └── index.ts              ← TypeScript interfaces (Project, NavItem, etc.)
│
├── lib/
│   ├── animations.ts         ← Framer Motion variants (fadeIn, slideUp, etc.)
│   └── utils.ts              ← Tailwind class merge utility
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx        ← Top navigation bar
│   │   └── Footer.tsx        ← Footer with nav + social icons
│   │
│   ├── sections/             ← Full-page sections
│   │   ├── Hero.tsx
│   │   ├── CodingProfiles.tsx
│   │   ├── Projects.tsx
│   │   ├── About.tsx
│   │   └── Contact.tsx
│   │
│   └── ui/                   ← Reusable primitive components
│       ├── SectionHeading.tsx
│       ├── SocialIcon.tsx
│       ├── FormField.tsx
│       ├── AnimatedBackground.tsx
│       └── RubikCube.tsx
│
├── routes/
│   ├── __root.tsx            ← HTML shell + global providers
│   └── index.tsx             ← Home page route
│
└── styles.css                ← Tailwind v4 + CSS variables + utilities
```

---

## Changing the Theme

All colors are CSS variables in `src/styles.css` inside `:root { ... }`.

Key tokens:
- `--background` — page background
- `--foreground` — default text
- `--accent` — the pink/rose highlight color
- `--glow` — glow effect color
- `--gradient-hero` — hero background gradient
- `--shadow-glow` — button glow shadow

Change any of these and the entire site updates.

---

## Adding a New Project

In `src/config/portfolio.ts`, add to the `projects` array:

```ts
{
  title: "My New Project",
  description: "What it does and why it matters.",
  techStack: ["React", "TypeScript"],
  githubUrl: "https://github.com/you/project",
  liveUrl: "https://project.example.com",  // leave "" if no live demo
},
```

---

## Adding a New Navigation Section

1. Add a new entry to `navigation` in `portfolio.ts`:
   ```ts
   { id: "experience", label: "Experience" }
   ```
2. Create a section component in `src/components/sections/Experience.tsx` with `id="experience"` on the `<section>` tag.
3. Import and add it to `src/routes/index.tsx` inside `<main>`.

---

## Contact Form Setup

`contact.formEndpoint` in `portfolio.ts` accepts two kinds of values:

**Option A — plain email address (zero setup, via [FormSubmit](https://formsubmit.co)):**
```ts
contact: {
  formEndpoint: "you@example.com",
}
```
The form is delivered through FormSubmit's AJAX API. **The first submission triggers a one-time activation email to that address — open it and click "Activate" or messages will not be delivered.** Notes:
- Activation is per-domain: activating on `localhost` does not cover your deployed domain — the first submission on the live site triggers a fresh activation email.
- If the activation email doesn't show up, search Gmail for `in:anywhere formsubmit` (it may land in the Updates/Promotions tab), and submit the form again to re-send it.
- Until the form is activated, submissions show an error with an "email me directly" link that opens Gmail pre-filled with the visitor's message, so no message is silently lost.

**Option B — a form service endpoint URL (e.g. [Formspree](https://formspree.io)):**
```ts
contact: {
  formEndpoint: "https://formspree.io/f/YOUR_ID",
}
```

Leave `formEndpoint` blank (`""`) to simulate submissions locally (the form shows success without sending).

---

## Updating Your Resume

**The resume link goes in one place: `personal.resumeUrl` in `src/config/portfolio.ts`.** Both the "Download Resume" button (Hero) and the "Preview Resume" button (About) read from it.

It accepts any URL:

- **Google Drive** (current setup): paste the share link, e.g. `https://drive.google.com/file/d/FILE_ID/view?usp=sharing`. The file's sharing **must** be set to "Anyone with the link" (right-click the file in Drive → Share → General access → *Anyone with the link*), otherwise visitors see a "Request access" page.
- **Any other hosted link**: Dropbox, OneDrive, a personal site — anything that opens the PDF publicly.
- **A local file** (optional alternative): drop the PDF into `public/` and set `resumeUrl: "/resume.pdf"`.

To update your resume later, just replace the file on Drive (same file keeps the same link) or paste the new link into `resumeUrl`.

---

## Development

```bash
# Install dependencies
npm install   # or bun install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Deployment

### Vercel (recommended)
1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Framework: **Other** (TanStack Start SSR)
4. Build command: `npm run build`
5. Output: `.output/public`

### Netlify
1. Build command: `npm run build`
2. Publish directory: `.output/public`

---

## Adding a New Coding Platform

The icon-to-platform mapping lives in `src/components/sections/CodingProfiles.tsx` inside `PLATFORM_META`. This is UI configuration (not personal data) so it belongs there.

To add HackerRank:
1. Add to `codingProfiles` in `portfolio.ts`:
   ```ts
   hackerrank: {
     handle: "yourhandle",
     url: "https://hackerrank.com/yourhandle",
     stats: { rank: "5 Star", badges: "42" },
   }
   ```
2. Add to `PLATFORM_META` in `CodingProfiles.tsx`:
   ```ts
   hackerrank: {
     displayName: "HackerRank",
     Icon: SiHackerrank,
     statLabels: { rank: "Rank", badges: "Badges" },
   }
   ```
