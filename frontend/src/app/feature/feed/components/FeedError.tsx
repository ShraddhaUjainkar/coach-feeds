import type { FC } from "react";

export interface FeedErrorProps {
  message: string;
}

export const FeedError: FC<FeedErrorProps> = ({ message }) => (
  <div className="feed-error">
    <p className="text-lg font-black text-red-700">Feed could not load</p>
    <p className="mt-2 text-sm font-semibold text-red-600">{message}</p>
  </div>
);
