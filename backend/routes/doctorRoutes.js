const express = require("express");

const {
  registerDoctor,
  loginDoctor,
  searchDoctors,
  updateDoctorProfile,
  getDoctorProfile,
} = require("../controllers/doctorController");

const authDoctor =
require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/register",
  registerDoctor
);

router.post(
  "/login",
  loginDoctor
);

router.get(
  "/search",
  searchDoctors
);
router.get(
  "/profile",
  authDoctor,
  getDoctorProfile
);
router.put(
  "/profile",
  authDoctor,
  updateDoctorProfile
);

module.exports = router;