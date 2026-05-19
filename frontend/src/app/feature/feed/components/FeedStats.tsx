import type { FC } from "react";
import type { Feed } from "../../type";
import { CATEGORIES } from "../constant";
import { getCategoryStyle, formatTime } from "../utils";

const timeFormatter = formatTime("en-IN");

export interface FeedStatsProps {
  feeds: Feed[];
}

export const FeedStats: FC<FeedStatsProps> = ({ feeds }) => {
  const categoryCounts = CATEGORIES.filter(
    (category) => category.key !== "all",
  ).map((category) => ({
    ...category,
    count: feeds.filter((feed) => feed.category === category.key).length,
  }));

  const latestFeed = feeds[0];

  return (
    <aside className="feed-sidebar">
      <section className="feed-panel">
        <p className="feed-section-label">Snapshot</p>
        <div className="feed-stat-grid">
          <div className="feed-stat-card">
            <p className="feed-stat-card__value">{feeds.length}</p>
            <p className="feed-stat-card__label">Total posts</p>
          </div>
          <div className="feed-stat-card feed-stat-card--green">
            <p className="feed-stat-card__value">
              {
                feeds.filter((feed) => {
                  const feedTime = new Date(feed.createdAt).getTime();
                  const now = new Date().getTime();
                  // Check if created within the last 6 hours
                  return now - feedTime < 3 * 60 * 60 * 1000;
                }).length
              }
            </p>
            <p className="feed-stat-card__label">New now</p>
          </div>
        </div>
        {latestFeed && (
          <div className="feed-latest">
            <p className="feed-latest__label">Latest activity</p>
            <p className="feed-latest__title">{latestFeed.title}</p>
            <p className="feed-latest__meta">
              {timeFormatter(latestFeed.createdAt)} by {latestFeed.author}
            </p>
          </div>
        )}
      </section>

      <section className="feed-panel">
        <p className="feed-section-label">Topics</p>
        <div className="feed-topic-list">
          {categoryCounts.map((category) => {
            const style =
              category.key === "all"
                ? getCategoryStyle("general")
                : getCategoryStyle(category.key);
            const percentage = feeds.length
              ? Math.round((category.count / feeds.length) * 100)
              : 0;

            return (
              <div key={category.key}>
                <div className="feed-topic-row">
                  <span>{category.label}</span>
                  <span>{category.count}</span>
                </div>
                <div className="feed-topic-track">
                  <div
                    className="feed-topic-bar"
                    style={{
                      backgroundColor: style.accent,
                      width: `${percentage}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </aside>
  );
};
