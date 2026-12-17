import { BaseEdge, getBezierPath, Position, type EdgeProps } from "@xyflow/react";
import styles from "./SignalEdge.module.css";

// Far branches follow the gaps between cards. Both the line and pulse use
// the same path, computed from the current handles as panels expand.
function signalPath(props: EdgeProps) {
  const { source, target, sourcePosition, sourceX: x, sourceY: y, targetX: endX, targetY: endY } = props;
  if (source === "switch") {
    if (sourcePosition === Position.Bottom && (target === "blogs" || target === "achievements")) {
      // Leave the center line free for Contact, even on the fitted phone map.
      const lane = x + Math.sign(endX - x) * 54;
      return `M ${x} ${y} C ${x} ${y + 80} ${lane} ${y + 80} ${lane} ${y + 160}
        V ${endY - 200} C ${lane} ${endY - 60} ${endX} ${endY - 140} ${endX} ${endY}`;
    }
    if (sourcePosition === Position.Right && (target === "achievements" || target === "contact")) {
      return `M ${x} ${y} C ${x + 300} ${y} ${x + 180} ${endY} ${x + 520} ${endY} H ${endX}`;
    }
  }
  return getBezierPath(props)[0];
}

// Normalized paths follow the real handles even when a card changes size.
export function SignalEdge(props: EdgeProps) {
  const path = signalPath(props);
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
