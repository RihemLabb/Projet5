const express = require("express");
const router = express.Router();

const {
  createMission,
  getAllMissions,
  applyToMission,
  getMissionApplicants,
  acceptVolunteer,
  getMyApplications,
  getMyAssignedMissions
} = require("../controllers/missionController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, createMission);
router.get("/", getAllMissions);
router.post("/:id/apply", authMiddleware, applyToMission);
router.get("/:id/applicants", authMiddleware, getMissionApplicants);
router.post("/:id/accept", authMiddleware, acceptVolunteer);


router.get("/my/applied", authMiddleware, getMyApplications);
router.get("/my/assigned", authMiddleware, getMyAssignedMissions);

module.exports = router;