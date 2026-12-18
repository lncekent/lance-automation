export const sections = {
  about: {
    name: "About Me", label: "03 / Human node", detail: "Education · Experience",
    question: "Who’s behind these workflows?", hint: "Education, experience and skills.",
    heading: "More than workflows.", description: "The human behind the systems. Background, experience and technical interests.",
  },
  projects: {
    name: "Projects", label: "04 / Execution library", detail: "Solutions · Workflows",
    question: "What have you built?", hint: "Solutions and case studies.",
    heading: "Ideas, executed.", description: "Explore the systems behind the solutions.",
  },
  blogs: {
    name: "Blogs", label: "05 / Activity log", detail: "Updates · Articles",
    question: "What have you been up to?", hint: "Learning, events and insights.",
    heading: "Always iterating.", description: "Blogs, short updates and lessons from building workflows.",
  },
  achievements: {
    name: "Achievements", label: "06 / Milestones", detail: "Credentials · Recognition",
    question: "What have you accomplished?", hint: "Credentials and milestones.",
    heading: "Progress, recorded.", description: "Certifications, recognition and community involvement.",
  },
  contact: {
    name: "Contact", label: "07 / Output node", detail: "Services · Inquiries",
    question: "Can we work together?", hint: "Services, inquiries and collaboration.",
    heading: "Let’s make work flow.", description: "Preview an inquiry about automation services or collaboration. Nothing will be sent.",
  },
} as const;

export type Section = keyof typeof sections;
export const sectionIds = Object.keys(sections) as Section[];

export const destinations = {
  trigger: { name: "Trigger", label: "00 / Trigger", detail: "Execute workflow" },
  meet: { name: "Meet Lance", label: "01 / Initialization", detail: "The human behind the system." },
  switch: { name: "Explore", label: "02 / Switch", detail: "Choose a path." },
  ...sections,
} as const;

export type Destination = keyof typeof destinations;
export type View = Destination | "overview";
