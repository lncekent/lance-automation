import { sections } from "@/lib/workspace/destinations";
import Link from "next/link";

export const metadata = {
  title: "Page unavailable | Lance Automation",
  description: "Explore the available portfolio collections.",
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-6">
      <p className="text-label text-signal uppercase">404 / Portfolio</p>
      <h1 className="mt-4 text-heading">This page is unavailable.</h1>
      <p className="mt-4 text-secondary">The link may be incorrect or the record may be unpublished. Explore a collection instead.</p>
      <nav aria-label="Portfolio collections" className="mt-8 flex flex-wrap gap-3">
        {(["projects", "blogs", "achievements"] as const).map(id => (
          <Link key={id} href={"/" + id} className="rounded-xl border border-line bg-surface px-5 py-3 hover:border-signal">
            {sections[id].name}
          </Link>
        ))}
        <Link href="/overview" className="px-4 py-3 text-signal underline">Workspace overview</Link>
      </nav>
    </main>
  );
}
