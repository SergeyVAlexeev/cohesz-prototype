import styles from "./Layout.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Cohesz verifies that a test was processed by a recognised provider — it
        does not diagnose, guarantee health status, or replace medical advice.
        Verification has a limited time window and scope. Always discuss testing
        with a healthcare professional.
      </p>
      <p className={styles.footerSub}>
        This is a prototype. No real data is used.
      </p>
    </footer>
  );
}
