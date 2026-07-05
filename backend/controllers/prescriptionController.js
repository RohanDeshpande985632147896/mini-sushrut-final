const db = require("../config/db");

const addPrescription = (req,res)=>{

const {
appointmentId,
patientId,
diagnosis,
medicines,
notes,
nextVisitDate
} = req.body;

db.query(
`INSERT INTO prescriptions
(
appointmentId,
doctorId,
patientId,
diagnosis,
medicines,
notes,
nextVisitDate
)
VALUES(?,?,?,?,?,?,?)`,
[
appointmentId,
req.doctor.doctorId,
patientId,
diagnosis,
medicines,
notes,
nextVisitDate
],
(err,result)=>{

if(err){
return res.status(500).json({
success:false,
message:err.message
});
}

res.json({
success:true,
message:"Prescription Saved"
});

}
);

};

const getPrescriptionByAppointment = (req,res)=>{

db.query(
`
SELECT *
FROM prescriptions
WHERE appointmentId=?
`,
[req.params.appointmentId],
(err,result)=>{

if(err){
return res.status(500).json({
success:false,
message:err.message
});
}

res.json({
success:true,
prescription:result[0]
});

}
);

};
const verifyPrescription = (req,res)=>{

db.query(
`
SELECT *
FROM prescriptions
WHERE id=?
`,
[req.params.id],
(err,result)=>{

if(err){
return res.status(500).json({
success:false,
message:err.message
});
}

if(result.length===0){

return res.status(404).json({
success:false,
message:"Prescription Not Found"
});

}

res.json({
success:true,
prescription:result[0]
});

}
);

};
const getPatientPrescriptions=(req,res)=>{

db.query(
`
SELECT
p.*,
d.doctorName,
pt.patientName
FROM prescriptions p
LEFT JOIN doctors d
ON p.doctorId=d.doctorId
LEFT JOIN patients pt
ON p.patientId=pt.patientId
WHERE p.patientId=?
ORDER BY p.createdAt DESC
`,
[req.patient.patientId],
(err,result)=>{

if(err){
return res.status(500).json({
success:false,
message:err.message
});
}

res.json({
success:true,
prescriptions:result
});

}
);

};

module.exports = {
addPrescription,
getPrescriptionByAppointment,
getPatientPrescriptions,
verifyPrescription
};