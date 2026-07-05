const express = require("express");

const {
addReview,
getDoctorReviews,
getDoctorRating
} = require("../controllers/reviewController");

const authPatient =
require("../middleware/patientAuthMiddleware");

const router = express.Router();

router.post(
"/add",
authPatient,
addReview
);

router.get(
"/doctor/:doctorId",
getDoctorReviews
);

router.get(
"/rating/:doctorId",
getDoctorRating
);

module.exports = router;
