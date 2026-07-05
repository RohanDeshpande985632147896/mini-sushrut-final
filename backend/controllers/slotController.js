const db = require("../config/db");

const createSlots = async (req, res) => {

try {

const {
  date,
  startTime,
  endTime,
  duration
} = req.body;

const doctorId =
  req.doctor.doctorId;

let start =
  new Date(`2000-01-01 ${startTime}`);

let end =
  new Date(`2000-01-01 ${endTime}`);

let totalSlots = 0;

while (start < end) {

  let slotStart =
    start.toTimeString().slice(0,5);

  start.setMinutes(
    start.getMinutes() +
    Number(duration)
  );

  let slotEnd =
    start.toTimeString().slice(0,5);

  await new Promise((resolve,reject)=>{

    db.query(
      `INSERT INTO slots
      (
        doctorId,
        date,
        startTime,
        endTime
      )
      VALUES (?,?,?,?)`,
      [
        doctorId,
        date,
        slotStart,
        slotEnd
      ],
      (err,result)=>{

        if(err) reject(err);
        else resolve(result);

      }
    );

  });

  totalSlots++;

}

res.status(201).json({
  success:true,
  message:"Slots Created Successfully",
  totalSlots
});

}
catch(error){

res.status(500).json({
  success:false,
  message:error.message
});

}

};
const editSlot = async (req,res)=>{

try{

const { slotId } = req.params;
const {
date,
startTime,
endTime
} = req.body;

await new Promise((resolve,reject)=>{

db.query(
`UPDATE slots
SET date=?, startTime=?, endTime=?
WHERE id=?`,
[
date,
startTime,
endTime,
slotId
],
(err,result)=>{

if(err) reject(err);
else resolve(result);

}
);

});

res.json({
success:true,
message:"Slot Updated Successfully"
});

}
catch(error){

res.status(500).json({
success:false,
message:error.message
});

}

};

const deleteSlot = async (req,res)=>{

try{

const { slotId } = req.params;

await new Promise((resolve,reject)=>{

db.query(
"DELETE FROM slots WHERE id=?",
[slotId],
(err,result)=>{

if(err) reject(err);
else resolve(result);

}
);

});

res.json({
success:true,
message:"Slot Deleted Successfully"
});

}
catch(error){

res.status(500).json({
success:false,
message:error.message
});

}

};
const getDoctorSlots = async (req,res)=>{

try{

const doctorId =
  req.doctor.doctorId;

const slots =
  await new Promise((resolve,reject)=>{

    db.query(
      `SELECT * FROM slots
       WHERE doctorId=?
       ORDER BY date,startTime`,
      [doctorId],
      (err,result)=>{

        if(err) reject(err);
        else resolve(result);

      }
    );

  });

res.status(200).json({
  success:true,
  slots
});

}
catch(error){

res.status(500).json({
  success:false,
  message:error.message
});

}

};

const getAvailableSlots =
async(req,res)=>{

try{

const { doctorId } =
  req.params;

const slots =
  await new Promise((resolve,reject)=>{

    db.query(
      `SELECT * FROM slots
       WHERE doctorId=?
       AND isBooked=0
       ORDER BY date,startTime`,
      [doctorId],
      (err,result)=>{

        if(err) reject(err);
        else resolve(result);

      }
    );

  });

res.status(200).json({
  success:true,
  totalSlots:slots.length,
  slots
});

}
catch(error){

res.status(500).json({
  success:false,
  message:error.message
});

}

};

module.exports = {
createSlots,
getDoctorSlots,
getAvailableSlots,
editSlot,
deleteSlot
};