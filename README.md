# MIMO website

Kickstarter & Indiegogo agency landing site. Next.js 16 (App Router · Turbopack) · React 19 · Tailwind v4 · Framer Motion · bilingual EN/中文.

## What this site is

End-to-end crowdfunding agency marketing site. Content sourced from the existing `mimofb.com` page and the operational deck (Gatorfunding Apr 2026 proposal — sections: campaigns since 2016, $30M+ raised, IGG copywriting award, three-pillar service model, 5-step launch walkthrough, test-or-refund guarantee).

## Stack

- Next.js 16.2 (Turbopack, App Router, `proxy.ts` for locale detection)
- React 19
- Tailwind CSS v4 (CSS-first `@theme` tokens)
- Framer Motion for scroll reveals + counter animations
- Sonner for toast notifications
- Web3Forms for contact form delivery → `hi@mimofb.com`
- TypeScript strict

## Local development

```bash
npm install
cp .env.example .env.local   # paste your Web3Forms access key
npm run dev                  # http://localhost:3000
```

Routes:
- `/` redirects to `/en`
- `/en` English
- `/zh` 中文
- `/api/contact` form delivery endpoint

## Contact form delivery (Web3Forms)

The form is **wired but inert until you add an access key**.

1. Sign up free at https://web3forms.com (30 seconds)
2. Copy your access key
3. Paste into `.env.local`:
   ```
   WEB3FORMS_ACCESS_KEY=your-key-here
   ```
4. Submissions are forwarded to `hi@mimofb.com` (configured in `app/api/contact/route.ts:7`)

Until a real key is set, the form returns a 503 with a "configure email service" message so visitors get told to email directly instead of silently failing.

## Editing content

Everything is in `lib/i18n/dictionaries.ts`. Two locale objects (`en`, `zh`) with the same shape — change copy, hero stats, campaign names, awards, pricing tiers, testimonials all in one file.

To change the recipient email, edit `RECIPIENT` in `app/api/contact/route.ts`.

## Editing the campaign grid

`components/sections/work.tsx` — `CAMPAIGNS` array. Each entry needs `name`, `tagline`, `url`, `image`. Images come from the existing wsimg.com CDN; the hostname is whitelisted in `next.config.ts`.

The four headline million-dollar wins live in `lib/i18n/dictionaries.ts → featured.items`.

## Production build

```bash
npm run build
npm start
```

Build output: two static pages (`/en`, `/zh`) prerendered via `generateStaticParams`. `/api/contact` is server-rendered on demand. Proxy runs on Node.js.

## Deploy to Vercel

```bash
npm i -g vercel@latest    # if you don't have it
vercel                    # link & deploy preview
vercel --prod             # production
```

Then set `WEB3FORMS_ACCESS_KEY` in the Vercel dashboard (Project → Settings → Environment Variables) for the Production environment.

## File layout

```
app/
  layout.tsx                    Root html + Inter & Space Grotesk fonts
  page.tsx                      / → redirect /en
  globals.css                   Tailwind v4 @theme tokens, mesh-bg, keyframes
  [locale]/
    layout.tsx                  Locale metadata + Toaster
    page.tsx                    All sections composed
  api/contact/route.ts          Web3Forms proxy (recipient hi@mimofb.com)

components/
  nav.tsx                       Sticky nav, mobile sheet, locale toggle
  motion.tsx                    FadeIn, Stagger, Counter, MagneticButton
  locale-toggle.tsx
  ui/
    button.tsx, input.tsx, logo.tsx
  sections/
    hero.tsx                    Animated mesh + headline + 3 hero stat cards
    trust-bar.tsx
    stats.tsx                   Dark band, animated counters
    featured.tsx                The million-dollar club (4 wins)
    awards.tsx                  IGG award + CES invitations
    services.tsx                Three pillars (Creative / Ads / PR)
    process.tsx                 5-step timeline with progress line
    categories.tsx              Specializations + markets
    work.tsx                    9 recent campaigns grid
    results.tsx                 Ad performance screenshots
    testimonials.tsx            Carousel
    guarantee.tsx               Test-or-refund pledge
    pricing.tsx                 Audit / Pre-launch / Full
    contact.tsx                 Form (Web3Forms)
    footer.tsx

lib/
  i18n/config.ts                Locale list
  i18n/dictionaries.ts          All copy, both locales
  utils.ts                      cn() helper

proxy.ts                        Locale detection + redirect (Next 16)
next.config.ts                  remotePatterns for wsimg.com
```

## Notes

- Animations respect `prefers-reduced-motion`.
- All sections responsive from 360px up.
- Counters trigger on first viewport intersection.
- Honeypot field on the contact form filters basic bots.
- No analytics wired — add Vercel Web Analytics or Plausible after deploy.
