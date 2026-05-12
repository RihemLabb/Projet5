const Message = require("../models/Message");
const Mission = require("../models/Mission");
const { createNotification } = require("./notificationController");

exports.sendMessage = async (req, res) => {
  try {
    const { missionId, receiverId, text } = req.body;

    const mission = await Mission.findById(missionId);

    if (!mission) {
      return res.status(404).json({ message: "Mission not found" });
    }

    const message = await Message.create({
      mission: missionId,
      sender: req.user.id,
      receiver: receiverId,
      text
    });

    await createNotification(
      receiverId,
      "You received a new message"
    );

    res.status(201).json({
      message: "Message sent successfully",
      data: message
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMissionMessages = async (req, res) => {
  try {
    const messages = await Message.find({
      mission: req.params.missionId
    })
      .populate("sender", "name email")
      .populate("receiver", "name email")
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};