import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import styles from "@/app/page.module.css";

export function Trigger({ enter, departing }: { enter: (skip: boolean) => void; departing: boolean }) {
  const screen = useRef<HTMLDivElement>(null);
  const [activating, setActivating] = useState(false);
  const running = activating || departing;

  useGSAP(() => {
    if (!running) return;
    const root = screen.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const source = root.querySelector("[data-trigger]")!.getBoundingClientRect();
    const bolt = root.querySelector("[data-bolt]")!;
    const target = bolt.getBoundingClientRect();
    const skip = () => enter(true);
    const timeline = gsap.timeline({ onComplete: () => {
      motion.removeEventListener("change", skip);
      setActivating(false);
      enter(false);
    } });
    root.querySelector<HTMLButtonElement>("[data-continue]")?.focus({ preventScroll: true });
    timeline
      .to("[data-trigger]", { scale: 1.12, repeat: 1, yoyo: true, duration: 0.11 })
      .to("[data-idle]", { opacity: 0, duration: 0.2 }, 0.06)
      .fromTo(bolt, {
        opacity: 0,
        x: source.x + source.width / 2 - target.x - target.width / 2,
        y: source.y + source.height / 2 - target.y - target.height / 2,
      }, { x: 0, y: 0, opacity: 1, duration: 0.44, ease: "power3.inOut" }, 0.12)
      .from("[data-route]", { opacity: 0, duration: 0.25 }, 0.22)
      .from("[data-continue]", { opacity: 0, duration: 0.25 }, 0.12)
      .from("[data-track]", { scaleX: 0, transformOrigin: "left", duration: 0.35 }, 0.48)
      .fromTo("[data-pulse]", { left: "0%" }, { left: "100%", duration: 0.72, ease: "power2.inOut" }, 0.55)
      .to("[data-receiver]", { borderColor: "var(--color-signal)", duration: 0.15 }, 1.2)
      // Leave only the route graphic during the handoff to avoid overlapping text.
      .to("header, p[data-route], [data-receiver] > *, [data-continue]", { opacity: 0, duration: 0.12 }, 1.23);
    motion.addEventListener("change", skip, { once: true });
    return () => motion.removeEventListener("change", skip);
  }, { scope: screen, dependencies: [running], revertOnUpdate: true });

  return (
    <div className={styles.screen} ref={screen} inert={departing}>
      <header className={styles.header}>
        <span className={styles.brand}>lance automation.</span>
        <button
          type="button"
          className={styles.skip}
          onClick={() => enter(true)}
        >
          Skip intro <span aria-hidden="true">↗</span>
        </button>
      </header>

      <main data-idle="" inert={running} className={styles.intro}>
        <p className={styles.eyebrow}>Awaiting human input</p>
        <h1 tabIndex={-1} className={styles.title}>
          Everything starts <br />
          with a trigger.
        </h1>
        <button
          type="button"
          className={styles.execute}
          onClick={() => matchMedia("(prefers-reduced-motion: reduce)").matches ? enter(true) : setActivating(true)}
        >
          <span data-trigger="" className={styles.trigger} aria-hidden="true">
            ϟ
          </span>
          Execute workflow
        </button>
      </main>

      {running && (
        <div className={styles.activation}>
          <p data-route="" role="status">Trigger received</p>
          <div className={styles.route}>
            <span data-bolt="" aria-hidden="true">ϟ</span>
            <div data-route="" className={styles.track} aria-hidden="true">
              <div data-track="" />
              <span data-pulse="" />
            </div>
            <div data-route="" data-receiver="" className={styles.receiver}>
              <span>01 / Initialization</span>
              <strong>Meet Lance</strong>
            </div>
          </div>
          <p data-route="">Routing to the human behind the workflow.</p>
          <button type="button" data-continue="" onClick={() => enter(true)}>Continue</button>
        </div>
      )}

      <footer data-idle="" className={styles.footer}>
        <span className={styles.status}>System idle</span>
        <span className={styles.tagline}>
          Human by nature. Automated by design.
        </span>
      </footer>
    </div>
  );
}
