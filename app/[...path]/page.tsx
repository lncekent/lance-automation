import { notFound } from "next/navigation";
import { Workspace } from "@/components/workspace/Workspace";
import { describe, inspections, publicViews, resolvePath } from "@/lib/workspace/routes";

type Props = { params: Promise<{ path: string[] }> };

export function generateStaticParams() {
  return [
    ...publicViews.map(view => ({ path: [view] })),
    ...inspections.map(({ collection, record }) => ({ path: [collection, record.id] })),
  ];
}

export async function generateMetadata({ params }: Props) {
  const route = resolvePath((await params).path);
  if (!route) notFound();
  return describe(route);
}

export default async function PortfolioPage({ params }: Props) {
  const route = resolvePath((await params).path);
  if (!route) notFound();
  return <Workspace initial={route} />;
}
