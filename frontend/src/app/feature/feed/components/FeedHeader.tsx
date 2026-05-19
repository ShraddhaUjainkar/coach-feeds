import type { FC } from "react";
import { LiveIndicator } from "./LiveIndicator";
import { SearchIcon } from "./Icons";
import { CATEGORIES, type CategoryFilter } from "../constant";

export interface FeedHeaderProps {
  activeCategory: CategoryFilter;
  connected: boolean;
  onCategoryChange: (category: CategoryFilter) => void;
  onQueryChange: (value: string) => void;
  query: string;
  totalFeeds: number;
}

export const FeedHeader: FC<FeedHeaderProps> = ({
  activeCategory,
  connected,
  onCategoryChange,
  onQueryChange,
  query,
  totalFeeds,
}) => (
  <header className="feed-header">
    <div className="feed-shell feed-header__inner">
      <div className="feed-header__top">
        <div>
          <div className="feed-header__meta">
            <LiveIndicator connected={connected} />
            <span className="feed-pill feed-pill--muted">
              {totalFeeds} {totalFeeds === 1 ? "post" : "posts"}
            </span>
          </div>
          <h1 className="font-serif text-[clamp(34px,4vw,52px)] font-black leading-none tracking-tight text-slate-950">
            Coaching <span className="text-green-600">Feed</span>
          </h1>
          <p className="feed-subtitle">
            Real-time coaching notes, updates, and practice tips from the team.
          </p>
        </div>

        <label className="feed-search">
          <span className="sr-only">Search feed</span>
          <SearchIcon className="feed-search__icon" />
          <input
            className="feed-search__input"
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search by title, note, or coach"
            type="search"
            value={query}
          />
        </label>
      </div>

      <nav aria-label="Feed categories" className="feed-tabs">
        {CATEGORIES.map((category) => {
          const selected = activeCategory === category.key;

          return (
            <button
              aria-pressed={selected}
              className={`feed-tab ${selected ? "feed-tab--active" : ""}`}
              key={category.key}
              onClick={() => onCategoryChange(category.key)}
              type="button"
            >
              {category.label}
            </button>
          );
        })}
      </nav>
    </div>
  </header>
);
