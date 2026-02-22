const express = require("express");
const router = express.Router();

const {
  createNote,
  getApprovedNotes,
  approveNote,
  downloadNote,
  deleteNote,
  getPendingNotes
} = require("../controllers/noteController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// 📌 Create note (logged-in users)
router.post("/create", protect, createNote);

// 📋 Get pending notes (admin only)
router.get("/pending", protect, adminOnly, getPendingNotes);

// 📌 Get approved notes (public)
router.get("/", getApprovedNotes);

// 👑 Approve note (admin only)
router.put("/approve/:id", protect, adminOnly, approveNote);

// 📥 Download note (public)
router.put("/download/:id", downloadNote);

// 🗑 Delete note (admin only)
router.delete("/:id", protect, adminOnly, deleteNote);

module.exports = router;