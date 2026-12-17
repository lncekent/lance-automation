import { BaseEdge, getBezierPath, type EdgeProps } from "@xyflow/react";
import styles from "./SignalEdge.module.css";

// Normalized paths follow the real handles even when a card changes size.
export function SignalEdge(props: EdgeProps) {
  const [path] = getBezierPath(props);
  return (
    <g data-connection={props.id} className={styles.connection}>
      <BaseEdge path={path} style={props.style} interactionWidth={0} />
      <g data-signal="" style={{ opacity: `var(--signal-${props.id}, 0)` }} pointerEvents="none" fill="none">
        <path d={path} stroke="var(--color-signal)" strokeWidth="3" />
        <g strokeDasharray="0.001 1.1" strokeLinecap="round"
          style={{ strokeDashoffset: `var(--progress-${props.id}, 0)` }}>
          <path d={path} pathLength="1" stroke="var(--color-signal)" strokeWidth="19" />
          <path d={path} pathLength="1" stroke="var(--color-text)" strokeWidth="7" />
        </g>
      </g>
    </g>
  );
}
