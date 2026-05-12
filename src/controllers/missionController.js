const Mission = require("../models/Mission");
const { createNotification } = require("../controllers/notificationController");
exports.createMission = async (req, res) => {
  try {
    const { title, description, location } = req.body;

    const mission = await Mission.create({
      title,
      description,
      location,
      createdBy: req.user.id
    });

    res.status(201).json({
      message: "Mission created successfully",
      mission
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllMissions = async (req, res) => {
  try {
    const missions = await Mission.find()
      .populate("createdBy", "name email role")
      .sort({ createdAt: -1 });

    res.json(missions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.applyToMission = async (req, res) => {
  try {
    const mission = await Mission.findById(req.params.id);
    const userId = req.user.id;

    if (!mission) {
      return res.status(404).json({ message: "Mission not found" });
    }

    if (mission.applicants.includes(userId)) {
      return res.status(400).json({ message: "Already applied" });
    }

    mission.applicants.push(userId);
    await mission.save();

    res.json({
      message: "Applied successfully",
      mission
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMissionApplicants = async (req, res) => {
  try {
    const mission = await Mission.findById(req.params.id)
      .populate("applicants", "name email role")
      .populate("createdBy", "name email role");

    if (!mission) {
      return res.status(404).json({ message: "Mission not found" });
    }

    if (mission.createdBy._id.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json({
      mission: mission.title,
      applicants: mission.applicants
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.acceptVolunteer = async (req, res) => {
  try {
    const { volunteerId } = req.body;

    const mission = await Mission.findById(req.params.id);

    if (!mission) {
      return res.status(404).json({ message: "Mission not found" });
    }

    if (mission.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (!mission.applicants.includes(volunteerId)) {
      return res.status(400).json({ message: "User did not apply" });
    }

    mission.assignedTo = volunteerId;
    mission.status = "in_progress";

    await mission.save();

    res.json({
      message: "Volunteer accepted successfully",
      mission
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
  await createNotification(
  volunteerId,
  `You were accepted for mission: ${mission.title}`
);
};


exports.getMyApplications = async (req, res) => {
  try {
    const missions = await Mission.find({
      applicants: req.user.id
    }).populate("createdBy", "name email role");

    res.json(missions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getMyAssignedMissions = async (req, res) => {
  try {
    const missions = await Mission.find({
      assignedTo: req.user.id
    }).populate("createdBy", "name email role");

    res.json(missions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};