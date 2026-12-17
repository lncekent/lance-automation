import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.screen}>
      <header className={styles.header}>
        <span className={styles.brand}>lance automation.</span>
        <button
          type="button"
          className={styles.skip}
          aria-disabled="true"
          aria-describedby="preview-note"
        >
          Skip intro <span aria-hidden="true">↗</span>
        </button>
      </header>

      <main className={styles.intro}>
        <p className={styles.eyebrow}>Awaiting human input</p>
        <h1 className={styles.title}>
          Everything starts <br />
          with a trigger.
        </h1>
        <button
          type="button"
          className={styles.execute}
          aria-disabled="true"
          aria-describedby="preview-note"
        >
          <span className={styles.trigger} aria-hidden="true">
            ϟ
          </span>
          Execute workflow
        </button>
        <p id="preview-note" className="sr-only">
          This is a static preview. Workflow navigation is unavailable.
        </p>
      </main>

      <footer className={styles.footer}>
        <span className={styles.status}>System idle</span>
        <span className={styles.tagline}>
          Human by nature. Automated by design.
        </span>
      </footer>
    </div>
  );
}
