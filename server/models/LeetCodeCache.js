import mongoose from "mongoose";

const leetCodeCacheSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    updatedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    versionKey: false,
  }
);

const LeetCodeCache =
  mongoose.models.LeetCodeCache ||
  mongoose.model("LeetCodeCache", leetCodeCacheSchema);

export default LeetCodeCache;
