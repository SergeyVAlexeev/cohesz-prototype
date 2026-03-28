export function daysAgo(isoString: string): number {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}

export function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function expiryDate(testDateIso: string, expiryDays: number): string {
  const date = new Date(testDateIso);
  date.setDate(date.getDate() + expiryDays);
  return date.toISOString();
}

export function isExpired(testDateIso: string, expiryDays: number): boolean {
  const expiry = new Date(testDateIso);
  expiry.setDate(expiry.getDate() + expiryDays);
  return new Date() > expiry;
}

export function formatCountdown(secondsLeft: number): string {
  if (secondsLeft <= 0) return "0:00";
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}
