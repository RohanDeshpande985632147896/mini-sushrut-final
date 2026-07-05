const express = require("express");

const {
  addPrescription,
  getPrescriptionByAppointment,
  getPatientPrescriptions,
  verifyPrescription
} = require("../controllers/prescriptionController");               
const authDoctor = require("../middleware/authMiddleware");
const authPatient = require("../middleware/patientAuthMiddleware");

const router = express.Router();

router.post(
"/add",
authDoctor,
addPrescription
);

router.get(
"/appointment/:appointmentId",
getPrescriptionByAppointment
);
router.get(
  "/verify/:id",
  verifyPrescription
);
router.get(
"/patient",
authPatient,
getPatientPrescriptions
);

module.exports = router;