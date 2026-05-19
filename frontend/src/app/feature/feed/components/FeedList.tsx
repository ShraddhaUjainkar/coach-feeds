import type { FC } from "react";
import type { Feed } from "../../type";
import { FeedCard } from "./FeedCard";

export interface FeedListProps {
  feeds: Feed[];
}

export const FeedList: FC<FeedListProps> = ({ feeds }) => {
  if (feeds.length === 0) {
    return (
      <div className="feed-empty">
        <p className="text-lg font-black text-slate-950">No matching posts</p>
        <p className="mx-auto mt-2 max-w-sm text-sm font-medium leading-6 text-slate-500">
          Try a different category or search term to bring more coaching notes
          into view.
        </p>
      </div>
    );
  }

  const [featuredFeed, ...remainingFeeds] = feeds;

  return (
    <div className="space-y-4">
      {featuredFeed && <FeedCard featured feed={featuredFeed} />}
      {remainingFeeds.map((feed) => (
        <FeedCard feed={feed} key={feed._id} />
      ))}
    </div>
  );
};
