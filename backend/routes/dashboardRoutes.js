const express = require("express");

const {
  doctorDashboard,
  patientDashboard,
} = require("../controllers/dashboardController");

const authDoctor =
require("../middleware/authMiddleware");

const authPatient =
require("../middleware/patientAuthMiddleware");

const router = express.Router();

router.get(
  "/doctor",
  authDoctor,
  doctorDashboard
);

router.get(
  "/patient",
  authPatient,
  patientDashboard
);

module.exports = router;