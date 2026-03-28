export type VerificationStatus = "verified" | "expired" | "pending";

export interface TestPanel {
  name: string;
  testsIncluded: string[];
  testsNotCovered: string[];
}

export interface Verification {
  id: string;
  source: string;
  verifiedDate: string;
  testDate: string;
  panel: TestPanel;
  expiryDays: number;
  status: VerificationStatus;
}

export interface ShareSettings {
  showSource: boolean;
  showTestDate: boolean;
  showPanel: boolean;
  showNotCovered: boolean;
  expiryMinutes: number;
}

export interface ShareRecord {
  id: string;
  createdAt: string;
  expiresAt: string;
  viewedAt: string | null;
}

export interface UserProfile {
  displayName: string;
  verification: Verification;
  shareSettings: ShareSettings;
  shareHistory: ShareRecord[];
}
