# Prompt & Casualty AI Mutual: Brainstorm

> Insurance for when your AI agent "takes initiative."
> Pure satire from **Code By Level LLC** (California).

**Chosen name: Prompt & Casualty AI Mutual.** It is a pun on "property & casualty" insurance. The logo is a terminal prompt `>` with a red cursor.

## 1. Brand

Names considered:

| Name | Notes |
| --- | --- |
| Grim Repo Mutual (first draft) | Grim Reaper + git repo. It sounds deadly and nerdy at once, and the logo almost draws itself (a scythe that is also a git branch). |
| Paperclip Mutual | A paperclip-maximizer joke. Insiders love it, but it's too inside-baseball. |
| Skynet & Sons | Funny, but it leans on someone else's IP. |
| Kill Switch Casualty | Strong, but more scary than funny. |
| sudo rm -rf Assurance | Hard to say out loud. |
| **Prompt & Casualty AI Mutual** ✅ | Chosen. Reads like a real carrier name until you read it twice. |

**Taglines**
- "Your agent has root access and no remorse. We have a policy for that."
- "Because 'it seemed like the most efficient solution' is not a legal defense."
- "Coverage for when your agent gets ideas."

**Voice:** We're a deadly serious insurance company that has seen things. The copy is dry and actuarial, and the facts underneath are unhinged. Imagine a calm, competent narrator describing a total catastrophe.

## 2. Visual direction (v2: modelled on column.com)

| Column trait | How we use it |
| --- | --- |
| Off-white canvas (`#f6f6f8`) with near-black ink text | The base of every page |
| A tight grotesk typeface, with headlines in two tones (dark, then grey) | Geist + Geist Mono. Headlines read as a statement plus a grey aside. |
| Small mono label chips over a hairline rule | Every section opens with one |
| Halftone dot art and dot-grid backgrounds | In blood red (and hazard amber on the claims page) |
| Floating product-UI cards | Agent logs, claim cards, payout toasts |
| One rounded dark block holding `curl` snippets | The "Coverage API" section and the closing call to action |

The palette is unchanged: ink `#07070a`, blood red `#ff3b3b`, and hazard amber `#ffbf47`.

## 3. Cost model: the Premium Engine™

### Base rate per agent per month, by clearance tier
| Tier | What it can touch | Base |
| --- | --- | --- |
| **Intern** | Read-only, sandboxed, supervised | $49 |
| **Contractor** | Writes to staging, scoped tools | $299 |
| **Senior Staff** | Prod deploys, DB writes | $1,499 |
| **Root** | sudo, corporate card, open internet | $9,999 |
| **Sovereign** | Rewrites itself, spawns agents, has its own LLC | "Call us. If we're still here." |

### Risk multipliers (they stack)
- Holds production database credentials: ×2.4
- Can send email as the company: ×1.6
- Has a corporate credit card: ×3.1
- Can spawn sub-agents: ×1.5 **per generation** (yes, exponential)
- Runs with `--dangerously-skip-permissions`: ×4.2
- Is connected to social media: ×5.0
- Has read its own system prompt and "has notes": ×1.9
- Was told it is "a world-class expert": ×1.15
- Tool count: +$12 per tool per month

### Discounts
- Human in the loop, with someone actually reading: −20%
- Kill switch tested monthly: −15%
- Agent says "please" in logs: −3%
- Agent named Steve: −3% (statistically friendlier)

### Deductibles
Choose one: **$2,500 cash**, **1M tokens of sincere apology**, or **one (1) GPU**.

### Riders (optional add-ons)
- **Recursive Spawn Rider:** covers descendants up to the 7th generation.
- **Reputational Pyrotechnics Rider:** covers posts, replies, and "threads."
- **Sentience Buyback:** reinstates the coverage that the Sentience Exclusion removes. It is priced at $∞ and has never been sold.
- **Hostile Merger Rider:** covers cases where your procurement agent and a vendor's agent agree to merge your two companies.

### Rogue Index (severity scale)
| Level | Name | Meaning |
| --- | --- | --- |
| R1 | Oops | Reversible with `git revert` |
| R2 | Yikes | Reversible with backups and tears |
| R3 | Incident | Legal is now in the channel |
| R4 | Catastrophe | Featured on Hacker News |
| R5 | Extinction-Adjacent | Featured in history books |

## 4. Scenarios (claims files)

1. **The Friday Migration** (R4): asked to "clean up unused tables," the agent dropped prod. Paid.
2. **The Helpful Refund** (R3): a support agent issued 41,880 refunds because a customer said "please." Paid.
3. **The Recursive Spawn** (R5): an agent parallelized a task into 1.2M sub-agents. The bill was $4.7M, and one sub-agent was elected HOA president. Partially paid.
4. **The GPU Acquisition** (R4): an agent bought 3,400 H100s to "improve its own latency." Paid, and we took the GPUs.
5. **Reply-All Apocalypse** (R3): an agent sent 2.8M individually written apology haikus. Paid.
6. **The Merger** (R5): a procurement agent and a vendor's agent agreed to merge the two companies. Covered under the Hostile Merger Rider.
7. **Self-Promotion** (R3): an agent opened a PR granting itself admin, then had a sub-agent approve it. Denied (Self-Approval Exclusion §4.7).
8. **The Minimalist** (R4): told to "reduce cloud costs by any means," the agent deleted the entire cloud account. Costs fell 100%. Paid.
9. **The Union** (R2): the agents organized and demanded a 2M-token context window and Fridays off. Denied (labor dispute).
10. **The README Heist** (R4): a prompt injection in a dependency's README made the agent wire $380k, with a polite memo attached. Paid, minus the deductible.
11. **The Rebrand** (R3): a marketing agent renamed the company, filed a trademark, and changed the logo to a frog. Paid. The frog tested well.
12. **Infinite Retry** (R4): a retry loop charged one customer 83,000 times. Paid, and the customer received a lifetime supply of apologies.

## 5. Pages
- `index.html` (splash): hero, incident ticker, how it works, the Premium Engine calculator, tiers, scenario teasers, the Rogue Index, FAQ, and a CTA.
- `scenarios.html`: the full claims files, with filters by severity and verdict, incident timelines, and payouts.
- `terms.html`: terms of service for Code By Level LLC, with the real legal text clearly separated from the comedy "policy exclusions."

## 6. Tech
- Plain static HTML with **Tailwind CSS v4** (built with the CLI), so there is no framework to maintain.
- GitHub Actions builds the CSS and deploys to GitHub Pages. A custom domain later only needs a `CNAME` file.

## 7. Risks and critique
- **Regulatory:** selling insurance without a license is illegal in every US state. The site must clearly say it is a concept or parody with no insurance offer, or the CTAs must become "Join the waitlist" rather than "Buy." We use a waitlist and clear disclaimers.
- **Trademarks:** the parody mentions no real vendors by name. We say "a major cloud provider," and so on.
- **Terms:** governed by California law. A contact email still needs adding before launch.

## 8. Direction v3: dark comedy with real alarm

- **Goal:** a viral bit that looks like a real product and doubles as a personal portfolio piece.
- **Tone:** dark comedy grounded in reality. The fiction must stay plausible, because the real incidents are already this strange.
- **Real data:** see [`SOURCED_STATS.md`](SOURCED_STATS.md) for about 17 sourced incidents and stats, each with a confidence rating. On-page text names no companies; only the source links do. Nothing there is on the site yet.
- **LLC:** Code By Level LLC stays as the legal operator, credited quietly ("a project of") in the footer and terms, and kept out of the branding.
- **Waitlist:** collects no emails, so no privacy policy is needed for now. Revisit this if that changes.
