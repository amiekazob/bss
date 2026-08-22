# Bangladesh Semiconductor Society — Website

Official website of the Bangladesh Semiconductor Society (BSS), built with **Next.js 16 (App Router)**, React 19, Tailwind CSS v4, and a typed local content layer.

## Tech Stack

- **Next.js 16.3** — App Router, `cacheComponents` (Partial Prerendering), typed routes
- **React 19** + TypeScript (strict)
- **Tailwind CSS v4** + Base UI primitives (`@base-ui/react`: NavigationMenu, Dialog, Combobox, Accordion, Button)
- **TanStack Query** (search index), **React Hook Form + Zod** (contact form, typed content schemas), **nuqs** (search/URL state), **Zustand** (removed with dark mode), **Motion** (reveal animations)
- Package manager: **pnpm**

## Commands

```bash
pnpm install
pnpm dev          # local development
pnpm build        # production build
pnpm start        # serve production build
pnpm lint         # ESLint (flat config)
npx next typegen  # regenerate route-aware types after adding routes
```

## Environment

```env
# Canonical production URL (no trailing slash). Falls back to the platform
# preview URL, then to a placeholder domain.
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Set this in the deployment platform (Vercel etc.). The resolver in `lib/site.ts`
is defensive: empty or malformed values never break the build.

## Project Structure

```
app/                    Routes (pages, API, metadata files)
  [...slug]/            Content-driven catch-all (safety net for nav items)
  about/                Society, founder, vision & mission, objectives, governance
  education|research|industry/   Section indexes + programme/updates pages
  events|publications/   Indexes, categories, article/event details
  fellowship/            Fellowship index + 7 type pages
  more/                  Policy, resources, opportunities, news updates
  contact/               Contact page + server action
  news/[slug]/           Long-form articles
  api/search/            Search index endpoint
components/
  home/                  Homepage sections (hero slider, sections, CTAs)
  site/                  Header, footer, chip band, breadcrumbs, rich content, etc.
  ui/                    Base UI button
content/                Typed, Zod-validated content (single source of truth)
  navigation.ts          Navbar structure (drives menus, sitemap, search)
  programmePages.ts      Rich programme pages (research/education/industry)
  articles.ts            News, knowledge and focus articles
  events.ts              Events (published only show publicly)
  fellowship.ts          Fellowship categories
  about.ts               About, founder, objectives, governing body
  home.ts                Hero slides + homepage copy
  structured-sections.ts Category groups for section pages
lib/                    Cached accessors, site config, formatting, contact schema
public/images/           Optimised slide + founder images
BSS-Website/            Original content brief documents (Word + source images)
```

## Design System

Light-only (dark mode removed). White surfaces, violet accent (`#7c3aed`),
slate text, `bss-glass` card utility, and the animated semiconductor chip SVG
(`components/site/chip-band.tsx`) rendered above the footer on every page.
All `bss-*` utilities live in `app/globals.css`.

## Content Editing

All site content lives in `content/*.ts` and is Zod-validated at import time
(a schema error fails the build). To publish an event or publication, set
`status: "published"` — drafts never render publicly nor enter the search index.
The navigation, mega-menus, mobile drawer, footer, sitemap and search index all
derive from `content/navigation.ts`.

## Caching Model

`cacheComponents` is enabled. Data accessors in `lib/content.ts` use
`"use cache"` with `cacheLife`/`cacheTag`. Static content prerenders; dynamic
route params and URL hooks are wrapped in `<Suspense>` boundaries (required
under cacheComponents).

## Known Integration Points

- **Contact form email delivery**: `app/contact/actions.ts` validates and
  returns success but does not send email yet — wire in an email/API service
  there. Honeypot field already blocks bots.
- **Fellowship applications**: currently an "express interest" flow to email.
- **Search**: `/api/search` serves the static content index; client search
  (header dialog + `/search` page) uses TanStack Query with infinite stale time.

## Notes

- Dynamic routes with `generateStaticParams` must return at least one item
  under cacheComponents (see `events/[slug]` and `publications/[slug]`, which
  are intentionally param-less until published content exists).
- `~$*` Word lock files are gitignored; `BSS-Website/` holds the original
  editorial briefs and is committed for reference.
