# Portfolio — Vladyslava Meshcheriakova

Static Astro site, four languages (DE default, EN, RU, UK), served from the sub-path `/portfolio/`.

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:4321/portfolio/ (EN: `/portfolio/en/`, RU: `/portfolio/ru/`, UK: `/portfolio/uk/`).

## Publish on GitHub Pages (free account, public repository)

1. Create a **public** repository named `portfolio` on github.com (no README, no .gitignore).
2. In this folder:
   ```powershell
   git init -b main
   git add .
   git commit -m "Portfolio"
   git remote add origin https://github.com/<account>/portfolio.git
   git push -u origin main
   ```
3. On GitHub: Settings → Pages → Source: **GitHub Actions**.
4. Actions → Deploy → wait for the green tick. The site is at `https://<account>.github.io/portfolio/`.

Every later `git push` publishes again. `.github/workflows/deploy.yml` sets the address from the
account and repository name, so `astro.config.mjs` needs no edits.

## Where things are

| What | Where |
| --- | --- |
| All texts, captions and alt texts (4 languages) | `src/i18n/de.ts`, `en.ts`, `ru.ts`, `uk.ts` |
| Sections | `src/components/` |
| Images (taken from her reports/presentations, metadata removed) | `src/assets/` |
| Tafel curves (vector data extracted from the report chart) | `src/data/tafel-materials.json` |
| Styles / palette | `src/styles/global.css` |
| Hero vitrine (autoplay), reveals, menu | `src/scripts/main.ts` |
| Facts to confirm with Vlada (not published) | `ZU-KLAEREN.md` |
| Birthday surprise (ticket, easter egg, end date) | `src/data/gift.ts` |

## Media page (videos, social media)

`src/data/media.ts` holds an empty list. As soon as it contains items, the pages
`/portfolio/media/`, `/en/media/`, `/ru/media/`, `/uk/media/` and the "Media" menu link are generated.

## Accessibility & motion

- Without JavaScript every section, image and caption is visible (the menu works through `<details>`).
- With `prefers-reduced-motion: reduce` the hero shows the five stages as a static figure list; no autoplay.

## Birthday surprise

- Ticket: `https://<account>.github.io/portfolio/?gift` (use this link for the QR code).
- Easter egg: 5 quick clicks on the lime name ticket in the header.
- Text, date, signature and end date: `src/data/gift.ts`.
- After `until` it no longer appears. On 25 December the workflow rebuilds the site without it.
  To remove the code for good: delete `src/data/gift.ts`, `src/components/Gift.astro`,
  `src/scripts/gift.ts`, `src/styles/gift.css` and the two `Gift` lines in `src/components/Portfolio.astro`.
