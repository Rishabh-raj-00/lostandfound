// server/models/Item.js
const mongoose = require("mongoose");
const pointSchema = new mongoose.Schema({
  type: { type: String, enum: ["Point"], required: true, default: "Point" },
  coordinates: { type: [Number], required: false }, // [lng, lat]
});
const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Electronics",
        "Documents",
        "Keys",
        "Wallet",
        "Clothing",
        "Bags",
        "Jewelry",
        "Others",
      ],
    },
    status: { type: String, enum: ["lost", "found"], required: true },
    imageUrls: [String],
    location: { type: pointSchema, index: "2dsphere" },
    city: String,
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);
itemSchema.index({ title: "text", description: "text" });
module.exports = mongoose.model("Item", itemSchema);
