import type { Feed, CategoryStyle } from "../type";
import { CATEGORY_STYLES } from "./constant";

export const formatTime =
  (locale: string = "en-IN") =>
  (dateStr: string): string =>
    new Date(dateStr).toLocaleTimeString(locale, {
      hour: "2-digit",
      minute: "2-digit",
    });

export const getCategoryStyle = (category?: string): CategoryStyle =>
  CATEGORY_STYLES[(category?.toLowerCase() as Feed["category"]) ?? "general"] ??
  CATEGORY_STYLES.general;

export const deduplicateById = (existing: Feed[], incoming: Feed): Feed[] => {
  const ids = new Set(existing.map((f) => f._id));
  return ids.has(incoming._id) ? existing : [incoming, ...existing];
};

export const getInitials = (name: string) => {
  if (!name) return "?";

  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
};

export const formatDate = (dateStr: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
  }).format(new Date(dateStr));

export const getReadTime = (content: string) => {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
};

export const getActivityScore = (feed: Feed) =>
  Math.abs(
    [...feed._id].reduce((score, char) => score + char.charCodeAt(0), 0),
  );
