// server/models/User.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true, 
      trim: true,
      minlength: 2,
      maxlength: 50
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    passwordHash: { 
      type: String, 
      required: true,
      minlength: 6
    },
    avatarUrl: {
      type: String,
      default: null
    },
    bio: {
      type: String,
      maxlength: 500,
      default: ""
    },
    city: {
      type: String,
      trim: true,
      default: ""
    },
    phone: {
      type: String,
      trim: true,
      default: ""
    },
    rating: { 
      type: Number, 
      default: 0,
      min: 0,
      max: 5
    },
    totalRatings: {
      type: Number,
      default: 0
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    lastSeen: {
      type: Date,
      default: Date.now
    },
    preferences: {
      notifications: {
        email: { type: Boolean, default: true },
        push: { type: Boolean, default: true },
        sms: { type: Boolean, default: false }
      },
      privacy: {
        showEmail: { type: Boolean, default: false },
        showPhone: { type: Boolean, default: false },
        showLocation: { type: Boolean, default: true }
      }
    }
  },
  { timestamps: true }
);

// Indexes for efficient querying
userSchema.index({ email: 1 });
userSchema.index({ city: 1 });
userSchema.index({ rating: -1 });
userSchema.index({ createdAt: -1 });

userSchema.methods.toSafeObject = function () {
  const { _id, name, email, avatarUrl, rating, bio, city, isVerified, createdAt } = this;
  return { _id, name, email, avatarUrl, rating, bio, city, isVerified, createdAt };
};

userSchema.statics.hashPassword = async function (password) {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.passwordHash);
};

// Update last seen when user logs in
userSchema.methods.updateLastSeen = function() {
  this.lastSeen = new Date();
  return this.save();
};

// Calculate average rating
userSchema.methods.updateRating = function(newRating) {
  const totalRating = (this.rating * this.totalRatings) + newRating;
  this.totalRatings += 1;
  this.rating = totalRating / this.totalRatings;
  return this.save();
};

module.exports = mongoose.model("User", userSchema);
