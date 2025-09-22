const mongoose = require("mongoose");
const ListItemSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  phone: { type: String, required: true },
  notes: { type: String },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Agent",
    default: null,
  },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports =mongoose.model("ListItem",ListItemSchema);