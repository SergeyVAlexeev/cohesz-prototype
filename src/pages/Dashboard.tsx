import { mockUser } from "../data/mock";
import { formatDate, daysAgo, expiryDate, isExpired } from "../utils/dates";
import StatusBadge from "../components/StatusBadge";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  const { verification } = mockUser;
  const expired = isExpired(verification.testDate, verification.expiryDays);
  const status = expired ? "expired" : verification.status;
  const age = daysAgo(verification.testDate);
  const validUntil = expiryDate(verification.testDate, verification.expiryDays);

  return (
    <div>
      <h1 className={styles.heading}>Your Verification</h1>
      <p className={styles.subheading}>
        This card shows the current state of your most recent verified test.
      </p>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.panelName}>{verification.panel.name}</h2>
          <StatusBadge status={status} />
        </div>

        <div className={styles.grid}>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Test date</span>
            <span className={styles.statValue}>
              {formatDate(verification.testDate)}
            </span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Age of result</span>
            <span className={styles.statValue}>{age} days</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Verified</span>
            <span className={styles.statValue}>
              {formatDate(verification.verifiedDate)}
            </span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Display valid until</span>
            <span className={styles.statValue}>{formatDate(validUntil)}</span>
          </div>
          <div className={`${styles.stat} ${styles.statFull}`}>
            <span className={styles.statLabel}>Verification source</span>
            <span className={styles.statValue}>{verification.source}</span>
          </div>
        </div>

        <div className={styles.panels}>
          <div className={styles.panelBlock}>
            <h3 className={styles.panelHeading}>This verification covers</h3>
            <ul className={styles.tagList}>
              {verification.panel.testsIncluded.map((t) => (
                <li key={t} className={styles.tagIncluded}>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.panelBlock}>
            <h3 className={styles.panelHeadingMuted}>
              This verification does NOT cover
            </h3>
            <ul className={styles.tagList}>
              {verification.panel.testsNotCovered.map((t) => (
                <li key={t} className={styles.tagNotCovered}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className={styles.note}>
          A verified status means a recognised provider processed this test
          panel. It does not guarantee current health status, nor does it account
          for the window period of individual tests. This information has a
          limited validity window and should not be treated as a permanent
          assurance.
        </p>
      </div>
    </div>
  );
}
