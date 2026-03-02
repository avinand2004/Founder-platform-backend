const mongoose = require("mongoose");

const startupSchema = new mongoose.Schema(
  {
    founder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    description: String,
    currentStage: {
      type: String,
      enum: ["idea", "build", "traction"],
      default: "idea",
    },
    visibility: {
      type: String,
      enum: ["public", "private"],
      default: "public",
    },
    teamMembers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Startup", startupSchema);