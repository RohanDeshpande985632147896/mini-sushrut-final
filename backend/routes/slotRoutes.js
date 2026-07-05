const express = require("express");

const {
  createSlots,
  getDoctorSlots,
  getAvailableSlots
} = require("../controllers/slotController");

const authDoctor = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/create",
  authDoctor,
  createSlots
);

router.get(
  "/myslots",
  authDoctor,
  getDoctorSlots
);

router.get(
  "/available/:doctorId",
  getAvailableSlots
);

module.exports = router;