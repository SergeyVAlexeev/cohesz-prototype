import { useState } from "react";
import { mockUser } from "../data/mock";
import type { ShareSettings } from "../types";
import styles from "./Settings.module.css";

export default function Settings() {
  const [settings, setSettings] = useState<ShareSettings>(
    mockUser.shareSettings
  );

  const toggle = (key: keyof ShareSettings) => {
    if (typeof settings[key] === "boolean") {
      setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    }
  };

  return (
    <div>
      <h1 className={styles.heading}>Share Settings</h1>
      <p className={styles.subheading}>
        Control what information appears on your share card. These settings apply
        to all future shares.
      </p>

      <div className={styles.card}>
        <div className={styles.settingRow}>
          <div>
            <p className={styles.settingLabel}>Show verification source</p>
            <p className={styles.settingDesc}>
              Display the name of the pathology provider
            </p>
          </div>
          <button
            className={`${styles.toggle} ${settings.showSource ? styles.toggleOn : ""}`}
            onClick={() => toggle("showSource")}
            aria-label="Toggle show source"
          >
            <span className={styles.toggleThumb} />
          </button>
        </div>

        <div className={styles.settingRow}>
          <div>
            <p className={styles.settingLabel}>Show test date</p>
            <p className={styles.settingDesc}>
              Display when the test was taken and how many days ago
            </p>
          </div>
          <button
            className={`${styles.toggle} ${settings.showTestDate ? styles.toggleOn : ""}`}
            onClick={() => toggle("showTestDate")}
            aria-label="Toggle show test date"
          >
            <span className={styles.toggleThumb} />
          </button>
        </div>

        <div className={styles.settingRow}>
          <div>
            <p className={styles.settingLabel}>Show test panel details</p>
            <p className={styles.settingDesc}>
              List the specific tests that were included
            </p>
          </div>
          <button
            className={`${styles.toggle} ${settings.showPanel ? styles.toggleOn : ""}`}
            onClick={() => toggle("showPanel")}
            aria-label="Toggle show panel"
          >
            <span className={styles.toggleThumb} />
          </button>
        </div>

        <div className={styles.settingRow}>
          <div>
            <p className={styles.settingLabel}>Show what is NOT covered</p>
            <p className={styles.settingDesc}>
              List tests that were not part of the panel — recommended for
              transparency
            </p>
          </div>
          <button
            className={`${styles.toggle} ${settings.showNotCovered ? styles.toggleOn : ""}`}
            onClick={() => toggle("showNotCovered")}
            aria-label="Toggle show not covered"
          >
            <span className={styles.toggleThumb} />
          </button>
        </div>

        <div className={styles.settingRow}>
          <div>
            <p className={styles.settingLabel}>Share card expiry</p>
            <p className={styles.settingDesc}>
              How long a generated share card remains visible
            </p>
          </div>
          <select
            className={styles.select}
            value={settings.expiryMinutes}
            onChange={(e) =>
              setSettings((prev) => ({
                ...prev,
                expiryMinutes: Number(e.target.value),
              }))
            }
          >
            <option value={15}>15 minutes</option>
            <option value={30}>30 minutes</option>
            <option value={60}>1 hour</option>
            <option value={120}>2 hours</option>
            <option value={1440}>24 hours</option>
          </select>
        </div>
      </div>

      <p className={styles.note}>
        In this prototype, settings are stored locally and reset on refresh.
      </p>
    </div>
  );
}
