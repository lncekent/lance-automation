"use client";

import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import { MiniMap, ReactFlow, type ReactFlowInstance, type Viewport } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { connections, destinations, layout, maxZoom, minZoom, type Size, type View, type WorkspaceNode } from "@/lib/workspace/graph";
import { Navigate, PortfolioNode } from "@/components/nodes/PortfolioNode";
import { Trigger } from "@/components/nodes/Trigger";
import styles from "./Workspace.module.css";

const nodeTypes = { portfolio: PortfolioNode };
type Snapshot = { view: View; viewport: Viewport; size: Size };
type Target = { view: View; restore?: Snapshot; immediate?: boolean };

export function Workspace() {
  const canvas = useRef<HTMLDivElement>(null);
  const [flow, setFlow] = useState<ReactFlowInstance<WorkspaceNode>>();
  const [size, setSize] = useState<Size>({ width: 1440, height: 720 });
  const [target, setTarget] = useState<Target>({ view: "trigger" });
  const [history, setHistory] = useState<Snapshot[]>([]);
  const { view } = target;
  const intro = view === "trigger";
  const overview = view === "overview";
  const graph = useMemo(() => layout(view, size), [view, size]);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) setSize({ width, height });
    });
    observer.observe(canvas.current!);
    return () => observer.disconnect();
  }, []);

  const navigate = useCallback((next: View, immediate = false) => {
    if (flow) {
      const viewport = flow.getViewport();
      const framed = graph.viewport;
      if (next !== view || viewport.x !== framed.x || viewport.y !== framed.y || viewport.zoom !== framed.zoom) {
        setHistory(previous => [...previous, { view, size, viewport }]);
      }
    }
    setTarget({ view: next, immediate });
  }, [flow, graph, size, view]);

  function back() {
    const restore = history.at(-1);
    if (!restore) return;
    setHistory(history.slice(0, -1));
    setTarget({ view: restore.view, restore, immediate: true });
  }

  const previousTarget = useRef(target);
  useLayoutEffect(() => {
    if (!flow) return;
    const changed = previousTarget.current !== target;
    previousTarget.current = target;
    const { restore } = target;
    const sameSize = restore?.size.width === size.width && restore.size.height === size.height;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const destination = sameSize ? restore.viewport : graph.viewport;
    const duration = changed && !intro && !target.immediate && !motion.matches ? 450 : 0;
    const movement = flow.setViewport(destination, { duration });
    // A preference change during travel should finish the current move only.
    const finish = () => void flow.setViewport(destination, { duration: 0 });
    const detach = () => motion.removeEventListener("change", finish);
    if (duration) {
      motion.addEventListener("change", finish, { once: true });
      void movement.finally(detach);
    }
    if (changed) {
      // Prevent native focus scrolling from shifting React Flow's viewport.
      const frame = requestAnimationFrame(() => {
        document.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
      });
      return () => {
        cancelAnimationFrame(frame);
        detach();
      };
    }
  }, [flow, graph, intro, size, target]);

  return (
    <Navigate.Provider value={navigate}>
      {intro && <Trigger enter={(skip) => navigate("meet", skip)} />}
      <div className={styles.workspace} inert={intro} aria-hidden={intro}>
        <header className={styles.header}>
          <div className={styles.brand}>lance automation.<small>Portfolio / V.01</small></div>
          <button type="button" onClick={() => navigate("overview")}>Quick access</button>
          <button type="button" disabled title="Contact is unavailable in this preview">Contact</button>
        </header>

        <main className={styles.canvas} ref={canvas} data-view={view} aria-label="Portfolio workspace">
          {overview && (
            <div className={styles.heading}>
              <p>Workspace / Overview</p>
              <h1 tabIndex={-1}>See the bigger picture.</h1>
            </div>
          )}
          <ReactFlow<WorkspaceNode>
            nodes={graph.nodes}
            edges={connections}
            nodeTypes={nodeTypes}
            onInit={setFlow}
            defaultViewport={graph.viewport}
            minZoom={minZoom}
            maxZoom={maxZoom}
            nodesDraggable={false}
            nodesConnectable={false}
            edgesReconnectable={false}
            elementsSelectable={false}
            nodesFocusable={false}
            edgesFocusable={false}
            autoPanOnNodeFocus={false}
            deleteKeyCode={null}
            selectionKeyCode={null}
            panActivationKeyCode={null}
            zoomOnDoubleClick={false}
            forceColorMode="dark"
            attributionPosition="bottom-left"
          >
            <MiniMap
              position={overview ? "top-right" : "bottom-right"}
              ariaLabel="Workflow map"
              className={styles.map}
              nodeColor={node => node.id === view ? "var(--color-accent)" : "var(--color-secondary)"}
              bgColor="var(--color-surface)"
              maskColor="rgb(10 10 10 / 45%)"
              maskStrokeColor="var(--color-signal)"
              maskStrokeWidth={2}
              pannable
              zoomable
            />
          </ReactFlow>
        </main>

        <footer className={styles.footer}>
          <p role="status">{overview ? "Overview / Explore any node" :
            view === "switch" ? "Condition / Awaiting input" : "Execution active / " + destinations[view].name}</p>
          <nav aria-label="Workspace controls">
            <button type="button" onClick={back} disabled={!history.length}>Back</button>
            <button type="button" onClick={() => navigate("meet")}>Home</button>
            <button type="button" onClick={() => navigate("overview")}>Fit view</button>
            <button type="button" onClick={() => flow?.zoomOut({ duration: 0 })} aria-label="Zoom out">−</button>
            <button type="button" onClick={() => flow?.zoomIn({ duration: 0 })} aria-label="Zoom in">+</button>
          </nav>
        </footer>
      </div>
    </Navigate.Provider>
  );
}
