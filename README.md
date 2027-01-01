# Jingtao Liu — Dual-Mode Personal Resume Website

A static, Light-mode-default personal resume website for **Jingtao Liu (Senior Software & AI Engineer)** with:

- **Light / Dark Theme Switch** (defaults to crisp Paper Light, optional Slate Obsidian dark theme)
- **Dual Mode**: Interactive Web Resume ↔ Monochrome A4 ATS Print Preview & PDF Export (`@media print`)
- **Single Source of Truth**: Edit [`src/data/resume.ts`](./src/data/resume.ts) once to update both the Web view and the ATS PDF sheet
- **GitHub Pages Ready**: Built with Vite + TypeScript + Tailwind CSS v4 (`base: './'`), bundled fonts (zero external CDN requests), and a ready-to-use GitHub Actions workflow

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

1. Push this repository to GitHub (either `<username>.github.io` or any public repo such as `resume-web`).
2. Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Every push to `main` will automatically build and publish via `.github/workflows/deploy.yml`.

> **Privacy note:** Before making the repository public, review your contact info (such as phone number) in `src/data/resume.ts`.
