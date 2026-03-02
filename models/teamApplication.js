const mongoose = require("mongoose");

const teamApplicationSchema = new mongoose.Schema(
  {
    startup: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Startup",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    roleInStartup: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["applied", "approved", "rejected"],
      default: "applied",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TeamApplication", teamApplicationSchema);