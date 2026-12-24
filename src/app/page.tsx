import React from "react";
import { HomeClient } from "@/components/HomeClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { engineeringInsightsData } from "@/data/insights";
import { getGitHubActivity } from "@/lib/github";

export const revalidate = 1800;

export default async function HomePage() {
  const initialGitHubData = await getGitHubActivity("last").catch(() => undefined);

  // Send only lightweight ticker metadata to the client instead of ~97 KB of full article prose
  const insightsMeta = engineeringInsightsData.slice(0, 5).map((item) => ({
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    category: item.category,
    publishedAt: item.publishedAt,
    readTime: item.readTime,
  }));

  return (
    <>
      <JsonLd />
      <HomeClient
        initialGitHubData={initialGitHubData}
        insightsMeta={insightsMeta}
        totalInsightsCount={engineeringInsightsData.length}
      />
    </>
  );
}
