const express = require("express");

const {
  registerPatient,
  loginPatient,
  updatePatientProfile,
  getPatientProfile,
} = require("../controllers/patientController");

const authPatient =
require("../middleware/patientAuthMiddleware");

const router = express.Router();

router.post(
  "/register",
  registerPatient
);

router.post(
  "/login",
  loginPatient
);
router.get(
  "/profile",
  authPatient,
  getPatientProfile
);
router.put(
  "/profile",
  authPatient,
  updatePatientProfile
);

module.exports = router;