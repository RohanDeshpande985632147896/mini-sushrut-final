const db = require("../config/db");

const bookAppointment = async (req, res) => {
try {

const { slotId } = req.body;
console.log("BODY:", req.body);
console.log("PATIENT:", req.patient);
console.log("SLOT ID:", slotId);
const patientId = req.patient.patientId;

db.query(
  "SELECT * FROM patients WHERE patientId=?",
  [patientId],
  (err, patientResult) => {

    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message
      });
    }

    if (patientResult.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Patient Not Found"
      });
    }

    const patient = patientResult[0];

    db.query(
      "SELECT * FROM slots WHERE id=?",
      [slotId],
      (err, slotResult) => {

        if (err) {
          return res.status(500).json({
            success: false,
            message: err.message
          });
        }

        if (slotResult.length === 0) {
          return res.status(404).json({
            success: false,
            message: "Slot Not Found"
          });
        }

        const slot = slotResult[0];

        if (slot.isBooked) {
          return res.status(400).json({
            success: false,
            message: "Slot Already Booked"
          });
        }

        db.query(
          "UPDATE slots SET isBooked=1, patientId=? WHERE id=?",
          [patient.patientId, slotId],
          (err) => {

            if (err) {
              return res.status(500).json({
                success: false,
                message: err.message
              });
            }

            db.query(
              `INSERT INTO appointments
              (doctorId,patientId,slotId,status)
              VALUES(?,?,?,?)`,
              [
                slot.doctorId,
                patient.patientId,
                slotId,
                "Upcoming"
              ],
              (err, result) => {

                if (err) {
                  return res.status(500).json({
                    success: false,
                    message: err.message
                  });
                }

                res.status(201).json({
                  success: true,
                  message:
                    "Appointment Booked Successfully",
                  appointmentId:
                    result.insertId
                });

              }
            );

          }
        );

      }
    );

  }
);

} catch (error) {

res.status(500).json({
  success: false,
  message: error.message
});

}
};

const getDoctorAppointments = (req, res) => {

db.query(
`
SELECT
a.id,
a.status,
p.patientName,
p.phone,
s.date,
s.startTime,
s.endTime
FROM appointments a
JOIN patients p
ON a.patientId = p.patientId
JOIN slots s
ON a.slotId = s.id
WHERE a.doctorId=?
AND a.status='Upcoming'
`,
[req.doctor.doctorId],
(err, result) => {

if (err) {
return res.status(500).json({
success: false,
message: err.message
});
}

res.json({
success: true,
appointments: result
});

}
);

};
  

const getPatientAppointments = (req, res) => {

db.query(
"SELECT * FROM appointments WHERE patientId=?",
[req.patient.patientId],
(err, result) => {

  if (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }

  res.json({
    success: true,
    appointments: result
  });

}

);

};

const updateAppointmentStatus = (req, res) => {

const {
appointmentId,
status
} = req.body;

db.query(
"UPDATE appointments SET status=? WHERE id=?",
[status, appointmentId],
(err) => {

  if (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }

  res.json({
    success: true,
    message:
      "Status Updated Successfully"
  });

}

);

};

const cancelAppointment = (req, res) => {

const { appointmentId } = req.params;

db.query(
"SELECT * FROM appointments WHERE id=?",
[appointmentId],
(err, result) => {

  if (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }

  if (result.length === 0) {
    return res.status(404).json({
      success: false,
      message:
        "Appointment Not Found"
    });
  }

  const appointment = result[0];

  db.query(
    "UPDATE appointments SET status='Cancelled' WHERE id=?",
    [appointmentId]
  );

  db.query(
    "UPDATE slots SET isBooked=0, patientId=NULL WHERE id=?",
    [appointment.slotId]
  );

  res.json({
    success: true,
    message:
      "Appointment Cancelled Successfully"
  });

}

);

};

const getDoctorHistory = (req, res) => {

db.query(
`

SELECT
a.id,
a.patientId,
a.doctorId,
a.status,
p.patientName,
p.phone,
s.date,
s.startTime,
s.endTime
FROM appointments a
JOIN patients p
ON a.patientId = p.patientId
JOIN slots s
ON a.slotId = s.id
WHERE a.doctorId=?
AND a.status!='Upcoming'
`,
[req.doctor.doctorId],
(err,result)=>{

if(err){
return res.status(500).json({
success:false,
message:err.message
});
}

res.json({
success:true,
appointments:result
});

}
);

};
const getPatientHistory = (req,res)=>{

db.query(
`
SELECT
a.id,
a.doctorId,
a.status,
d.doctorName,
d.specialization,
s.date,
s.startTime,
s.endTime
FROM appointments a
JOIN doctors d
ON a.doctorId = d.doctorId
JOIN slots s
ON a.slotId = s.id
WHERE a.patientId=?
AND a.status!='Upcoming'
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
appointments:result
});

}
);

};

const getCompletedAppointments = (req, res) => {

db.query(
`SELECT * FROM appointments
     WHERE patientId=?
     AND status='Completed'`,
[req.patient.patientId],
(err, result) => {

  if (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }

  res.json({
    success: true,
    appointments: result
  });

}

);

};
const getUpcomingAppointments = (req,res)=>{

db.query(
`
SELECT
a.id,
a.doctorId,
a.status,
d.doctorName,
d.specialization,
s.date,
s.startTime,
s.endTime
FROM appointments a
JOIN doctors d
ON a.doctorId = d.doctorId
JOIN slots s
ON a.slotId = s.id
WHERE a.patientId=?
AND a.status='Upcoming'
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
appointments:result
});

}
);

};
const getNotArrivedAppointments = (req, res) => {

db.query(
`SELECT * FROM appointments
     WHERE patientId=?
     AND status='Not Arrived'`,
[req.patient.patientId],
(err, result) => {

  if (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }

  res.json({
    success: true,
    appointments: result
  });

}

);

};

module.exports = {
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
};
