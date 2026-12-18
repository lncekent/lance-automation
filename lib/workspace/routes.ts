import { credentials, posts, projects, type Credential, type Post, type Project } from "@/lib/content/portfolio";
import { destinations, sectionIds, type View } from "./destinations";

export type Inspection =
  | { collection: "projects"; record: Project }
  | { collection: "blogs"; record: Extract<Post, { kind: "Article" }> }
  | { collection: "achievements"; record: Credential };

export type Route = { view: View; detail?: Inspection };

export const publicViews: View[] = ["meet", "switch", "overview", ...sectionIds];
export const inspections: Inspection[] = [
  ...projects.map(record => ({ collection: "projects" as const, record })),
  ...posts.flatMap(record => record.kind === "Article" ? [{ collection: "blogs" as const, record }] : []),
  ...credentials.map(record => ({ collection: "achievements" as const, record })),
];

export function pathFor({ view, detail }: Route) {
  if (detail) return `/${detail.collection}/${encodeURIComponent(detail.record.id)}`;
  return view === "trigger" ? "/" : "/" + view;
}

export function resolvePath(path: string[]): Route | undefined {
  const view = publicViews.find(id => id === path[0]);
  if (!view) return;
  if (path.length === 1) return { view };
  const detail = inspections.find(item => item.collection === view && item.record.id === path[1]);
  if (detail && path.length === 2) return { view, detail };
}

export function describe({ view, detail }: Route) {
  if (view === "trigger") return {
    title: "Lance Automation | The Executable Portfolio",
    description: "Everything starts with a trigger. Explore Lance’s AI and automation portfolio.",
  };
  const section = view === "overview"
    ? { name: "Workspace Overview", detail: "Explore every node in Lance’s automation portfolio." }
    : destinations[view];
  const title = detail ? detail.record.title + " · " + section.name : section.name;
  let description = "description" in section ? section.description : section.detail;
  if (detail?.collection === "projects") description = detail.record.kind + ". " + detail.record.summary;
  if (detail?.collection === "blogs") description = detail.record.summary;
  if (detail?.collection === "achievements") {
    description = detail.record.description || [detail.record.title, detail.record.issuer, detail.record.date].filter(Boolean).join(" · ");
  }
  return { title: title + " | Lance Automation", description };
}
