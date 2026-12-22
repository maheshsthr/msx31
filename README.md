# Mahesh Suthar — Software Developer Portfolio

A clean, interactive developer portfolio synced to `resume-mahesh.pdf` as the single source of truth. Every factual claim about skills, projects, education, achievements and contact details comes from the resume.

Built with **React + Vite + Tailwind CSS + Framer Motion + Lucide React**.

## Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Framer Motion** — subtle, purposeful animations with `prefers-reduced-motion` support
- **Lucide React** — consistent technical icons

## Resume as Source of Truth

`resume-mahesh.pdf` is the authoritative source for all content. A copy is served at `public/resume-mahesh.pdf` and linked from the Hero and Contact sections.

Content lives in:

- `src/data/developer.js` — profile, summary, contact details, education, languages
- `src/data/technologies.js` — technical skills grouped exactly as on the resume
- `src/data/projects.js` — the four resume projects (MFGx31, Deadline Guardian AI, NexCAMPUS, x31Desk) and the featured MFGx31 case study
- `src/data/hackathons.js` — the resume achievement (Finalist, Odoo Hackathon 2026)
- `src/data/assistantKnowledge.js` — local fallback answers for the assistant

When updating the resume, update these data files (and `public/resume-mahesh.pdf`) to keep the site in sync.

## AI Portfolio Assistant (Ask My Portfolio)

The assistant answers from resume facts only. It calls a Vercel serverless function at
`api/assistant.js`, which uses **OpenRouter** (model configurable, default `openai/gpt-4o-mini`)
with a strict, resume-scoped system prompt. The API key never reaches the browser.

**This project uses a Vercel Functions setup.** The static frontend still builds with Vite, but
the assistant must run on Vercel (or `vercel dev` locally):

```bash
npm install -g vercel   # once
vercel dev              # runs frontend + serverless function locally, loads .env
```

Set these env vars (locally via `.env` — gitignored — and in the Vercel dashboard):

```text
OPENROUTER_API_KEY=sk-or-v1-...
OPENROUTER_MODEL=openai/gpt-4o-mini   # optional
```

If the API key is missing or the request fails, the frontend falls back to the built-in local resume knowledge base — the site keeps working either way.

## Commands

```bash
npm install      # install dependencies
npm run dev      # start dev server (local knowledge base only)
vercel dev       # dev server + real AI assistant
npm run build    # production build
npm run preview  # preview production build
npm run lint     # oxlint
```

## Structure

```text
src/
├── components/
│   ├── Navbar
│   ├── Hero
│   ├── About
│   ├── BackendStack (Technical Skills)
│   ├── AIWorkflow
│   ├── Projects
│   ├── ProjectCard
│   ├── FeaturedProject
│   ├── Hackathons (Achievements)
│   ├── Education
│   ├── GitHubSection
│   ├── PortfolioAssistant
│   ├── CommandPalette
│   ├── Contact
│   ├── Footer
│   └── Common (SectionHeading, Reveal, Container, MonoBadge)
├── data/
│   ├── developer.js
│   ├── technologies.js
│   ├── projects.js
│   ├── hackathons.js
│   └── assistantKnowledge.js
├── hooks/
│   └── useActiveSection.js
└── App.jsx
```

## Notes

- No invented skills, projects, statistics, testimonials or achievements.
- The GitHub section links to the public GitHub profile only (no live repo fetch).
- The assistant uses OpenRouter through a serverless proxy — no API keys are exposed in the browser, and it falls back to a local resume knowledge base when the API is unavailable.
