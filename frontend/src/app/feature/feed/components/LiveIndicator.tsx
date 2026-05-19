import type { FC } from "react";

export interface LiveIndicatorProps {
  connected: boolean;
}

export const LiveIndicator: FC<LiveIndicatorProps> = ({ connected }) => (
  <div className="feed-pill">
    <span className="relative flex h-2.5 w-2.5">
      {connected && (
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
      )}
      <span
        className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
          connected ? "bg-emerald-500" : "bg-amber-500"
        }`}
      />
    </span>
    {connected ? "Live updates" : "Reconnecting"}
  </div>
);
