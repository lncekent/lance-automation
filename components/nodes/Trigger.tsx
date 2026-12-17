import styles from "@/app/page.module.css";

export function Trigger({ enter }: { enter: (skip: boolean) => void }) {
  return (
    <div className={styles.screen}>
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

      <main className={styles.intro}>
        <p className={styles.eyebrow}>Awaiting human input</p>
        <h1 tabIndex={-1} className={styles.title}>
          Everything starts <br />
          with a trigger.
        </h1>
        <button
          type="button"
          className={styles.execute}
          onClick={() => enter(false)}
        >
          <span className={styles.trigger} aria-hidden="true">
            ϟ
          </span>
          Execute workflow
        </button>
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
