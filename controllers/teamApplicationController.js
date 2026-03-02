const TeamApplication = require("../models/teamApplication");
const Startup = require("../models/startup");

// Apply to Startup
exports.applyToStartup = async (req, res, next) => {
  try {
    const { roleInStartup } = req.body;
    const startupId = req.params.id;

    if (!roleInStartup) throw new Error("Role required");

    // Check duplicate application
    const existing = await TeamApplication.findOne({
      startup: startupId,
      user: req.user.userId,
    });

    if (existing) {
      throw new Error("You already applied to this startup");
    }

    const application = await TeamApplication.create({
      startup: startupId,
      user: req.user.userId,
      roleInStartup,
    });

    res.status(201).json({
      success: true,
      data: application,
    });
  } catch (err) {
    next(err);
  }
};

// Approve Application (Founder Only)
exports.approveApplication = async (req, res, next) => {
  try {
    const application = await TeamApplication.findById(req.params.id)
      .populate("startup");

    if (!application) throw new Error("Application not found");

    // Only founder can approve
    if (application.startup.founder.toString() !== req.user.userId) {
      throw new Error("Only founder can approve");
    }

    application.status = "approved";
    await application.save();

    // Add user to startup teamMembers
    await Startup.findByIdAndUpdate(application.startup._id, {
      $addToSet: { teamMembers: application.user },
    });

    res.json({
      success: true,
      message: "Application approved",
    });
  } catch (err) {
    next(err);
  }
};

// Reject Application
exports.rejectApplication = async (req, res, next) => {
  try {
    const application = await TeamApplication.findById(req.params.id)
      .populate("startup");

    if (!application) throw new Error("Application not found");

    if (application.startup.founder.toString() !== req.user.userId) {
      throw new Error("Only founder can reject");
    }

    application.status = "rejected";
    await application.save();

    res.json({
      success: true,
      message: "Application rejected",
    });
  } catch (err) {
    next(err);
  }
};