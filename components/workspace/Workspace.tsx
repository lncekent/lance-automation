"use client";

import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { MiniMap, ReactFlow, type ReactFlowInstance, type Edge } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { connections, destinations, maxZoom, minZoom, routeTo, type Size, type WorkspaceNode } from "@/lib/workspace/graph";
import { Navigate, PortfolioNode } from "@/components/nodes/PortfolioNode";
import { Inspect } from "@/components/nodes/PortfolioSections";
import { InspectionView } from "@/components/nodes/InspectionView";
import type { Route } from "@/lib/workspace/routes";
import { Trigger } from "@/components/nodes/Trigger";
import { SignalEdge } from "@/components/motion/SignalEdge";
import { DotGrid } from "@/components/motion/DotGrid";
import { useJourney } from "./useJourney";
import styles from "./Workspace.module.css";

const nodeTypes = { portfolio: PortfolioNode };
const edgeTypes = { signal: SignalEdge };

export function Workspace({ initial = { view: "trigger" } }: { initial?: Route }) {
  const canvas = useRef<HTMLDivElement>(null);
  const [flow, setFlow] = useState<ReactFlowInstance<WorkspaceNode>>();
  const [size, setSize] = useState<Size>({ width: 1440, height: 720 });
  const { graph, view, handoff, visited, routeEnd, navigate, interrupt, inspect, detail, back, canGoBack } =
    useJourney(flow, size, canvas, initial);
  const intro = view === "trigger";
  const overview = view === "overview";
  const nodes = useMemo(() => graph.nodes.map(node => ({
    ...node, data: { ...node.data, visited: visited.has(node.id) },
  })), [graph, visited]);
  const edges = useMemo(() => {
    const route = routeTo(routeEnd);
    return connections.map((edge): Edge => ({
      ...edge,
      style: route.has(edge.id)
        ? { stroke: "var(--color-accent)", strokeWidth: overview ? 9 : 3 }
        : undefined,
    }));
  }, [overview, routeEnd]);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) setSize(current =>
        current.width === width && current.height === height ? current : { width, height });
    });
    observer.observe(canvas.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <Navigate.Provider value={navigate}>
      <DotGrid />
      {(intro || handoff) && <Trigger departing={handoff} enter={(skip) => navigate("meet", skip)} />}
      <div className={styles.workspace} inert={intro} aria-hidden={intro}
        onFocusCapture={event => {
          if (event.target.matches("button, input, textarea, a[href]")) interrupt();
        }}
      >
        <header className={styles.header}>
          <div className={styles.brand}>lance automation.<small>Portfolio / V.01</small></div>
          <button type="button" onClick={() => navigate("overview")}>Quick access</button>
          <button type="button" onClick={() => navigate("contact")}>Contact</button>
        </header>

        {detail && <InspectionView detail={detail} close={back} />}
        <main inert={!!detail} className={styles.canvas} ref={canvas} data-view={view} data-launching={handoff || undefined}
          style={overview ? { "--fit-unit": `${1 / graph.viewport.zoom}px` } as CSSProperties : undefined}
          aria-label="Portfolio workspace"
          onWheelCapture={interrupt}
          onPointerDownCapture={event => {
            if (!(event.target as Element).closest("button")) interrupt();
          }}
        >
          {overview && (
            <div className={styles.heading}>
              <p>Workspace / Overview</p>
              <h1 tabIndex={-1}>See the bigger picture.</h1>
              <span className="sr-only">Current route ends at {destinations[routeEnd].name}.</span>
            </div>
          )}
          <Inspect.Provider value={inspect}>
            <ReactFlow<WorkspaceNode>
              aria-label="Portfolio workflow"
              nodes={nodes}
              edges={edges}
              edgeTypes={edgeTypes}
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
              proOptions={{ hideAttribution: true }}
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
          </Inspect.Provider>
        </main>

        <footer className={styles.footer}>
          <p role="status">{detail ? "Inspecting / " + destinations[detail.collection].name : overview ? "Overview / Explore any node" :
            view === "switch" ? "Condition / Awaiting input" : "Execution active / " + destinations[view].name}</p>
          <nav aria-label="Workspace controls">
            <button type="button" onClick={back} disabled={!canGoBack}>Back</button>
            <button type="button" onClick={() => navigate("meet")}>Home</button>
            <button type="button" onClick={() => navigate("overview")}>Fit view</button>
            {!detail && (
              <>
                <button type="button" onClick={() => { interrupt(); void flow?.zoomOut({ duration: 0 }); }} aria-label="Zoom out">−</button>
                <button type="button" onClick={() => { interrupt(); void flow?.zoomIn({ duration: 0 }); }} aria-label="Zoom in">+</button>
              </>
            )}
          </nav>
        </footer>
      </div>
    </Navigate.Provider>
  );
}
