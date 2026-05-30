# MIMO website

Premium Kickstarter video, campaign page assets, social cuts, and bilingual launch copy website. Next.js 16 App Router, React 19, Tailwind v4, Framer Motion, and bilingual English / Simplified Chinese content.

## What this site is

MIMO is positioned as a premium creative partner for product teams preparing to launch on Kickstarter. The site focuses on campaign video, page visuals, paid social cuts, launch assets, and native bilingual copy.

The full-service Kickstarter launch package is USD $8,000. The site avoids invented metrics, fabricated testimonials, and unverifiable performance claims.

## Stack

- Next.js 16.2 with App Router and `proxy.ts` locale detection
- React 19
- Tailwind CSS v4
- Framer Motion
- Sonner for toast notifications
- Web3Forms for contact form delivery to `hi@mimofb.com`
- TypeScript strict

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Routes:

- `/` redirects to `/en`
- `/en` English homepage
- `/zh` Simplified Chinese homepage
- `/en/work`, `/zh/work`
- `/en/contact`, `/zh/contact`
- `/api/contact` Web3Forms proxy

## Environment

Copy `.env.example` to `.env.local` and fill these in (also set them in the Vercel project for production):

```bash
# Production domain — metadata, sitemap, robots, JSON-LD
NEXT_PUBLIC_SITE_URL=https://mimofb.com

# Contact form delivery (Web3Forms). Required, or the form returns a 503.
WEB3FORMS_ACCESS_KEY=your-web3forms-access-key

# "Book a call" modal target (Cal.com). Required, or the modal loads a 404 placeholder.
NEXT_PUBLIC_CAL_URL=https://cal.com/your-team/30min
```

Optional: `NEXT_PUBLIC_REEL_URL` (pitch deck campaign video — MP4/WebM or YouTube/Vimeo), `NEXT_PUBLIC_LINKEDIN_URL` (founder link on About).

The contact form returns a clear 503 fallback if `WEB3FORMS_ACCESS_KEY` is missing, so messages do not fail silently. The booking modal falls back to `https://cal.com/mimo/30min` (a placeholder that 404s) if `NEXT_PUBLIC_CAL_URL` is unset.

## Locale (China-first)

The product is primarily for Chinese founders, so **`/zh` is the primary locale**. `defaultLocale` is `zh` (`lib/i18n/config.ts`), and `proxy.ts` redirects `/` to `/zh` for every visitor **except** those whose `Accept-Language` starts with `en` (they get `/en`). `x-default` hreflang stays `/en` as the neutral international fallback. To make English primary again, set `defaultLocale = "en"` and flip the `proxy.ts` check.

## Editing Content

Primary page copy lives in:

- `lib/i18n/dictionaries.ts`
- `lib/i18n/site-copy.ts`

Keep English and Simplified Chinese natural, concise, and matched in tone. Do not add unverified metrics, client quotes, awards, or performance claims.

## Production

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```
