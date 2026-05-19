import { useFeedData } from "./useFeedData";
import { useFeedSocket } from "./useFeedSocket";
import type { FeedState } from "../../type";

export const useFeed = (): FeedState => {
  const { feeds, setFeeds, loading, error } = useFeedData();
  const { connected } = useFeedSocket(setFeeds);

  return { feeds, loading, error, connected };
};
