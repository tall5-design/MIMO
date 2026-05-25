import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

/**
 * Stubbed live stats. Replace with real Kickstarter/Indiegogo scrape or API
 * once a creator account API is wired. The shape mimics what a real fetch
 * would return so the client component does not need to change.
 */
export async function GET() {
  // Base totals (lifetime) + small organic tick simulating fresh pledges.
  const baseTotalRaised = 30_120_000;
  const baseBackers = 184_320;
  const baseCampaigns = 100;

  // Add a small drift that grows slowly so the UI feels "live" between polls.
  const tick = Math.floor((Date.now() / 1000) % 4000);

  return NextResponse.json({
    totalRaisedUsd: baseTotalRaised + tick * 7,
    backers: baseBackers + Math.floor(tick / 12),
    campaigns: baseCampaigns,
    activeNow: 3,
    asOf: new Date().toISOString(),
  });
}
