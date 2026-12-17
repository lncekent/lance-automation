import { useEffect, useRef } from "react";
import styles from "./DotGrid.module.css";

const spacing = 24;
const radius = 120;
const displacement = 30;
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
      const previous = pointer;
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
      if (previous && previous.x < width && previous.y < height) {
        pointer = previous;
        frame = requestAnimationFrame(draw);
      }
    }

    function draw(time: number) {
      frame = 0;
      const blend = 1 - Math.exp(-Math.min(60, last ? time - last : 16) / 80);
      last = time;
      // Clear the previous overlay before moving or evicting any dots.
      for (const { x, y, dx, dy } of dots.values()) {
        ctx.clearRect(x - 3, y - 3, 6, 6);
        ctx.clearRect(x + dx - 3, y + dy - 3, 6, 6);
      }
      if (pointer) {
        const { x, y } = pointer;
        const start = (v: number) => Math.max(2, 2 + Math.ceil((v - radius - 2) / spacing) * spacing);
        for (let i = start(x); i < x + radius; i += spacing) {
          for (let j = start(y); j < y + radius; j += spacing) {
            if (Math.hypot(i - x, j - y) >= radius) continue;
            const key = i + "," + j;
            if (!dots.has(key)) dots.set(key, { x: i, y: j, dx: 0, dy: 0 });
          }
        }
      }
      // Limit the returning trail even during very fast pointer movement.
      while (dots.size > 256) dots.delete(dots.keys().next().value!);

      let moving = false;
      ctx.fillStyle = background;
      for (const [key, dot] of dots) {
        const x = pointer ? dot.x - pointer.x : 0;
        const y = pointer ? dot.y - pointer.y : 0;
        const distance = Math.hypot(x, y);
        const force = pointer ? displacement * Math.max(0, 1 - distance / radius) ** 1.5 : 0;
        const dx = distance ? x * force / distance : force;
        const dy = distance ? y * force / distance : 0;
        if (Math.hypot(dx - dot.dx, dy - dot.dy) < 0.08) {
          if (!force) {
            dots.delete(key);
            continue;
          }
          dot.dx = dx;
          dot.dy = dy;
        } else {
          dot.dx += (dx - dot.dx) * blend;
          dot.dy += (dy - dot.dy) * blend;
          moving = true;
        }
        ctx.fillRect(dot.x - 2, dot.y - 2, 4, 4);
      }
      // Draw after masking every origin so adjacent masks cannot clip moved dots.
      ctx.fillStyle = "#383838";
      ctx.beginPath();
      for (const { x, y, dx, dy } of dots.values()) {
        ctx.moveTo(x + dx + 1, y + dy);
        ctx.arc(x + dx, y + dy, 1, 0, Math.PI * 2);
      }
      ctx.fill();
      if (moving) frame = requestAnimationFrame(draw);
      else last = 0;
    }

    function leave() {
      pointer = null;
      if (dots.size && !frame) frame = requestAnimationFrame(draw);
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return leave();
      if (fallback.matches || document.hidden) return;
      if (devicePixelRatio !== pixelRatio) resize();
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointercancel", leave);
    window.addEventListener("blur", leave);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", reset);
    fallback.addEventListener("change", resize);
    return () => {
      reset();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointercancel", leave);
      window.removeEventListener("blur", leave);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", reset);
      fallback.removeEventListener("change", resize);
    };
  }, []);

  return <div aria-hidden="true" className={styles.grid}><canvas ref={layer} /></div>;
}
