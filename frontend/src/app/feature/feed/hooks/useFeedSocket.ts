import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import type { Feed } from "../../type";
import { FEED_CONFIG, SOCKET_EVENTS } from "../constant";
import { deduplicateById } from "../utils";

interface UseFeedSocketReturn {
  connected: boolean;
}

export const useFeedSocket = (
  setFeeds: React.Dispatch<React.SetStateAction<Feed[]>>,
): UseFeedSocketReturn => {
  const [connected, setConnected] = useState<boolean>(false);

  useEffect(() => {
    const socket: Socket = io(FEED_CONFIG.BACKEND_URL, {
      reconnectionAttempts: FEED_CONFIG.SOCKET.RECONNECTION_ATTEMPTS,
      reconnectionDelay: FEED_CONFIG.SOCKET.RECONNECTION_DELAY,
    });

    socket.on(SOCKET_EVENTS.CONNECT, () => setConnected(true));
    socket.on(SOCKET_EVENTS.DISCONNECT, () => setConnected(false));

    socket.on(SOCKET_EVENTS.NEW_FEED, (feed: Feed) => {
      // Deduplicate and prepend
      setFeeds((prev) => deduplicateById(prev, { ...feed, _isNew: true }));

      // Remove new badge after duration
      setTimeout(() => {
        setFeeds((prev) =>
          prev.map((f) => (f._id === feed._id ? { ...f, _isNew: false } : f)),
        );
      }, FEED_CONFIG.NEW_BADGE_DURATION_MS);
    });

    return () => {
      socket.disconnect();
    };
  }, [setFeeds]);

  return { connected };
};
