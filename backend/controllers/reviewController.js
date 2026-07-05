const db = require("../config/db");

const addReview = async (req, res) => {

try {

const {
doctorId,
appointmentId,
rating,
review
} = req.body;

db.query(
"SELECT * FROM reviews WHERE appointmentId=?",
[appointmentId],
(err,result)=>{

if(err){
return res.status(500).json({
success:false,
message:err.message
});
}

if(result.length>0){
return res.status(400).json({
success:false,
message:"Review Already Submitted"
});
}

db.query(
`INSERT INTO reviews
(doctorId,patientId,appointmentId,rating,review)
VALUES(?,?,?,?,?)`,
[
doctorId,
req.patient.patientId,
appointmentId,
rating,
review
],
(err,insertResult)=>{

if(err){
return res.status(500).json({
success:false,
message:err.message
});
}

res.status(201).json({
success:true,
message:"Review Submitted Successfully",
reviewId:insertResult.insertId
});

}
);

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

const getDoctorReviews = (req,res)=>{

db.query(
"SELECT * FROM reviews WHERE doctorId=?",
[req.params.doctorId],
(err,result)=>{

if(err){
return res.status(500).json({
success:false,
message:err.message
});
}

res.json({
success:true,
reviews:result
});

}
);

};

const getDoctorRating = (req,res)=>{

db.query(
"SELECT * FROM reviews WHERE doctorId=?",
[req.params.doctorId],
(err,result)=>{

if(err){
return res.status(500).json({
success:false,
message:err.message
});
}

const totalReviews =
result.length;

let averageRating = 0;

if(totalReviews>0){

const total =
result.reduce(
(sum,item)=>
sum + Number(item.rating),
0
);

averageRating =
(total/totalReviews).toFixed(1);

}

res.json({
success:true,
averageRating,
totalReviews
});

}
);

};

module.exports = {
addReview,
getDoctorReviews,
getDoctorRating
};
