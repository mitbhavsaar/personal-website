const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, index: true },
  message: { type: String, required: true },
}, { timestamps: true });

// Index createdAt descending to optimize query sorting by date
contactSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Contact", contactSchema);
