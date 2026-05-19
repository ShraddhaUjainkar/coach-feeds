import type { CategoryStyle, Feed } from "../type";

export const FEED_CONFIG = {
  BACKEND_URL: process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001",
  NEW_BADGE_DURATION_MS: 4000,
  SOCKET: {
    RECONNECTION_ATTEMPTS: 5,
    RECONNECTION_DELAY: 1000,
  },
} as const;

export const CATEGORY_STYLES: Record<Feed["category"], CategoryStyle> = {
  general: { bg: "#f0fdf4", accent: "#16a34a", dot: "#22c55e" },
  coaching: { bg: "#eff6ff", accent: "#2563eb", dot: "#3b82f6" },
  update: { bg: "#fdf4ff", accent: "#9333ea", dot: "#a855f7" },
  tip: { bg: "#fff7ed", accent: "#ea580c", dot: "#f97316" },
};

export const SOCKET_EVENTS = {
  NEW_FEED: "new_feed",
  CONNECT: "connect",
  DISCONNECT: "disconnect",
} as const;

export type CategoryFilter = "all" | Feed["category"];

export const CATEGORIES: Array<{ key: CategoryFilter; label: string }> = [
  { key: "all", label: "All" },
  { key: "coaching", label: "Coaching" },
  { key: "tip", label: "Tips" },
  { key: "update", label: "Updates" },
  { key: "general", label: "General" },
];

export const CATEGORY_LABELS: Record<Feed["category"], string> = {
  coaching: "Coaching",
  general: "General",
  tip: "Tip",
  update: "Update",
};
