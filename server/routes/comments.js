// server/routes/comments.js
const router = require("express").Router();
const Comment = require("../models/Comment");
const auth = require("../middleware/auth");
// Create comment for an item
router.post("/:itemId", auth, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "text required" });
    const c = await Comment.create({
      itemId: req.params.itemId,
      userId: req.user._id,
      text,
    });
    res.status(201).json(c);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
// Get comments for an item
router.get("/item/:itemId", async (req, res) => {
  try {
    const comments = await Comment.find({ itemId: req.params.itemId })
      .populate("userId", "name avatarUrl")
      .sort({ createdAt: 1 });
    res.json(comments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
module.exports = router;
