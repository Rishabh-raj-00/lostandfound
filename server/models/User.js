// server/models/User.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
    avatarUrl: String,
    rating: { type: Number, default: 0 },
  },
  { timestamps: true }
);
userSchema.methods.toSafeObject = function () {
  const { _id, name, email, avatarUrl, rating, createdAt } = this;
  return { _id, name, email, avatarUrl, rating, createdAt };
};
userSchema.statics.hashPassword = async function (password) {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};
userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.passwordHash);
};
module.exports = mongoose.model("User", userSchema);
