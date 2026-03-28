import { useState, useEffect, useCallback } from "react";
import { mockUser } from "../data/mock";
import { formatCountdown } from "../utils/dates";
import ShareCard from "../components/ShareCard";
import styles from "./Share.module.css";

export default function Share() {
  const [active, setActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [shareExpired, setShareExpired] = useState(false);

  const ttlSeconds = mockUser.shareSettings.expiryMinutes * 60;

  const generate = useCallback(() => {
    setActive(true);
    setShareExpired(false);
    setSecondsLeft(ttlSeconds);
  }, [ttlSeconds]);

  useEffect(() => {
    if (!active || shareExpired) return;
    if (secondsLeft <= 0) {
      setShareExpired(true);
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [active, secondsLeft, shareExpired]);

  return (
    <div>
      <h1 className={styles.heading}>Share Verification</h1>
      <p className={styles.subheading}>
        Generate a temporary, expiring share card that someone can view. You
        control what appears on it via{" "}
        <a href="/settings">Settings</a>.
      </p>

      <div className={styles.actions}>
        <button className={styles.generateBtn} onClick={generate}>
          {active && !shareExpired
            ? "Regenerate Share Card"
            : "Generate Share Card"}
        </button>
        {active && !shareExpired && (
          <button
            className={styles.revokeBtn}
            onClick={() => {
              setActive(false);
              setShareExpired(false);
            }}
          >
            Revoke
          </button>
        )}
      </div>

      {active && (
        <div className={styles.preview}>
          <p className={styles.previewLabel}>
            {shareExpired ? "Expired share card:" : "Live share card preview:"}
          </p>
          <ShareCard
            verification={mockUser.verification}
            settings={mockUser.shareSettings}
            expired={shareExpired}
            countdown={
              shareExpired ? undefined : formatCountdown(secondsLeft)
            }
          />
        </div>
      )}

      {mockUser.shareHistory.length > 0 && (
        <div className={styles.history}>
          <h2 className={styles.historyTitle}>Share History</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Created</th>
                <th>Expired</th>
                <th>Viewed</th>
              </tr>
            </thead>
            <tbody>
              {mockUser.shareHistory.map((record) => (
                <tr key={record.id}>
                  <td>
                    {new Date(record.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td>
                    {new Date(record.expiresAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td>{record.viewedAt ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
