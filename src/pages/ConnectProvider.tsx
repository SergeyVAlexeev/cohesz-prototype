import styles from "./ConnectProvider.module.css";

export default function ConnectProvider() {
  return (
    <div>
      <h1 className={styles.heading}>Connect a Provider</h1>
      <p className={styles.subheading}>
        Link a pathology or testing provider so Cohesz can verify your results
        directly.
      </p>

      <div className={styles.card}>
        <div className={styles.placeholder}>
          <div className={styles.icon}>+</div>
          <h2 className={styles.placeholderTitle}>Not yet implemented</h2>
          <p className={styles.placeholderDesc}>
            Provider integration is planned for a future version. When available,
            you will be able to securely link your testing provider so that
            verification happens automatically — without you needing to upload
            anything manually.
          </p>
          <p className={styles.placeholderDesc}>
            Supported providers will include pathology labs, sexual health
            clinics, and GP practices that offer electronic result sharing.
          </p>
        </div>

        <div className={styles.mockList}>
          <p className={styles.mockListLabel}>Planned provider types:</p>
          <ul>
            <li>Pathology laboratories</li>
            <li>Sexual health clinics</li>
            <li>GP / primary care practices</li>
            <li>Community testing services</li>
          </ul>
        </div>
      </div>

      <p className={styles.note}>
        This screen is a prototype placeholder. No provider connections are
        functional.
      </p>
    </div>
  );
}
