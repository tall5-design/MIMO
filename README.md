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

The production domain fallback is `https://mimofb.com` in metadata, sitemap, robots, and JSON-LD. Set this explicitly in deployment:

```bash
NEXT_PUBLIC_SITE_URL=https://mimofb.com
WEB3FORMS_ACCESS_KEY=your-web3forms-access-key
```

The contact form returns a clear 503 fallback if `WEB3FORMS_ACCESS_KEY` is missing, so messages do not fail silently.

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
