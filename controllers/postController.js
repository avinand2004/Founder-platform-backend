const Post = require("../models/post");

// Create Post
exports.createPost = async (req, res, next) => {
  try {
    const { content, type } = req.body;

    if (!content || !type) {
      throw new Error("Content and type required");
    }

    const post = await Post.create({
      author: req.user.userId,
      content,
      type,
    });

    res.status(201).json({
      success: true,
      data: post,
    });
  } catch (err) {
    next(err);
  }
};

// Get All Posts
exports.getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find()
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: posts,
    });
  } catch (err) {
    next(err);
  }
};

// Get Single Post
exports.getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "name email");

    if (!post) throw new Error("Post not found");

    res.json({
      success: true,
      data: post,
    });
  } catch (err) {
    next(err);
  }
};