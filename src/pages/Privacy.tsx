import styles from "./Privacy.module.css";

export default function Privacy() {
  return (
    <div>
      <h1 className={styles.heading}>Privacy & Limits</h1>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>How Cohesz works</h2>
        <p>
          Cohesz verifies that a recognised pathology provider processed a
          specific test panel for you. It then lets you share a time-limited,
          scope-limited summary of that verification with someone you choose.
        </p>
        <p>
          The person receiving the share card sees: that a test happened, when it
          happened, what it covered, and what it did not cover. They do not see
          individual results, your full name, or any other personal information.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What Cohesz does NOT do</h2>
        <ul className={styles.list}>
          <li>
            It does not diagnose. A verified test means the test was processed —
            not that any specific result was negative or positive.
          </li>
          <li>
            It does not guarantee current health status. Testing reflects a point
            in time, and some infections have window periods where they may not
            be detected.
          </li>
          <li>
            It does not cover all infections. The share card explicitly lists
            what is and is not included in the panel.
          </li>
          <li>
            It does not replace a conversation. Verification is a tool to
            support informed discussion, not a substitute for it.
          </li>
          <li>
            It does not store results. Cohesz verifies that a test was processed;
            it does not hold or transmit actual test outcomes.
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Privacy principles</h2>
        <ul className={styles.list}>
          <li>
            <strong>User-controlled sharing.</strong> Nothing is shared until you
            explicitly generate a share card. You choose what fields are visible.
          </li>
          <li>
            <strong>Time-limited.</strong> Share cards expire automatically.
            There is no permanent link or record accessible to the recipient.
          </li>
          <li>
            <strong>Minimal data.</strong> Only verification metadata is
            shared — never raw results, full names, or contact information.
          </li>
          <li>
            <strong>No tracking.</strong> Cohesz does not track who you share
            with, and recipients cannot trace a card back to an account.
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Recency and scope</h2>
        <p>
          Every share card prominently displays the age of the test result in
          days. This is intentional. Sexual health status is not static — a
          result from 80 days ago carries different context than one from 5 days
          ago. The card also clearly states the validity window, after which the
          verification is no longer displayed.
        </p>
        <p>
          Scope is equally explicit. If a standard panel does not include HSV or
          HPV testing (which many do not), the card says so clearly. This avoids
          giving an incomplete picture.
        </p>
      </section>

      <section className={`${styles.section} ${styles.disclaimer}`}>
        <h2 className={styles.sectionTitle}>Disclaimer</h2>
        <p>
          Cohesz is a verification communication tool, not a medical device or
          diagnostic service. It is not a substitute for professional medical
          advice, diagnosis, or treatment. Always seek the advice of a qualified
          healthcare provider with any questions regarding a medical condition.
        </p>
        <p>
          The absence of a verification does not imply anything about a person's
          health. The presence of a verification implies only that a test was
          processed within a stated timeframe — nothing more.
        </p>
        <p className={styles.protoNote}>
          This is a concept prototype. No real patient or medical data is used
          anywhere in this application.
        </p>
      </section>
    </div>
  );
}
