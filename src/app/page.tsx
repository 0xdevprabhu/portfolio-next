import React from "react";
import { HomeClient } from "@/components/HomeClient";
import { getGitHubActivity } from "@/lib/github";

export const revalidate = 1800;

export default async function HomePage() {
  const initialGitHubData = await getGitHubActivity("last").catch(() => undefined);
  return <HomeClient initialGitHubData={initialGitHubData} />;
}
