import Feed from "../models/Feed.js";
import redis from "../config/redis.js";

// GET /api/feed
export const getFeeds = async (req, res) => {
  try {
    // 1. Check Redis cache
    const cached = await redis.get("feeds");
    if (cached) {
      return res.status(200).json({
        source: "cache",
        data: JSON.parse(cached),
      });
    }

    // 2. Fetch from MongoDB
    const feeds = await Feed.find().sort({ createdAt: -1 });

    // 3. Save to Redis (60 sec expiry)
    await redis.setEx("feeds", 60, JSON.stringify(feeds));

    return res.status(200).json({
      source: "db",
      data: feeds,
    });
  } catch (err) {
    console.error("getFeeds error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// POST /api/feed
export const createFeed = async (req, res) => {
  try {
    const { title, content, author, category } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required" });
    }

    // 1. Save to MongoDB
    const newFeed = await Feed.create({ title, content, author, category });

    // 2. Invalidate Redis cache
    await redis.del("feeds");

    // 3. Emit realtime socket event
    const io = req.app.get("socketio");
    io.emit("new_feed", newFeed);

    return res.status(201).json({ data: newFeed });
  } catch (err) {
    console.error("createFeed error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
