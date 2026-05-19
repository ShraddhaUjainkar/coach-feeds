"use client";

import { useMemo, useState, type FC } from "react";
import { useFeed } from "@/app/feature/feed/hooks/useFeed";
import {
  CATEGORY_LABELS,
  type CategoryFilter,
} from "@/app/feature/feed/constant";

import { FeedHeader } from "@/app/feature/feed/components/FeedHeader";
import { FeedStats } from "@/app/feature/feed/components/FeedStats";
import { FeedSkeleton } from "@/app/feature/feed/components/FeedSkeleton";
import { FeedList } from "@/app/feature/feed/components/FeedList";
import { FeedError } from "@/app/feature/feed/components/FeedError";

const FeedPage: FC = () => {
  const { feeds, loading, error, connected } = useFeed();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");

  const filteredFeeds = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return feeds.filter((feed) => {
      const matchesCategory =
        activeCategory === "all" || feed.category === activeCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [feed.title, feed.content, feed.author, feed.category]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, feeds, query]);

  return (
    <div className="feed-page">
      <FeedHeader
        activeCategory={activeCategory}
        connected={connected}
        onCategoryChange={setActiveCategory}
        onQueryChange={setQuery}
        query={query}
        totalFeeds={feeds.length}
      />

      <main className="feed-shell feed-layout">
        <section className="feed-main">
          <div className="feed-main__heading">
            <div>
              <p className="feed-section-label">Timeline</p>
              <h2 className="feed-main__title">
                {activeCategory === "all"
                  ? "Latest coaching updates"
                  : `${CATEGORY_LABELS[activeCategory]} posts`}
              </h2>
            </div>
            {!loading && !error && (
              <p className="feed-count">
                Showing {filteredFeeds.length} of {feeds.length}
              </p>
            )}
          </div>

          {loading && (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <FeedSkeleton key={index} />
              ))}
            </div>
          )}

          {error && !loading && <FeedError message={error} />}

          {!loading && !error && <FeedList feeds={filteredFeeds} />}
        </section>

        <FeedStats feeds={feeds} />
      </main>
    </div>
  );
};

export default FeedPage;
