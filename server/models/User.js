const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"]
  },

  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: 4
  },

  role: {
    type: String,
    enum: ["admin", "member"],
    default: "member"
  }

}, { timestamps: true }); // 🔥 adds createdAt & updatedAt

module.exports = mongoose.model("User", userSchema);