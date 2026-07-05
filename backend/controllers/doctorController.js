const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const {
  generateDoctorId,
} = require("../utils/generateId");

const registerDoctor = async (req, res) => {
  try {

    const {
      doctorName,
      specialization,
      experience,
      hospitalAddress,
      city,
      state,
      country,
      email,
      phone,
      password,
    } = req.body;

    const existingDoctor =
      await new Promise((resolve, reject) => {

        db.query(
          "SELECT * FROM doctors WHERE email=? OR phone=?",
          [email, phone],
          (err, result) => {

            if (err) reject(err);
            else resolve(result);

          }
        );

      });

    if (existingDoctor.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Doctor already exists",
      });
    }

    const doctorId = await generateDoctorId();

    const hashedPassword =
      await bcrypt.hash(password, 10);

    await new Promise((resolve, reject) => {

      db.query(
        `INSERT INTO doctors
        (
          doctorId,
          doctorName,
          specialization,
          experience,
          hospitalAddress,
          city,
          state,
          country,
          email,
          phone,
          password
        )
        VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
        [
          doctorId,
          doctorName,
          specialization,
          experience,
          hospitalAddress,
          city,
          state,
          country,
          email,
          phone,
          hashedPassword
        ],
        (err, result) => {

          if (err) reject(err);
          else resolve(result);

        }
      );

    });

    res.status(201).json({
      success: true,
      message: "Doctor Registered Successfully",
      doctorId
    });

  }
  catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const loginDoctor = async (req, res) => {

  try {

    const { doctorId, password } = req.body;

    const doctor =
      await new Promise((resolve, reject) => {

        db.query(
          "SELECT * FROM doctors WHERE doctorId=?",
          [doctorId],
          (err, result) => {

            if (err) reject(err);
            else resolve(result);

          }
        );

      });

    if (doctor.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    const isMatch =
      await bcrypt.compare(
        password,
        doctor[0].password
      );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        doctorId: doctor[0].doctorId,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      doctorId: doctor[0].doctorId,
      doctorName: doctor[0].doctorName,
    });

  }
  catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

const searchDoctors = async (req, res) => {

  try {

    const {
      specialization,
      city,
      doctorName
    } = req.query;

    const doctors =
      await new Promise((resolve, reject) => {

        db.query(
          `SELECT
          doctorId,
          doctorName,
          specialization,
          experience,
          hospitalAddress,
          city,
          state,
          country,
          email,
          phone
          FROM doctors
          WHERE doctorName LIKE ?
          AND specialization LIKE ?
          AND city LIKE ?`,
          [
            `%${doctorName || ""}%`,
            `%${specialization || ""}%`,
            `%${city || ""}%`
          ],
          (err, result) => {

            if (err) reject(err);
            else resolve(result);

          }
        );

      });

    res.status(200).json({
      success: true,
      totalDoctors: doctors.length,
      doctors
    });

  }
  catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

const getDoctorProfile = async (req, res) => {

  try {

    const doctor =
      await new Promise((resolve, reject) => {

        db.query(
          `SELECT
          doctorId,
          doctorName,
          specialization,
          experience,
          hospitalAddress,
          city,
          state,
          country,
          email,
          phone
          FROM doctors
          WHERE doctorId=?`,
          [req.doctor.doctorId],
          (err, result) => {

            if (err) reject(err);
            else resolve(result);

          }
        );

      });

    if (doctor.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Doctor Not Found"
      });
    }

    res.status(200).json({
      success: true,
      doctor: doctor[0]
    });

  }
  catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

const updateDoctorProfile = async (req, res) => {

  try {

    const {
      doctorName,
      specialization,
      experience,
      hospitalAddress,
      city,
      state,
      country,
      email,
      phone
    } = req.body;

    await new Promise((resolve, reject) => {

      db.query(
        `UPDATE doctors
        SET
        doctorName=?,
        specialization=?,
        experience=?,
        hospitalAddress=?,
        city=?,
        state=?,
        country=?,
        email=?,
        phone=?
        WHERE doctorId=?`,
        [
          doctorName,
          specialization,
          experience,
          hospitalAddress,
          city,
          state,
          country,
          email,
          phone,
          req.doctor.doctorId
        ],
        (err, result) => {

          if (err) reject(err);
          else resolve(result);

        }
      );

    });

    res.status(200).json({
      success: true,
      message: "Profile Updated Successfully"
    });

  }
  catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

module.exports = {
  registerDoctor,
  loginDoctor,
  searchDoctors,
  getDoctorProfile,
  updateDoctorProfile
};