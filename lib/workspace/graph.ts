import { getViewportForBounds, type Edge, type Node } from "@xyflow/react";

export const destinations = {
  trigger: { name: "Trigger", label: "00 / Trigger", detail: "Execute workflow" },
  meet: { name: "Meet Lance", label: "01 / Initialization", detail: "The human behind the system." },
  switch: { name: "Explore", label: "02 / Switch", detail: "Choose a path." },
  about: { name: "About Me", label: "03 / Human", detail: "Education · Experience" },
  projects: { name: "Projects", label: "04 / Execution", detail: "Solutions · Workflows" },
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
  connect("switch", "about"),
  connect("switch", "projects"),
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
  about: [5100, -740], projects: [5100, 740],
};
const vertical = {
  trigger: [0, 0], meet: [0, 940], switch: [0, 1880],
  about: [-510, 2820], projects: [510, 2820],
};

const cardSizes = {
  trigger: [400, 400], meet: [1280, 720], switch: [1050, 720],
  about: [1320, 650], projects: [1320, 650],
};

function dimensions(id: Destination, view: View, size: Size, mobile: boolean) {
  if (view === "overview") {
    if (mobile && id !== "trigger") {
      return id === "meet" || id === "switch" ? [1250, 610] : [945, 570];
    }
    return cardSizes[id];
  }
  if (view !== id || id === "trigger") {
    return id === "trigger" ? [80, 80] : [280, 148];
  }
  const width = Math.min(id === "meet" ? 1090 : 1220, size.width - (mobile ? 32 : 80));
  const height = Math.min(size.height - 12, mobile ? 830 : id === "meet" ? 600 : 570);
  return [Math.max(240, width), Math.max(110, height)];
}

export const minZoom = 0.035;
export const maxZoom = 2;

export function layout(view: View, size: Size) {
  const mobile = size.width <= 768 && size.height > size.width * 0.8;
  const overview = view === "overview";
  // The map shares the heading row in overview and sits beside focused panels.
  const hasMap = size.width > 768 && size.height > 449;
  const fitsBelowCards = size.width > 1280 && size.height >= 700 && view !== "meet";
  const gutter = hasMap && !overview && !fitsBelowCards ? (size.width > 1280 ? 164 : 112) : 0;
  const frame = { width: size.width - gutter, height: size.height };
  const anchors = mobile ? vertical : horizontal;
  const nodes = (Object.keys(destinations) as Destination[]).map((destination) => {
    const [x, y] = anchors[destination];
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
