import type { Verification, ShareSettings } from "../types";
import { formatDate, daysAgo } from "../utils/dates";
import StatusBadge from "./StatusBadge";
import styles from "./ShareCard.module.css";

interface Props {
  verification: Verification;
  settings: ShareSettings;
  expired?: boolean;
  countdown?: string;
}

export default function ShareCard({
  verification,
  settings,
  expired = false,
  countdown,
}: Props) {
  return (
    <div className={`${styles.card} ${expired ? styles.cardExpired : ""}`}>
      <div className={styles.cardHeader}>
        <span className={styles.brand}>Cohesz</span>
        <StatusBadge status={expired ? "expired" : verification.status} />
      </div>

      <p className={styles.cardTitle}>Verification Summary</p>

      {settings.showTestDate && (
        <div className={styles.row}>
          <span className={styles.label}>Tested</span>
          <span>
            {formatDate(verification.testDate)} ({daysAgo(verification.testDate)}{" "}
            days ago)
          </span>
        </div>
      )}

      <div className={styles.row}>
        <span className={styles.label}>Verified</span>
        <span>{formatDate(verification.verifiedDate)}</span>
      </div>

      {settings.showSource && (
        <div className={styles.row}>
          <span className={styles.label}>Source</span>
          <span>{verification.source}</span>
        </div>
      )}

      {settings.showPanel && (
        <div className={styles.panelSection}>
          <p className={styles.panelTitle}>This verification covers:</p>
          <ul className={styles.list}>
            {verification.panel.testsIncluded.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      {settings.showNotCovered && (
        <div className={styles.panelSection}>
          <p className={styles.panelTitleMuted}>
            This verification does NOT cover:
          </p>
          <ul className={`${styles.list} ${styles.listMuted}`}>
            {verification.panel.testsNotCovered.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.cardFooter}>
        {expired ? (
          <span className={styles.expiredText}>This share has expired</span>
        ) : countdown ? (
          <span className={styles.countdown}>Expires in {countdown}</span>
        ) : null}
        <span className={styles.disclaimer}>
          This is not a diagnosis. Verification is time-limited and scope-limited.
        </span>
      </div>
    </div>
  );
}
