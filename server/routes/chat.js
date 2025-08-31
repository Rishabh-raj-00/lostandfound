// server/routes/chat.js
const router = require("express").Router();
const auth = require("../middleware/auth");
const Message = require("../models/Message");
const Conversation = require("../models/Conversation");

// Get user's conversations
router.get("/conversations", auth, async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: { $in: [req.user._id] }
    })
    .populate("participants", "name avatarUrl")
    .populate("lastMessage")
    .sort({ updatedAt: -1 });

    res.json(conversations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Get messages for a conversation - TEMPORARILY DISABLED
/*
router.get("/conversations/:id/messages", auth, async (req, res) => {
  try {
    const { id: conversationId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    // Check if user is part of the conversation
    const conversation = await Conversation.findById(conversationId);
    if (!conversation || !conversation.participants.includes(req.user._id)) {
      return res.status(403).json({ error: "Access denied" });
    }

    const messages = await Message.find({ conversationId })
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate("sender", "name avatarUrl");

    const total = await Message.countDocuments({ conversationId });

    res.json({
      messages: messages.reverse(),
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
*/

// Create or get conversation between two users
router.post("/conversations", auth, async (req, res) => {
  try {
    const { participantId } = req.body;

    if (!participantId) {
      return res.status(400).json({ error: "Participant ID required" });
    }

    // Check if conversation already exists
    let conversation = await Conversation.findOne({
      participants: { $all: [req.user._id, participantId] },
      type: "direct"
    });

    if (!conversation) {
      // Create new conversation
      conversation = await Conversation.create({
        participants: [req.user._id, participantId],
        type: "direct"
      });
    }

    await conversation.populate("participants", "name avatarUrl");
    res.json(conversation);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Send message - TEMPORARILY DISABLED
/*
router.post("/conversations/:id/messages", auth, async (req, res) => {
  try {
    const { id: conversationId } = req.params;
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Message text required" });
    }

    // Check if user is part of the conversation
    const conversation = await Conversation.findById(conversationId);
    if (!conversation || !conversation.participants.includes(req.user._id)) {
      return res.status(403).json({ error: "Access denied" });
    }

    // Create message
    const message = await Message.create({
      conversationId,
      sender: req.user._id,
      text
    });

    // Update conversation's last message
    await Conversation.findByIdAndUpdate(conversationId, {
      lastMessage: message._id,
      updatedAt: new Date()
    });

    await message.populate("sender", "name avatarUrl");
    res.json(message);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
*/

// Mark messages as read
router.put("/conversations/:id/read", auth, async (req, res) => {
  try {
    const { id: conversationId } = req.params;

    // Check if user is part of the conversation
    const conversation = await Conversation.findById(conversationId);
    if (!conversation || !conversation.participants.includes(req.user._id)) {
      return res.status(403).json({ error: "Access denied" });
    }

    // Mark all unread messages as read
    await Message.updateMany(
      {
        conversationId,
        sender: { $ne: req.user._id },
        read: false
      },
      { read: true }
    );

    res.json({ message: "Messages marked as read" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Get unread message count
router.get("/unread", auth, async (req, res) => {
  try {
    const count = await Message.countDocuments({
      sender: { $ne: req.user._id },
      read: false,
      conversationId: {
        $in: await Conversation.find({
          participants: { $in: [req.user._id] }
        }).distinct("_id")
      }
    });

    res.json({ unreadCount: count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
