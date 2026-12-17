import { useEffect, useRef } from "react";
import styles from "./DotGrid.module.css";

const spacing = 24;
const radius = 96;
type Dot = { x: number; y: number; dx: number; dy: number };

export function DotGrid() {
  const layer = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = layer.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;
    const fallback = matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)");
    const dots = new Map<string, Dot>();
    let pixelRatio = 0;
    let frame = 0;
    let last = 0;
    let pointer: { x: number; y: number } | null = null;
    const background = getComputedStyle(document.body).backgroundColor;

    function reset() {
      cancelAnimationFrame(frame);
      frame = last = 0;
      dots.clear();
      pointer = null;
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    }

    function resize() {
      reset();
      pixelRatio = devicePixelRatio;
      const { clientWidth: width, clientHeight: height } = canvas;
      if (fallback.matches || !width || !height) {
        canvas.width = canvas.height = 0;
        return;
      }
      const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(6_000_000 / (width * height)));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.scale(ratio, ratio);
    }

    function draw(time: number) {
      frame = 0;
      const decay = Math.exp(-Math.min(60, last ? time - last : 16) / 96);
      last = time;
      // Only paint over displaced dots. The approved SVG supplies the resting grid.
      for (const [key, dot] of dots) {
        ctx.clearRect(dot.x - 11, dot.y - 11, 22, 22);
        dot.dx *= decay;
        dot.dy *= decay;
        if (Math.abs(dot.dx) + Math.abs(dot.dy) < 0.08) dots.delete(key);
      }
      if (pointer) {
        const { x, y } = pointer;
        const start = (v: number) => Math.max(2, 2 + Math.ceil((v - radius - 2) / spacing) * spacing);
        for (let i = start(x); i < x + radius; i += spacing) {
          for (let j = start(y); j < y + radius; j += spacing) {
            const dx = i - x, dy = j - y;
            const distance = Math.hypot(dx, dy);
            if (!distance || distance >= radius) continue;
            const force = 9 * (1 - distance / radius) ** 2 / distance;
            const key = i + "," + j;
            if (!dots.has(key) && dots.size >= 256) {
              const oldest = dots.keys().next().value!;
              dots.delete(oldest);
            }
            const dot = dots.get(key) ?? { x: i, y: j, dx: 0, dy: 0 };
            dot.dx += (dx * force - dot.dx) * 0.65;
            dot.dy += (dy * force - dot.dy) * 0.65;
            dots.set(key, dot);
          }
        }
        pointer = null;
      }
      for (const { x, y, dx, dy } of dots.values()) {
        ctx.fillStyle = background;
        ctx.fillRect(x - 2, y - 2, 4, 4);
        ctx.beginPath();
        ctx.arc(x + dx, y + dy, 0.75, 0, Math.PI * 2);
        ctx.fillStyle = "#282828";
        ctx.fill();
      }
      if (dots.size) frame = requestAnimationFrame(draw);
      else last = 0;
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || fallback.matches || document.hidden) return;
      // A different display can change DPR without a window resize.
      if (devicePixelRatio !== pixelRatio) resize();
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", reset);
    fallback.addEventListener("change", resize);
    return () => {
      reset();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", reset);
      fallback.removeEventListener("change", resize);
    };
  }, []);

  return <div aria-hidden="true" className={styles.grid}><canvas ref={layer} /></div>;
}
