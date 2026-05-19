import mongoose from "mongoose";

const feedSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      default: "Admin",
    },
    category: {
      type: String,
      default: "general",
    },
  },
  {
    timestamps: true,
  },
);

const Feed = mongoose.model("Feed", feedSchema);

export default Feed;
