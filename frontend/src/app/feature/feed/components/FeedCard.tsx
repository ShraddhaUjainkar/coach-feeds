import type { FC } from "react";
import type { Feed } from "../../type";
import {
  getCategoryStyle,
  formatTime,
  getInitials,
  formatDate,
  getReadTime,
} from "../utils";
import { CATEGORY_LABELS } from "../constant";
import { ClockIcon } from "./Icons";

const timeFormatter = formatTime("en-IN");

export interface FeedCardProps {
  feed: Feed;
  featured?: boolean;
}

export const FeedCard: FC<FeedCardProps> = ({ feed, featured = false }) => {
  const style = getCategoryStyle(feed.category);

  return (
    <article
      className={`feed-card-shell ${feed._isNew ? "feed-card-shell--new" : ""}`}
    >
      <div
        className="absolute inset-y-0 left-0 w-1"
        style={{ backgroundColor: style.accent }}
      />
      <div className="feed-card-content">
        <div className="feed-card-head">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-sm font-black shadow-sm"
              style={{ backgroundColor: style.bg, color: style.accent }}
            >
              {getInitials(feed.author)}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="truncate text-sm font-black text-slate-950">
                  {feed.author}
                </p>
                {feed._isNew && (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.14em] text-emerald-700">
                    New
                  </span>
                )}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
                <span
                  className="inline-flex items-center gap-1.5"
                  style={{ color: style.accent }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: style.dot }}
                  />
                  {CATEGORY_LABELS[feed.category]}
                </span>
                <span aria-hidden="true">/</span>
                <span>{formatDate(feed.createdAt)}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-extrabold text-slate-400">
            <ClockIcon className="h-4 w-4" />
            <span>{timeFormatter(feed.createdAt)}</span>
          </div>
        </div>

        <div className="feed-card-body">
          <h2
            className={`font-black tracking-normal text-slate-950 ${
              featured ? "text-2xl leading-tight" : "text-xl leading-snug"
            }`}
          >
            {feed.title}
          </h2>
          <p className="mt-3 text-sm font-medium leading-7 text-slate-600">
            {feed.content}
          </p>
        </div>

        <div className="feed-card-footer">
          <span className="text-xs font-bold text-slate-400">
            {getReadTime(feed.content)} min read
          </span>
        </div>
      </div>
    </article>
  );
};
