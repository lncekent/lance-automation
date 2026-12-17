import { gsap } from "gsap";
import type { Edge } from "@xyflow/react";
import type { View } from "@/lib/workspace/graph";

export function animateJourney(canvas: HTMLElement, view: View, edge: Edge | undefined, duration: number) {
  const timeline = gsap.timeline();
  // React Flow can replace SVG paths while measuring new handles. Drive only
  // the selected edge via inherited values on the persistent canvas.
  if (edge) {
    const opacity = "--signal-" + edge.id;
    const progress = "--progress-" + edge.id;
    const reverse = edge.target !== view;
    const received = edge.source === "trigger" && !reverse;
    timeline
      .fromTo(canvas, { [opacity]: received ? 1 : 0 }, { [opacity]: 1, duration: 0.06 }, 0)
      .fromTo(canvas, { [progress]: reverse || received ? -1 : 0 },
        { [progress]: reverse ? 0 : -1, ease: "power1.inOut", duration: duration * 0.86 }, 0)
      .to(canvas, { [opacity]: 0, duration: duration * 0.14 }, duration * 0.86);
  }

  const panel = canvas.querySelector(`[data-id="${view}"] section`);
  if (panel) {
    const start = edge?.source === "trigger" ? 0 : 0.35;
    timeline.fromTo(panel, { opacity: 0, y: 10 }, {
      opacity: 1, y: 0, duration: duration * (1 - start), ease: "power2.out",
    }, duration * start);
  }
  return timeline;
}
