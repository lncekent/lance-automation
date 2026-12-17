import { createContext, useContext, useLayoutEffect, useRef } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { destinations, type View, type WorkspaceNode } from "@/lib/workspace/graph";
import { metrics, profile } from "@/lib/content/portfolio";
import { PortfolioSection, Switch } from "./PortfolioSections";
import styles from "./PortfolioNode.module.css";

export const Navigate = createContext<(view: View) => void>(() => {});

// Panning can reveal other destinations without entering Overview. Keep their
// names available to assistive technology and skip off-canvas stops on Tab.
function trackTabStops(element: HTMLElement | null) {
  if (!element) return;
  const controls = "button, input, textarea, a[href]";
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      const stops = target instanceof HTMLElement && target.matches(controls)
        ? [target] : target.querySelectorAll<HTMLElement>(controls);
      stops.forEach(stop => { stop.tabIndex = isIntersecting ? 0 : -1; });
    }
  });
  // Tab must still scroll a visible reading panel to actions below the fold.
  if (element instanceof HTMLButtonElement || element.scrollHeight > element.clientHeight) {
    observer.observe(element);
  } else {
    element.querySelectorAll(controls).forEach(stop => observer.observe(stop));
  }
  return () => observer.disconnect();
}

export function PortfolioNode({ data }: NodeProps<WorkspaceNode>) {
  const go = useContext(Navigate);
  const { destination: id, active, vertical, visited } = data;
  const { name, label, detail } = destinations[id];
  const focused = active && id !== "trigger";
  const panel = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = panel.current;
    if (!element) return;
    let stopTracking: (() => void) | undefined;
    // Reserve scroll gestures for reading only when a panel actually overflows.
    const observer = new ResizeObserver(() => {
      const scrolls = element.scrollHeight > element.clientHeight;
      element.classList.toggle("nowheel", scrolls);
      element.classList.toggle("nopan", scrolls);
      stopTracking?.();
      stopTracking = trackTabStops(element);
    });
    observer.observe(element);
    observer.observe(element.firstElementChild!);
    return () => {
      observer.disconnect();
      stopTracking?.();
    };
  }, [focused]);
  return (
    <>
      {id !== "trigger" && (
        <Handle type="target" position={vertical ? Position.Top : Position.Left} isConnectable={false} />
      )}
      {focused ? (
        <section ref={panel} className={styles.panel} aria-label={name}>
          {id === "meet" ? <Meet /> : id === "switch" ? <Switch go={go} /> : <PortfolioSection id={id} go={go} />}
        </section>
      ) : (
        <button
          type="button"
          className={id === "trigger" ? styles.bolt : styles.card}
          onClick={() => go(id)}
          ref={trackTabStops}
          aria-label={(id === "switch" ? "Explore via Switch" : name) + (visited ? ", visited" : "")}
        >
          {visited && <span aria-hidden="true" className={styles.check}>✓</span>}
          {id === "trigger" ? <span>ϟ</span> : (
            <span className={styles.summary}>
              <span>{label}</span>
              <strong>{name}</strong>
              <span>{detail}</span>
              <span>Explore ↗</span>
            </span>
          )}
        </button>
      )}
      {(id === "trigger" || id === "meet" || id === "switch") && (
        <Handle type="source" position={vertical ? Position.Bottom : Position.Right} isConnectable={false} />
      )}
    </>
  );
}

function Meet() {
  const go = useContext(Navigate);
  return (
    <div className={styles.meet}>
      <div className={styles.bio}>
        <p className={styles.label}>01 / Initialization</p>
        <p className={styles.hello}>Hello, human.</p>
        <h1 tabIndex={-1}>I’m {profile.name}.</h1>
        <p className={styles.role}>{profile.role}</p>
        <p className={styles.copy}>{profile.introduction}</p>
      </div>
      <div className={styles.portrait}><strong>LA</strong>Portrait placeholder</div>
      <div className={styles.actions}>
        <button type="button" onClick={() => go("contact")}>Let’s connect</button>
        <button type="button" onClick={() => go("projects")}>Explore my work</button>
      </div>
      <div className={styles.metrics} role="group" aria-label="Portfolio metrics">
        {metrics.map(({ label, destination, count }) => (
          <button type="button" key={destination} onClick={() => go(destination)}
            title={count ? undefined : "Count unavailable until records are published"}>
            <strong aria-hidden="true">{count || "—"}</strong>
            {label}<span className="sr-only">{count ? ", " + count : ", count unavailable"}. Open {destinations[destination].name}</span>
          </button>
        ))}
      </div>
      <button type="button" className={styles.path} onClick={() => go("switch")}>
        <span className={styles.label}>02 / Switch</span>
        <strong>Curiosity detected.</strong>
        <span>Choose your next path.</span>
        <span className={styles.link}>Explore ↗</span>
      </button>
    </div>
  );
}
