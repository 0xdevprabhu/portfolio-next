import { NextRequest, NextResponse } from "next/server";
import { getGitHubActivity } from "@/lib/github";

export type { ContributionDay } from "@/lib/github";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const yearParam = searchParams.get("year") || "last";
  const payload = await getGitHubActivity(yearParam);

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
    },
  });
}
