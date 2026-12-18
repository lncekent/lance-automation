import { useCallback, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";
import type { ReactFlowInstance, Viewport } from "@xyflow/react";
import { connectionBetween, layout, type Destination, type Size, type View, type WorkspaceNode } from "@/lib/workspace/graph";
import { describe, pathFor, type Inspection, type Route } from "@/lib/workspace/routes";
import { animateJourney } from "@/components/motion/journey";

type Snapshot = Route & {
  viewport: Viewport;
  size: Size;
  scrollTop: number;
  opener?: string;
};

type Target = Route & {
  from: View;
  restore?: Snapshot;
  immediate?: boolean;
  action?: "push" | "replace" | "restore";
};

function readingPanel(canvas: HTMLElement, detail?: Inspection) {
  return detail ? document.querySelector<HTMLElement>("[data-inspection]") : canvas.querySelector("section");
}

export function useJourney(flow: ReactFlowInstance<WorkspaceNode> | undefined, size: Size,
  canvas: RefObject<HTMLDivElement | null>, initial: Route) {
  const [target, setTarget] = useState<Target>(() => ({ ...initial, from: initial.view, immediate: true }));
  const [handoff, setHandoff] = useState(false);
  const [depth, setDepth] = useState(0);
  const [visited, setVisited] = useState<ReadonlySet<View>>(() => new Set([initial.view]));
  const [routeEnd, setRouteEnd] = useState<Destination>(initial.view === "overview" ? "trigger" : initial.view);
  const lastTarget = useRef<Target | null>(null);
  const pending = useRef<Target | null>(null);
  const arrived = useRef(target);
  const movement = useRef<(() => void) | null>(null);
  const snapshots = useRef<Snapshot[]>([]);
  const index = useRef(0);
  const { view, detail } = target;
  const graph = useMemo(() => layout(view, size), [view, size]);

  const interrupt = useCallback(() => {
    setHandoff(false);
    movement.current?.();
  }, []);

  const pushEntry = useCallback((route: Route) => {
    index.current += 1;
    snapshots.current.length = index.current;
    window.history.pushState({ portfolioIndex: index.current }, "", pathFor(route));
    setDepth(index.current);
  }, []);

  // The browser owns Back and Forward. Keep camera and reading positions local
  // to this mounted workspace, never in a public URL or the inquiry form.
  const remember = useCallback((opener?: string) => {
    if (!flow || !canvas.current || arrived.current !== target) return;
    const snapshot = {
      view, detail, size, viewport: flow.getViewport(), opener,
      scrollTop: opener ? canvas.current.querySelector("section")?.scrollTop ?? 0 : 0,
    };
    snapshots.current[index.current] = snapshot;
    return snapshot;
  }, [canvas, detail, flow, size, target, view]);

  const navigate = useCallback((next: View, immediate = false) => {
    interrupt();
    const saved = remember();
    const framed = graph.viewport;
    const same = saved && next === view && !detail && saved.viewport.x === framed.x &&
      saved.viewport.y === framed.y && saved.viewport.zoom === framed.zoom;
    if (view === "trigger" && next === "meet" && !immediate) setHandoff(true);
    setTarget({ view: next, from: arrived.current.view, immediate, action: same ? "replace" : "push" });
  }, [detail, graph, interrupt, remember, view]);

  function inspect(item: Inspection) {
    interrupt();
    // A visitor may activate a visible link before camera travel finishes.
    // That explicit choice establishes the source collection as the return stop.
    if (arrived.current !== target) {
      pushEntry(target);
      arrived.current = target;
    }
    const saved = remember(item.record.id);
    setTarget({ view: item.collection, detail: item, from: view, immediate: true, action: "push",
      restore: saved && { ...saved, opener: undefined, scrollTop: 0 } });
  }

  const back = useCallback(() => {
    interrupt();
    if (arrived.current !== target) {
      setTarget({ ...arrived.current, from: view, immediate: true, action: "restore", restore: snapshots.current[index.current] });
    } else if (index.current > 0) {
      window.history.back();
    } else if (detail) {
      // A shared link may have no previous portfolio entry.
      setTarget({ view, from: view, immediate: true, action: "replace" });
    }
  }, [detail, interrupt, target, view]);

  useLayoutEffect(() => {
    function restore(event: PopStateEvent) {
      const next = event.state?.portfolioIndex;
      const saved = snapshots.current[next];
      if (!saved || pathFor(saved) !== window.location.pathname) {
        // A refresh can leave entries from an earlier instance in this tab.
        // Let the App Router resolve that URL without stale local state.
        window.location.reload();
        return;
      }
      interrupt();
      // Forward into an inspection must retain its originating link for the
      // next Back, even when focus moved elsewhere in the collection.
      remember(saved.detail?.collection === view ? saved.detail.record.id : undefined);
      index.current = next;
      setDepth(next);
      setTarget({ view: saved.view, detail: saved.detail, from: view, immediate: true, action: "restore", restore: saved });
    }
    function escape(event: KeyboardEvent) {
      if (detail && event.key === "Escape" && !event.repeat) back();
    }
    window.addEventListener("popstate", restore);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("popstate", restore);
      window.removeEventListener("keydown", escape);
    };
  }, [back, detail, interrupt, remember, view]);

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
      // Publish only completed moves. A superseded animation never becomes
      // a browser entry or a visited destination.
      if (target.action === "push") {
        pushEntry(target);
      } else if (target.action !== "restore") {
        window.history.replaceState({ portfolioIndex: index.current }, "", target.action ? pathFor(target) : location.href);
      }
      const meta = describe(target);
      document.title = meta.title;
      document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);

      const panel = readingPanel(root, detail);
      const heading = document.querySelector<HTMLElement>("h1:not([inert] *)");
      const opener = restore?.opener && panel?.querySelector<HTMLElement>(
        `[data-inspect="${CSS.escape(restore.opener)}"]`
      );
      panel?.scrollTo({ top: restore?.scrollTop ?? 0 });
      if (opener) {
        opener.focus({ preventScroll: true });
        if (!sameSize) opener.scrollIntoView({ block: "nearest" });
      } else if (target.action || view !== "trigger") {
        heading?.focus({ preventScroll: true });
      }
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
  }, [canvas, detail, flow, graph, pushEntry, size, target, view]);

  return { graph, view, handoff, visited, routeEnd, navigate, interrupt, inspect, detail, back, canGoBack: depth > 0 || !!detail };
}
