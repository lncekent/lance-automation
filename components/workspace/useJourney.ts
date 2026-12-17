import { useCallback, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";
import type { ReactFlowInstance, Viewport } from "@xyflow/react";
import { connectionBetween, layout, type Destination, type Size, type View, type WorkspaceNode } from "@/lib/workspace/graph";
import { animateJourney } from "@/components/motion/journey";

type Snapshot = { view: View; viewport: Viewport; size: Size };
type Target = { view: View; from: View; restore?: Snapshot; immediate?: boolean };
const start: Target = { view: "trigger", from: "trigger" };

export function useJourney(flow: ReactFlowInstance<WorkspaceNode> | undefined, size: Size,
  canvas: RefObject<HTMLDivElement | null>) {
  const [target, setTarget] = useState(start);
  const [handoff, setHandoff] = useState(false);
  const [history, setHistory] = useState<Snapshot[]>([]);
  const [visited, setVisited] = useState<ReadonlySet<View>>(new Set(["trigger"]));
  const [routeEnd, setRouteEnd] = useState<Destination>("trigger");
  const lastTarget = useRef(start);
  const pending = useRef<Target | null>(null);
  const arrived = useRef(start);
  const movement = useRef<(() => void) | null>(null);
  const { view } = target;
  const graph = useMemo(() => layout(view, size), [view, size]);

  const interrupt = useCallback(() => {
    setHandoff(false);
    movement.current?.();
  }, []);

  const navigate = useCallback((next: View, immediate = false) => {
    interrupt();
    // A replacement inherits the last completed stop. Never push a half-finished view.
    if (flow && arrived.current === target) {
      const viewport = flow.getViewport();
      const framed = graph.viewport;
      if (next !== view || viewport.x !== framed.x || viewport.y !== framed.y || viewport.zoom !== framed.zoom) {
        setHistory(previous => [...previous, { view, size, viewport }]);
      }
    }
    if (view === "trigger" && next === "meet" && !immediate) setHandoff(true);
    setTarget({ view: next, from: arrived.current.view, immediate });
  }, [flow, graph, interrupt, size, target, view]);

  function back() {
    const restore = history.at(-1);
    if (!restore) return;
    interrupt();
    setHistory(history.slice(0, -1));
    setTarget({ view: restore.view, from: view, restore, immediate: true });
  }

  useLayoutEffect(() => {
    if (!flow || !canvas.current) return;
    const camera = flow;
    const changed = lastTarget.current !== target;
    lastTarget.current = target;
    const { restore, from } = target;
    const sameSize = restore?.size.width === size.width && restore.size.height === size.height;
    const destination = sameSize ? restore.viewport : graph.viewport;
    // Effect cleanup stops the old camera. Only a still-pending trip may
    // finish at the resized destination. Preserve manual camera takeovers.
    if (changed) pending.current = target;
    if (pending.current !== target) {
      if (arrived.current === target) void camera.setViewport(destination, { duration: 0 });
      return;
    }
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const edge = restore ? undefined : connectionBetween(from, view);
    const animate = changed && view !== "trigger" && !target.immediate && !motion.matches;
    const launching = animate && from === "trigger" && graph.launch;
    const duration = animate ? (launching ? 780 : edge ? 640 : 450) : 0;
    if (launching) void camera.setViewport(launching, { duration: 0 });
    const root = canvas.current;
    // React Flow commits the new panel and remeasures edge handles after our layout effect.
    let timeline: ReturnType<typeof animateJourney> | undefined;
    const frame = duration ? requestAnimationFrame(() => {
      timeline = animateJourney(root, view, edge, duration / 1000);
    }) : 0;
    let alive = true;

    function cleanup() {
      alive = false;
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", finish);
      timeline?.revert();
      movement.current = null;
    }

    function complete() {
      if (!alive) return;
      cleanup();
      pending.current = null;
      setHandoff(false);
      arrived.current = target;
      if (view !== "overview") {
        setRouteEnd(view);
        setVisited(previous => previous.has(view) ? previous : new Set(previous).add(view));
      }
      const heading = document.querySelector<HTMLElement>("h1:not([inert] *)");
      // Home can reuse an already scrolled panel. Reset its reading position
      // without letting browser focus scroll the React Flow viewport.
      heading?.closest("section")?.scrollTo({ top: 0 });
      heading?.focus({ preventScroll: true });
    }

    function finish() {
      if (!alive) return;
      void camera.setViewport(destination, { duration: 0 });
      complete();
    }

    function cancel() {
      if (!alive) return;
      cleanup();
      // Stop React Flow's interpolation at the actual current camera position.
      void camera.setViewport(camera.getViewport(), { duration: 0 });
    }

    movement.current = () => {
      pending.current = null;
      cancel();
    };
    if (duration) motion.addEventListener("change", finish, { once: true });
    void camera.setViewport(destination, { duration }).then(success => {
      if (!alive) return;
      if (success) complete();
      else {
        setHandoff(false);
        pending.current = null;
        cleanup();
      }
    });
    return cancel;
  }, [canvas, flow, graph, size, target, view]);

  return { graph, view, handoff, visited, routeEnd, navigate, interrupt, back, canGoBack: history.length > 0 };
}
