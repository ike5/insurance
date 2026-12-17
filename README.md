# Prompt & Casualty AI Mutual

> Your agent has root. We have a policy for that.

Pure satire: an "insurance company for rogue AI agents" by **Code By Level LLC** (California).
**It is not insurance.** See `site/terms.html`.

The full creative brief is in [`BRAINSTORM.md`](BRAINSTORM.md). It covers the brand, the cost model, the scenarios, and the design references.

## Pages

| Page | File |
| --- | --- |
| Splash, pricing, Premium Engine™ calculator | `site/index.html` |
| Claims files (12 scenarios, filterable) | `site/scenarios.html` (data lives in `site/assets/scenarios.js`) |
| Terms & Conditions (Code By Level LLC) | `site/terms.html` |

## Stack

- Static HTML with **Tailwind CSS v4** (CLI build). There is no framework.
- `src/styles.css` holds the Tailwind entry, the theme tokens (colors, Geist fonts, animations), and the shared components (`panel`, `chip`, `block-dark`, `halftone`, buttons).
- `site/assets/app.js` holds the calculator, the scenario rendering and filters, the mobile nav, and the waitlist (which runs client-side only and sends nothing).

## Develop

```bash
npm install
npm run dev     # watch and rebuild site/assets/styles.css
npm run serve   # serve ./site at http://localhost:3000
```

To add a scenario, append an object to `site/assets/scenarios.js`.

## Deploy

**GitHub Pages:** `.github/workflows/pages.yml` builds and deploys `site/` on every push to `main`.
Before the first deploy, set *Settings → Pages → Build and deployment → Source* to **GitHub Actions**.

**Custom domain later:** add `site/CNAME` containing the domain, then point DNS at GitHub Pages.
All links are relative, so the site works both at `user.github.io/insurance/` and at a root domain.
