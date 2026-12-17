<div align="center">

<img src="site/assets/favicon.svg" width="64" height="64" alt="Prompt & Casualty logo" />

# Prompt & Casualty AI Mutual

### Your agent has root. We have a policy for that.

Insurance for the damage AI agents do: dropped databases, 3,400 surprise GPUs,<br />
accidental mergers, and anything else your agent does while *“just trying to help.”*

[**View the live site →**](https://ike5.github.io/insurance/)

![Satire](https://img.shields.io/badge/100%25-satire-ff3b3b?style=flat-square)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-07070a?style=flat-square&logo=tailwindcss&logoColor=38bdf8)
![No framework](https://img.shields.io/badge/framework-none-07070a?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/hosted_on-GitHub_Pages-07070a?style=flat-square&logo=github)
![Not FDIC](https://img.shields.io/badge/FDIC-not-ffbf47?style=flat-square)

<br />

<img src=".github/assets/hero.png" alt="Prompt & Casualty AI Mutual homepage: the headline 'Your agent has root. We have a policy for that.' next to a floating claim card showing a $2,337,500 payout" />

</div>

<br />

> [!WARNING]
> **This is not insurance.** Prompt & Casualty AI Mutual is pure satire by **Code By Level LLC**, a California LLC. Nothing here is an offer, solicitation, or contract of insurance. Every scenario, company, and number is made up, except the “Reality Check” notes on the claims page, which summarize real reporting and link to their sources. See [`site/terms.html`](site/terms.html).

## What’s inside

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>The Premium Engine™</h3>
      <p>A live calculator with five clearance tiers, stacking risk multipliers (corporate card <code>×3.1</code>, <code>--dangerously-skip-permissions</code> <code>×4.2</code>), exponential sub-agent pricing, and a deductible of $2,500, 1M tokens of apology, or one GPU.</p>
      <img src=".github/assets/premium-engine.png" alt="Premium Engine calculator with risk-factor toggles and a dark quote panel showing a monthly premium" />
    </td>
    <td width="50%" valign="top">
      <h3>The Claims Files</h3>
      <p>Twelve fictional incidents, filterable by severity and verdict. Each has a Black Box™ incident log, the damages, the payout, and an adjuster’s note.</p>
      <img src=".github/assets/claim-file.png" alt="The Merger claim file: two procurement agents merged their companies over a 400-bolt order" />
      <br /><br />
      <img src=".github/assets/mobile.png" width="48%" alt="The homepage on a phone" />
    </td>
  </tr>
</table>

<details>
<summary><b>The Coverage API section</b> (click to expand)</summary>
<br />
<img src=".github/assets/coverage-api.png" alt="Dark Coverage API section with curl snippets for filing claims and six coverage-line cards" />
</details>

### The cost model

| Tier | What it can touch | Base / agent / mo |
| --- | --- | --- |
| **Intern** | Read-only, sandboxed | $49 |
| **Contractor** | Writes to staging | $299 |
| **Senior Staff** | Prod deploys, DB writes | $1,499 |
| **Root** | sudo, corporate card, open internet | $9,999 |
| **Sovereign** | Rewrites itself, has its own LLC | *Call us. If we’re still here.* |

Severity uses the **Rogue Index**: R1 *Oops* · R2 *Yikes* · R3 *Incident* · R4 *Catastrophe* · R5 *Extinction-Adjacent*.

The full creative brief covers the brand, pricing, scenarios, and design references. It’s in [`BRAINSTORM.md`](BRAINSTORM.md).

## Project layout

```
site/                  ← everything that gets deployed
├── index.html         splash page, pricing, Premium Engine™
├── scenarios.html     the 12 claims files
├── terms.html         Terms & Conditions (Code By Level LLC, California)
├── 404.html           “This page was deleted. An agent was just trying to help.”
└── assets/
    ├── app.js         calculator, scenario rendering + filters, nav, charts
    ├── scenarios.js   scenario data: add a claim here
    └── favicon.svg
src/styles.css         Tailwind v4 entry: theme tokens + shared components
.github/workflows/     GitHub Pages deploy
```

It’s plain static HTML with **Tailwind CSS v4**. There is no framework and no tracking. The design follows [column.com](https://column.com) from the [Tailwind showcase](https://tailwindcss.com/showcase): an off-white canvas, the Geist typeface, two-tone headlines, and red halftone dot art.

## Run it locally

```bash
npm install
npm run dev     # rebuilds site/assets/styles.css whenever you save
npm run serve   # serves ./site at http://localhost:3000
```

## Deploy

The site deploys to **GitHub Pages** on every push to `main`, through [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

**One-time setup:** in the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. After that, merging to `main` publishes to `https://ike5.github.io/insurance/`. You can also redeploy any time from **Actions → Deploy to GitHub Pages → Run workflow**.

**Custom domain later:**
1. Add a `site/CNAME` file containing your domain, e.g. `promptcasualty.ai`.
2. Point DNS at GitHub Pages: a `CNAME` record to `ike5.github.io` for a subdomain, or GitHub’s `A` records for an apex domain.
3. Under **Settings → Pages**, enter the domain and tick **Enforce HTTPS**.

All links are relative, so the site works at both `/insurance/` and a root domain without changes.

---

<div align="center">
<sub>© Code By Level LLC · Pure satire · No agents were harmed. Several were insured.</sub>
</div>
