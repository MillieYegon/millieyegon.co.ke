// Shared timeouts. Specs never hard-code their own waits.
export const TIMEOUTS = {
  navigation: 15_000,
  download: 10_000,
} as const;
