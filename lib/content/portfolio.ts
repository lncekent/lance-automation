// Only publish approved records here. Omit unavailable fields and private links.
type Entry = { id: string; title: string; summary: string };
type Profile = {
  name: string;
  role: string;
  introduction: string;
  background?: string;
  education: Entry[];
  experience: Entry[];
  languages: string[];
  tools: string[];
};

export type Project = Entry & {
  kind: "Demo concept" | "Learning project" | "Client work";
  tools?: string[];
  workflow?: string[];
};

export type Post = Entry & { kind: "Update" | "Article"; date?: string };
export type Credential = {
  id: string;
  title: string;
  category: "certification" | "recognition" | "community";
  issuer?: string;
  date?: string;
  evidence?: `https://${string}`;
};

export const profile: Profile = {
  name: "Lance",
  role: "AI & Automation",
  introduction: "I build intelligent workflows that simplify work, connect systems and make repetitive tasks easier.",
  education: [],
  experience: [],
  languages: [],
  tools: [],
};

// V.01 examples illustrate the library. They are excluded from portfolio totals.
export const projects: Project[] = [
  {
    id: "email-assistant",
    kind: "Demo concept",
    title: "Intelligent email assistant",
    summary: "Classify incoming messages and prepare drafts.",
    workflow: ["In", "AI", "If", "Out"],
  },
  {
    id: "lead-pipeline",
    kind: "Demo concept",
    title: "Automated lead pipeline",
    summary: "Capture, qualify and route business inquiries.",
    workflow: ["In", "AI", "If", "Out"],
  },
  {
    id: "document-processing",
    kind: "Demo concept",
    title: "Document processing",
    summary: "Extract, validate and organize information.",
    workflow: ["In", "AI", "If", "Out"],
  },
];

export const posts: Post[] = [];
export const credentials: Credential[] = [];

export const metrics = [
  { label: "Projects", destination: "projects", count: projects.filter(p => p.kind !== "Demo concept").length },
  { label: "Languages", destination: "about", count: profile.languages.length },
  { label: "Certifications", destination: "achievements", count: credentials.filter(c => c.category === "certification").length },
] as const;
