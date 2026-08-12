import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { LANDINGS, getLanding } from "@/data/landings";
import { SITE_URL } from "@/lib/analytics";

export function generateStaticParams() {
  return LANDINGS.filter((landing) => landing.kind === "kb").map((landing) => ({
    target: landing.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ target: string }>;
}): Promise<Metadata> {
  const { target } = await params;
  const landing = getLanding(target);
  if (!landing || landing.kind !== "kb") return {};
  return {
    title: landing.title,
    description: landing.description,
    alternates: { canonical: `${SITE_URL}/resize/${landing.slug}` },
    openGraph: { title: landing.title, description: landing.description },
  };
}

export default async function ResizeTargetPage({
  params,
}: {
  params: Promise<{ target: string }>;
}) {
  const { target } = await params;
  const landing = getLanding(target);
  if (!landing || landing.kind !== "kb") notFound();
  return <LandingPage landing={landing} />;
}
