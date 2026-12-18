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

export type PublicLink = { label: string; href: `https://${string}` };

export type Project = Entry & {
  kind: "Demo concept" | "Learning project" | "Client work";
  tools?: string[];
  preview?: string[];
  workflow?: string[];
  problem?: string;
  input?: string;
  output?: string;
  approach?: string;
  results?: string;
  links?: PublicLink[];
};

export type Post = Entry & { date?: string } & (
  | { kind: "Update" }
  | { kind: "Article"; sections: { heading: string; text: string }[]; links?: PublicLink[] }
);

export type Credential = {
  id: string;
  title: string;
  category: "certification" | "recognition" | "community";
  description?: string;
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
    preview: ["In", "AI", "If", "Out"],
    problem: "Manually sorting and responding to emails can be repetitive.",
    input: "Sample email",
    output: "Categorized message and draft for review",
    workflow: ["Email received", "Classify intent", "Route / draft", "Human review"],
    approach: "Classify, route and prepare a response for human approval.",
  },
  {
    id: "lead-pipeline",
    kind: "Demo concept",
    title: "Automated lead pipeline",
    summary: "Capture, qualify and route business inquiries.",
    preview: ["In", "AI", "If", "Out"],
    problem: "Which inquiries should go to which team?",
    input: "Sample business inquiry",
    output: "Qualified inquiry with a proposed destination",
    workflow: ["Inquiry", "Capture", "Qualify", "Route"],
    approach: "Use the details in an inquiry to decide where to route it.",
  },
  {
    id: "document-processing",
    kind: "Demo concept",
    title: "Document processing",
    summary: "Extract, validate and organize information.",
    preview: ["In", "AI", "If", "Out"],
    problem: "How can information from a document be organized for review?",
    input: "Sample document",
    output: "Organized information for review",
    workflow: ["Document", "Extract", "Validate", "Organize"],
    approach: "Extract the relevant information and check it before organizing it.",
  },
];

export const posts: Post[] = [];
export const credentials: Credential[] = [];

export const metrics = [
  { label: "Projects", destination: "projects", count: projects.filter(p => p.kind !== "Demo concept").length },
  { label: "Languages", destination: "about", count: profile.languages.length },
  { label: "Certifications", destination: "achievements", count: credentials.filter(c => c.category === "certification").length },
] as const;
