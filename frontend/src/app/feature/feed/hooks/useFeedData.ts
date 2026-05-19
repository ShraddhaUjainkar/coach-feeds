import { useState, useEffect } from "react";
import type { Feed, FeedApiResponse } from "../../type";
import { FEED_CONFIG } from "../constant";

interface UseFeedDataReturn {
  feeds: Feed[];
  setFeeds: React.Dispatch<React.SetStateAction<Feed[]>>;
  loading: boolean;
  error: string | null;
}

export const useFeedData = (): UseFeedDataReturn => {
  const [feeds, setFeeds] = useState<Feed[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchFeeds = async (): Promise<void> => {
      try {
        const res = await fetch(`${FEED_CONFIG.BACKEND_URL}/api/feed`, {
          signal: controller.signal,
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json: FeedApiResponse = await res.json();
        setFeeds(json.data ?? (json as unknown as Feed[]));
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFeeds();
    return () => controller.abort();
  }, []);

  return { feeds, setFeeds, loading, error };
};
