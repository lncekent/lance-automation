import { getViewportForBounds, type Edge, type Node } from "@xyflow/react";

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
export type Size = { width: number; height: number };
export type WorkspaceNode = Node<{
  destination: Destination;
  active: boolean;
  visited?: boolean;
  vertical: boolean;
}, "portfolio">;

function connect(source: Destination, target: Destination) {
  return {
    id: source + "-" + target,
    source,
    target,
    type: "signal",
  } satisfies Edge;
}

export const connections = [
  connect("trigger", "meet"),
  connect("meet", "switch"),
  ...sectionIds.map(id => connect("switch", id)),
];

// Each destination has a single parent in this workflow. Follow incoming
// edges so the route is identical in the horizontal and vertical layouts.
export function routeTo(destination: Destination) {
  const route = new Set<string>();
  let node = destination;
  while (node !== "trigger") {
    const incoming = connections.find(edge => edge.target === node);
    if (!incoming || route.has(incoming.id)) break;
    route.add(incoming.id);
    node = incoming.source;
  }
  return route;
}

// Only adjacent moves have a physical edge to animate.
export function connectionBetween(from: View, to: View) {
  return connections.find(({ source, target }) =>
    (source === from && target === to) || (target === from && source === to)
  );
}

// Each anchor stays fixed when its card expands. Mobile follows a vertical path.
const horizontal = {
  trigger: [0, 0], meet: [1650, 0], switch: [3300, 0],
  about: [5100, -1100], projects: [5100, 0], blogs: [5100, 1100],
  achievements: [6800, -550], contact: [6800, 550],
};
const vertical = {
  trigger: [0, 0], meet: [0, 940], switch: [0, 1880],
  about: [-1000, 2820], projects: [1000, 2820], blogs: [-1000, 3760],
  achievements: [1000, 3760], contact: [0, 4700],
};

function dimensions(id: Destination, view: View, size: Size, mobile: boolean) {
  if (view === "overview") {
    if (!mobile && size.height < 360) return id === "trigger" ? [680, 680] : [1480, 640];
    if (id === "trigger") return mobile ? [720, 720] : [460, 460];
    if (mobile) return [1760, 720];
    return id === "meet" || id === "switch" ? [1260, 720] : [1480, 780];
  }
  if (view !== id || id === "trigger") {
    return id === "trigger" ? [80, 80] : [280, 148];
  }
  const width = Math.min(id === "meet" ? 1090 : 1220, size.width - (mobile ? 32 : 80));
  const height = Math.min(size.height - 12, mobile ? 830 : id === "meet" ? 600 : 690);
  return [Math.max(240, width), Math.max(110, height)];
}

export const minZoom = 0.035;
export const maxZoom = 2;

export function layout(view: View, size: Size) {
  const mobile = size.width <= 768 && size.height > size.width * 0.8;
  const overview = view === "overview";
  // The map shares the heading row in overview and sits beside focused panels.
  const hasMap = size.width > 768 && size.height > 449;
  const fitsBelowCards = size.width > 1280 && size.height >= 950 && view !== "meet";
  const gutter = hasMap && !overview && !fitsBelowCards ? (size.width > 1280 ? 164 : 112) : 0;
  const frame = { width: size.width - gutter, height: size.height };
  const anchors = mobile ? vertical : horizontal;
  const nodes = (Object.keys(destinations) as Destination[]).map((destination) => {
    const [x, centerY] = anchors[destination];
    // Reduce gaps in short landscape overviews to keep the names legible.
    const y = overview && !mobile && size.height < 360 ? centerY * 0.76 : centerY;
    const [width, height] = dimensions(destination, view, frame, mobile);
    return {
      id: destination,
      type: "portfolio",
      position: { x: x - width / 2, y: y - height / 2 },
      width,
      height,
      data: { destination, active: view === destination, vertical: mobile },
      style: { pointerEvents: "all" },
    } satisfies WorkspaceNode;
  });

  // Use the new card sizes before React Flow has measured the next render.
  const framed = nodes.filter(node => overview || node.id === view);
  const x = Math.min(...framed.map(node => node.position.x));
  const y = Math.min(...framed.map(node => node.position.y));
  const bounds = {
    x, y,
    width: Math.max(...framed.map(node => node.position.x + node.width)) - x,
    height: Math.max(...framed.map(node => node.position.y + node.height)) - y,
  };
  // Reserve room for the overview heading without shrinking focused text on phones.
  const inset = overview ? Math.min(135, size.height * 0.22) : 0;
  const limit = overview ? 0.32 : mobile ? 1 : view === "switch" ? 1.04 : 1;
  const viewport = getViewportForBounds(
    bounds, frame.width, frame.height - inset, minZoom, limit, overview ? "4%" : 0,
  );
  viewport.y += inset;
  // Hand off the activation composition to the same two anchors in React Flow.
  const launch = view === "meet" ? getViewportForBounds({
    x: 0, y: 0, width: anchors.meet[0] || 1, height: anchors.meet[1] || 1,
  }, size.width, size.height, minZoom, 1, "18%") : undefined;
  return { nodes, viewport, launch };
}
