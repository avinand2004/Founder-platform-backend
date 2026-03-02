const Startup = require("../models/startup");

// Create Startup (Founder only)
exports.createStartup = async (req, res, next) => {
  try {
    const { name, description, currentStage, visibility } = req.body;

    if (!name) throw new Error("Startup name required");

    const startup = await Startup.create({
      founder: req.user.userId,
      name,
      description,
      currentStage,
      visibility,
      teamMembers: [req.user.userId], // Founder auto-added
    });

    res.status(201).json({
      success: true,
      data: startup,
    });
  } catch (err) {
    next(err);
  }
};

// Get All Startups
exports.getStartups = async (req, res, next) => {
  try {
    const startups = await Startup.find()
      .populate("founder", "name email")
      .populate("teamMembers", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: startups,
    });
  } catch (err) {
    next(err);
  }
};

// Get Single Startup
exports.getStartupById = async (req, res, next) => {
  try {
    const startup = await Startup.findById(req.params.id)
      .populate("founder", "name email")
      .populate("teamMembers", "name email");

    if (!startup) throw new Error("Startup not found");

    res.json({
      success: true,
      data: startup,
    });
  } catch (err) {
    next(err);
  }
};