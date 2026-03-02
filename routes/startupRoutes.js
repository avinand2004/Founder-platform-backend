const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const startupController = require("../controllers/startupController");

// Founder only create
router.post(
  "/",
  authMiddleware,
  roleMiddleware(["founder"]),
  startupController.createStartup
);

// Public
router.get("/", startupController.getStartups);
router.get("/:id", startupController.getStartupById);

module.exports = router;