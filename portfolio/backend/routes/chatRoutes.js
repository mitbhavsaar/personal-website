const express = require("express");
const rateLimit = require("express-rate-limit");
const { chat } = require("../controllers/chatController");

const router = express.Router();

// Dedicated rate limiter for Gemini-powered chatbot to prevent quota exhaustion
const chatLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10, // Limit each IP to 10 chat queries per minute
  message: { error: "Too many chat queries. Please wait a minute before trying again." },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post("/", chatLimiter, chat);

module.exports = router;
