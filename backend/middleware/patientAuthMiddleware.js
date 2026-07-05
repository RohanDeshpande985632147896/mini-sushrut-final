const jwt = require("jsonwebtoken");

const authPatient = (
  req,
  res,
  next
) => {
  try {

    const token =
      req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No Token Found",
      });
    }

    const actualToken =
      token.startsWith("Bearer ")
        ? token.split(" ")[1]
        : token;

    const decoded = jwt.verify(
      actualToken,
      process.env.JWT_SECRET
    );

    req.patient = decoded;

    next();

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: "Invalid Token",
    });

  }
};

module.exports = authPatient;