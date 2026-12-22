
const express = require("express");
const router = express.Router();

const StudySession = require("../models/StudySession");
const authMiddleware = require("../middleware/authMiddleware");

// ADD STUDY SESSION
router.post("/", authMiddleware, async (req, res) => {
    try {
        const {
            subject,
            topic,
            studyDate,
            duration,
            reminderTime
        } = req.body;

        if (!subject || !topic || !studyDate || !duration || !reminderTime) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!Number.isFinite(Number(duration)) || Number(duration) <= 0) {
            return res.status(400).json({
                message: "Duration must be greater than 0"
            });
        }

        const session = new StudySession({
            subject,
            topic,
            studyDate,
            duration,
            reminderTime,
            user: req.user.id
        });

        await session.save();

        res.status(201).json({
            message: "Study session added successfully",
            session
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add study session",
            error: error.message
        });
    }
});

// VIEW ALL MY STUDY SESSIONS
router.get("/", authMiddleware, async (req, res) => {
    try {
        const sessions = await StudySession.find({
            user: req.user.id
        }).sort({ studyDate: 1 });

        res.status(200).json(sessions);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch study sessions"
        });
    }
});

// VIEW ONE STUDY SESSION
router.get("/:id", authMiddleware, async (req, res) => {
    try {
        const session = await StudySession.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!session) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.status(200).json(session);

    } catch (error) {
        res.status(400).json({
            message: "Invalid study session ID"
        });
    }
});

// EDIT STUDY SESSION
router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const allowedFields = [
            "subject",
            "topic",
            "studyDate",
            "duration",
            "reminderTime",
            "status"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (updates.duration !== undefined &&
            (!Number.isFinite(Number(updates.duration)) || Number(updates.duration) <= 0)) {
            return res.status(400).json({
                message: "Duration must be greater than 0"
            });
        }

        const session = await StudySession.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!session) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.status(200).json({
            message: "Study session updated successfully",
            session
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to update study session",
            error: error.message
        });
    }
});

// DELETE STUDY SESSION
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const session = await StudySession.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!session) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.status(200).json({
            message: "Study session deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid study session ID"
        });
    }
});

module.exports = router;
