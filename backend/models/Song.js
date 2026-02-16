import mongoose from "mongoose";

const songSchema = new mongoose.Schema(
  {
    trackId: Number,
    trackName: String,
    artistName: String,
    artworkUrl100: String,
    previewUrl: String,
  },
  { timestamps: true },
);

const Song = mongoose.model("Song", songSchema);

export default Song;
