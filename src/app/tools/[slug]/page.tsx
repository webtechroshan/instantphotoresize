import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TOOLS, getTool } from "@/data/tools";
import { SITE_URL } from "@/lib/analytics";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { CombineTool } from "@/components/tools/CombineTool";
import { BackgroundTool } from "@/components/tools/BackgroundTool";
import { BatchTool } from "@/components/tools/BatchTool";
import { SheetTool } from "@/components/tools/SheetTool";
import { ConvertTool } from "@/components/tools/ConvertTool";
import { ScanTool } from "@/components/tools/ScanTool";
import { PdfCompressTool } from "@/components/tools/PdfCompressTool";
import { ImageToPdfTool } from "@/components/tools/ImageToPdfTool";
import { PdfMergeTool } from "@/components/tools/PdfMergeTool";
import { TOOL_CONTENT } from "./content";

const WIDGETS: Record<string, () => React.ReactElement> = {
  "photo-signature-combine": CombineTool,
  "background-remover": BackgroundTool,
  "batch-resize": BatchTool,
  "photo-sheet": SheetTool,
  convert: ConvertTool,
  scan: ScanTool,
  "pdf-compress": PdfCompressTool,
  "image-to-pdf": ImageToPdfTool,
  "pdf-merge": PdfMergeTool,
};

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};
  return {
    title: tool.title,
    description: tool.description,
    alternates: { canonical: `${SITE_URL}/tools/${tool.slug}` },
    openGraph: { title: tool.title, description: tool.description },
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  const Widget = WIDGETS[slug];
  if (!tool || !Widget) notFound();

  const content = TOOL_CONTENT[slug] ?? { steps: [], faqs: [] };

  return (
    <ToolLayout tool={tool} steps={content.steps} faqs={content.faqs}>
      <Widget />
    </ToolLayout>
  );
}
