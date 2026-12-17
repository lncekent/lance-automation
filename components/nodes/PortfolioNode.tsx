import { createContext, useContext, useLayoutEffect, useRef } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { destinations, type View, type WorkspaceNode } from "@/lib/workspace/graph";
import styles from "./PortfolioNode.module.css";

export const Navigate = createContext<(view: View) => void>(() => {});

// Panning can reveal other destinations without entering Overview. Keep their
// names available to assistive technology and skip off-canvas stops on Tab.
function trackTabStops(element: HTMLElement | null) {
  if (!element) return;
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      const buttons = target instanceof HTMLButtonElement ? [target] : target.querySelectorAll("button");
      buttons.forEach(button => { button.tabIndex = isIntersecting ? 0 : -1; });
    }
  });
  // Tab must still scroll a visible reading panel to actions below the fold.
  if (element instanceof HTMLButtonElement || element.scrollHeight > element.clientHeight) {
    observer.observe(element);
  } else {
    element.querySelectorAll("button").forEach(button => observer.observe(button));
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
          {id === "meet" ? <Meet /> : id === "switch" ? <Switch /> : <Sample id={id} />}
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
      {id !== "about" && id !== "projects" && (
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
        <h1 tabIndex={-1}>I’m Lance.</h1>
        <p className={styles.role}>AI &amp; Automation</p>
        <p className={styles.copy}>
          I build intelligent workflows that simplify work, connect systems and make repetitive tasks easier.
        </p>
      </div>
      <div className={styles.portrait}><strong>LA</strong>Portrait placeholder</div>
      <div className={styles.actions}>
        <button type="button" disabled title="Contact is unavailable in this preview">Let’s connect</button>
        <button type="button" onClick={() => go("projects")}>Explore my work</button>
      </div>
      <div className={styles.metrics} role="group" aria-label="Placeholder metrics">
        <button type="button" onClick={() => go("projects")}><strong aria-hidden="true">XX</strong>Projects</button>
        <button type="button" onClick={() => go("about")}>
          <strong aria-hidden="true">XX</strong>Languages<span className="sr-only"> in About Me</span>
        </button>
        <div><strong>XX</strong>Certifications</div>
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

function Switch() {
  const go = useContext(Navigate);
  return (
    <div className={styles.content}>
      <p className={styles.label}>02 / Switch</p>
      <h1 tabIndex={-1}>Curiosity detected.</h1>
      <p className={styles.copy}>What would you like to explore? Different intentions, different paths.</p>
      <div className={styles.choices}>
        <button type="button" onClick={() => go("about")}>
          <span className={styles.label}>About Me</span>
          <strong>Who’s behind these workflows?</strong>
          <span>Education, experience and skills.</span>
          <span className={styles.link}>Explore ↗</span>
        </button>
        <button type="button" onClick={() => go("projects")}>
          <span className={styles.label}>Projects</span>
          <strong>What have you built?</strong>
          <span>Solutions and case studies.</span>
          <span className={styles.link}>Explore ↗</span>
        </button>
      </div>
    </div>
  );
}

const samples = {
  projects: {
    heading: "Ideas, executed.",
    label: "04 / Execution library",
    description: "Explore the systems behind the solutions. These are demo concepts.",
    items: [
      ["Intelligent email assistant", "Classify incoming messages and prepare drafts."],
      ["Automated lead pipeline", "Capture, qualify and route business inquiries."],
      ["Document processing", "Extract, validate and organize information."],
    ],
  },
  about: {
    heading: "More than workflows.",
    label: "03 / Human node",
    description: "The human behind the systems. Sample profile with placeholder content.",
    items: [
      ["Education", "Academic background and relevant training."],
      ["Experience", "Professional roles, internships and volunteering."],
      ["Skills & toolkit", "Programming, automation platforms and integrations."],
    ],
  },
};

function Sample({ id }: { id: "projects" | "about" }) {
  const go = useContext(Navigate);
  const { label, heading, description, items } = samples[id];
  return (
    <div className={styles.content}>
      <p className={styles.label}>{label}</p>
      <h1 tabIndex={-1}>{heading}</h1>
      <p className={styles.copy}>{description}</p>
      <div className={styles.samples}>
        {items.map(([title, text], index) => (
          <article key={title}>
            <p className={styles.label}>{id === "projects" ? "Demo concept" : "Sample profile"} / 0{index + 1}</p>
            {id === "projects" && (
              <div aria-hidden="true" className={styles.steps}>
                {["In", "AI", "If", "Out"].map(step => <span key={step}>{step}</span>)}
              </div>
            )}
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <button type="button" className={styles.return} onClick={() => go("switch")}>← Return to Switch</button>
    </div>
  );
}
