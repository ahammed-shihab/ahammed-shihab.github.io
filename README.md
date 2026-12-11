# Shihab Ahammed — Portfolio

Personal site: computer science student in Dhaka working on network security,
Linux systems, and local AI.

**Live:** https://ahammed-shihab.github.io

## Stack

- **Next.js 16** (App Router, static export) with **React 19**
- **Tailwind CSS v4** with a token-based theme in `src/app/globals.css`
- **next/font** — Geist (UI), JetBrains Mono (metadata), Instrument Serif (display)
- No animation runtime: scroll reveals use `IntersectionObserver` plus CSS transitions

## Design system

Everything is driven by a small set of tokens declared in `@theme`:

| Token | Value | Use |
| --- | --- | --- |
| `--color-bg` | `#0a0a0b` | page surface |
| `--color-fg` | `#f3f1ec` | primary text |
| `--color-fg-2` / `--color-fg-3` | warm greys | secondary / tertiary text |
| `--color-accent` | `#ff5a2e` | the only accent colour |
| `--color-line` | `rgba(255,255,255,.09)` | hairline rules |

Layout rules of thumb:

- One gutter source of truth: the `.shell` class.
- Sections are `border-t` + a 3/9 column split (sticky label left, content right).
- Cards are avoided in favour of hairline-separated rows — the work, skills, and
  writing sections are all lists.
- Body copy never sits below `--color-fg-3` so contrast stays above 4.5:1.

## Structure

```
src/
├── app/
│   ├── layout.tsx        # fonts, metadata, nav/footer shell
│   ├── page.tsx          # section composition
│   ├── not-found.tsx     # 404
│   ├── globals.css       # design tokens + base + components
│   ├── icon.svg          # favicon
│   ├── robots.ts         # static robots.txt
│   └── sitemap.ts        # static sitemap.xml
└── components/
    ├── navbar.tsx        # sticky nav, reading progress, active section
    ├── footer.tsx
    ├── reveal.tsx        # scroll reveal (reduced-motion aware)
    ├── local-clock.tsx   # live Dhaka time
    ├── copy-email.tsx    # clipboard copy
    ├── section-label.tsx
    └── sections/         # hero, about, skills, projects, experience, blog, contact
```

## Scripts

```bash
npm run dev     # http://localhost:3000
npm run build   # static export to out/
npm run lint
```

## Deploying

`output: "export"` writes plain HTML to `out/`. Pushing to `main` runs
`.github/workflows/deploy.yml`, which publishes `out/` to GitHub Pages.

Social preview image: `public/og.png` (1200×630).

## Editing content

Copy, projects, and skills are plain arrays at the top of each file in
`src/components/sections/` — no CMS, no data layer.
