const express = require("express");
const Contact = require("../models/Contact");
const router = express.Router();

// Helper to sanitize input (strip HTML tags)
const sanitizeInput = (str) => {
  if (typeof str !== "string") return "";
  return str.replace(/<[^>]*>/g, "").trim();
};

// Simple Email Validation Regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post("/", async (req, res) => {
  try {
    let { name, email, message } = req.body;

    // 1. Validation Checks
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: "All fields are required." });
    }

    name = sanitizeInput(name);
    email = sanitizeInput(email).toLowerCase();
    message = sanitizeInput(message);

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({ success: false, error: "Name must be between 2 and 100 characters." });
    }

    if (!emailRegex.test(email) || email.length > 100) {
      return res.status(400).json({ success: false, error: "Please provide a valid email address." });
    }

    if (message.length < 10 || message.length > 5000) {
      return res.status(400).json({ success: false, error: "Message must be between 10 and 5000 characters." });
    }

    // 2. Attempt to save to MongoDB
    try {
      const newMessage = new Contact({ name, email, message });
      await newMessage.save();
      console.log("✅ Saved to MongoDB");
    } catch (dbErr) {
      console.error("❌ MongoDB Save Error:", dbErr.message);
      // We continue because we want the Google Sheet to work even if DB is down
    }

    // 3. Append to Google Sheet (Await)
    try {
      const { appendToSheet } = require("../utils/googleSheets");
      await appendToSheet({ name, email, message });
    } catch (sheetErr) {
      console.error("❌ Google Sheets Error:", sheetErr.message);
    }

    res.status(201).json({ success: true, message: "Your message has been processed successfully!" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
