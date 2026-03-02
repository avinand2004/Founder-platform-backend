const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
const authMiddleware = require("../middlewares/authMiddleware");

// Protected route
router.post("/", authMiddleware, postController.createPost);

// Public routes
router.get("/", postController.getPosts);
router.get("/:id", postController.getPostById);

module.exports = router;