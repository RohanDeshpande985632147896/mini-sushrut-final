const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const {
generatePatientId,
} = require("../utils/generateId");

const registerPatient = async (req, res) => {
try {

const {
  patientName,
  email,
  phone,
  password,
  address,
  city,
  state,
  country,
} = req.body;

const existingPatient =
  await new Promise((resolve, reject) => {

    db.query(
      "SELECT * FROM patients WHERE email=? OR phone=?",
      [email, phone],
      (err, result) => {

        if (err) reject(err);
        else resolve(result);

      }
    );

  });

if (existingPatient.length > 0) {

  return res.status(400).json({
    success: false,
    message: "Patient already exists",
  });

}

const patientId =
  await generatePatientId();

const hashedPassword =
  await bcrypt.hash(password, 10);

await new Promise((resolve, reject) => {

  db.query(
    `INSERT INTO patients
    (
      patientId,
      patientName,
      email,
      phone,
      password,
      address,
      city,
      state,
      country
    )
    VALUES (?,?,?,?,?,?,?,?,?)`,
    [
      patientId,
      patientName,
      email,
      phone,
      hashedPassword,
      address,
      city,
      state,
      country
    ],
    (err, result) => {

      if (err) reject(err);
      else resolve(result);

    }
  );

});

res.status(201).json({
  success: true,
  message: "Patient Registered Successfully",
  patientId
});

} catch (error) {

res.status(500).json({
  success: false,
  message: error.message,
});

}
};
const getPatientProfile = async (req,res)=>{

try{

const patient =
await new Promise((resolve,reject)=>{

db.query(
`SELECT
patientId,
patientName,
email,
phone,
address,
city,
state,
country
FROM patients
WHERE patientId=?`,
[req.patient.patientId],
(err,result)=>{

if(err) reject(err);
else resolve(result);

}
);

});

if(patient.length===0){

return res.status(404).json({
success:false,
message:"Patient Not Found"
});

}

res.status(200).json({
success:true,
patient:patient[0]
});

}
catch(error){

res.status(500).json({
success:false,
message:error.message
});

}

};

const updatePatientProfile = async (req,res)=>{

try{

const {
patientName,
email,
phone,
address,
city,
state,
country
} = req.body;

await new Promise((resolve,reject)=>{

db.query(
`UPDATE patients
SET
patientName=?,
email=?,
phone=?,
address=?,
city=?,
state=?,
country=?
WHERE patientId=?`,
[
patientName,
email,
phone,
address,
city,
state,
country,
req.patient.patientId
],
(err,result)=>{

if(err) reject(err);
else resolve(result);

}
);

});

res.status(200).json({
success:true,
message:"Profile Updated Successfully"
});

}
catch(error){

res.status(500).json({
success:false,
message:error.message
});

}

};
const loginPatient = async (req, res) => {

try {

const { patientId, password } =
  req.body;

const patient =
  await new Promise((resolve, reject) => {

    db.query(
      "SELECT * FROM patients WHERE patientId=?",
      [patientId],
      (err, result) => {

        if (err) reject(err);
        else resolve(result);

      }
    );

  });

if (patient.length === 0) {

  return res.status(404).json({
    success: false,
    message: "Patient not found",
  });

}

const isMatch =
  await bcrypt.compare(
    password,
    patient[0].password
  );

if (!isMatch) {

  return res.status(400).json({
    success: false,
    message: "Invalid Password",
  });

}

const token = jwt.sign(
  {
    patientId:
      patient[0].patientId,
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
  patientId:
    patient[0].patientId,
  patientName:
    patient[0].patientName,
});

} catch (error) {

res.status(500).json({
  success: false,
  message: error.message,
});

}

};

module.exports = {
registerPatient,
loginPatient,
getPatientProfile,
updatePatientProfile
};