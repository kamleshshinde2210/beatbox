import express from "express";
import User from "../models/User.js";

const router = express.Router();

/* ========= SIGNUP ========= */
router.post("/signup", async (req, res) => {
  const { email, password } = req.body;

  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "User already exists" });

    const user = await User.create({ email, password });
    res.json({ user });
  } catch {
    res.status(500).json({ message: "Signup failed" });
  }
});

/* ========= LOGIN ========= */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email, password });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    res.json({ user });
  } catch {
    res.status(500).json({ message: "Login failed" });
  }
});

/* ========= SAVE LIBRARY ========= */
router.post("/save-library", async (req, res) => {
  const { email, library } = req.body;

  try {
    const user = await User.findOneAndUpdate(
      { email },
      { library },
      { new: true },
    );
    res.json(user);
  } catch {
    res.status(500).json({ message: "Error saving library" });
  }
});

/* ========= SAVE LIKED ========= */
router.post("/save-liked", async (req, res) => {
  const { email, likedSongs } = req.body;

  try {
    const user = await User.findOneAndUpdate(
      { email },
      { likedSongs },
      { new: true },
    );
    res.json(user);
  } catch {
    res.status(500).json({ message: "Error saving liked songs" });
  }
});

/* ========= GET USER ========= */
router.get("/user/:email", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    res.json(user);
  } catch {
    res.status(500).json({ message: "Error loading user" });
  }
});

export default router;
