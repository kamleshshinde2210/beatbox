import express from "express";
import User from "../models/User.js";

const router = express.Router();

/* ================= GET USER DATA ================= */
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch {
    res.status(500).json({ message: "Error loading user" });
  }
});

/* ================= ADD TO LIBRARY ================= */
router.post("/library", async (req, res) => {
  const { userId, song } = req.body;

  try {
    const user = await User.findById(userId);

    if (!user.library.find((s) => s.trackId === song.trackId)) {
      user.library.push(song);
      await user.save();
    }

    res.json(user.library);
  } catch {
    res.status(500).json({ message: "Error saving library" });
  }
});

/* ================= TOGGLE LIKED ================= */
router.post("/liked", async (req, res) => {
  const { userId, song } = req.body;

  try {
    const user = await User.findById(userId);

    const exists = user.likedSongs.find((s) => s.trackId === song.trackId);

    if (exists) {
      user.likedSongs = user.likedSongs.filter(
        (s) => s.trackId !== song.trackId,
      );
    } else {
      user.likedSongs.push(song);
    }

    await user.save();

    res.json(user.likedSongs);
  } catch {
    res.status(500).json({ message: "Error saving liked songs" });
  }
});

export default router;
