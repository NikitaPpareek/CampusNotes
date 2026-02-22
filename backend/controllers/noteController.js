const Note = require("../models/Note");

// 📌 CREATE NOTE
exports.createNote = async (req, res) => {
  try {
    const { title, subject, semester, branch, description, fileURL } = req.body;

    const newNote = await Note.create({
      title,
      subject,
      semester,
      branch,
      description,
      fileURL,
      uploadedBy: req.user._id,
      status: "pending",
      downloads: 0,
    });

    res.status(201).json({
      message: "Note uploaded successfully",
      note: newNote,
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};



// 📌 GET APPROVED NOTES (Filters + Search + Pagination)
exports.getApprovedNotes = async (req, res) => {
  try {
    const {
      semester,
      branch,
      subject,
      search,
      page = 1,
      limit = 5
    } = req.query;

    let filter = { status: "approved" };

    if (semester) {
      filter.semester = Number(semester);
    }

    if (branch) {
      filter.branch = branch;
    }

    if (subject) {
      filter.subject = subject;
    }

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const notes = await Note.find(filter)
      .populate("uploadedBy", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const totalNotes = await Note.countDocuments(filter);

    res.status(200).json({
      totalNotes,
      currentPage: Number(page),
      totalPages: Math.ceil(totalNotes / limit),
      count: notes.length,
      notes,
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};



// 👑 APPROVE NOTE (Admin only)
exports.approveNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    note.status = "approved";
    await note.save();

    res.status(200).json({
      message: "Note approved successfully",
      note,
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};



// 📥 DOWNLOAD NOTE (Only if approved)
exports.downloadNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.status !== "approved") {
      return res.status(403).json({ message: "Note not approved yet" });
    }

    note.downloads += 1;
    await note.save();

    res.status(200).json({
      message: "Download count updated",
      downloads: note.downloads,
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};



// 🗑 DELETE NOTE (Admin only)
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    await note.deleteOne();

    res.status(200).json({
      message: "Note deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};



// 📋 GET ALL PENDING NOTES (Admin only)
exports.getPendingNotes = async (req, res) => {
  try {
    const notes = await Note.find({ status: "pending" })
      .populate("uploadedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: notes.length,
      notes,
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};