const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Resend } = require("resend");

const resend = new Resend(
process.env.RESEND_API_KEY
);

const forgotPassword = async (req, res) => {

try {

const { email, role } = req.body;

let user;

if (role === "doctor") {

  user = await new Promise((resolve,reject)=>{

    db.query(
      "SELECT * FROM doctors WHERE email=?",
      [email],
      (err,result)=>{

        if(err) reject(err);
        else resolve(result);

      }
    );

  });

}
else {

  user = await new Promise((resolve,reject)=>{

    db.query(
      "SELECT * FROM patients WHERE email=?",
      [email],
      (err,result)=>{

        if(err) reject(err);
        else resolve(result);

      }
    );

  });

}

if(user.length===0){

  return res.status(404).json({
    success:false,
    message:"Email Not Found"
  });

}

const token = jwt.sign(
  {
    email,
    role
  },
  process.env.JWT_SECRET,
  {
    expiresIn:"15m"
  }
);

const resetLink =
  `${process.env.FRONTEND_URL}/reset-password/${token}`;

await resend.emails.send({
  from:"onboarding@resend.dev",
  to:email,
  subject:"Reset Password",
  html:`
  <h2>Mini Sushrut</h2>
  <p>Click below to reset password</p>
  <a href="${resetLink}">
  Reset Password
  </a>
  `
});

res.json({
  success:true,
  message:"Reset Link Sent"
});

}
catch(error){

res.status(500).json({
  success:false,
  message:error.message
});

}

};

const resetPassword = async (req,res)=>{

try{

const { token,password } =
  req.body;

const decoded =
  jwt.verify(
    token,
    process.env.JWT_SECRET
  );

const hashedPassword =
  await bcrypt.hash(
    password,
    10
  );

if(decoded.role==="doctor"){

  await new Promise((resolve,reject)=>{

    db.query(
      "UPDATE doctors SET password=? WHERE email=?",
      [
        hashedPassword,
        decoded.email
      ],
      (err,result)=>{

        if(err) reject(err);
        else resolve(result);

      }
    );

  });

}
else{

  await new Promise((resolve,reject)=>{

    db.query(
      "UPDATE patients SET password=? WHERE email=?",
      [
        hashedPassword,
        decoded.email
      ],
      (err,result)=>{

        if(err) reject(err);
        else resolve(result);

      }
    );

  });

}

res.json({
  success:true,
  message:"Password Updated"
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
forgotPassword,
resetPassword
};
