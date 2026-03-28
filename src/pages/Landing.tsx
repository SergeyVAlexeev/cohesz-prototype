import { Link } from "react-router-dom";
import styles from "./Landing.module.css";

export default function Landing() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <h1 className={styles.title}>
          <span className={styles.brand}>Cohesz</span>
        </h1>
        <p className={styles.subtitle}>
          Share verified, recent sexual-health testing — on your terms.
        </p>
        <p className={styles.desc}>
          Cohesz lets you prove that a recognised provider processed your test
          panel recently. It does not diagnose or guarantee anything — it
          communicates recency, scope, and source so both people can make
          informed decisions.
        </p>
        <Link to="/dashboard" className={styles.cta}>
          Try the Demo
        </Link>
      </header>

      <section className={styles.features}>
        <div className={styles.feature}>
          <h3>User-controlled</h3>
          <p>
            You decide what to share, with whom, and for how long. Share cards
            expire automatically.
          </p>
        </div>
        <div className={styles.feature}>
          <h3>Recency, not permanence</h3>
          <p>
            Results age. Cohesz shows exactly when the test was taken and how
            many days have passed — no false sense of permanence.
          </p>
        </div>
        <div className={styles.feature}>
          <h3>Scope is explicit</h3>
          <p>
            Every verification card lists what was tested and — just as
            importantly — what was not. No ambiguity.
          </p>
        </div>
        <div className={styles.feature}>
          <h3>Privacy-first</h3>
          <p>
            No account data is shared. No real names. No results stored beyond
            what you choose to show.
          </p>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>
          This is a concept prototype. No real medical data is used or stored.
          Cohesz does not replace medical advice, diagnosis, or professional
          consultation.
        </p>
      </footer>
    </div>
  );
}
