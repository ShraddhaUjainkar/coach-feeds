"use server";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

interface FeedData {
  title: string;
  content: string;
  author: string;
  category: string;
}

export async function createFeedAction(data: FeedData) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/feed`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      return {
        success: false,
        error: errorData.error || "Failed to create feed",
      };
    }

    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "An unknown error occurred",
    };
  }
}
