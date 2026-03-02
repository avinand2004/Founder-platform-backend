const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const controller = require("../controllers/teamApplicationController");

// Apply (normal or contributor)
router.post(
  "/startups/:id/apply",
  authMiddleware,
  roleMiddleware(["normal", "contributor"]),
  controller.applyToStartup
);

// Approve (founder only)
router.patch(
  "/:id/approve",
  authMiddleware,
  roleMiddleware(["founder"]),
  controller.approveApplication
);

// Reject (founder only)
router.patch(
  "/:id/reject",
  authMiddleware,
  roleMiddleware(["founder"]),
  controller.rejectApplication
);

module.exports = router;