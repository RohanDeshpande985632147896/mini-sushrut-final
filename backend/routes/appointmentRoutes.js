const express = require("express");

const {
  bookAppointment,
  getDoctorAppointments,
  updateAppointmentStatus,
  getPatientAppointments,
  getUpcomingAppointments,
  getCompletedAppointments,
  getNotArrivedAppointments,
  cancelAppointment,
  getDoctorHistory,
  getPatientHistory
} = require("../controllers/appointmentController");
const authPatient = require("../middleware/patientAuthMiddleware");
const authDoctor = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/book", authPatient, bookAppointment);

router.get("/doctor", authDoctor, getDoctorAppointments);

router.put("/status", authDoctor, updateAppointmentStatus);

router.get("/patient", authPatient, getPatientAppointments);

router.get("/patient/upcoming", authPatient, getUpcomingAppointments);

router.get("/patient/completed", authPatient, getCompletedAppointments);

router.get("/patient/notarrived", authPatient, getNotArrivedAppointments);
router.delete(
  "/cancel/:appointmentId",
  authPatient,
  cancelAppointment
);
router.get(
"/doctor/history",
authDoctor,
getDoctorHistory
);

router.get(
  "/patient/history",
  authPatient,
  getPatientHistory
);

router.get(
  "/history",
  authPatient,
  getPatientHistory
);

module.exports = router;