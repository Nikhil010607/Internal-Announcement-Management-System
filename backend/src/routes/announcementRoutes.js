
const express = require("express");

const router = express.Router();

const {
    createAnnouncement,
    getActiveAnnouncements,
    getAllAnnouncements,
    updateAnnouncement,
    deleteAnnouncement,
    toggleVisibility
} = require("../controllers/announcementController");

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

// Employee: View active announcements
router.get(
    "/active",
    protect,
    authorize("EMPLOYEE"),
    getActiveAnnouncements
);

// Admin: Manage announcements
router.post(
    "/",
    protect,
    authorize("ADMIN"),
    createAnnouncement
);

router.get(
    "/",
    protect,
    authorize("ADMIN"),
    getAllAnnouncements
);

router.put(
    "/:id",
    protect,
    authorize("ADMIN"),
    updateAnnouncement
);

router.delete(
    "/:id",
    protect,
    authorize("ADMIN"),
    deleteAnnouncement
);

router.patch(
    "/:id/visibility",
    protect,
    authorize("ADMIN"),
    toggleVisibility
);

module.exports = router;
