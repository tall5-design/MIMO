export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];
// China-first: Simplified Chinese is the primary market, so "/" and visitors
// without an explicit English preference resolve to /zh. English speakers still
// get /en (see proxy.ts).
export const defaultLocale: Locale = "zh";
