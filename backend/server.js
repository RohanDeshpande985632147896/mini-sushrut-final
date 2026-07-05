const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const prescriptionRoutes =
require("./routes/prescriptionRoutes");
const slotRoutes = require("./routes/slotRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const patientRoutes = require("./routes/patientRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const passwordRoutes = require("./routes/passwordRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Mini Sushrut Backend Running");
});
app.use(
"/api/prescriptions",
prescriptionRoutes
);
app.use("/api/doctors", doctorRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/slots", slotRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/password", passwordRoutes);
app.use("/api/reviews", reviewRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});