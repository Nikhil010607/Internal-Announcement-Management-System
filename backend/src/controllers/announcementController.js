
const Announcement = require("../models/Announcement");

// ADMIN: Create announcement
const createAnnouncement = async (req, res) => {
    try {
        const { title, description, expiryDate } = req.body;

        if (!title || !description || !expiryDate) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const expiry = new Date(expiryDate);

        if (isNaN(expiry.getTime()) || expiry <= new Date()) {
            return res.status(400).json({
                message: "Expiry date must be a valid future date"
            });
        }

        const announcement = await Announcement.create({
            title,
            description,
            expiryDate: expiry,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Announcement created successfully",
            announcement
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create announcement",
            error: error.message
        });
    }
};

// EMPLOYEE: View active announcements
const getActiveAnnouncements = async (req, res) => {
    try {
        const announcements = await Announcement.find({
            isVisible: true,
            expiryDate: { $gt: new Date() }
        })
        .populate("createdBy", "name email")
        .sort({ createdAt: -1 });

        res.status(200).json({
            count: announcements.length,
            announcements
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch announcements",
            error: error.message
        });
    }
};

// ADMIN: View all announcements
const getAllAnnouncements = async (req, res) => {
    try {
        const announcements = await Announcement.find()
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: announcements.length,
            announcements
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch announcements",
            error: error.message
        });
    }
};

// ADMIN: Update announcement
const updateAnnouncement = async (req, res) => {
    try {
        const { title, description, expiryDate } = req.body;

        const updates = {};

        if (title !== undefined) updates.title = title;
        if (description !== undefined) updates.description = description;

        if (expiryDate !== undefined) {
            const expiry = new Date(expiryDate);

            if (isNaN(expiry.getTime()) || expiry <= new Date()) {
                return res.status(400).json({
                    message: "Expiry date must be a valid future date"
                });
            }

            updates.expiryDate = expiry;
        }

        const announcement = await Announcement.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!announcement) {
            return res.status(404).json({
                message: "Announcement not found"
            });
        }

        res.status(200).json({
            message: "Announcement updated successfully",
            announcement
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update announcement",
            error: error.message
        });
    }
};

// ADMIN: Delete announcement
const deleteAnnouncement = async (req, res) => {
    try {
        const announcement = await Announcement.findByIdAndDelete(
            req.params.id
        );

        if (!announcement) {
            return res.status(404).json({
                message: "Announcement not found"
            });
        }

        res.status(200).json({
            message: "Announcement deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete announcement",
            error: error.message
        });
    }
};

// ADMIN: Change announcement visibility
const toggleVisibility = async (req, res) => {
    try {
        const { isVisible } = req.body;

        if (typeof isVisible !== "boolean") {
            return res.status(400).json({
                message: "isVisible must be true or false"
            });
        }

        const announcement = await Announcement.findByIdAndUpdate(
            req.params.id,
            { isVisible },
            { new: true, runValidators: true }
        );

        if (!announcement) {
            return res.status(404).json({
                message: "Announcement not found"
            });
        }

        res.status(200).json({
            message: "Announcement visibility updated",
            announcement
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update visibility",
            error: error.message
        });
    }
};

module.exports = {
    createAnnouncement,
    getActiveAnnouncements,
    getAllAnnouncements,
    updateAnnouncement,
    deleteAnnouncement,
    toggleVisibility
};
