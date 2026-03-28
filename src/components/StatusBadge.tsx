import type { VerificationStatus } from "../types";
import styles from "./StatusBadge.module.css";

interface Props {
  status: VerificationStatus;
}

const labels: Record<VerificationStatus, string> = {
  verified: "Verified",
  expired: "Expired",
  pending: "Pending",
};

export default function StatusBadge({ status }: Props) {
  return <span className={`${styles.badge} ${styles[status]}`}>{labels[status]}</span>;
}
