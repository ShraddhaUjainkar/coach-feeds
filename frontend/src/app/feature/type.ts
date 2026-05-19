export interface Feed {
  _id: string;
  title: string;
  content: string;
  author: string;
  category: "general" | "coaching" | "update" | "tip";
  createdAt: string;
  updatedAt: string;
  _isNew?: boolean; // runtime UI flag
}

export interface FeedApiResponse {
  data: Feed[];
  source?: "cache" | "db";
}

export interface FeedState {
  feeds: Feed[];
  loading: boolean;
  error: string | null;
  connected: boolean;
}

export interface CategoryStyle {
  bg: string;
  accent: string;
  dot: string;
}
