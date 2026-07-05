import { toast } from "react-toastify";
import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function SearchDoctor() {

  const [specialization, setSpecialization] = useState("");
  const [city, setCity] = useState("");
  const [doctors, setDoctors] = useState([]);

  const navigate = useNavigate();

  const searchDoctors = () => {

    axios
      .get(
        `http://localhost:5000/api/doctors/search?specialization=${specialization}&city=${city}`
      )
      .then((res) => {

        setDoctors(res.data.doctors);

        if (res.data.doctors.length === 0) {
          toast.warning("No Doctors Found");
        }

      })
      .catch((err) => {

        console.log(err);

        toast.error("Error Searching Doctors");

      });

  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <div className="search-box">

          <h2>🔍 Find Doctors</h2>

          <div className="row">

            <div className="col-md-5">
              <input
                className="form-control"
                placeholder="Specialization"
                value={specialization}
                onChange={(e) =>
                  setSpecialization(e.target.value)
                }
              />
            </div>

            <div className="col-md-5">
              <input
                className="form-control"
                placeholder="City"
                value={city}
                onChange={(e) =>
                  setCity(e.target.value)
                }
              />
            </div>

            <div className="col-md-2">
              <button
                className="btn btn-primary w-100"
                onClick={searchDoctors}
              >
                Search
              </button>
            </div>

          </div>

        </div>

        <div className="row mt-4">

          {doctors.map((doctor) => (

            <div
              key={doctor.doctorId}
              className="col-md-4"
            >

              <div className="doctor-card card shadow mb-4">

                <div className="card-body">

                  <h4>
                    👨‍⚕️ {doctor.doctorName}
                  </h4>

                  <hr />

                  <p>
                    <strong>Doctor ID:</strong>{" "}
                    {doctor.doctorId}
                  </p>

                  <p>
                    <strong>Specialization:</strong>{" "}
                    {doctor.specialization}
                  </p>

                  <p>
                    <strong>City:</strong>{" "}
                    {doctor.city}
                  </p>

                  <p>
                    <strong>Experience:</strong>{" "}
                    {doctor.experience} Years
                  </p>

                  <button
                    className="btn btn-primary me-2"
                    onClick={() =>
                      navigate(
                        "/doctor-details",
                        {
                          state: doctor
                        }
                      )
                    }
                  >
                    View Profile
                  </button>

                  <button
                    className="btn btn-success"
                    onClick={() =>
                      navigate(
                        "/book-appointment",
                        {
                          state: {
                            doctorId:
                              doctor.doctorId
                          }
                        }
                      )
                    }
                  >
                    Book Appointment
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </>
  );
}

export default SearchDoctor;