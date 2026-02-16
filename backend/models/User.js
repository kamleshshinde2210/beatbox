import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    library: {
      type: Array,
      default: [],
    },

    likedSongs: {
      type: Array,
      default: [],
    },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
