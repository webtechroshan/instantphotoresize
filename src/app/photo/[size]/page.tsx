import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { LANDINGS, getLanding } from "@/data/landings";
import { SITE_URL } from "@/lib/analytics";

export function generateStaticParams() {
  return LANDINGS.filter((landing) => landing.kind === "size").map((landing) => ({
    size: landing.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ size: string }>;
}): Promise<Metadata> {
  const { size } = await params;
  const landing = getLanding(size);
  if (!landing || landing.kind !== "size") return {};
  return {
    title: landing.title,
    description: landing.description,
    alternates: { canonical: `${SITE_URL}/photo/${landing.slug}` },
    openGraph: { title: landing.title, description: landing.description },
  };
}

export default async function PhotoSizePage({ params }: { params: Promise<{ size: string }> }) {
  const { size } = await params;
  const landing = getLanding(size);
  if (!landing || landing.kind !== "size") notFound();
  return <LandingPage landing={landing} />;
}
