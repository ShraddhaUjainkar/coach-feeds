import type { FC } from "react";

export const FeedSkeleton: FC = () => (
  <article className="feed-card-shell">
    <div className="absolute inset-y-0 left-0 w-1 bg-slate-200 animate-pulse" />
    <div className="feed-card-content">
      <div className="feed-card-head">
        <div className="flex min-w-0 items-center gap-3">
          <div className="h-12 w-12 shrink-0 animate-pulse rounded-lg bg-slate-200" />
          <div className="min-w-0 space-y-2">
            <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
            <div className="h-3 w-32 animate-pulse rounded bg-slate-100" />
          </div>
        </div>
      </div>

      <div className="feed-card-body space-y-3">
        <div className="h-6 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="space-y-2">
          <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
        </div>
      </div>

      <div className="feed-card-footer">
        <div className="h-3 w-16 animate-pulse rounded bg-slate-200" />
      </div>
    </div>
  </article>
);
