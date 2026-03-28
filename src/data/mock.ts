import type { UserProfile } from "../types";

// Test date is ~45 days ago from a recent date
const testDate = new Date();
testDate.setDate(testDate.getDate() - 45);

const verifiedDate = new Date(testDate);
verifiedDate.setDate(verifiedDate.getDate() + 2);

export const mockUser: UserProfile = {
  displayName: "Alex",
  verification: {
    id: "v-2026-001",
    source: "CityPath Diagnostics — Central Lab",
    verifiedDate: verifiedDate.toISOString(),
    testDate: testDate.toISOString(),
    panel: {
      name: "Standard STI Panel",
      testsIncluded: [
        "HIV (antibody/antigen)",
        "Chlamydia (NAAT)",
        "Gonorrhea (NAAT)",
        "Syphilis (RPR)",
        "Hepatitis B (surface antigen)",
      ],
      testsNotCovered: [
        "HSV-1 (herpes simplex 1)",
        "HSV-2 (herpes simplex 2)",
        "HPV (human papillomavirus)",
        "Mycoplasma genitalium",
        "Trichomoniasis",
      ],
    },
    expiryDays: 90,
    status: "verified",
  },
  shareSettings: {
    showSource: true,
    showTestDate: true,
    showPanel: true,
    showNotCovered: true,
    expiryMinutes: 60,
  },
  shareHistory: [
    {
      id: "sh-001",
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      expiresAt: new Date(
        Date.now() - 7 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000
      ).toISOString(),
      viewedAt: new Date(
        Date.now() - 7 * 24 * 60 * 60 * 1000 + 5 * 60 * 1000
      ).toISOString(),
    },
    {
      id: "sh-002",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      expiresAt: new Date(
        Date.now() - 3 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000
      ).toISOString(),
      viewedAt: null,
    },
  ],
};
