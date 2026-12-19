<div align="center">

# `OM DEVIDAS PAWAR`

**Polymath · Full-stack, Flutter & AI/ML Developer**  
*Minimal, typography-led, motion-driven portfolio engineered with Next.js 16, GSAP, Lenis, and live GitHub ingestion.*

[![Next.js](https://img.shields.io/badge/Next.js-16.5-09090b?style=for-the-badge&logo=next.js&logoColor=f4f4f0)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-09090b?style=for-the-badge&logo=typescript&logoColor=ff4d29)](https://www.typescriptlang.org/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger_%2B_Flip-09090b?style=for-the-badge&logo=greensock&logoColor=88ce02)](https://gsap.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-09090b?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)](https://tailwindcss.com/)

**Lighthouse Mobile:** `99` Performance · `100` Accessibility · `100` Best Practices · `100` SEO  
*(LCP `1.0 s` · CLS `0` · TBT `130 ms`)*

[Quick Start](#quick-start) · [Architecture](#architecture) · [Motion Spec](#motion-spec) · [Repo Curation](#repo-curation) · [Deploy to Vercel](#vercel-deployment)

</div>

---

## Quick Start

```bash
pnpm install
pnpm dev
```

Open **[http://localhost:3000](http://localhost:3000)**.

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start Next.js 16 development server (Turbopack) |
| `pnpm build` | Run TypeScript check + production build |
| `pnpm start` | Serve production build |
| `pnpm lint` | Run ESLint |
| `pnpm snapshot` | Sync all public repos for `gary-production-ft` into `data/repos.snapshot.json` |

---

## Architecture

Every repository is fetched server-side from GitHub, normalized, auto-categorized (`Web`, `Mobile`, `AI/ML`, `Other`), merged with manual overrides in [`config/repos.ts`](config/repos.ts), and cached via Next.js Cache Components + ISR (`1h`). If the API is rate-limited or unreachable, the pipeline seamlessly falls back to [`data/repos.snapshot.json`](data/repos.snapshot.json).

```mermaid
flowchart LR
  GH["GitHub REST API\n(paginated, ISR 1h)"] -->|OK| Norm["normalizeRepo()\n+ config/repos.ts overrides"]
  GH -->|Rate limit / Error| Snap["data/repos.snapshot.json\n(committed fallback)"]
  Snap --> Norm
  Norm --> Featured["02 / Selected Works\n(Curated cards)"]
  Norm --> Index["03 / All Repositories\n(GSAP Flip filterable index)"]
```

<details>
<summary><strong>Explore Project Structure</strong></summary>

```text
app/
  api/revalidate/route.ts  # Secret-protected on-demand ISR endpoint
  globals.css              # Design tokens import, marquee, View Transitions, reduced-motion
  icon.tsx                 # Dynamic 32x32 favicon
  layout.tsx               # Fonts (Syne, DM Sans, JetBrains Mono), JSON-LD Person schema
  manifest.ts              # Web App Manifest
  opengraph-image.tsx      # Dynamic 1200x630 OG card
  page.tsx                 # Server Component rendering all 8 sections
  robots.ts                # Robots rules
  sitemap.ts               # XML sitemap
  twitter-image.tsx        # Dynamic Twitter summary_large_image
components/
  motion/                  # CustomCursor, MotionProvider, Preloader, ScrollProgress
  ui/                      # CopyEmailButton, RepoThumbnail, SectionHeading, SplitText, ThemeToggle
  *Section.tsx             # Hero, About, SelectedWorks, AllRepositories, BeyondCode, Currently, Contact, Footer
config/
  repos.ts                 # Featured order, exclusions, and per-repo copy/image overrides
content/
  content.ts               # Single source of truth for all copy, skills, and links
data/
  repos.snapshot.json      # Committed fallback snapshot (22 public repos)
lib/
  github.ts                # Cached GitHub API ingestion ('use cache' + cacheLife)
  motion.ts                # Shared easings, durations, staggers, dynamic GSAP/Flip loaders
  repo-utils.ts            # Pure normalization, categorization, and relative time helpers
scripts/
  snapshot.ts              # CLI script for `pnpm snapshot`
styles/
  tokens.css               # Dark/light theme tokens, fluid clamp() type scale
```

</details>

---

## Motion Spec

All motion constants live in [`lib/motion.ts`](lib/motion.ts). Animations use **only `transform`, `opacity`, and `clip-path`**, respect `prefers-reduced-motion: reduce`, degrade cleanly with JS disabled, and clean up via `gsap.context()`.

<details>
<summary><strong>View Full Choreography Table (GSAP + ScrollTrigger + Flip + Lenis)</strong></summary>

| Element / Section | Trigger | Animation & Timing |
| --- | --- | --- |
| **Smooth Scroll (Lenis)** | Desktop fine-pointer only | Lenis `duration: 1.05`, synced to `ScrollTrigger.update` via `gsap.ticker`. Disabled on touch (`pointer: coarse`) and reduced motion. |
| **Preloader** | Initial session load (`sessionStorage`) | Name masked reveal (`0.42s`, `power3.out`) → upward `clip-path` wipe (`0.525s`, `power3.inOut`), hard-capped at `1.45s`, skippable via click or `Esc`. |
| **Scroll Progress** | Passive scroll / resize | Top `2px` accent bar scaled via `scaleX(0 → 1)`. |
| **Hero** | Mount + ScrollTrigger | Split-word `yPercent` reveal (`0.75s`, `stagger: 0.035`), staggered sub-elements (`0.75s`), and scrubbed background glow parallax (`yPercent: 18`). |
| **Section Headers** | ScrollTrigger (`top 86%`, once) | Split-word mask reveal (`0.75s`, `power3.out`, `stagger: 0.035`). |
| **Skills Matrix** | ScrollTrigger (`top 86%`, once) | Distinct personalities: Web (`x: -24`), Mobile (`y: 30`, `back.out(1.4)`), AI/ML (`scale: 0.95`, `power3.inOut`), plus CSS marquee (`26s`, pauses on hover). |
| **Selected Works** | ScrollTrigger (`top 86%`, once) + hover | `clip-path` inset + fade-up (`1.05s`, `power3.out`), hover image scale, `"View"` custom cursor on pointer devices, magnetic CTAs (`0.35s`). |
| **Repository Index** | Filter/Sort click + row hover | Dynamic `gsap/Flip` layout transition (`0.35s`, `stagger: 0.015`), animated repo counter, and `scaleX` accent line sweep on row hover. |
| **Beyond / Currently / Contact** | ScrollTrigger (`top 75%–86%`, once) | Staggered fade-ups (`0.75s`, `power3.out`), email underline sweep, clipboard micro-interaction, and magnetic back-to-top. |
| **Theme Toggle** | Click | View Transitions API root crossfade (`320ms`) with instant fallback. No `localStorage` dependence. |

</details>

---

## Repo Curation

<details>
<summary><strong>How to Add, Feature, or Override Repositories</strong></summary>

Edit [`config/repos.ts`](config/repos.ts):

1. **Feature in Selected Works**: Add the exact GitHub repo `name` to `reposConfig.featured`.
2. **Exclude a Repo**: Add its `name` to `reposConfig.exclude` (forks are excluded via `excludeForks: true`).
3. **Override Metadata**: Add an entry under `reposConfig.overrides[repoName]` with any of:
   - `displayName` — Custom title (otherwise auto-formatted, e.g., `tomato_trade` → `Tomato Trade`)
   - `description` — Custom summary (replaces `null` or sparse GitHub descriptions)
   - `category` — `"Web" | "Mobile" | "AI/ML" | "Other"`
   - `liveUrl` — Live deployment URL
   - `tags` — Custom tag pills
   - `image` — Custom thumbnail URL or `/public` asset path
   - `blurb` — Case-study callout for Selected Works cards

Edit [`content/content.ts`](content/content.ts) to update all site copy, skills, and links without touching components.

</details>

---

## Vercel Deployment

<details>
<summary><strong>Environment Variables & Launch Checklist</strong></summary>

| Variable | Required | Description |
| --- | --- | --- |
| `GITHUB_TOKEN` | Recommended | Server-side GitHub PAT (`Authorization: Bearer ...`) to avoid unauthenticated API rate limits. Never exposed to the client. |
| `REVALIDATE_SECRET` | Optional | Protects `POST /api/revalidate` for on-demand ISR cache invalidation (`?secret=...` or `Authorization: Bearer ...`). |

- [ ] Connect repository to Vercel (`Framework Preset: Next.js`, `Install Command: pnpm install`, `Build Command: pnpm build`).
- [ ] Set `GITHUB_TOKEN` (and optional `REVALIDATE_SECRET`) in Vercel Project Settings → Environment Variables.
- [ ] Add custom domain in Vercel → Domains and update `siteContent.seo.url` in `content/content.ts`.
- [ ] Replace `TODO(Om)` placeholders in `content/content.ts` with real fitness/gaming stats.
- [ ] Verify `/opengraph-image`, `/twitter-image`, `/sitemap.xml`, and `/robots.txt` on the live domain.

</details>

---

<div align="center">

**Built by [Om Devidas Pawar](https://github.com/gary-production-ft)** · [LinkedIn](https://www.linkedin.com/in/om-pawar-b6337b320) · [Kaggle](https://kaggle.com/ompawarjojoj) · [LeetCode](https://www.leetcode.com/pcwrqet4ur) · [ompawar2897@gmail.com](mailto:ompawar2897@gmail.com)

</div>
