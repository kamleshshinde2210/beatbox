import express from "express";

const router = express.Router();

/* GET ALL SONGS (dummy for now) */
router.get("/", async (req, res) => {
  res.json({
    message: "Songs route working 🎵",
  });
});

export default router;
