const db = require("../config/db");

const doctorDashboard = async (req,res)=>{

try{

const doctorId =
req.doctor.doctorId;

const today =
new Date()
.toISOString()
.split("T")[0];

db.query(
"SELECT * FROM appointments WHERE doctorId=?",
[doctorId],
(err,result)=>{

if(err){
return res.status(500).json({
success:false,
message:err.message
});
}

const totalAppointments =
result.length;

const completed =
result.filter(
a=>a.status==="Completed"
).length;

const upcoming =
result.filter(
a=>a.status==="Upcoming"
).length;

const notArrived =
result.filter(
a=>a.status==="Not Arrived"
).length;

const cancelled =
result.filter(
a=>a.status==="Cancelled"
).length;

res.json({
success:true,
totalAppointments,
completed,
upcoming,
notArrived,
cancelled
});

}
);

}
catch(error){

res.status(500).json({
success:false,
message:error.message
});

}

};

const patientDashboard = async (req,res)=>{

try{

db.query(
"SELECT * FROM appointments WHERE patientId=?",
[req.patient.patientId],
(err,result)=>{

if(err){
return res.status(500).json({
success:false,
message:err.message
});
}

const totalAppointments =
result.length;

const completed =
result.filter(
a=>a.status==="Completed"
).length;

const upcoming =
result.filter(
a=>a.status==="Upcoming"
).length;

const notArrived =
result.filter(
a=>a.status==="Not Arrived"
).length;

const cancelled =
result.filter(
a=>a.status==="Cancelled"
).length;

res.json({
success:true,
totalAppointments,
completed,
upcoming,
notArrived,
cancelled
});

}
);

}
catch(error){

res.status(500).json({
success:false,
message:error.message
});

}

};

module.exports = {
doctorDashboard,
patientDashboard
};
