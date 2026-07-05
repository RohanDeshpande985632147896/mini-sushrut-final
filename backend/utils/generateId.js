const db = require("../config/db");

const generateDoctorId = async () => {

return new Promise((resolve, reject) => {

db.query(
  "SELECT COUNT(*) AS total FROM doctors",
  (err, result) => {

    if (err) reject(err);

    else {
      resolve(
        "DOC" + (result[0].total + 1001)
      );
    }

  }
);

});

};

const generatePatientId = async () => {

return new Promise((resolve, reject) => {

db.query(
  "SELECT COUNT(*) AS total FROM patients",
  (err, result) => {

    if (err) reject(err);

    else {
      resolve(
        "PAT" + (result[0].total + 1001)
      );
    }

  }
);

});

};

module.exports = {
generateDoctorId,
generatePatientId
};
