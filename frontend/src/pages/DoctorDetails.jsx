import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
function DoctorDetails() {

  const location = useLocation();

  const doctor = location.state;

  if (!doctor) {
    return (
      <>
        <Navbar />
        <div className="container mt-5">
          Doctor Not Found
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container mt-5">

<div className="doctor-profile card shadow-lg p-4">
          <div className="row">

            <div className="col-md-4 text-center">

              <img
                src="https://cdn-icons-png.flaticon.com/512/2785/2785482.png"
                width="180"
                alt=""
              />

            </div>

            <div className="col-md-8">

              <h2>
                {doctor.doctorName}
              </h2>

              <hr />

              <p>
                <strong>
                  Specialization:
                </strong>
                {" "}
                {doctor.specialization}
              </p>

              <p>
                <strong>
                  Experience:
                </strong>
                {" "}
                {doctor.experience}
                Years
              </p>

              <p>
                <strong>
                  City:
                </strong>
                {" "}
                {doctor.city}
              </p>

              <p>
                <strong>
                  Hospital:
                </strong>
                {" "}
                {doctor.hospitalAddress}
              </p>

              <p>
                <strong>
                  Email:
                </strong>
                {" "}
                {doctor.email}
              </p>
<BackButton />
            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default DoctorDetails;