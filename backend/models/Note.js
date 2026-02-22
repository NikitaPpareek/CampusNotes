const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    subject: {
      type: String,
      required: true,
    },

    semester: {
      type: Number,
      required: true,
    },

    branch: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    fileURL: {
      type: String,
      required: true,
    },

    downloads: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["pending", "approved"],
      default: "pending",
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Note", noteSchema);
