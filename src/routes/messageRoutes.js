const express = require("express");
const router = express.Router();

const {
  sendMessage,
  getMissionMessages
} = require("../controllers/messageController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, sendMessage);
router.get("/:missionId", authMiddleware, getMissionMessages);

module.exports = router;